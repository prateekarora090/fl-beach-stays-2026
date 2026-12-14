import {shortlist,topPick,pending} from './shortlist.js?v=family5'
import {label,source} from './evidence.js?v=family5'
import {locator,mapRow} from './locator.js?v=deliv1'
import {deliveryPlain,deliveryShort,deliveryTier} from './delivery.js?v=family5'
import {trace} from './trace.js'
// Direct measurements for the reader. Keep these independent of editorial scores.
// Area in square feet. Beach time in minutes, zero denotes direct frontage.
// A missing observation never contributes a rank.
export const measures = [
  {id:'price',name:'Price',help:'Group stay · USD',dir:1},
  {id:'space',name:'Space',help:'Total interior sq ft',dir:-1},
  {id:'together',name:'Together',help:'Living arrangement',dir:-1},
  {id:'food',name:'Food & deliv.',help:'10 min walk · hover for Uber Eats',dir:-1},
  {id:'beach',name:'Beach',help:'Minutes to the sand',dir:1}
]
export const dimensions = {
  "reel-lucky":{"beach":0,"beachNote":"Private pool deck to boardwalk, with no road to cross. The living room is one floor above that route. Confirm the steps.","space":4622,"estimated":true,"source":"Owner Direct lists 4,622 ft² for Vrbo 3650692. Confirm indoor area with the manager."},
  "french-kiss":{"beach":0,"beachNote":"Private boardwalk to sand. Allow for exterior steps from the living room and check the last stretch with a stroller.","space":3400,"estimated":true,"source":"Expedia lists 3,400 ft² for property 20255626. Confirm the usable indoor area."},
  "perfect-view":{"beach":0,"beachNote":"Direct frontage. The dune and sand path may limit stroller access. No street crossing to the sand.","spaceNote":"Interior area for the two buildings is unverified."},
  "burnt-bottom":{"beach":0,"beachNote":"Walk from the pool deck onto a private raised boardwalk. Check the gate and final drop to the sand before taking a stroller.","space":2800,"estimated":true,"source":"Expedia lists 2,800 ft² for Burnt Bottom. Ask for the interior floor plan."},
  "azure-201":{"beach":0,"beachNote":"Beachfront building. Take the stairs or check elevator access, cross the common grounds and follow the boardwalk. No road crossing to the sand.","space":2134,"estimated":true,"source":"Expedia lists 2,134 ft² for Azure 201. Confirm the interior area excluding the balcony."},
  "pugsys-paradise":{"beach":0,"beachNote":"No street crossing. The manager advertises zero steps to the beach. Photos show a raised deck, railings and a sandy dune path. Verify the last stretch and any drop.","space":2250,"estimated":true,"source":"The manager estimates about 2,250 ft²."},
  "great-expectations":{"beach":0,"beachNote":"Private wooden boardwalk leads directly over the dune to sand; two covered Gulf porches and five mapped food stops within 500 m.","space":3000,"source":"Vrbo listing and checkout preview both list 3,000 ft²."},
  "kokomo-30a":{"beach":0,"beachNote":"Direct Gulf-front home in Old Florida Beach (30A) with gated private boardwalk to sand, 4 ocean porches and one mapped restaurant 634 m away.","space":2351,"source":"Vrbo checkout preview specifies 2,351 ft²."},
  "le-fortune":{"beach":0,"beachNote":"Direct Miramar Beach sand access from beachfront row (~24 m from The Brookie), private elevator, splash pool, sunset dining porch and 4 mapped stops.","space":2500,"source":"Vrbo checkout preview specifies 2,500 ft²."},
  "el-dorado-clearwater":{"beach":1,"beachNote":"Across a quiet residential North Clearwater Beach street (1–2 min walk to sand) with private backyard heated pool.","space":3300,"source":"Vrbo listing and checkout preview specify 3,300 ft².","foodUnknown":true,"foodNote":"No OSM restaurants mapped within 800 m of the North Clearwater Beach residential pin; Mandalay Ave dining and Pier 60 are a ~3 min drive (~15–20 min walk) south."},
  "modern-oceana":{"beach":0,"beachNote":"Direct Treasure Island beachfront building with wide white sand and beachfront sun deck; two side-by-side units joined by an internal pass-through door.","space":3804,"source":"Vrbo checkout preview lists 3,804 ft² across both connected units (listing text quotes 1,902 ft²)."},
  "toast-to-the-coast":{"beach":0,"beachNote":"Direct Gulf-front estate at 323 Pompano St with private wooden boardwalk onto sand, covered oceanfront porch and private Gulf-view swimming pool.","space":5239,"source":"Vrbo listing and checkout preview specify 5,239 ft²."},
  "winston-at-rosemary":{"beach":4,"beachLabel":"2–5 min","beachNote":"Listing advertises 1–2 min walk to public beach access, though 32 Winston Ln sits ~380–410 m north of the Gulf shoreline (~4–5 min on foot).","space":3131,"source":"Vrbo listing and checkout preview specify 3,131 ft²."},
  "white-haven-rosemary":{"beach":5,"beachNote":"Aerial proves White Haven sits inland inside gated Pinecrest beside the shared pool (~325 m / ~5 min walk to beach boardwalk, not direct beachfront despite listing title).","space":3002,"source":"Vrbo checkout preview specifies 3,002 ft²."},
  "feeling-good-seaside":{"beach":3,"beachNote":"Flat ~3 min walk down Seaside Avenue to Seaside’s private East Ruskin beach pavilions (18 RFID cards included); 23 Seaside Town Center stops within 400 m.","space":3772,"source":"Vrbo checkout preview specifies 3,772 ft² for the main 8BR house."},
  "selah-seaside":{"beach":2,"beachNote":"Flat ~2 min walk down E Ruskin St to Seaside’s Ruskin beach pavilion, with ocean views from the covered rooftop tower and 23 Town Center stops within 400 m.","space":3224,"source":"Vrbo checkout preview specifies 3,224 ft²."},
  "seven-isles-8br":{"beach":10,"beachLabel":"Waterfront · 10m beach","beachNote":"Direct Intracoastal canal waterfront in gated Seven Isles; ~773 m (~10 min walk) east to Fort Lauderdale Beach.","space":7100,"source":"Airbnb and Vrbo descriptions both list 7,100 sq ft total area.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m due to Seven Isles finger-island bridge geometry; Las Olas Blvd & Beach dining start ~10–12 min on foot (2 min Uber), and 23 open Indian Uber Eats spots deliver."},
  "saltaire-key":{"beach":35,"beachLabel":"Waterfront · 8m drive","beachNote":"Direct Coral Ridge canal waterfront compound (~3 km / 8-min drive to Fort Lauderdale Beach; not walkable to sand).","spaceNote":"Combined heated square footage across the 4 suites is not itemized; confirm interior area with Latitude Key.","foodUnknown":true,"foodNote":"Secluded Coral Ridge residential canal with 0 walkable stops inside 800 m (drive to Federal Hwy / Las Olas); 23 open Indian Uber Eats restaurants deliver."},
  "hollywood-north-lake-7br":{"beach":9,"beachLabel":"Waterfront · 7–10m beach","beachNote":"Direct Hollywood North Lake waterfront; ~473 m straight east (~7–10 min walk across the bridge) to Hollywood Beach Broadwalk & Atlantic sand.","spaceNote":"Interior floor area is not specified on Airbnb or Vrbo; confirm heated sq ft for all 7 bedrooms.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m due to the North Lake bridge approach; Hollywood Beach Broadwalk restaurants start ~7–10 min on foot, and 20 open Indian Uber Eats spots deliver."},
  "luna-seven-isles":{"beach":8,"beachLabel":"Waterfront · 8m beach","beachNote":"Direct Intracoastal waterfront inside gated Seven Isles; ~626 m (~8 min walk) east to Fort Lauderdale Beach with 3 mapped dining stops inside 800 m.","spaceNote":"Interior floor area not listed on Airbnb; confirm heated sq ft with Luxury Vacation Homes Fort Lauderdale."},
  "all-glass-las-olas":{"beach":12,"beachLabel":"Waterfront · 12m beach","beachNote":"Direct Seven Isles / Las Olas canal waterfront; ~887 m (~12 min walk) to Fort Lauderdale Beach.","spaceNote":"Interior floor area not listed on Airbnb; confirm heated sq ft and exact room list before requesting.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m due to Seven Isles finger-island bridge geometry; Las Olas Blvd & Beach cafés start ~12 min on foot (2 min Uber), and 23 open Indian Uber Eats spots deliver."},
  "surfside-cove":{"beach":18,"beachLabel":"Bayfront · ~18 min to sand","walkChip":"🚶 Dining ~26–28 min","walkShort":"Dining ~26–28 min","foodLabel":"None mapped","beachNote":"About 1.44 km to the 88th Street beach path across Harding and Collins. Approximate Airbnb pin, crossings and stroller route unverified.","space":6900,"estimated":true,"source":"Airbnb host reports a 6,900+ ft² residence. Confirm the interior area.","foodUnknown":true,"foodNote":"No food stops mapped within 800 m of this approximate Airbnb pin. Harding Avenue dining is about 26–28 minutes away on foot. DoorDash showed four Indian menus with vegetarian dishes."},
  "middle-river-estate":{"beach":25,"beachLabel":"Railed riverfront · 4m beach drive","beachNote":"Wide Middle River waterfront with clear-glass seawall railing; 1.6 mi (4-min drive) to Fort Lauderdale Beach, 4–14 min walk to George English Park and 9–19 min walk (3-min drive) to The Galleria depending on exact block.","spaceNote":"Interior sq ft not listed on Vrbo; 6 King bedrooms, 7.5 baths, formal 10-seat dining room, executive office, gym and putting green.","foodUnknown":true,"walkVerified":true,"foodLabel":"~9–19m (exact block)","walkChip":"🚶 Galleria ~9–19m (ask block)","walkShort":"Galleria ~9–19m (ask block)","foodNote":"Approximate Vrbo pin: south Middle River Dr (matching Vrbo’s 4m George English Park / 12m Galleria) puts 10+ Galleria & Sunrise Blvd spots 9–12 min on foot (6m to Taormina’s); north public pin is 14–19 min on foot (3m drive); west bank puts CAO Bakery/Trader Joe’s/Pura Vida 4–10 min on foot. Ask host for exact cross-streets. 23 open Indian Uber Eats spots deliver."},
  "mango-key":{"beach":11,"beachLabel":"No canal · 11m beach (1–2m cart)","beachNote":"Landlocked Harbor Beach lot with zero open canal/lake (aerial #38); 8–9 min walk (678 m) to Pier Sixty-Six marina dining, 9–11 min walk (713–891 m) to Harbor Beach Marriott & Fort Lauderdale Beach (or 1–2 min by street-legal golf cart).","space":3056,"source":"Public property records (Redfin/Zillow/Realtor.com) list 3,056 ft² heated interior; Latitude Key’s Matterport 3D laser scan (PwTPgAQG6JK) measures 2,886 ft² net interior rooms (961 ft² great room, 3 BR downstairs + 2 BR upstairs) plus 3,265 ft² outdoor patio/pool/balcony.","foodNote":"8 mapped restaurants & cafés inside 10 min (Pier Sixty-Six: Calusso, Sotogrande, Pelican Landing, Garni Café at 8–9m; Harbor Beach Marriott: Sea Level, 3030 Ocean, Riva, Starbucks at 9–10m) plus 3 more at B Ocean (12m), SE 17th St/Publix (21m / 3m cart), Bombay DARBAR (6m drive), and 23 open Indian Uber Eats spots."},
  "victoria-park-luxe":{"beach":25,"beachLabel":"No canal · 15m Las Olas","beachNote":"Inland Victoria Park new build 0.28 mi from Hendrick Key (~14–15 min walk to Las Olas Blvd, ~5-min drive to Fort Lauderdale Beach). Zero canal/lake.","spaceNote":"Interior sq ft not published on Airbnb Luxe; 5 en-suite bedrooms + 5.5 baths.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m due to residential Victoria Park zoning; Las Olas Blvd dining (Bombay DARBAR, Luigi’s) starts ~0.83 mi (~14–15 min walk) south, and 23 Indian UE spots deliver."},
  "rio-vista-5king":{"beach":30,"beachLabel":"No canal · 1.1m Las Olas","beachNote":"Inland Tarpon River / Rio Vista home ~1.1 mi from Las Olas Blvd and ~3 mi drive to Fort Lauderdale Beach. Zero canal/lake.","space":4676,"source":"Airbnb listing specifies 4,676 ft².","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m; Wells Coffee, Pummarola and Bodega Taqueria sit ~11–14 min on foot across the river, and 23 Indian UE spots deliver."},
  "hollywood-modern-6br":{"beach":20,"beachLabel":"No canal · 5m drive","beachNote":"Inland single-story Hollywood Lakes villa ~1.22 mi (~5-min drive) to Hollywood Beach Broadwalk. Zero canal/lake.","spaceNote":"Interior sq ft not listed on Airbnb; single-story 6BR/4BA with 10-seat dining hall.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m; Hollywood Beach Broadwalk & Hollywood Blvd dining are ~5 min by car, and 20 Indian UE spots deliver."},
  "hollywood-beach-villa":{"beach":11,"beachLabel":"No canal · 10m Broadwalk","beachNote":"Inland Hollywood Lakes villa 0.53 mi (~10–12 min walk over the bridge) to Hollywood Beach Broadwalk & sand. Zero canal/lake.","spaceNote":"Interior sq ft not listed on Airbnb; 2-story 5BR/4BA + enclosed bonus room.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m by road due to the Hollywood Blvd bridge; 23 Broadwalk cafés & Margaritaville start ~0.53 mi (~10–12 min walk) east, and 20 Indian UE spots deliver."},
  "hollywood-lakes-8br":{"beach":13,"beachLabel":"No canal · 12m Broadwalk","beachNote":"Inland Hollywood Lakes 8BR estate 0.66 mi (~12–14 min walk over the bridge) to Hollywood Beach Broadwalk & sand. Zero canal/lake.","spaceNote":"Interior sq ft not listed on Airbnb; 8 bedrooms and 6 bathrooms.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m by road due to the bridge approach; Broadwalk restaurants start ~0.66 mi (~12–14 min walk) east, and 20 Indian UE spots deliver."},
  "lbts-pickleball-6br":{"beach":18,"beachLabel":"No canal · 4m drive","beachNote":"Inland Coral Ridge / Lauderdale-by-the-Sea home ~1.15 mi (~4-min drive) to LBTS beach pier, with 10 mapped OSM food stops inside 800 m. Zero canal/lake.","space":4000,"source":"Airbnb listing specifies 4,000 ft²."},
  "hollywood-playground-5br":{"beach":20,"beachLabel":"No canal · 5m drive","beachNote":"Inland single-story Hollywood Lakes North home ~1.27 mi (~5-min drive) to Hollywood Beach Broadwalk. Zero canal/lake.","spaceNote":"Interior sq ft not listed on Airbnb; single-story 5BR/3BA.","foodUnknown":true,"foodNote":"0 OSM stops inside 800 m; Hollywood Beach Broadwalk & Hollywood Blvd dining are ~5 min by car, and 20 Indian UE spots deliver."},
  "the-verdant-design":{"beach":30,"beachLabel":"No canal · 15–20m drive beach","beachNote":"Zero canal/lake in Miami Design District / Buena Vista: 23 mapped OSM food stops in 10 min (3 in 5 min); 10–15 min drive to Downtown NYE and 15–20 min drive to South Beach.","space":4500,"source":"Airbnb and Vrbo twin both specify 4,500 ft²."},
  "design-district-villa":{"beach":30,"beachLabel":"No canal · 15m drive beach","beachNote":"Zero canal/lake 1 block north of Miami Design District: 26 mapped OSM food stops in 10 min (4 in 5 min) plus supermarket 1 min away; 10 min drive to Downtown NYE & MIA, 15 min drive to South Beach.","spaceNote":"Interior sq ft not published on Vrbo; 2-story 5BR + sunlit upstairs daylight loft studio/office and 4 baths."},
  "ivory-rook-house":{"beach":30,"beachLabel":"No canal · 12–15m drive beach","beachNote":"Zero canal/lake in walkable Upper Buena Vista: 6 mapped OSM food stops in 10 min (incl. Boia De & Casa Vigil); 12–15 min drive to Miami Beach, Brickell NYE & MIA.","spaceNote":"Interior sq ft not published on Airbnb; 2-story gated Spanish villa with 5BR, 3 baths, office and 4-ft elevated heated pool."},
  "mimosa-manor":{"beach":25,"beachLabel":"No canal · 10m drive beach","beachNote":"Zero canal/lake in Edgewater between Design District, Midtown & Wynwood: 10 mapped OSM food stops in 10 min (Lagniappe, COTE, Old Greg’s); 10 min drive to South Beach & Downtown NYE.","spaceNote":"Interior sq ft not published on Airbnb; 3-story historic manor with 7 en-suite bedrooms and 7 full baths."},
  "hollywood-young-circle-6br":{"beach":18,"beachLabel":"No canal · 5m drive (18m walk) beach","beachNote":"Zero canal/lake and single-story 5 min walk from ArtsPark at Young Circle & Downtown Hollywood Blvd (3 mapped OSM food stops inside 800 m); 5–7 min drive (~18 min walk) to Hollywood Beach Broadwalk.","spaceNote":"Interior sq ft not published on Airbnb; single-story 6BR/4BA villa with screened pool cage and arcade game room."},
  "dune-allen-4kings":{"beach":0,"beachNote":"Direct access onto 64 ft of private beach with Gulf-front balconies on every bedroom.","space":3000,"source":"Airbnb listing specifies 3,000 ft².","foodUnknown":true,"foodNote":"No named stops mapped within 800 m on OSM. Vrbo twin lists Tom Thumb 6 min walk, Renaissance French 16 min, Stinky’s 17 min. Vue on 30a has closed."},
  "winston-224":{"beach":0,"beachNote":"Direct private beach access off the 1st-floor fire-pit patio with stairs to sand; 7 mapped Rosemary Beach dining stops within 785 m.","space":3409,"source":"Vrbo checkout preview lists 3,409 ft²."},
  "the-brookie":{"beach":0,"beachNote":"Direct wooden boardwalk to Miramar Beach sand; elevator and 4 food stops within 732 m across Scenic Gulf Drive.","space":2500,"source":"Vrbo checkout preview lists 2,500 ft²."},
  "dunes-101":{"beach":0,"beachNote":"1st-floor end condo with 38-ft Gulf balcony and shared boardwalk to Crystal Beach; 3 mapped food stops within 756 m.","space":2661,"source":"Vrbo checkout preview lists 2,661 ft²."},
  "sea-turtle-cottage":{"beach":0,"beachNote":"50 ft of direct private beach via private walkover; back porch sees the ocean above the dune while a bench at the top of the walkover views the beach.","space":2572,"source":"Vrbo checkout preview lists 2,572 ft² heated interior (listing notes 3,705 ft² including outdoor porches)."},
  "grand-pelican":{"beach":1,"beachNote":"Drone aerial confirms 2nd-row lot behind two oceanfront houses beside a beach-access cul-de-sac (~1 min walk, no major road crossing).","space":3800,"source":"Airbnb and Vrbo twin both list 3,800 ft²."},
  "quiet-tide":{"beach":0,"beachNote":"25 ft across a flat oceanfront lawn directly onto Ponte Vedra Beach with no road to cross.","space":3800,"source":"Airbnb and Vrbo twin both list 3,800 ft².","foodUnknown":true,"foodNote":"No named food stops mapped within 800 m on OSM. Outback Steakhouse is ~14 min walk; Uber Eats delivers from 7 open Indian spots (45–51 min)."},
  "astral-weeks":{"beach":0,"beachNote":"100 ft direct ocean frontage on the dune with private boardwalk steps and saltwater pool.","space":3484,"source":"Airbnb lists 3,484 ft²."},
  "turquoise-turtle":{"beach":1,"beachNote":"Sits one house off the oceanfront row on a quiet sand road (~70 steps to beach); two stacked villas linked by an enclosed Common Foyer.","spaceNote":"Interior floor area not listed on Airbnb or Vrbo. Request heated square footage for both villas combined."},
  "gritz-carlton":{"beach":0,"beachNote":"Private stairs lead from the house to the sand. Five places to eat are about 5–8 minutes away. Check the crossing on 30A with a stroller.","space":3300,"source":"Vrbo lists 3,300 ft²."},
  "five-oclock":{"beach":0,"beachNote":"The private raised walkover has steps. Check stroller access and the route across US 98 before relying on outlet shopping.","spaceNote":"Conflicting size estimates. Ask the manager for finished interior area excluding decks.","foodUnknown":true,"foodNote":"No verified cluster of cafés within ten minutes. The nine-minute Silver Sands shopping landmark does not establish a walk to a specific restaurant or a safe route across US 98."},
  "esmeralda":{"beach":0,"beachNote":"A shared wooden staircase crosses the dune. The sidewalk café and restaurant are a five-minute walk to the same address. Check crossings and visitor access.","space":3155,"source":"Five Star Gulf Rentals lists 3,155 ft² for Esmeralda."},
  "dunes-205":{"beach":0,"beachNote":"From the condo, take the common route out to the pool and gated boardwalk. Confirm elevator and beach stairs. Both Camille’s venues are roughly five minutes away.","space":2661,"source":"Destin Vacation lists 2,661 ft² for unit 205."},
  "sea-winds-9":{"beach":0,"beachNote":"Beach steps and a sandy path lead over the dune. The coffee shop and Pascalli are across Scenic Gulf Drive. Check sidewalks and crossings.","space":2500,"source":"Expedia estimates 2,500 ft². Verify that this excludes the decks.","estimated":true},
  "sunchase-1":{"beach":0,"beachNote":"The lower deck opens to a sandy path. Coffee and Pascalli require crossing Scenic Gulf Drive. Check stroller access and the crossing.","space":1900,"source":"Expedia estimates 1,900 ft². Verify that this excludes the balconies.","estimated":true},
  "blue-mountain":{"beach":0,"beachNote":"Private stairs lead straight down to the beach. The bakery is near the ten-minute limit. Check sidewalks and crossings on 30A.","spaceNote":"The listing’s 1,200 ft² is the deck. Ask for interior floor area."},
  "beachside-paradise":{"beach":0,"beachNote":"Use the beach walkover. Ask about steps and a stroller route. No substantiated food walk within ten minutes.","spaceNote":"No reliable interior figure. Ask 360 Blue for a plan excluding outdoor space.","foodUnknown":true,"foodNote":"No verified food walk within ten minutes. The pool terrace adds amenities, but there is little evidence of a busy beach here."},
  'double-jack':{space:3399,source:'Southern Holiday Homes lists 3,399 ft².',beach:0,beachNote:'Wooden walkway with beach steps.',foodUnknown:true,foodNote:'No named stops verified inside the ten-minute sample. Expedia puts Fonville Press at 16 minutes.'},
  'whale-rested':{space:2515,estimated:true,source:'Expedia lists 2,515 ft² for Whale Rested in the Delos row. Confirm the figure excludes decks.',beach:0,beachNote:'Living room one level up, wooden stairs from the lower terrace to sand.'},
  stargazer:{space:2500,estimated:true,source:'Expedia lists 2,500 ft² for the five-bedroom Stargazer at Delos. Verify interior area.',beach:0,beachNote:'A furnished balcony overlooks a lower splash pool and steps to the Gulf.'},
  'little-house':{space:2230,estimated:true,source:'Booking.com lists 2,230 ft² for the matching RealJoy layout. Confirm the specific unit and interior size.',beach:0,beachNote:'Beach stairs and a sandy dune path.'},
  'rendon-house':{spaceNote:'Interior area unknown. Ask for a floor plan excluding the lawn and gym if it is separate.',beach:0,beachNote:'Host shows a private walkover. Vrbo lists three minutes to the beach landmark.'},
  'flagler-patio':{spaceNote:'Interior area unknown. Request the heated floor area including the bonus room.',beach:0,beachNote:'Grass and dunes can obscure the beach from the patio.'},
  'ocean-vistas-502':{space:3000,source:'Vrbo lists 3,000 ft² indoors, excluding the 500 ft² balcony.',beach:0,beachNote:'The building fronts the beach. Getting to sand takes an elevator ride and a walk through shared grounds.'},
  'happy-ours':{space:3800,estimated:true,source:'The manager estimates 3,800 ft² in the listing Q&A.',beach:0,beachNote:'Direct path across the dunes with steps.'},
  bungalow:{space:1249,estimated:true,source:'Likely 1,249 sq ft for the combined duplex, matching the manager’s property number and the local duplex record. Verify with the host.',beach:3},
  'surfside-house':{space:1440,source:'Travelocity lists 1,440 sq ft for this house.',beach:1},
  bw6:{space:2814,estimated:true,source:'Property records show 2,814 sq ft. Vrbo reports 2,992 and Google Travel advertises 3,000. The original planner used 2,901. Ranked using the lower estimate.',beach:2},
  'villa-del-sol':{space:2925,source:'SkyRun lists 2,925 sq ft.',beach:1},
  'southern-exposure':{beach:2,spaceNote:'Interior size is unconfirmed. Ask the manager for heated square footage.'},
  'summer-house':{spaceNote:'Interior size is unconfirmed. Request a verified floor plan.',beach:12,beachLabel:'2–12 min',beachNote:'Host 2 min, alternate listing 5 min, Vrbo results 12 min. Ranked at 12 until the route is confirmed.'},
  lyfe4111:{space:2400,estimated:true,source:'Estimated at 1,200 sq ft per apartment in the original guide.',beach:0},
  roami250:{space:2008,estimated:true,source:'Estimated from corresponding Expedia room types at 1,110 and 898 sq ft. Actual unit assignments may differ.',beach:4},
  sole_pair:{space:1910,estimated:true,source:'Two 908–1,005 sq ft suites. Approximate combined midpoint.',beach:0},
  alexander:{space:1920,source:'Property records for 1415 and 1515 list 960 sq ft each.',beach:0},
  w:{space:2926,source:'Host figures for the original units 709 and 602.',beach:3},
  vrbo1939329:{beach:2}
}
const dollars=n=>'$'+Math.round(n).toLocaleString('en-US')
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const join=l=>l.join('')
const level=(n,joined=false)=>joined?3:n==null?null:n===1?4:n===2?2:n===3?1:0
const together=['Separate rooms','3 units','2 units','2 joined','One home']
const marker=row=>row.values[2]===4?'home':row.values[2]===3?'joined':row.values[2]===0?'rooms':'units'
const palette=['#096960','#af5e0b','#1e6ba6','#9052b5','#ac4363','#457239','#4a509a','#965912','#19768d','#a14820','#4a7772','#a85185']
export function measuredStay(s,i){
  const d=dimensions[s.id]||{}
  const food=d.foodUnknown?null:s.local.food.length
  return {...mapRow(s),date:s.date,values:[s.price,d.space??null,level(s.units,s.joined),food,d.beach??null],
    kind:label(s),priceSource:source(s),picked:topPick(s),nights:s.nights,total:s.price,uncertain:!s.taxIncluded,notes:d,rooms:s.rooms,delivery:s.delivery||null,color:palette[i%palette.length],
    img:s.pics.find(p=>p.id===s.hero[0])?.thumb,href:'#stay/'+s.id,foodCheck:s.foodCheck,foodScore:s.scores?.[2]}
}
export function liveRows(stays){
  return shortlist(stays,'all','rankings').map(measuredStay)
}
// Change only the price axis. Other measures and the selected map pin stay visible.
export function priceRows(rows,basis){
  return rows.map(r=>{
    const nightly=basis==='nightly'
    const comparable=!r.uncertain&&r.nights>0&&(nightly||r.nights===Number(basis))
    const price=comparable?(nightly?r.total/r.nights:r.total):null
    return {...r,nightly,basis,values:[price,...r.values.slice(1)]}
  })
}
export function baselineRows(site){
  return site.options.map(s=>{
    const q=(s.type==='hotel' ? s.quotes.find(o=>o.key==='five'):null) || s.quotes[0]
    const units=q?.units??s.together?.units??null
    const b=s.beach,minutes=b?.cat==='sand'?0:b?.cat==='drive'?Infinity:b?.mins??b?.walkEquiv??null
    return {id:s.id,name:s.short,town:s.area,origin:[s.lat,s.lng],date:'Original snapshot',rooms:s.together?.label||s.typeLabel,
      values:[s.available?q?.cmp??q?.total??null:null,q?.sqft??null,s.together?.label==='Separate hotel rooms'&&units==null?0:level(units,s.id==='hyde'),s.food?.n10??null,minutes],
      uncertain:true,notes:{estimated:/estimat/i.test(s.sqftStatus||''),source:s.sqftStatus},
      kind:s.liveLabel||'Earlier snapshot',color:({house:'#096960',condo:'#7052a4',hotel:'#687479'})[s.type]||'#b65912',
      img:s.photos[0]?.thumb?'../'+s.photos[0].thumb:null,href:s.links?.find(l=>/^https?:/.test(l.url))?.url||'../'}
  })
}
export function place(rows,row,i){
  const v=row.values[i]
  if(i===0&&row.total!=null&&row.uncertain)return null
  const known=rows.filter(r=>r.values[i]!=null&&(i!==0||row.total==null||(!r.uncertain&&(row.nightly||r.nights===row.nights))))
  if(i===0&&row.total!=null&&known.length<2)return null
  if(v==null)return null
  const rank=1+known.filter(r=>measures[i].dir>0?r.values[i]<v:r.values[i]>v).length
  const tie=known.filter(r=>r.values[i]===v).length>1
  return {rank,tie,n:known.length}
}
function value(row,i,short=false){
  const v=row.values[i]
  if(i===0&&v==null&&row.total!=null)return dollars(row.total)+' · '+row.nights+' nt'
  if(i===3&&v==null&&row.notes?.foodLabel)return row.notes.foodLabel
  if(v==null)return 'Unknown'
  if(i===0)return (row.uncertain?'~':'')+dollars(v)+(row.nightly?'/nt':'')
  if(i===1)return (row.notes.estimated?'~':'')+v.toLocaleString('en-US')+(short?'':' ft²')
  if(i===2)return together[v]
  if(i===3)return String(v)+(short?'':row.id==='alexander'&&row.local?' on site':' places')
  return row.notes.beachLabel||(v===0?'On the sand':v===Infinity?'Drive':v+' min')
}
export function meaning(r,i){
  const v=r.values[i],amount=value(r,i)
  if(i===0&&r.total!=null){
    const full=dollars(r.total)+' for the group · '+r.date+' · '+(r.nights||'?')+' nights. '
    return (r.nightly&&v!=null?dollars(v)+' per night for the group. ':'')+full+r.kind+'. '+(r.uncertain?'Estimate. Check taxes and fees.':'Includes tax.')+(v==null?' Excluded from this price comparison.':'')
  }
  if(v==null&&i===3&&r.notes?.foodUnknown)return r.notes.foodNote+(r.delivery?' '+deliveryPlain(r.delivery):'')
  if(v==null)return measures[i].name+' is unknown and excluded from the ranking.'
  if(i===0)return amount+' for the entire group · '+r.date+'. '+(r.uncertain?'Estimate. Taxes or fees may be extra.':'Includes tax. Refundable deposits are separate.')
  if(i===1)return amount+' of interior space'+(r.values[2]===4?'':' across the group’s units')+'.'+(r.notes.estimated?' Estimated.':'')
  if(i===2)return ['Separate hotel rooms. No shared living room confirmed.','Three separate units for the group.','Two separate units. Connecting doors are unconfirmed.','Two adjoining units with an internal connection.','One home with a shared living space for the whole family.'][v]
  if(i===3&&r.foodCheck)return v+' mapped stops within ten minutes. Food fit '+r.foodScore+'/10 includes '+r.foodCheck.indianMiles.length+' Indian delivery options with vegetarian mains at the pin. Confirm the exact address.'
  if(i===3){
    const base=r.id==='alexander'&&r.local?v+' on-site food and coffee options. Off-site coverage is incomplete.':v+' restaurants, cafés and other food stops mapped within a 10-minute walk.'
    return base+(r.delivery?' '+deliveryPlain(r.delivery):'')
  }
  if(i===4&&r.notes?.beachLabel&&r.notes?.beachNote)return r.notes.beachNote
  return v===0?'Direct beach access from the property.':v===Infinity?'A drive to the beach is required.':amount+' on foot to the sand, approximately.'
}
function rank(rows,row,i,compact=false){
  const p=place(rows,row,i)
  if(!p)return 'Unranked'
  return (p.tie?(compact?'T':'Tied '):'')+'#'+p.rank+(compact?'':' of '+p.n)
}
function familyRanks(rows,id){
  const row=rows.find(r=>r.id===id)
  if(!row)return ''
  return `<div class="rank-strip">${join(measures.map((m,i)=>{
    const p=place(rows,row,i)
    const fh=i===3&&(row.delivery||row.foodCheck)?` data-food-hint="${row.id}"`:''
    const sub=i===3&&row.delivery?`<i class="deliv-sub ${deliveryTier(row.delivery)}">${deliveryShort(row.delivery)}</i>`:i===3&&row.foodCheck?`<i class="deliv-sub">${row.foodCheck.indianMiles.length} Indian · DoorDash</i>`:''
    return `<button type="button" class="measured" data-hint="${text(meaning(row,i))}"${fh} aria-label="${text(m.name+' · '+meaning(row,i)+' · '+rank(rows,row,i))}"><span><small>${m.name}</small><b class="${p?.rank===1?'winner':''}">${p?rank(rows,row,i,true):'—'}</b><em>${value(row,i,true)}${i===1&&p?' ft²':''}</em>${sub}</span></button>`
  }))}</div>`
}
export function overview(stays,id,detail=false){
  const rows=liveRows(stays),row=rows.find(r=>r.id===id)
  if(!row){
    const stay=stays.find(s=>s.id===id)
    if(!stay||stay.status)return ''
    const r=measuredStay(stay,0)
    return `<section class="at-a-glance"><div><b>${pending(stay)?'Awaiting review':'Separate units'}</b><button type="button" class="map-jump" data-locate="${id}">Map ↗</button></div>
      <div class="rank-strip">${join(measures.map((m,i)=>{
        const fh=i===3&&r.delivery?` data-food-hint="${r.id}"`:''
        const sub=i===3&&r.delivery?`<i class="deliv-sub ${deliveryTier(r.delivery)}">${deliveryShort(r.delivery)}</i>`:
          i===3&&r.foodCheck&&pending(stay)?`<i class="deliv-sub">${r.foodCheck.indianMiles.length} Indian · DoorDash</i>`:''
        return `<button class="measured" type="button" data-hint="${text(meaning(r,i))}"${fh} aria-label="${text(m.name+' · '+meaning(r,i))}"><span><small>${m.name}</small><em>${value(r,i,true)}${i===1&&r.values[i]!=null?' ft²':''}</em>${sub}</span></button>`
      }))}</div>
      ${detail?`<p class="fine">${text(r.notes.source||r.notes.spaceNote||'')} ${text(r.notes.beachNote||'')} ${r.foodCheck&&pending(stay)?'Food counts cover ten minutes on foot. See the DoorDash menus below.':'Hover or tap Food &amp; deliv. for delivery lists.'} Excluded from the main rankings.</p>`:''}</section>`
  }
  return `<section class="at-a-glance"><div><b>How it ranks</b><button type="button" class="map-jump" data-locate="${id}">Map ↗</button><a href="#rankings/${id}">See all ${rows.length} stays →</a></div>${familyRanks(rows,id)}
  ${detail?`<p class="fine">${text(row.notes.source||row.notes.spaceNote||'Floor area is unconfirmed.')} ${text(row.notes.beachNote||'')} T denotes a tie. Price ranks use tax-inclusive totals for the same number of nights. Food ranks use 10-min walks; hover or tap Food &amp; deliv. for Indian and vegetarian delivery.</p>`:''}</section>`
}
function scale(rows,i,archive,narrow){
  const vals=rows.map(r=>r.values[i]).filter(Number.isFinite)
  const max=Math.max(...vals,1)
  const edge=(a,b)=>Math.max(0,Math.min(1,a/b))
  if(i===0){
    if(rows[0]?.nightly){
      const end=Math.max(1000,Math.ceil(max/1000)*1000), step=Math.ceil(end/(narrow?3000:5000))*1000
      const ticks=[[end,dollars(end)]]
      for(let n=end-step;n>0;n-=step)ticks.push([n,dollars(n)])
      ticks.push([0,'$0'])
      return {pos:v=>edge(end-v,end),ticks}
    }
    const top=Math.max(30000,Math.ceil(max/10000)*10000)
    const lo=Math.max(0, Math.min(5000,Math.floor(Math.min(...vals)/5000)*5000))
    const step=top>40000?Math.ceil(top/40000)*10000:narrow?10000:5000
    const ticks=[]
    for(let v=top;v>lo;v-=step)if(v-lo>=step*.65)ticks.push([v,'$'+v/1000+'k'])
    ticks.push([lo,'$'+lo/1000+'k'])
    return {pos:v=>edge(top-v,top-lo),ticks,band:25000}
  }
  if(i===1){
    const end=Math.ceil(max/1000)*1000,step=narrow?Math.max(1,Math.ceil(end/3000))*1000:Math.max(1,Math.ceil(end/6000))*1000
    const ticks=[]
    for(let v=0;v<=end;v+=step)ticks.push([v,v.toLocaleString('en-US')])
    return {pos:v=>edge(v,end),ticks}
  }
  if(i===2)return {pos:v=>v/4,ticks:(narrow?['Rooms','3 units','2 units','Joined','1 home']:together).map((s,k)=>[k,s])}
  if(i===3){
    const end=Math.max(10,Math.ceil(max/10)*10)
    const stops=end>100?[0,10,50,100,200,300]:end>40?[0,5,10,20,40,60]:[0,2,5,10,20,30,40]
    const ticks=stops.filter(n=>n<=end).map(v=>[v,String(v)])
    if(ticks.at(-1)[0]<end*.8)ticks.push([end,String(end)])
    return {pos:v=>edge(Math.sqrt(v),Math.sqrt(end)),ticks:narrow?ticks.filter((v,j)=>j%2===0||j===ticks.length-1):ticks}
  }
  const hi=archive?20:Math.max(5,Math.ceil(max/5)*5)
  const stops=[...new Set([hi,15,10,5,3,1,0])].filter(n=>n<=hi&&!(n===1&&hi>5)&&(!narrow||n===hi||n===0||n===5||n===10))
  return {pos:v=>v===Infinity?0:edge(hi-v,hi),ticks:stops.map(v=>[v,v===0?'On sand':v===20?'Drive':v+' min'])}
}
// Equal values and near-neighbors use extra lanes. Preserve their numeric x position.
export function pack(rows,i,scale,width,spacing){
  const marks=rows.filter(r=>r.values[i]!=null).map(row=>({row,x:scale.pos(row.values[i])*width})).sort((a,b)=>a.x-b.x)
  // For very dense tied marks, wrap into small stacks as in a dot plot.
  // Use the same value for ranks even when an exact tie needs several columns.
  const lanes=[]
  const identical=new Map()
  for(const m of marks){
    const t=m.x
    const count=identical.get(t)||0
    identical.set(t,count+1)
    if(spacing===17&&count>=6)m.x+=(t>width/2?-1:1)*Math.floor(count/6)*spacing
  }
  marks.sort((a,b)=>a.x-b.x)
  for(const m of marks){
    let lane=lanes.findIndex(x=>m.x-x>=spacing)
    if(lane===-1)lane=lanes.length
    lanes[lane]=m.x
    m.lane=lane
  }
  return {marks,lanes:lanes.length}
}
const symbol=(r)=>`<i class="symbol ${marker(r)}" style="--swatch:${r.color}"></i>`
export function showRankings(page,stays,site,selected,scope='all'){
  const choices={all:'All stays',picks:'Top picks',house:'One home',connected:'One booking',near:'Near Miami',gulf:'Gulf Coast',original:'Original '+site.options.length}
  if(!Object.hasOwn(choices,scope))scope='all'
  const archive=scope==='original'
  const all=liveRows(stays)
  let pin=selected
  let basis='6'
  const lengths=[...new Set(all.map(r=>r.nights).filter(Boolean))].sort((a,b)=>a-b)
  let order=2
  let rows=[],taxOnly=false,mainDates=false
  page.innerHTML=`<section class="rank-head"><h1>How the stays rank</h1>
    <p>Farther right is better. Hover to trace a stay across all five rows. Click or tap to pin it.</p>
    <div class="rank-controls"><div class="filters">${join(Object.entries(choices).map(([key,label])=>`<button data-group="${key}" aria-pressed="${scope===key}">${label}</button>`))}</div>
    ${archive?'':`<div class="checks"><label>Price <select id="price-basis" aria-label="Price comparison">${join(lengths.map(n=>`<option value="${n}" ${n===6?'selected':''}>${n} nights</option>`))}<option value="nightly">Per night · all stays</option></select></label><label><input type="checkbox" id="mainDate"> Dec 26 – Jan 1</label><label><input type="checkbox" id="taxOnly"> Tax included only</label></div>`}</div>
    </section><div class="rank-surface"><div id="picked"></div><div class="chart-and-map"><div id="tracks"></div><aside class="location" id="rank-location" aria-label="Highlighted stay map"></aside></div><div id="chart-notes"></div>
    <div class="line"><h2>${archive?'Original planner':'All five at a glance'}</h2><small>Select a column to rank by it. T = tied.</small></div><div id="standings"></div></div>`
  const tracks=page.querySelector('#tracks'), picked=page.querySelector('#picked'), table=page.querySelector('#standings')
  const map=locator(page.querySelector('#rank-location'))
  const current=()=>rows.find(r=>r.id===pin)||rows[0]
  const href=id=>'#rankings/'+id+'/'+scope
  function draw(){
    const narrow=window.innerWidth<=728
    const width=Math.max(120,tracks.clientWidth-(narrow?36:252))
    const compact=!narrow&&window.innerHeight<=925
    const space=archive?17:narrow?27:compact?20:23
    tracks.classList.toggle('archive',archive)
    tracks.innerHTML=join(measures.map((m,i)=>{
      const help=!archive&&i===0?(basis==='nightly'?'Group · USD per night':basis+' nights · tax included'):m.help
      const transform=scale(rows,i,archive,narrow)
      const {marks,lanes}=pack(rows,i,transform,width,space)
      const h=Math.max(narrow?44:compact?36:50,lanes*space+4)
      const missing=rows.length-marks.length
      const budget=i===0&&transform.band!=null?`<span class="target" style="left:${transform.pos(transform.band)*100}%"></span>`:''
      const buttons=join(marks.map(({row,x,lane})=>`<button type="button" data-point="${row.id}"${i===3&&(row.delivery||row.foodCheck)?` data-food-hint="${row.id}"`:''} style="left:${100*x/width}%;top:${(h-(lanes-1)*space)/2+lane*space}px;--dot:${row.color}" aria-label="${text(row.name)} · ${m.name} · ${text(meaning(row,i))} · ${rank(rows,row,i)}">${symbol(row)}</button>`))
      return `<div class="track"><div class="track-label"><div><b>${m.name}</b><small>${help}${missing?' · '+missing+(i===0&&!archive?' outside price group':' unknown'):''}</small></div><output></output></div>
        <div class="plot" style="height:${h}px">${budget}${buttons}${join(transform.ticks.map(([v,l])=>{
          const x=transform.pos(v)
          return `<span class="tick" style="left:${x*100}%"><small style="transform:translateX(-${x<.04?0:x>.96?100:50}%)">${l}</small></span>`
        }))}</div></div>`
    }))
    tracks.insertAdjacentHTML('beforeend','<div aria-hidden="true" class="trace-layer"></div>')
    highlight(current())
  }
  function highlight(r){
    if(!r)return
    for(const b of page.querySelectorAll('[data-point]')){
      b.classList.toggle('chosen-dot',b.dataset.point===r.id)
      b.setAttribute('aria-pressed',b.dataset.point===pin)
    }
    tracks.querySelectorAll('output').forEach((o,i)=>{
      o.innerHTML=`<strong>${value(r,i)}</strong><small>${rank(rows,r,i)}${i===3&&r.delivery?' · '+deliveryShort(r.delivery):i===3&&r.foodCheck?' · '+r.foodCheck.indianMiles.length+' Indian (DoorDash)':''}</small>`
    })
    map.show(r)
    tracks.querySelectorAll('.track-label').forEach((node,i)=>{
      node.dataset.hint=meaning(r,i)
      if(i===3&&(r.delivery||r.foodCheck))node.dataset.foodHint=r.id
      else delete node.dataset.foodHint
    })
    if(picked.dataset.id!==r.id||!picked.firstChild){
      picked.dataset.id=r.id
      picked.innerHTML=`${r.img?`<img alt="" src="${text(r.img)}">`:''}<div><h3>${symbol(r)} ${text(r.name)}</h3>
        <small>${text([r.town,r.date,r.kind].filter(Boolean).join(' · '))}</small><small class="hover-description"></small></div>
        <button type="button" class="map-jump picked-map">Map ↗</button><a class="text" href="${text(r.href)}" ${archive?'target="_blank" rel="noreferrer"':''}>${archive?'Source ↗':'Explore stay →'}</a>`
    }
    picked.querySelector('.hover-description').textContent=''
    picked.querySelector('.picked-map').onclick=()=>page.querySelector('.loc-expand').click()
    trace(tracks)
    page.querySelectorAll('#standings tr[data-row]').forEach(t=>t.classList.toggle('current-row',t.dataset.row===r.id))
  }
  function standings(){
    const sorted=[...rows].sort((a,b)=>(place(rows,a,order)?.rank??999)-(place(rows,b,order)?.rank??999)||b.values[2]-a.values[2]||a.name.localeCompare(b.name))
    table.innerHTML=`<table><thead><tr><th>${rows.length} stays</th>${join(measures.map((m,i)=>`<th><button data-order="${i}" aria-pressed="${order===i}">${m.name} ${order===i?'↓':'↕'}</button></th>`))}</tr></thead>
    <tbody>${join(sorted.map(r=>`<tr data-row="${r.id}"><th><button data-pick="${r.id}">${symbol(r)} ${text(r.name)}</button><small>${text(r.town||'')} · ${text(r.date)}</small>${r.priceSource?`<small>${text(r.kind)}</small>`:''}</th>
      ${join(measures.map((m,i)=>`<td class="${place(rows,r,i)?.rank===1?'first':''}" data-hint="${text(meaning(r,i))}"${i===3&&r.delivery?` data-food-hint="${r.id}"`:''}>${value(r,i)}<small>${rank(rows,r,i)}${i===3&&r.delivery?` · <i class="deliv-inline ${deliveryTier(r.delivery)}">${deliveryShort(r.delivery)}</i>`:''}</small></td>`))}
    </tr>`))}</tbody></table>`
  }
  function populate(){
    rows=archive?baselineRows(site):priceRows(all,basis).filter(r=>(scope==='all'||scope==='picks'&&r.picked||scope==='house'&&r.values[2]===4||scope==='connected'&&r.values[2]>=3||scope==='near'&&!r.gulf||scope==='gulf'&&r.gulf)&&(!taxOnly||!r.uncertain)&&(!mainDates||r.date==='Dec 26 – Jan 1'))
    picked.innerHTML=''
    if(!rows.length){tracks.innerHTML='';table.innerHTML='';picked.innerHTML='<p>No stays match both filters. Try including estimated rates.</p>';return}
    pin=current().id
    if(selected&&selected!==pin)history.replaceState(null,'',href(pin))
    standings();draw()
    page.querySelector('#chart-notes').innerHTML=`<div class="key"><span><i class="symbol home"></i>One home</span><span><i class="symbol units"></i>Multiple units</span><span><i class="symbol joined"></i>Joined</span>${archive?'<span><i class="symbol rooms"></i>Rooms</span>':''}<span>~ Estimate</span><span>T = tied</span></div>
    <p class="fine">${archive?'Earlier planner snapshot. These price and food records use their original sources and may refer to different dates, rooms or availability.':'Price ranks compare tax-inclusive quotes of the selected length for all ten. Choose per night to compare different lengths. Single quotes have no price rank. Shading marks totals at or below $25k. Food counts are samples. Walk ranges use the longer time.'} Unreported values are excluded from that row. Space combines both units for pairs. A dotted line skips an unknown value.</p>`
  }
  function select(id){
    pin=selected=id
    history.replaceState(null,'',href(id))
    highlight(current())
  }
  for(const b of page.querySelectorAll('[data-group]'))b.onclick=()=>{
    const group=b.dataset.group
    const desired=group==='original'?(site.options.find(o=>o.id===pin)?.id||site.options[0].id):all.find(r=>r.id===pin)?.id||all[0].id
    if(group!==scope)location.hash='#rankings/'+desired+'/'+group
  }
  if(!archive){
    page.querySelector('#price-basis').onchange=e=>{
      basis=e.target.value
      if(!['6','nightly'].includes(basis))page.querySelector('#mainDate').checked=mainDates=false
      populate()
    }
    page.querySelector('#taxOnly').onchange=e=>{taxOnly=e.target.checked;populate()}
    page.querySelector('#mainDate').onchange=e=>{
      mainDates=e.target.checked
      if(mainDates&&basis!=='nightly')page.querySelector('#price-basis').value=basis='6'
      populate()
    }
  }
  const preview=e=>{
    const id=e.target.closest('[data-point]')?.dataset.point
    if(id){
      const r=rows.find(r=>r.id===id)
      highlight(r)
      const index=[...tracks.querySelectorAll('.track')].indexOf(e.target.closest('.track'))
      if(index>=0){
        const note=picked.querySelector('.hover-description')
        note.textContent=index===0&&r.total!=null?dollars(r.total)+' total for '+r.nights+' nights'+(r.nightly?' · '+dollars(r.total/r.nights)+' per night':'')+(r.values[0]==null?' · outside this price group':''):index===3&&r.delivery?value(r,3)+' on foot · '+r.delivery.indian_total+' Indian deliver ('+r.delivery.breadth+')':meaning(r,index)
      }
    }
  }
  tracks.onpointerout=e=>{
    const dot=e.target.closest('[data-point]')
    if(dot&&!dot.contains(e.relatedTarget)&&!e.relatedTarget?.closest?.('[data-point]'))highlight(current())
  }
  tracks.onpointerover=preview
  tracks.onfocusin=preview
  tracks.onfocusout=()=>highlight(current())
  tracks.onkeydown=e=>{
    if(e.key==='Escape'){e.target.blur();highlight(current())}
  }
  tracks.onclick=e=>{const b=e.target.closest('[data-point]');if(b){select(b.dataset.point);preview(e)}}
  table.onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    if(b.dataset.pick){ select(b.dataset.pick);picked.scrollIntoView({block:'start'}) }
    if(b.dataset.order!=null){order=Number(b.dataset.order);standings();highlight(current())}
  }
  populate()
  let size=[tracks.clientWidth,window.innerWidth<=728,window.innerHeight<=925].join('/')
  const ro=new ResizeObserver(()=>{
    const next=[tracks.clientWidth,window.innerWidth<=728,window.innerHeight<=925].join('/')
    if(size!==next){size=next;if(rows.length)draw()}
    else trace(tracks)
  })
  ro.observe(tracks)
  ro.observe(page.querySelector('.rank-head'))
  window.addEventListener('hashchange',()=>ro.disconnect(),{once:true})
}
