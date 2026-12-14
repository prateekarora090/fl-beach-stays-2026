import {outlook,outing} from './shore.js?v=picks5'
import {neighborhoods,locationLine,neighborhoodNote} from './neighborhoods.js?v=picks5'
import {delivery,menus,foodScore} from './food-check.js?v=cove1'
import {deliveryChipHtml} from './delivery.js?v=deliv1'
import {poolChipHtml,poolInfo} from './pools.js?v=picks5'
import {dimensions} from './rankings.js?v=picks5'
import {pending,listed} from './shortlist.js?v=picks5'

// Same scene order across homes. Each number refers to the credited photo ID.
export const scenes=['Outside','Beach access','Living room','Beds','Dining']
const doorDashNotes=[
  {id:'surfside-cove',shots:[3,2,0,16,1,7],tag:'Candidate · one bayfront villa',short:'Surfside Cove',route:'Open steps',extra:'Bay edge',access:'Bayfront · ~18 min walk to sand',
    take:'Glass doors connect the living room to a table above the pool, with a wide view of the cove. The white railing stops at open steps. See the pool and seawall together in the last photo. Airbnb on Dec 13 showed $15,950 through Jan 2 or $13,750 through Jan 1 including tax.',
    beds:'Five bedrooms. One king and two queens confirmed. Check the last two rooms for the fourth couple and ninth adult.',
    caveat:'Airbnb discloses an ungated pool. Ask for a current video of both ends of the railing and any barriers between the doors, pool and bay.'},
  {id:'burnt-bottom',shots:[6,1,3,12,14,16],extra:'Counter',tag:'Kitchen opens to pool',
    take:'The kitchen opens onto a covered counter beside the pool. The private boardwalk starts right there. For nine, plan to split between the counter and indoor table.',
    beds:'Four couples get separate rooms. Adult nine gets a lower queen in a fifth room. Airbnb’s bed icons and captions disagree.',
    caveat:'The counter has high seats. Check pool gates and the view over the dune from a chair. Check pool heat charges.',
    stops:[0,1],refund:'24-hour refund window'},
  {id:'perfect-view',shots:[31,28,20,38,19,6],extra:'Carport',tag:'Separate room across carport',
    take:'The covered table faces the pier. This looks closest to watching the beach come alive over breakfast. The table fits a few, with picnic seating farther along the deck.',
    beds:'One booking, two doors. A couple sleeps across the carport. Adult nine shares a room with a couple.',
    caveat:'Consider only if the detached room works. Check Front Beach Road crossings with a stroller and the dune path.',
    stops:[0,6,12],separate:true},
  {id:'azure-201',shots:[25,33,0,13,3,26],extra:'Table',tag:'Two Indian kitchens within 3 mi',
    take:'Glass doors lead from the lounge to a second-floor balcony. Two Indian kitchens are within three miles. Getting to the sand means going downstairs through the resort.',
    beds:'Three kings and two full beds. Adult nine would share the fourth room with a couple. Eight seats at the indoor table, plus stools.',
    caveat:'A smaller balcony above the dune. Check the lift, balcony lock and crossing on Santa Rosa Boulevard.',
    stops:[0,2,3]},
  {id:'reel-lucky',shots:[12,4,16,38,5,18],extra:'Pool',tag:'Four private king rooms',
    take:'Eat just outside the living room on the second floor. It’s a small table with a clear Gulf view. Go down one level for the pool and private boardwalk.',
    beds:'Four kings for the couples. Adult nine can take a lower queen in a separate room. One more bedroom is free.',
    caveat:'Just one food stop mapped. The lift stops at the living floor. Check gates, door alarms and the last beach steps.',
    stops:[0]},
  {id:'pugsys-paradise',shots:[0,8,10,32,27,4],extra:'Kitchen',tag:'Check the child policy first',
    take:'Wide glass doors face a raised deck with a small table. The manager says zero steps to the beach. The photos show railings and a dune path, so the final stretch needs checking.',
    beds:'Three king rooms and one room with stacked queens. Adult nine shares. Verify bunk sizes and weight limits.',
    caveat:'Hold off until the host confirms that the 25+ wording allows a toddler. Check the deck gate. Host acceptance is required.',
    stops:[0,1]},
  {id:'french-kiss',shots:[0,18,4,25,30,28],extra:'Inside',tag:'Ten at one indoor table',
    take:'The main lounge opens to the pool and Gulf view. Outdoor dining is downstairs under the deck. Moving dinner outside means taking the stairs.',
    beds:'Three kings and a queen give couples separate bedrooms. Adult nine can take the lower king in a fifth room.',
    caveat:'The pool is directly outside the living room. Verify door alarms, barriers and stair gates before booking.',
    stops:[0,1]}
]
const benchmarks=[
  {id:'bw6',shots:[17,0,3,10,6,21],tag:'Six bedrooms above budget',extra:'Street',access:'2 min to sand',short:'Broadwalk House'},
  {id:'surfside-house',shots:[9,34,3,4,10,2],tag:'Three bedrooms by the Broadwalk',extra:'Patio',access:'1 min to sand',short:'Surf Side House'},
  {id:'bungalow',shots:[0,10,3,2,20,47],tag:'Connected duplex',extra:'Yard',access:'3 min to sand'},
  {id:'southern-exposure',shots:[2,13,1,34,36,3],tag:'Village dining',extra:'Pool',access:'Check 2 min walk'},
  {id:'summer-house',shots:[6,42,2,37,22,4],tag:'Check the beach route',extra:'Pool',access:'2–12 min to sand',route:'Patio only'},
  {id:'happy-ours',shots:[13,41,2,20,11,39],tag:'Checkout before New Year’s Eve',extra:'Path'},
  {id:'double-jack',shots:[28,18,4,46,23,0],tag:'Quiet beach porch',extra:'Map'},
  {id:'five-oclock',shots:[15,42,4,11,8,1],tag:'Dining above the sand',extra:'House'},
  {id:'esmeralda',shots:[1,7,10,25,33,4],tag:'Low terrace behind dune',extra:'Row'},
  {id:'dunes-205',shots:[0,34,12,41,20,16],tag:'Shared walkover',extra:'Pool'},
  {id:'sea-winds-9',shots:[3,45,1,36,15,47],tag:'Deck condition needs checking',extra:'Deck'},
  {id:'gritz-carlton',shots:[41,55,31,26,34,53],tag:'Covered table for nine',extra:'Dune',
    take:'The long table is just outside the upstairs living room. It faces the Gulf above the pool and dune. You see the action from above, with private steps down to the sand.',
    beds:'Three kings and a queen for the couples. The ninth adult gets a room with two queens.',
    caveat:'Add $59 for coverage or pay a refundable $1,500 deposit. Confirm elevator fees, pool heat ($75/day reported), barriers and the 30A crossing.'},
  {id:'villa-del-sol',shots:[41,2,1,21,57,6],tag:'Anna Maria cafés',extra:'Spa',access:'Across a parking lot',
    take:'Breakfast is easy on foot. The Sandbar parking lot separates the balcony from the beach. The indoor table looks tight for nine, with four more seats at the island.',
    beds:'Four king rooms and a lower queen bunk in the fifth. Confirm its weight limit.',
    caveat:'Verify occupancy for the infant, balcony locks and the route across the lot. The manager’s cancellation terms are unclear.',stops:[0,2,3]}
]

// Matched shots are intentional. Aerials and approach photos can reveal a second row
// or a dune that is easy to miss in the view from a balcony.
const additions=[
  {id:'the-brookie',shots:[12,49,20,18,21,0],tag:'Four kings and a beach view',extra:'Row',
    take:'The turquoise chairs face the sand from a covered balcony. A private boardwalk leads down. The indoor table seats six, plus two stools. There’s no clear table for nine outside.',
    beds:'Four couples get private king rooms. The ninth adult gets a queen bunk in a converted garage room. The elevator serves all three floors.',
    caveat:'Check the crossing on Scenic Gulf Drive with the stroller, splash pool gate, bunk rating and occupancy. The townhouse shares a wall.',stops:[0,1,2]},
  {id:'great-expectations',shots:[0,10,5,36,42,1],tag:'Gulf Place for seven nights',extra:'House',
    take:'Two covered porches face the Gulf, with a private boardwalk over the dune. Great for sitting together. The pictures show sofas outside and the large dining table indoors.',
    beds:'Five en suite rooms, with three kings, three queens and bunks. Confirm how the queens are divided among rooms.',
    caveat:'Jan 2 checkout and host approval required. No elevator. Check pool fencing, heat charge, and guest limit for ten.',stops:[1,2,3]},
  {id:'quiet-tide',shots:[42,43,0,7,2,44],tag:'Patio for twelve',extra:'Lawn',short:'The Quiet Tide',
    take:'The sunroom opens to a shaded table on the lawn. A dune interrupts the view of people on the sand. A better fit for big family meals than for café walks or beach crowds.',
    beds:'Two kings and two queens in separate rooms. Adult nine gets a twin room. The listing includes a full-size crib.',
    caveat:'Verify the path over the dune, hot tub cover, parking and crib. Quiet hours start at 8 pm. Only two Airbnb reviews.'},
  {id:'dunes-101',shots:[14,18,5,9,7,13],tag:'Single-level condo',extra:'Plan',short:'Dunes 101',
    take:'A 38-foot balcony faces Crystal Beach. The boardwalk and pool are shared. Compare with Dunes 205 in the same building. This quote saves $4,481.25 for the same dates.',
    beds:'Two king rooms and two queen rooms for couples. The ninth adult has a twin bunk or trundle.',
    caveat:'Two parking spaces only. Verify smoke and CO alarms, sliders, bunk weight rating and the route to the shared pool.'},
  {id:'winston-224',shots:[21,1,5,32,34,37],tag:'Walk to Rosemary Beach',extra:'Doors',short:'224 Winston',
    take:'A low patio with a fire pit leads to private beach steps. The main kitchen is up a floor, with a small outdoor table overlooking the sand.',
    beds:'Two kings, a queen and an office with a double for the fourth couple. Adult nine takes a bunk. Three floors, no elevator.',
    caveat:'Add a refundable $1,000 deposit. Older reviews cite pests, worn seating and a tiny kitchen fridge. Recent ratings improved. Check the current setup and stairs.',stops:[0,2,5]},
  {id:'sea-turtle-cottage',shots:[6,1,0,23,5,40],tag:'Dune blocks the seated view',extra:'Walkover',
    take:'Living room to porch to lawn, with a private walkover. An October guest could see water from the porch but needed the bench on the dune to watch beachgoers.',
    beds:'Four private king rooms and a twin bunk room. The dining table seats six, with four more seats at the island.',
    caveat:'Check the crossing for food, bunk rating, fire pit and stair gates. No elevator or pool.'},
  {id:'dune-allen-4kings',shots:[33,34,17,4,3,30],tag:'Four Gulf-facing king suites',short:'Dune Allen',extra:'View',route:'Shoreline',
    take:'Balconies look out over a private stretch of sand. The shore photo shows the beach itself. Confirm stairs and the path from the house. Allow 16–17 minutes for the listed restaurants. Vue has closed.',
    beds:'Each couple gets a king suite. The ninth adult takes a bunk or sofa bed in a second lounge.',
    caveat:'Seven nights, host approval and age rules. No Airbnb reviews yet. The ten reviews shown are from the matching Vrbo listing.'},
  {id:'grand-pelican',shots:[50,58,0,7,2,47],tag:'Short walk behind the first row',access:'Second row',extra:'Table',
    take:'Wide covered balconies and quick Indian delivery in the sample. Two oceanfront houses stand between the balcony and the water. The beach path is beside the house.',
    beds:'Three kings and a queen. Verify whether the ninth adult gets a real bed or a sleeper sofa, and whether the studio connects indoors.',
    caveat:'Dec 27 arrival. Confirm the studio entrance, elevator and child locks. Only one food stop mapped.'},
  {id:'turquoise-turtle',shots:[17,19,0,8,4,29],tag:'Two villas with a common foyer',short:'Turquoise Turtle',extra:'Foyer',access:'One house back',route:'Exterior',
    take:'Two covered porches with a sliver of ocean, a short walk from the sand. The exterior photo shows the house. No photo establishes the full route.',
    beds:'One king and three queens for couples, plus a twin room for adult nine. Two kitchens and two living spaces across the two levels.',
    caveat:'Check the enclosed foyer connection, spiral stairs and gates. A guest flagged toddler safety. Treat the villas as a separate layout.'},
  {id:'astral-weeks',shots:[27,19,13,9,6,1],tag:'Hold · 30-day minimum listed',short:'Astral Weeks',extra:'Pond',
    take:'A glass table beside the ocean-facing doors, two terraces and a private boardwalk. The listing states a 30-day minimum despite a seven-night checkout preview.',
    beds:'One king, a pull-out king and two queens. The fifth bed is unspecified.',
    caveat:'Do not rely on the quote until the host resolves the minimum stay. Unprotected pond and pool, uncertain linens and zero reviews.'},
  {id:'kokomo-30a',shots:[0,18,8,5,10,38],tag:'Sub-$6k standalone 30A Gulf-front',short:'Kokomo · 30A',extra:'Porch',
    take:'Four covered Gulf porches and a gated private wooden boardwalk right onto sugar-white 30A sand for $5,675 all-in — less than half the price of Gritz Carlton.',
    beds:'One king and six queens across five real bedrooms (reviewed as perfect for five couples). Everyone gets a real bed.',
    caveat:'Nonrefundable Request to book, no private pool (heated community pool), no elevator, and only 1 open Indian Uber Eats option.',stops:[0]},
  {id:'le-fortune',shots:[21,0,2,6,20,1],tag:'$257 cheaper than The Brookie next door',short:'Le Fortune',extra:'Pool',
    take:'The living room opens to a covered table over Miramar Beach. The photos don’t show seats for nine outside. Private elevator and splash pool, four food stops on foot and four Indian options at the delivery check.',
    beds:'Four private king rooms plus a four-queen bedroom. Identical beachfront townhouse row ~24 m west of The Brookie.',
    caveat:'Nonrefundable Instant Book, shared townhouse wall, 7 reviews (fewer than The Brookie’s 26), and check Scenic Gulf Drive crossing with stroller.',stops:[0,1,2]},
  {id:'el-dorado-clearwater',shots:[9,3,12,4,2,14],tag:'Warm 72°F Clearwater · 10 Indian UE',short:'El Dorado · Clearwater',extra:'House',access:'Across quiet street',
    take:'3,300 ft² standalone home with a private heated backyard pool directly across a quiet residential street from Clearwater Beach (1–2 min walk) and 10 local Indian Uber Eats spots incl. pure-veg Kamat.',
    beds:'One king and three queens for couples, plus a queen futon in bedroom five.',
    caveat:'Older home (8.6 cleanliness; Mar 2026 review noted clutter/landscaping upkeep), 0 OSM walks within 800 m (Mandalay Ave 3 min drive), and confirm host response on Request to book (partial refund before Dec 19).'},
  {id:'modern-oceana',shots:[8,0,7,5,23,9],tag:'Warm 72°F Treasure Island · 2 joined units',short:'Modern Oceana',extra:'Pool',
    take:'Direct Treasure Island beachfront condo combining two side-by-side units via a pass-through door with a wide beachfront sun deck, pool and 5 local Indian Uber Eats spots.',
    beds:'Two kings and two queens across four bedrooms — verify sleeper sofa comfort for adult nine.',
    caveat:'Zero Vrbo reviews yet, nonrefundable Request to book, all shower-only bathrooms (no tub for infant), and confirm whether 1,902 or 3,804 ft² applies.'},
  {id:'hollywood-broadwalk-pool',shots:[3,2,0,20,8,10],tag:'Warm 77°F · Broadwalk + heated pool',short:'Broadwalk Pool Villa',extra:'Game room',access:'1 min to sand',
    take:'Just $317 over approved Broadwalk House while adding a private heated pool, hot tub, billiards room and 6 real bedrooms literally half a block off the Broadwalk (21 walkable stops, 20 Indian UE).',
    beds:'Three kings and four queens across six real bedrooms under one roof — every couple and adult nine get a private room.',
    caveat:'$1,520 over $25k (+$500 refundable deposit), nonrefundable, half a block behind the Broadwalk (no ocean-view dining porch), indoor table seats ~7 (split with poolside table), and check unfenced pool alarms.',stops:[0,1,2]},
  {id:'toast-to-the-coast',shots:[0,6,4,14,5,3],tag:'5,239 ft² direct Gulf + oceanfront pool',short:'Toast to the Coast',extra:'Pool',
    take:'Massive four-story direct Gulf-front home right next to Rosemary Beach with a covered beach-view porch swing & table, private oceanfront swimming pool, and direct wooden boardwalk onto white sand.',
    beds:'Five private King en-suites plus a 4-bunk room — all four couples and adult nine each get their own King suite.',
    caveat:'Zero Vrbo reviews yet, nonrefundable, elevator locked unless pre-arranged with Dune Vacation Rentals for elderly/disabled guests, pool heat $65/day, and Rosemary Square proper starts ~10–12 min away.',stops:[0,1]},
  {id:'winston-at-rosemary',shots:[3,16,6,14,1,17],tag:'6 Kings + pool · 10 Rosemary walks',short:'Winston at Rosemary',extra:'Patio',route:'Compound',access:'2–5 min to sand',
    take:'Walled compound bordering Rosemary Beach in the $12k–$15k tier with 10 walkable restaurants (Paradis, Amavida, La Crema), private pool, putting green, ping-pong and 9.6/10 reviews.',
    beds:'Four Kings + 4-bunk alcove inside the main house plus two more King suites in the detached 2-story carriage house across the pool patio.',
    caveat:'Not direct beachfront (~380–410 m / 2–5 min walk south to public sand access), elevator restricted to elderly/disabled by pre-arrangement, pool heat $65/day, and nonrefundable.',stops:[0,2,5]},
  {id:'white-haven-rosemary',shots:[2,29,0,6,1,9],tag:'Inland Pinecrest · Partial refund Dec 19',short:'White Haven',extra:'Pool',route:'Aerial',access:'Inland (~5 min)',
    take:'One-roof 6BR/6BA home bordering Rosemary Beach (10 walkable stops) with a rare partial refund before Dec 19 — but aerial confirms it sits inland beside the shared 8-home pool, NOT beachfront.',
    beds:'Four private King en-suites plus a 2-twin room and a bunk+trundle room under one roof.',
    caveat:'Misleading "Beachfront" Vrbo title (~5 min inland walk), shared pool only, Aug 2026 review noted very little outdoor space for a large family, and an open spiral staircase inside the living room.',stops:[0,2,4]},
  {id:'feeling-good-seaside',shots:[0,37,2,18,11,36],tag:'23 Seaside walks in 5 min · 8 BR',short:'Feeling Good · Seaside',extra:'Rooftop',route:'Aerial',access:'3 min to sand',
    take:'Unbeatable Seaside Town Center walkability (23 cafés, food trucks and shops within 5 min!) in a 3,772 ft² 8-en-suite main house with wraparound porch, Gulf rooftop deck and private Seaside beach cards.',
    beds:'All 8 en-suite bedrooms (3 Kings, 3 Queens, 2 twin/bunk rooms, incl. 1st-floor accessible suite) sit inside the main house.',
    caveat:'1 Indian delivery option only (Holi Miramar Beach ~17 mi west, lunch/dinner hours; no walkable Indian), 3 min walk off sand, Seaside pool passes cost $280/day extra, adjacent 2BR guest cottage can rent separately, steep ladder to rooftop, nonrefundable.',stops:[2,5,6]},
  {id:'selah-seaside',shots:[0,20,1,19,17,10],tag:'23 Seaside walks · Pool + Gulf tower',short:'Selah · Seaside',extra:'Pool',route:'Aerial',access:'2 min to sand',
    take:'Steps from Seaside Square (23 stops inside 5 min) and ~2 min flat walk to Ruskin beach pavilion, featuring a private covered ground-floor pool and a Gulf-view rooftop tower porch.',
    beds:'Three King en-suites in the main house + 1 Queen en-suite in the detached Carriage House + four 3rd-floor daybeds for adult nine.',
    caveat:'1 Indian delivery option only (Holi Miramar Beach ~17 mi west, lunch/dinner hours), only 3 main-house bedrooms (couple four uses Carriage House, adult nine uses daybed), spiral staircase in tower, indoor pool safety, strict 2-car max, nonrefundable.',stops:[2,5,8]},
  {id:'seven-isles-8br',shots:[3,0,20,8,23,4],tag:'7,100 ft² Seven Isles · Elevator + Roof',short:'Seven Isles 8BR',extra:'Dock',route:'Aerial',access:'Waterfront · 10m beach',
    take:'Showstopping 7,100 ft² gated Seven Isles waterfront mansion with elevator, heated saltwater pool, 360° rooftop terrace, 100-ft dock, 14-seat dining and 23 Indian UE spots — $7,307 less than Broadwalk House!',
    beds:'Eight bedrooms / 9 baths (4 Kings + Queens across 1st-floor waterfront and 2nd-floor balcony suites) — everyone gets a private room with suites to spare.',
    caveat:'Waterfront canal rather than direct sand (~10 min walk to Fort Lauderdale Beach; ~10–12 min walk out the finger-island bridge to Las Olas cafés); Vrbo is nonrefundable (Airbnb adds $1,309 for 24h cancel / partial refund Dec 19); unfenced pool & seawall.'},
  {id:'saltaire-key',shots:[3,0,9,16,5,12],tag:'5.0★ Coral Ridge · 4-Suite Compound',short:'SaltAire Key',extra:'Patio',route:'Canal',access:'Waterfront · 8m drive',
    take:'5.0★/28-review Coral Ridge waterfront compound for 7 nights ($2,786/nt on Vrbo!) with curved heated pool, wide yacht canal, al-fresco dining for 8, built-in office and 23 Indian UE spots.',
    beds:'Six bedrooms / 6 baths split across 4 private suites (Suite 1 3BR + Suites 2, 3 & 4 1BR each with mini kitchens) booked exclusively as one compound.',
    caveat:'NOT one single open house (4 separate exterior suite doors around the pool yard), secluded Coral Ridge canal with 0 walkable stops (~8 min drive to beach), owner’s boat may be parked at dock, and Vrbo 7.4/10 vs Airbnb 5.0★.'},
  {id:'hollywood-north-lake-7br',shots:[0,2,19,32,21,15],tag:'7BR Waterfront + Fenced Pool · 7–10m Beach',short:'North Lake 7BR',extra:'Dock',route:'Aerial',access:'Waterfront · 7–10m beach',
    take:'True waterfront dock + fenced heated backyard pool on Hollywood’s North Lake just a 7–10 min walk across the bridge to Hollywood Beach Broadwalk (20 Indian UE, 4.82★ across 108 reviews, saves $1,824 on Airbnb).',
    beds:'Seven real bedrooms under one roof: 5 private King rooms (four en-suite) plus two pool-access rooms with 2 Queens each.',
    caveat:'Requires $1,000–$2,000 refundable holiday security deposit, 7–10 min bridge walk to sand/Broadwalk, extra fee for pool heating, and one review noted sleek modern feel with few bathroom hooks/shelves.'},
  {id:'luna-seven-isles',shots:[0,1,4,15,34,8],tag:'Gated Seven Isles · 3 Walks · 8m Beach',short:'Luna Seven Isles',extra:'Billiards',route:'Dock',access:'Waterfront · 8m beach',
    take:'Closest Seven Isles waterfront mansion to Fort Lauderdale Beach (~8 min walk) and the only FLL waterfront home with 3 mapped OSM cafés inside 800 m, plus heated pool, hot tub, outdoor kitchen, billiards and 23 Indian UE.',
    beds:'Five bedrooms / 5 baths: BR1 King, BR2–BR4 XL-twin pairs (host bridges into Kings on request), BR5 two double bunk beds.',
    caveat:'BR2–4 use convertible twin-XL pairs rather than native Kings, 4.5★ across 6 reviews (one flagged rude booking agent), Request to book, unfenced pool & canal dock.',stops:[0,1,2]},
  {id:'all-glass-las-olas',shots:[3,5,0,4,2,26],tag:'All-Glass Las Olas · Free Cancel Dec 25',short:'All-Glass Las Olas',extra:'Dock',route:'Canal',access:'Waterfront · 12m beach',
    take:'Architectural all-glass indoor-outdoor Seven Isles waterfront villa with RARE Free Cancellation until Dec 25 — $20,746 (6 nts, 5BR) or $22,034 (7 nts, 6BR), waterfront pool + hot tub + 23 Indian UE.',
    beds:'5–6 en-suite bedrooms (confirm exact bed sizes per room in writing; photos show King and double-Queen glass-wrapped suites).',
    caveat:'Zero listing-specific reviews yet (host has 3–10 reviews on other homes), Request to book, bed grid unitemized in text, and unfenced glass-edge pool & canal seawall.'},
  {id:'middle-river-estate',shots:[0,1,24,25,7,6],tag:'Glass-Railed Waterfront · 6 Kings · $15.3k (6n) / $17.7k (7n)',short:'Middle River (Glass Rail)',extra:'10-Seat Dining',route:'Office & Yard',access:'Railed waterfront · 4m beach',
    take:'THE standout railed-waterfront match to Hendrick Key: clear-glass seawall panels between white concrete piers + wrought-iron side fence, 6 King suites / 7.5 baths, formal 10-seat marble dining room, dark-wood executive office, elliptical gym, putting green, heated pool + spa, ~9–19m walk (3m drive) to Galleria, 5m drive to Moksha Indian & 47m off-peak to Miami ($15,312 6n / $17,742 7n USD)!',
    beds:'Six bedrooms = SIX KING BEDS (7.5 baths incl. jetted-tub spa bath): every couple + adult 9 gets a private King suite with one spare.',
    caveat:'Ask host for exact cross-streets (south Middle River Dr puts Galleria 9–12m on foot vs 17–19m at Vrbo’s north pin; west bank puts Trader Joe’s/CAO Bakery 4–10m). 0 Vrbo reviews yet; smoke/CO alarms not reported & no crib/high chair listed; confirm far-right glass seawall closure + pool door alarms; 50% refund before Dec 19.'},
  {id:'mango-key',shots:[0,2,18,24,35,38],tag:'Same host as Hendrick Key · No canal · $16.5k direct / $17.6k Airbnb (7n)',short:'Mango Key (No Canal)',extra:'10-Seat Indoor',route:'Harbor Beach Pin',access:'No canal · 11m beach (1–2m cart)',
    take:'EXACT SAME luxury operator (Latitude Key) everyone loved on Hendrick Key, on a landlocked Harbor Beach lot (zero canal—see aerial #38!) with unbeatable San-Diego indoor-outdoor flow: wall-to-wall sliders from 10-seat indoor table onto 8-seat covered porch, huge heated pool + hot tub, primary home gym, Pack ’n Play + high chair, 8 mapped restaurants/cafés within 9–10m (Pier Sixty-Six & Marriott) + 3 more at B Ocean (12m), 6m drive to Bombay DARBAR & 43m off-peak to Miami!',
    beds:'Five bedrooms / 4.5 baths (verbatim Airbnb): 4 private King suites + BR5 with TWO Queen beds (6 beds total; bathtub in BR5). Zero extra-guest fee for 10.',
    caveat:'4.2★ (5 Airbnb rev: 4 are 5★ incl. 2 last week; 1 Oct ’26 1★ for broken pool/spa heater & refund dispute). Direct ($16,530) saves $1,065 vs Airbnb ($17,595) BUT is 100% NON-REFUNDABLE within 60 days, while Airbnb gives 24-hr cancel, partial refund before Dec 19 & AirCover! Confirm working pool heater, mesh pool fence & boat-access boilerplate in writing.'},
  {id:'victoria-park-luxe',shots:[3,0,12,1,9,8],tag:'Airbnb Luxe · 0.28 mi from Hendrick Key · No canal',short:'Victoria Park Luxe',extra:'Loggia',route:'Dining Glass',access:'No canal · 15m Las Olas',
    take:'Closest zero-canal match to Hendrick Key (0.28 mi away in Victoria Park!): Airbnb Luxe new build (4.86★ / 22 rev) at $22,174 all-in for 6 nights with 20-ft retractable glass walls to a completely walled/hedged courtyard heated pool, 5 en-suite bedrooms (BR3 step-free!), 10-seat glass dining table & 23 Indian UE.',
    beds:'Five en-suite bedrooms / 5.5 baths: 3 Kings (incl. step-free downstairs BR3 with King + Double) + 2 Queens.',
    caveat:'Unfenced narrow courtyard pool directly off sliders plus floating open-riser stairs—ask host about removable mesh pool fence & stair gates; 7 nights is $25,342 ($342 over cap); pool heat extra.'},
  {id:'rio-vista-5king',shots:[0,4,2,13,3,1],tag:'AvantStay · 4,676 ft² · 5 King BRs · No canal',short:'AvantStay 5-King',extra:'Outdoor Dining',route:'Skyline Aerial',access:'No canal · 1.1m Las Olas',
    take:'Massive 4,676 ft² brand-new designer mansion at $17,743 all-in (6 nts) where EVERY bedroom is a King suite (5 Kings / 5 baths!). Tall cedar privacy fence encloses a 28×14 ft heated pool, spillover spa and summer kitchen—ZERO canal/lake, 1.1 mi to Las Olas Blvd & 23 Indian UE.',
    beds:'Five King bedrooms / 5 full baths (4,676 ft²): every couple and adult 9 gets their own King suite.',
    caveat:'Brand-new AvantStay listing (0 reviews yet); ~3 mi drive to FLL Beach; unfenced pool inside cedar-fenced yard + open-riser stairs; non-refundable after 24h.'},
  {id:'hollywood-modern-6br',shots:[0,3,5,4,8,6],tag:'Single-Story · 6BR (4K) · Free Heated Pool · No canal',short:'Hollywood Modern 6BR',extra:'Kitchen',route:'Outdoor Bar',access:'No canal · 5m drive',
    take:'Rare SINGLE-STORY (zero stairs for toddler!) designer 6BR villa at $14,905 all-in (6 nts): 4 Kings + 2 Queens, 10-seat indoor table, free-heated pool & covered outdoor bar in a fully black-fenced backyard—ZERO canal/lake, ~28 min to Miami & 20 Indian UE.',
    beds:'Six single-story bedrooms / 4 baths: 4 private King rooms + 2 Queen rooms (zero stairs).',
    caveat:'New listing (0 reviews yet, Superhost); Request to book; ~5-min drive to Hollywood Broadwalk; unfenced swimming pool inside fenced yard.'},
  {id:'hollywood-beach-villa',shots:[12,1,2,3,15,13],tag:'$11.4k for 7 Nights · 0.53 mi Broadwalk · No canal',short:'Hollywood Beach Villa',extra:'Kitchen',route:'Living',access:'No canal · 10m Broadwalk',
    take:'Best South Florida 7-night value ($11,423 all-in Dec 26–Jan 2, saving $1,014 vs duplicate listing 10223108; ~4.76★ across 202 combined reviews!): solid white-fenced pool yard, pool table, 5BR/4BA (3K+2Q+2D), 0.53 mi (~10m walk) to Hollywood Broadwalk & ZERO canal/lake.',
    beds:'Five bedrooms / 4 baths + bonus room: 3 Kings + 2-Queen room + 2-Double room.',
    caveat:'Request to book; non-refundable after 24h; older bright Florida finishes; stairs inside and unfenced pool inside the white-fenced yard.'},
  {id:'hollywood-lakes-8br',shots:[0,1,4,3,7,13],tag:'4.95★ (113 rev) · 8BR Walled Yard & Mini Golf · No canal',short:'Hollywood Lakes 8BR',extra:'Lounge',route:'Living',access:'No canal · 12m Broadwalk',
    take:'Highest-rated large zero-canal estate in South Florida (4.95★ Guest Favorite · 113 reviews!): huge continuous solid white wall around a curved heated pool, turf mini-golf & giant chess, 8BR/6BA, 10+ seat dining hall, 0.66 mi to Broadwalk & 20 Indian UE.',
    beds:'Eight bedrooms / 6 baths (3 Kings + 5 Queens + 2 Twins): dedicated private room for every couple, adult 9 and baby.',
    caveat:'$25,423 all-in ($423 over $25k limit for 6 nts); Request to book; unfenced curved pool inside the walled backyard.'},
  {id:'lbts-pickleball-6br',shots:[0,3,4,1,5,2],tag:'4,000 ft² · 10 OSM Walks · Pool & Pickleball · No canal',short:'LBTS 6BR Pickleball',extra:'Street',route:'Living',access:'No canal · 4m drive',
    take:'4,000 ft² renovated 6BR family home ($16,578 all-in, 6 nts) with ZERO canal/lake, 10 mapped OSM food stops inside 800 m, enclosed yard with heated pool, kids swing set, pickleball court & 23 Indian UE.',
    beds:'Six bedrooms (9 beds) / 4 baths across 4,000 ft² (confirm exact King/Queen count per room).',
    caveat:'0 listing reviews yet; host notes $1,000–$2,500 layered holiday/last-minute refundable security deposits + small pool heat fee; ~5 mi north of Las Olas.',stops:[0,1,2]},
  {id:'hollywood-playground-5br',shots:[0,1,5,4,2,3],tag:'$7.3k · Single-Story · 104 rev · Playground · No canal',short:'Hollywood Playground 5BR',extra:'Living',route:'Aerial',access:'No canal · 5m drive',
    take:'Lowest-priced verified single-story 5BR zero-canal pool home near Miami ($7,335 all-in, 4.69★ / 104 rev): solid white-fenced backyard, heated pool + kids playground, crib + high chair & 20 Indian UE.',
    beds:'Five single-story bedrooms / 3 baths: 2 Kings + 2-Queen room + Queen room + Double/Twin room.',
    caveat:'$500–$1,500 layered holiday/last-minute refundable deposit + small pool heat fee; 3 shared baths; ~5-min drive to Broadwalk.'},
  {id:'the-verdant-design',shots:[0,2,6,11,7,4],tag:'4,500 ft² · 23 Design District Walks · Free Cancel Dec 21',short:'The Verdant (Design Dist.)',extra:'Loggia',route:'Fenced Pool',access:'No canal · 15–20m drive beach',
    take:'Closest architectural upgrade to Mango Key with 23× more walkability (23 OSM stops in 10m: Harry’s Pizzeria, ZZ’s, Swan, Michael’s Genuine, Pura Vida) + RARE Free Cancel before Dec 21! Pocket glass doors open straight onto a covered 10-seat loggia, summer kitchen, sun-shelf pool & fenced turf yard ($16,323 6n / $18,268 7n — $1,356 cheaper than Vrbo pre-tax).',
    beds:'Six real bedrooms / 4.5 baths (2 en-suite Kings, 2 Queens, 2 Fulls — zero bunks/sofas) across 4,500 ft².',
    caveat:'15–20m drive to South Beach; only 1 review so far; floating open-riser wood/glass stairs (photo 16 — toddler supervision needed); confirm pool heating & removable mesh pool barrier; 10 pm quiet hours.',stops:[0,1,9]},
  {id:'design-district-villa',shots:[0,3,5,11,7,1],tag:'10/10 (75 rev) · 26 Walks · $8.4k for 7 Nights!',short:'Design District Villa (10/10)',extra:'Pergola',route:'Gated Street',access:'No canal · 15m drive beach',
    take:'Best-value proven walkable pool villa in South Florida: 10.0/10 across 75 reviews (100% of families gave 10/10!) for just $8,426 all-in for 7 NIGHTS Dec 26–Jan 2 ($537 cheaper than 6 nights & $8,104 cheaper than Mango Key!). 26 OSM stops in 10m (4 in 5m: The District, L’Atelier, Le Jardinier, ZZ’s) + supermarket 1 min away, walled pool, pergola dining, sunlit loft office & bathtub.',
    beds:'Five real bedrooms + sunlit loft office / 4 baths (1 King, 3 Queens, 1 Double + loft sofa bed).',
    caveat:'Nonrefundable Vrbo quote; 15-min drive to South Beach; unfenced pool inside walled yard (confirm pool heat & mesh fence); indoor table seats ~6–8 (pair with pergola table for 10).',stops:[0,1,5]},
  {id:'ivory-rook-house',shots:[0,1,4,8,3,6],tag:'5.0★ Top 10% · 4-ft Above-Ground Heated Pool · No canal',short:'Ivory Rook (Raised Pool)',extra:'Kitchen',route:'Raised Pool',access:'No canal · 12–15m drive beach',
    take:'Best toddler-safe non-screened pool design (5.0★ / 14 rev · $15,221 Dec 27–Jan 2): walled historic Spanish villa in Upper Buena Vista with a 4-ft elevated black-concrete heated pool so a toddler cannot simply walk off the turf into water, plus covered 10-seat pergola dining + BBQ, enclosed tiled stairs, office & 6 walkable spots (incl. Michelin Boia De).',
    beds:'Five real bedrooms / 3 full baths + outdoor shower (1 King, 3 Queens, 1 room w/ 2 Twins — zero bunks/sofas).',
    caveat:'Dec 27 arrival (6 nts through Jan 2, includes NYE); 3 full baths shared across 5 rooms; 12–15 min drive to Miami Beach; confirm pool step access & stair gate.',stops:[0,1,4]},
  {id:'mimosa-manor',shots:[0,2,5,8,6,1],tag:'7 En-Suite Baths · Raised-Deck Heated Pool · 10 Walks',short:'Mimosa Manor (7 En-Suites)',extra:'Courtyard',route:'Raised Pool',access:'No canal · 10m drive beach',
    take:'Seven private en-suite bedrooms / 7 full baths in Edgewater right between Design District, Midtown & Wynwood ($16,187 6n / $17,628 7n — $1,386 less than Vrbo pre-tax!): heated pool sits on an elevated wood deck reached by one stair flight (easy baby-gate point!), Pack ’n Play + high chair included, 10 OSM stops (Old Greg’s, Lagniappe, COTE) & 10m drive to South Beach & Downtown NYE.',
    beds:'Seven en-suite bedrooms / 7 full baths (4 Kings, 3 Queens across 6 adult suites + 7th twin-bunk suite; 3 suites downstairs).',
    caveat:'Charming 1920s Old-Florida home with compact galley kitchen (photo 07) & gravel rear courtyard rather than ultra-modern finish; 3 reviews so far (5.0★ Superhost); 10m drive to beach.',stops:[4,5,7]},
  {id:'hollywood-young-circle-6br',shots:[0,1,3,7,6,14],tag:'Single-Story · Screened Pool Cage · 5m Walk Young Circle',short:'Young Circle 6BR (Screened)',extra:'Game Room',route:'Screened Pool',access:'No canal · 5m drive (18m walk) beach',
    take:'Best new walkable zero-canal villa in Fort Lauderdale / Hollywood ($15,923 6n — $1,321 less than Vrbo pre-tax): SINGLE-STORY (zero stairs!) 6BR/4BA with a full screened-in pool cage, jacuzzi, soaking tub & arcade game room just 5m walk from ArtsPark at Young Circle playground & Downtown Hollywood Blvd cafés (3 OSM stops inside 800 m; 20+ more just past the circle) + 20 Indian UE.',
    beds:'Six single-story bedrooms / 4 baths (2 Kings, 2 Queens, 1 Full en-suite + 1 twin-over-full bunk room).',
    caveat:'One detailed negative review flagged ice-maker/screen-repair maintenance alongside 5★ stays; separate $800+ refundable deposit (Vrbo notes up to $1,500 holiday); extra pool-heat fee; sliders open right into screened pool deck.',stops:[0,1,2]}
]

const earlier=[
  {id:'whale-rested',shots:[13,15,6,37,8,0],tag:'Covered Gulf dining',extra:'Pool'},
  {id:'stargazer',shots:[0,6,21,12,5,1],tag:'Small table above the sand',extra:'Row'},
  {id:'rendon-house',shots:[13,0,14,29,22,31],tag:'Two quotes for the same house',short:'Sea + Slate · Daytona',extra:'Lawn',
    caveat:'Host approval required. The outdoor kitchen is closed in winter. Check beach traffic, stair rails and the conflicting gym bed descriptions.'},
  {id:'little-house',shots:[20,43,9,33,12,4],tag:'Breakfast by the slider',extra:'Row'},
  {id:'flagler-patio',shots:[22,8,2,51,3,27],tag:'Three bedrooms only',short:'Flagler Avenue',extra:'Shore'},
  {id:'ocean-vistas-502',shots:[2,23,0,17,4,3],tag:'Above the shared pool',extra:'Balcony'},
  {id:'sunchase-1',shots:[32,35,0,24,13,2],tag:'Shared bunk room',extra:'Dune'},
  {id:'blue-mountain',shots:[17,5,3,38,2,6],tag:'Check the separate suite',extra:'Passage'},
  {id:'beachside-paradise',shots:[2,55,7,23,19,61],tag:'Five king rooms',extra:'Exterior'}
]

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const price=(n,precise=true)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:precise?2:0})
const notes=[...benchmarks,...additions,...doorDashNotes,...earlier]
const referenceIds=new Set(benchmarks.map(r=>r.id))
const newIds=new Set(additions.map(r=>r.id))
const safewaterIds=new Set(['middle-river-estate','mango-key','victoria-park-luxe','rio-vista-5king','hollywood-modern-6br','hollywood-beach-villa','hollywood-lakes-8br','lbts-pickleball-6br','hollywood-playground-5br'])
const walkableIds=new Set(['the-verdant-design','design-district-villa','ivory-rook-house','mimosa-manor','hollywood-young-circle-6br','mango-key'])
const first=['the-verdant-design','design-district-villa','ivory-rook-house','mimosa-manor','hollywood-young-circle-6br','surfside-cove','middle-river-estate','mango-key','victoria-park-luxe','rio-vista-5king','hollywood-modern-6br','hollywood-beach-villa','hollywood-lakes-8br','lbts-pickleball-6br','hollywood-playground-5br','seven-isles-8br','hollywood-north-lake-7br','saltaire-key','luna-seven-isles','all-glass-las-olas','gritz-carlton','villa-del-sol','hollywood-broadwalk-pool','toast-to-the-coast','winston-at-rosemary','feeling-good-seaside','selah-seaside','white-haven-rosemary','le-fortune','the-brookie','perfect-view','great-expectations','winston-224','surfside-house','bw6','azure-201','rendon-house','quiet-tide','kokomo-30a','el-dorado-clearwater','modern-oceana','burnt-bottom','dunes-101']
const order=id=>first.includes(id)?first.indexOf(id):first.length
const dateLabel=q=>[q.checkin,q.checkout].map(d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'America/New_York'})).join('–')

// Use the same registered homes as the Research gallery. Never add an unapproved
// split to the main selector. A Perfect View keeps its research-only annex note.
export function comparisons(stays,uber={}){
  return stays.filter(s=>referenceIds.has(s.id)||listed(s)||pending(s)&&(s.units===1||s.joined||s.id==='perfect-view')).map(s=>{
    const [beach,room,dining,bed,outside]=s.compare
    const base=[outside,beach,room,bed,dining]
    const r=notes.find(n=>n.id===s.id)||{
      id:s.id,tag:'New research',shots:[...base,s.pics.find(p=>!base.includes(p.id)).id]
    }
    const u=uber[s.id],dd=delivery[s.id],d=dimensions[s.id]
    const count=s.local.food.length
    const indian=u?.indian_total??u?.indian_open??dd?.indian.length??null
    const close=s.local.food.filter(f=>f.m<=400).length
    const walk=d.foodUnknown&&!count?((d.foodLabel&&d.walkShort)||'Food walk unclear'):close+' in 5 min · '+count+' in 10 min'
    const access=r.access||s.sand
    const isRef=referenceIds.has(s.id)||listed(s)
    const dates=s.evidence?.checkin?dateLabel(s.evidence):s.date
    const tests=['all']
    if(newIds.has(s.id))tests.push('latest')
    if(safewaterIds.has(s.id))tests.push('safewater')
    if(walkableIds.has(s.id))tests.push('walkable')
    if(s.price>=12000&&s.price<=15000)tests.push('budget')
    const onSand=d.beach===0&&s.units===1&&s.evidence.checkout>='2027-01-01'
    if(onSand&&count>=4&&s.price<=15000)tests.push('upgrade')
    if(neighborhoods[s.id]?.lively){
      tests.push('lively')
      if(onSand&&s.price<=25000)tests.push('shore')
    }
    if(close>=3)tests.push('close')
    if(!s.drive&&neighborhoods[s.id]?.drive)tests.push('miami')
    if(count>=5)tests.push('walk')
    if(indian>=4)tests.push('indian')
    if(!r.access&&d.beach===0&&s.units===1&&count>=4&&indian>=2)tests.push('both')
    const nearby=s.id==='gritz-carlton'?uber['great-expectations']:null
    return {s,r,d,dd,u,indian,walk,access,isRef,dates,tests,nearby}
  }).sort((a,b)=>order(a.s.id)-order(b.s.id))
}

function strip({s,r}){
  const extra=r.extra||'More'
  return `<div class="porch-photos">${r.shots.map((id,i)=>{
    const shot=s.pics.find(p=>p.id===id)
    const caption=i===1&&r.route?r.route:scenes[i]||extra
    return `<button type="button" data-show="${s.id}" data-index="${id}" data-scene="${i}" aria-label="${esc(s.name+' · '+caption+' · '+shot.cap)}">
      <img src="${esc(shot.thumb)}" alt="${esc(shot.cap)}" loading="lazy" decoding="async">
      <span>${esc(caption)}</span></button>`
  }).join('')}</div>`
}

function meals({u,dd,s,nearby}){
  if(u){
    const open=u.indian.filter(x=>x.status==='open')
    const later=u.indian.filter(x=>x.status!=='open')
    const named=(open.length?open:later).slice(0,3).map(x=>esc(x.name)+(x.eta?' ('+esc(x.eta)+')':''))
    const extraOpen=Math.max(0,(open.length?u.indian_open:u.indian_later)-named.length)
    const options=(u.veg||[]).slice(0,2).map(v=>esc(v.name))
    const vegLabel=u.veg_results!=null?`${u.veg_results} results`:esc(u.veg_breadth_note||u.breadth)
    return `<div class="porch-food">
      <p><strong>Uber Eats</strong> ${named.join(' · ')||'No Indian options confirmed'}${extraOpen?' and '+extraOpen+' more':''}.${open.length&&u.indian_later?' Another '+u.indian_later+' available to schedule.':!open.length&&u.indian_later?' All '+u.indian_later+' open for dinner / schedule ahead.':''}</p>
      <p><strong>Vegetarian filter</strong> ${vegLabel}${options.length?', including '+options.join(' and '):''}. Confirm dishes.</p>
      <small>${esc(u.address_note||u.test_address)}</small>
    </div>`
  }
  if(dd){
    const indian=dd.indian.map(([id,d])=>esc(menus[id][0])+' ('+d+' mi)').join(' · ')
    const veg=dd.other.map(([id])=>menus[id]).filter(([name])=>!['Oishi Thai','Fire Thai Fusion'].includes(name))
    const score=foodScore(s)
    return `<div class="porch-food">
      <p><strong>DoorDash</strong> ${indian}. Options include ${esc(menus[dd.indian[0][0]][1])}.</p>
      <p><strong>Also vegetarian</strong> ${esc(veg.slice(0,2).map(([name,dish])=>name+' — '+dish.split(',')[0]).join(' · '))}.</p>
      <small>Food ${score.total}/10 · ${score.walk}/5 walk + ${score.order}/5 delivery. DoorDash group only.</small>
    </div>`
  }
  if(nearby?.indian_open===1&&nearby.indian[0]?.status==='open')return `<p class="porch-food"><strong>Delivery unverified here.</strong> The nearby Gulf Place check for Great Expectations returned only ${nearby.indian_open} open Indian option, ${esc(nearby.indian[0].name)} (${esc(nearby.indian[0].eta)}). Confirm service to this house.</p>`
  return '<p class="porch-food"><strong>Delivery unverified.</strong> No separate Indian or vegetarian delivery check for this home in the two searches.</p>'
}
const refund=s=>{
  const terms=s.evidence.refund||''
  if(/free cancellation before/i.test(terms))return terms.replace(/\.$/,'')
  if(/nonrefundable/i.test(terms))return 'Nonrefundable'
  if(/24 hours/i.test(terms))return '24-hour refund window'
  return 'Confirm cancellation terms'
}
const warnings={
  'sea-winds-9':'Several reviews through Sep 2026 reported deteriorated decking and holes in floors. Verify repairs before booking.',
  'dunes-205':'The most recent review found was Oct 2023. Verify the sliding door lock after a guest reported a fault.',
  esmeralda:'Check smoke and carbon monoxide alarms. Neither was reported. Two cars maximum.',
  'summer-house':'The second photo shows the patio. It does not establish a beach path.'
}
const flags={
  bw6:'$1,203 over $25k','surfside-house':'3 bedrooms · Dec 27','happy-ours':'Misses New Year’s Eve',
  'sea-winds-9':'Check deck repairs',bungalow:'2 baths · sofa bed','summer-house':'Beach route unclear',
  'southern-exposure':'Dec 27 arrival',
  'perfect-view':'Detached fourth room','pugsys-paradise':'Check child policy','grand-pelican':'Second row',
  'turquoise-turtle':'Two villas off sand','villa-del-sol':'1 min to sand','astral-weeks':'30-day minimum listed',
  'winston-224':'Review concerns','blue-mountain':'Separate entrance','flagler-patio':'Only three bedrooms',
  'el-dorado-clearwater':'Across street · older home','modern-oceana':'0 reviews · 2 joined units',
  'hollywood-broadwalk-pool':'$1,520 over $25k','toast-to-the-coast':'0 reviews · elevator check',
  'winston-at-rosemary':'2–5 min walk · carriage house','white-haven-rosemary':'Not beachfront · spiral stair',
  'feeling-good-seaside':'1 Indian (Holi) · 3 min walk','selah-seaside':'1 Indian (Holi) · 3 main BR + carriage',
  'seven-isles-8br':'Waterfront · 10m to beach','saltaire-key':'4 suites · 8m drive to beach',
  'hollywood-north-lake-7br':'Waterfront · $1k–$2k deposit','luna-seven-isles':'BR2–4 twin-XL convertibles',
  'all-glass-las-olas':'0 reviews · Free cancel Dec 25',
  'surfside-cove':'Partial rail · open bay edge',
  'middle-river-estate':'Glass seawall rail · 0 rev · Verify right end',
  'mango-key':'No canal · Check Oct ’26 heater fix',
  'victoria-park-luxe':'No canal · 0.28 mi to Hendrick Key',
  'rio-vista-5king':'No canal · 0 rev · 5 Kings',
  'hollywood-modern-6br':'No canal · 1-story · 0 rev',
  'hollywood-beach-villa':'No canal · 7 nts · $11.4k',
  'hollywood-lakes-8br':'No canal · $423 over $25k',
  'lbts-pickleball-6br':'No canal · $1k–$2.5k deposit',
  'hollywood-playground-5br':'No canal · 1-story · $7.3k',
  'the-verdant-design':'No canal · 23 walks · Free cancel Dec 21',
  'design-district-villa':'No canal · 26 walks · $8.4k (7n) · 10/10',
  'ivory-rook-house':'No canal · 4-ft raised pool · Dec 27',
  'mimosa-manor':'No canal · 7 en-suites · Raised pool',
  'hollywood-young-circle-6br':'No canal · 1-story screened pool · $800+ dep'
}
function tile({s,r,dates,walk,indian,tests,isRef}){
  const flag=flags[s.id]
  const pool=poolInfo(s)
  return `<div class="porch-tile" data-home="${s.id}" data-date="${dates}" data-tests="${tests.join(' ')}">
    <button type="button" class="porch-jump" data-notes="${s.id}" aria-label="Read the comparison for ${esc(s.name)}">
      <b>${esc(r.short||s.name)}</b>
      <span>${price(s.price,false)} · ${dates}</span>
      <small class="nearby-line">${locationLine(s)}</small>
      <small>${walk}</small>
      <small>${esc(outlook[s.id]||s.sand)} · ${indian==null?'Indian ?':indian+' Indian'}${pool?' · '+esc(pool.short):''}</small>
      ${flag?`<em>${flag}</em>`:isRef?'<em class="porch-ref">On Stays</em>':''}
    </button>
  </div>`
}
function card(item,offline){
  const {s,r,d,dd,u,walk,access,dates,indian,tests,isRef}=item
  const area=d.space?(d.estimated?'~':'')+d.space.toLocaleString('en-US')+' ft²':'Area unknown'
  const places=(r.stops||[0,1,2]).map(i=>s.local.food[i]).filter(Boolean)
  const more=s.local.food.length-places.length
  const costs=s.quotes.filter(q=>q!==s.evidence&&q.checkin===s.evidence.checkin&&q.checkout===s.evidence.checkout&&q.usd_total>s.price&&q.usd_tax!=null)
  const label=r.separate?'Detached fourth room':s.id==='bungalow'?'Connected duplex':s.id==='modern-oceana'?'Connected condos':s.joined?'Two villas':s.units===1?'One rental':'Separate units'
  const stamp=isRef?'On Stays':newIds.has(s.id)?'New search':'Research'
  const paired=s.units>1&&!isRef
  const walkCls=d.foodUnknown&&!s.local.food.length?'warn':s.local.food.length>=5?'good':s.local.food.length>=1?'warn':'bad'
  const indChip=deliveryChipHtml(s,u,dd,!offline)||`<span class="chip warn">🍛 Indian unverified</span>`
  const poolChip=poolChipHtml(s)
  return `<article class="porch-card" tabindex="-1" id="review-${s.id}" data-date="${dates}" data-tests="${tests.join(' ')}">
    <div class="porch-title"><div class="kicker">${stamp} · ${esc(r.tag)}</div>
      <div><h2>${esc(s.name)}</h2><strong>${price(s.price)}</strong></div>
      <small>${esc(s.town)} · ${esc(s.evidence.channel)} · <b>${dates} · ${s.nights} nights</b></small></div>
    ${strip(item)}
    <div class="porch-copy">
      <div class="chips" aria-label="Key tradeoffs">
        <span class="chip ${r.access?'warn':'good'}">🏖️ ${esc(access)}</span>
        <span class="chip ${walkCls}">🚶 ${walk}</span>
        ${indChip}
        ${poolChip}
        ${flags[s.id]&&flags[s.id]!==access?`<span class="chip bad">⚠️ ${esc(flags[s.id])}</span>`:''}
      </div>
      <p class="porch-facts">${label} · ${area}<br>${esc(s.rooms)}</p>
      ${costs.map(q=>`<p><strong>Save ${price(q.usd_total-s.price)} on ${esc(s.evidence.channel)}.</strong> ${esc(q.channel)} quoted ${price(q.usd_total)} for the same house and dates.</p>`).join('')}
      <p>${esc(r.take||s.note)}</p>
      <p><strong>Sleeping</strong> ${esc(r.beds||s.beds)}</p>
      ${neighborhoodNote(s)}
      ${outing(s)}
      <p class="porch-walk"><strong>On foot in 10 min</strong> ${places.length?places.map(f=>esc(f.name)+' ('+f.m+' m)').join(' · '):'No stops mapped. Check the route.'}${more?' and '+more+' more':''}</p>
      ${meals(item)}
      <div class="porch-warn"><b>${refund(s)}${/request/i.test(s.evidence.stage||'')?' · Host approval':''}</b> ${esc(r.caveat||s.catch)}${warnings[s.id]?' '+esc(warnings[s.id]):''}</div>
      <small>${esc(s.review)} · Photos from ${esc(s.photoCredit||s.evidence.channel)}</small>
      ${offline?'':`<div class="porch-links">${paired?`<button type="button" data-show="${s.id}" data-index="${r.shots[0]}">All ${s.pics.length} photos</button>`:`<a href="#stay/${s.id}">Map &amp; ${s.pics.length} photos</a>`}
        <a href="${esc(s.evidence.url)}" target="_blank" rel="noreferrer">${esc(s.evidence.channel)} ↗</a></div>`}
    </div>
  </article>`
}

export function photoReview(stays,uber={},offline=false){
  const items=comparisons(stays,uber)
  const dates=[...new Set(items.map(item=>item.dates))].sort()
  const groups=[['all','All homes'],['walkable','Walkable No-Canal vs Mango Key (6)'],['safewater','Near Miami · Railed & No-Canal (9)'],['latest','New search'],['lively','Lively walks'],['shore','Lively + sand'],['budget','$12k–$15k'],['upgrade','Sand + food ≤$15k'],['close','5-min walks'],['miami','Near Miami'],['both','Beach + food'],['walk','5+ on foot'],['indian','4+ Indian']]
  const get=id=>stays.find(s=>s.id===id)
  const mainBeach=items.filter(x=>x.s.units===1&&x.d.beach===0&&x.dates==='Dec 26–Jan 1')
  const livelyShare=homes=>homes.filter(x=>x.tests.includes('lively')).length+' of '+homes.length
  return `<section class="porch-review" aria-labelledby="porch-heading">
    <div class="porch-head">
      <div class="kicker">Research · 9 adults + 1 infant · $25,000 limit</div>
      ${offline?'':'<a class="coast-entry" href="#research/walkable">Walkable Mango Key alternatives · 5 zero-canal Miami &amp; Hollywood pool villas vs Mango Key (6) →</a><br><a class="coast-entry" href="#research/views">Water views from the living room · full-week prices, terrace photos and floor plans →</a><br><a class="coast-entry" href="#research/safewater">Fort Lauderdale &amp; Hollywood · Glass-railed waterfront + 8 zero-canal pool homes (9) →</a><br><a class="coast-entry" href="#research/hendrick">Hendrick Key alternatives · seven homes with water access photos →</a><br><a class="coast-entry" href="#research/waterfront">Waterfront near Miami · full weeks and six-night homes with photos →</a><br><a class="coast-entry" href="#research/vrbo">New Vrbo checks · Miami coast, photos and a five-night Broadwalk price →</a>'}
      <h1 id="porch-heading">Beach life at ${items.length} homes</h1>
      <p><strong>Within five minutes</strong> you can reach seven food stops at Villa Del Sol and one each at Gritz and The Brookie. The Hollywood houses are near Miami and the Broadwalk, both behind the beach row.</p>
      <p><strong>The Brookie</strong> saves ${price(get('gritz-carlton').price-get('the-brookie').price)} over Gritz for Dec 26–Jan 1, with four king rooms and four Indian delivery options in a nearby check. <strong>Gritz Carlton</strong> has the clearest photo of a covered table for nine facing the beach.</p>
    </div>
    <div class="porch-tools">
      <div class="porch-controls" role="group" aria-label="Show the same view for all homes">
        ${scenes.map((title,i)=>`<button type="button" data-focus-scene="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}
      </div>
      <div class="porch-filters">
        <select aria-label="Trip dates" data-porch-date><option value="all">All dates</option>${dates.map(date=>`<option>${date}</option>`).join('')}</select>
        <select aria-label="Compare by" data-porch-group>${groups.map(([value,title])=>`<option value="${value}">${title}</option>`).join('')}</select>
        <button type="button" data-to-notes>Details ↓</button>
      </div>
    </div>
    <div class="porch-key"><b data-result-count role="status">${items.length} homes</b> · <span data-key>Food stops within 5 and 10 minutes · View from home · Indian delivery · Pool</span></div>
    <div class="porch-none" hidden>No homes matched both filters. <button type="button" data-reset-porch>Show all homes</button></div>
    <div class="porch-overview" aria-label="Photos, group prices, food, neighborhood and Miami drive">
      ${items.map(tile).join('')}
    </div>
    <aside class="porch-budget" aria-label="Beachfront price comparison">
      <div data-price-comparison hidden>
        <strong>Gritz costs ${price(get('gritz-carlton').price-get('le-fortune').price)} more than Le Fortune</strong>
        <p>Both living rooms open onto covered beachfront tables for the same Dec 26–Jan 1 stay. Gritz shows seats for nine and has live music about 7 minutes away. Le Fortune has the shorter coffee walk, a smaller table and four Indian delivery options in the sample. Both are over 10 hours from Miami.</p>
      </div>
      <div data-band-comparison hidden>
        <strong>What does $12k–$15k buy for Dec 26–Jan 1?</strong>
        <p>Among single rentals directly on the beach, ${livelyShare(mainBeach.filter(x=>x.tests.includes('budget')))} in this range have a lively walk, compared with ${livelyShare(mainBeach.filter(x=>x.s.price<12000))} below $12k. These counts describe only the homes in this guide.</p>
        <p><strong>Gritz Carlton</strong> costs ${price(get('villa-del-sol').price-get('gritz-carlton').price)} less than Villa Del Sol before any optional fees. Gritz has the beach table. Villa has more cafés close by and cuts about six hours off the drive to Miami. The nearby Gulf Place check found just one open Indian kitchen. Delivery to Gritz remains unconfirmed.</p>
      </div>
      <details data-miami-check>
        <summary>Can $12k–$15k get all ten on the beach near Miami?</summary>
        <p><strong>No confirmed match in this search.</strong> On Booking.com across five date windows, 25 of 134 properties showed a price in range. At 24, the largest unit returned slept just two to five. The one home for ten was inland in Hollywood, about a mile from the Broadwalk even in a straight line.</p>
        <p>Among the 13 tagged beachfront, the largest unit shown slept four. Both Hollywood houses in the photo guide sit one row back. Surf Side has three bedrooms and the six-bedroom Broadwalk House exceeds $25k.</p>
        <small>Booking.com · Dec 13, 2026 · Hollywood, Fort Lauderdale, Sunny Isles and South Beach. We checked all 51 matching prices against room capacity. Search totals can cover multiple rooms. Availability and final charges can change.${offline?'':' <a href="data/miami-room-check.json" target="_blank" rel="noreferrer">See the search records ↗</a>'}</small>
        <p><strong>Airbnb</strong> · Across 14 coastal areas, four of 58 results fell in range for Dec 26–Jan 1. One was Villa Del Sol again. Two faced sheltered water and one required a drive to the beach.</p>
        <p><strong>Vrbo</strong> · The 13 statewide results in range included Gritz and 224 Winston. The other listings offered no clear gain on both beach access and local activity. Even the $21,762 listing at 408 Blue Mountain warned that its private beach access was closed for repairs.</p>
        <small>Dec 13, 2026 · Search prices can change at checkout. We reused the dated Vrbo results after a fresh map request was blocked.${offline?'':' <a href="data/shore-budget.json" target="_blank" rel="noreferrer">Read the listing checks ↗</a>'}</small>
      </details>
    </aside>
    <div class="porch-summary" tabindex="-1">
      <h2>What you gain and give up</h2>
      <p>For a livelier breakfast view, A Perfect View faces the pier and has 18 food stops. Pier Park’s Dec 31 family festivities include fireworks at 8 pm. One bedroom is across the carport. Great Expectations reaches the same five Gulf Place stops as Gritz and needs seven nights. The Quiet Tide has a table for twelve and seven Indian delivery options, with no cafés mapped in a ten-minute walk.</p>
      <p class="porch-disclosure">Group totals include tax for the dates shown. Checked Dec 13, 2026. Walks use approximate pins and 400 m or 800 m at 80 m/min. Food counts include cafés, snacks and sometimes two menus at one address. Allow more time with a stroller. Lively walks lead to a village, live music or a dining strip within about 10 minutes. Drives to downtown Miami assume light traffic. Events can change and crowds vary. Allow extra time over the holidays. DoorDash counts sampled Indian menus with vegetarian dishes. Uber Eats counts delivering Indian restaurants (open now plus schedule-ahead/dinner spots, excluding pickup-only). Vegetarian filter results can include mixed menus. The platforms cover different locations and times. Holiday delivery, availability, safe crossings and neighborhood conditions need confirmation.</p>
    </div>
    <div class="porch-grid">${items.map(item=>card(item,offline)).join('')}</div>
    <p class="porch-disclosure">These are comparison notes. ${items.filter(x=>x.isRef).length} homes are on Stays. The other ${items.filter(x=>!x.isRef).length} are under review. The detached bedroom and the two-villa layout are research notes only.</p>
  </section>`
}

export function wireReview(root){
  const panel=root.querySelector('.porch-review')
  const tiles=panel.querySelectorAll('.porch-tile')
  const grid=panel.querySelector('.porch-grid')
  const controls=panel.querySelectorAll('[data-focus-scene]')
  const date=panel.querySelector('[data-porch-date]'),group=panel.querySelector('[data-porch-group]')
  const summary=panel.querySelector('.porch-summary')
  const key=panel.querySelector('[data-key]')
  const defaultKey=key.textContent
  const guidance={
    walkable:'5 newly verified zero-canal walkable pool villas in Miami Design District / Edgewater & Downtown Hollywood compared side-by-side with Mango Key (10–35m to Miami NYE).',
    shore:'Direct beach · one unit · lively walk · includes New Year’s Eve · within $25k. Check beds and entrances.',
    budget:'Group totals from $12,000 through $15,000 · Includes homes set back from the beach',
    upgrade:'Direct beach · one unit · 4+ food stops in 10 min · includes New Year’s Eve · up to $15k. Check beds and child policies.',
    close:'At least 3 mapped food stops within about 5 minutes (400 m). Counts include cafés and snacks.',
    miami:'Surfside, Hollywood and the Fort Lauderdale area · about 28–45 minutes to downtown Miami in light traffic. Allow extra time on New Year’s Eve.',
    lively:'About 10 min to a village, music or a busy dining strip · Check crossings and holiday hours',
    both:'One unit on the beach · 4+ food stops in 10 min · 2+ Indian delivery options',
    indian:'4+ Indian delivery options at the time of the check',
    latest:'Latest additions · Uber Eats delivery checks',
    walk:'5+ food stops within 800 m · Indian delivery counts are separate'
  }
  const jump=panel.querySelector('[data-to-notes]')
  const top=panel.querySelector('.porch-head .kicker')
  const go=el=>{el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
  // Reuse exactly the same gallery IDs, captions and thumbnails in both views.
  function updateTiles(scene){
    for(const tile of tiles){
      const source=grid.querySelector(`.porch-photos [data-show="${tile.dataset.home}"][data-scene="${scene}"]`)
      const photo=source.cloneNode(true)
      photo.removeAttribute('data-scene')
      photo.className='porch-cover'
      photo.querySelector('span').remove()
      const prior=tile.querySelector('.porch-cover')
      if(prior)prior.replaceWith(photo)
      else tile.prepend(photo)
    }
  }
  function filter(){
    let count=0
    for(const el of panel.querySelectorAll('[data-tests]')){
      const show=(date.value==='all'||date.value===el.dataset.date)&&el.dataset.tests.split(' ').includes(group.value)
      el.hidden=!show
      if(show&&el.dataset.home)count++
    }
    panel.querySelector('[data-result-count]').textContent=count+(count===1?' home':' homes')
    panel.querySelector('.porch-none').hidden=count!==0
    jump.disabled=!count
    summary.hidden=!count
    const filtered=date.value!=='all'||group.value!=='all'
    const budget=panel.querySelector('.porch-budget')
    const compareTables=group.value==='upgrade'&&['gritz-carlton','le-fortune'].every(id=>!grid.querySelector('#review-'+id).hidden)
    const compareBand=group.value==='budget'&&['all','Dec 26–Jan 1'].includes(date.value)
    budget.querySelector('[data-band-comparison]').hidden=!compareBand
    budget.hidden=!count||(!compareBand&&!compareTables&&(date.value!=='all'||!['all','miami'].includes(group.value)))
    budget.querySelector('[data-price-comparison]').hidden=!compareTables
    budget.querySelector('[data-miami-check]').open=group.value==='miami'
    key.textContent=guidance[group.value]?guidance[group.value]+' · Food stops within 5 and 10 min · Indian delivery · Pool':defaultKey
    for(const p of panel.querySelectorAll('.porch-head p'))p.hidden=filtered
    summary.querySelector('p').hidden=filtered
    if(top.getBoundingClientRect().top<0)top.scrollIntoView({block:'start'})
  }
  date.onchange=group.onchange=filter
  const preset=location.hash.match(/^#research\/([a-z]+)$/)?.[1]
  if(preset&&Array.from(group.options).some(o=>o.value===preset)){
    group.value=preset
    if(preset==='budget')date.value='Dec 26–Jan 1'
    filter()
  }
  panel.querySelector('[data-reset-porch]').onclick=()=>{date.value=group.value='all';filter();date.focus()}
  for(const tile of tiles){
    tile.querySelector('[data-notes]').onclick=()=>go(grid.querySelector('#review-'+tile.dataset.home))
  }
  const atNotes=()=>panel.querySelector('.porch-overview').getBoundingClientRect().bottom<=110
  jump.onclick=()=>{
    if(atNotes())top.scrollIntoView({block:'start'})
    else go(summary)
  }
  const watch=new IntersectionObserver(()=>{
    jump.textContent=atNotes()?'Photos ↑':'Details ↓'
  },{rootMargin:'-110px 0px 0px'})
  watch.observe(panel.querySelector('.porch-overview'))
  window.addEventListener('hashchange',()=>watch.disconnect(),{once:true})
  updateTiles(0)
  for(const b of controls)b.onclick=()=>{
    for(const control of controls)control.setAttribute('aria-pressed',String(b===control))
    for(const shot of grid.querySelectorAll('[data-scene]')){
      shot.classList.toggle('porch-focus',shot.dataset.scene===b.dataset.focusScene)
    }
    grid.classList.add('porch-reordered')
    updateTiles(b.dataset.focusScene)
  }
}
