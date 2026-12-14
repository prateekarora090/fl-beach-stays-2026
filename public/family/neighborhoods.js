// Dec 13, 2026. Venue and district links describe the destination.
// Walking estimates come from walks.json (80 m/min) or the named listing.
// "Lively" means a district or cluster worth strolling to, not a crowd prediction.
const sources={
  surfside:'https://www.townofsurfsidefl.gov/departments-services/visit-surfside/food-and-beverage',
  broadwalk:'https://www.hollywoodfl.org/Facilities/Facility/Details/Hollywood-Beach-amp-Broadwalk-109',
  stage:'https://www.hollywoodfl.org/Calendar.aspx?EID=11360',
  pine:'https://www.annamaria.com/news-and-blog/places-to-see-and-things-to-do-on-pine-avenue/',
  ginny:'https://www.ginnysandjanees.com/',
  curts:'https://www.captaincurts.com/captain-curts/faq/',
  hub:'https://thehubsiestakey.com/about-us/',
  village:'https://www.siestakeychamber.com/explore-the-key/our-villages/siesta-key-village/',
  milam:'https://milamsmarkets.com/location/sunny-isles-beach/',
  beachwalk:'https://www.miamiandbeaches.com/things-to-do/beaches/miami-beach-walk',
  galt:'https://galtoceanmarketing.com/eat/',
  a1a:'https://www.visitflorida.com/travel-ideas/articles/beach-highlights-fort-lauderdale/',
  shunk:'https://www.shunkgulley.com/',
  rosemary:'https://www.visitsouthwalton.com/blog/first-timers-guide-rosemary-beach/',
  pascalli:'https://www.visitsouthwalton.com/listing/pascalli-kitchen/',
  trail:'https://www.visitsouthwalton.com/listing/scenic-highway-98-trail/',
  camille:'https://www.camillesatcrystalbeach.com/location/camilles-at-crystal-beach/',
  winter:'https://whilein.app/guides/30a-winter-open-seasonal-closed/',
  vue:'https://www.santarosaclub.com/files/Vue%20on%2030a%20Closure%20Notice%20-%20September%202026.pdf',
  redfish:'https://www.visitsouthwalton.com/listing/red-fish-taco/',
  seagrove:'https://www.visitsouthwalton.com/blog/first-timers-guide-seagrove/',
  outlets:'https://www.visitsouthwalton.com/listing/silver-sands-premium-outlets/',
  pierpark:'https://www.visitpanamacitybeach.com/pier-park/',
  willy:'https://pwillys.com/dine/contact/',
  nsb:'https://www.visitnsbfl.com/keep-it-local',
  melbourne:'https://www.visitspacecoast.com/blog/space-coast-beach-guide/',
  jacksonville:'https://www.visitjacksonville.com/directory/jacksonville-beach-pier/',
  fonville:'https://www.visitsouthwalton.com/listing/fonville-press/',
  whale:'https://www.visitsouthwalton.com/listing/whales-tail-beach-bar-grill/',
  joes:'https://www.visitsouthwalton.com/listing/pompano-joes/',
  shores:'https://www.shoresresort.com/dining',
  daytona:'https://www.daytonabeach.com/things-to-do/districts/boardwalk-district/dining/',
  stewbys:'https://stewbys.com/contacts/',
  sandbar:'https://www.visitpanamacitybeach.com/listings/sandbar-seafood-%26-deli/397/',
  clearwater:'https://www.visitstpeteclearwater.com/communities/clearwater-beach',
  treasure:'https://www.visitstpeteclearwater.com/communities/treasure-island',
  seaside:'https://www.visitsouthwalton.com/neighborhoods/seaside/',
  lasolas:'https://lasolasboulevard.com/dining/',
  designDistrict:'https://www.miamidesigndistrict.com/dine/',
  youngCircle:'https://www.hollywoodfl.org/Facilities/Facility/Details/ArtsPark-at-Young-Circle-104'
}
const spot=(label,source,note,lively=false,drive)=>({label,url:sources[source],note,lively,drive})
export const neighborhoods={
  bw6:spot('Broadwalk cafés','broadwalk','About 2 min to the Broadwalk and 3 to Taco Beach Shack. Follow the beachfront promenade north for restaurants and the bandshell.',true,'~35 min'),
  'surfside-house':spot('Broadwalk music','stage','One minute to the promenade and about 2 to Nick’s. The Johnson Street stage puts concerts close by. Ask how much noise reaches the bedrooms.',true,'~35 min'),
  'villa-del-sol':spot('Pine Avenue cafés','pine','Walk to pastries in about 3 min and browse Pine Avenue. The balcony looks across Sandbar’s parking lot, so the activity is down the street.',true),
  'happy-ours':spot('Café stroll','ginny','A private dune path at home, with breakfast and local art at Ginny’s & Jane E’s about 3 min away. Keep going for Pine Avenue shops.',true),
  bungalow:spot('South Village','curts','Toasted Mango is about 3 min away and Sniki Tiki has live music about 5 min away. The main Siesta Key Village is farther north.',true),
  'southern-exposure':spot('Village nightlife','village','About 5 min to Siesta Key Village for Ocean Boulevard shops, patios and the Oyster Bar. Check the beach route separately.',true),
  'summer-house':spot('Village nightlife','hub','Allow about 8 min to The Hub for live music or Bean for coffee. The restaurant walk is clearer than the route to sand.',true),
  lyfe4111:spot('Resort strip','broadwalk','Terrazas is on site and Patagonia is about 5 min away. Plan a ride north for the Broadwalk’s restaurants and music.',false,'~30 min'),
  roami250:spot('South Beach cafés','beachwalk','The Local House is about 2 min away. Cross Ocean Drive for the Beachwalk and stroll south toward South Pointe Park.',true,'~15 min'),
  sole_pair:spot('Busy Collins Ave','milam','Wolsen Caffè is about 6 min away and Milam’s sells groceries. Many errands mean crossing busy Collins with the stroller.',true,'~30 min'),
  alexander:spot('Resort & path','beachwalk','The Beachwalk is good for a stroll. Both counted stops are inside the hotel. Plan a ride for the South Beach restaurant scene.',false,'~20 min'),
  w:spot('Beach promenade','a1a','Village Café is about 5 min away. Cross A1A for the oceanfront promenade. The original apartments had blocked nights.',true,'~45 min'),
  vrbo1939329:spot('Galt Mile dining','galt','Pan’e Dolci and several restaurants are about 7–9 min away near Oakland Park Boulevard. Verify the A1A crossing and exact entrance.',false,'~50 min'),

  'gritz-carlton':spot('Gulf Place cafés & music','shunk','Watch the beach from the raised dining porch. Walk 6 min for coffee or 7 for live music at Shunk Gulley. Check the 30A crossing.',true),
  'great-expectations':spot('Gulf Place cafés & music','shunk','The same five Gulf Place stops as Gritz. Allow 4 min to Amor Cafe and 5 to Shunk Gulley for music. Check the crossing on 30A.',true),
  'winston-224':spot('Rosemary shops','rosemary','The beach steps start at the patio. Allow 9–10 min for Rosemary’s cafés, shops and dinner at La Crema. Check the return after dark.',true),
  'blue-mountain':spot('Music & bakery','redfish','A small cluster by 30A. Walk about 8 min to Red Fish Taco for music and ice cream nearby, or 10 to the bakery. Check crossings.',true),
  'double-jack':spot('Longer café walk','fonville','Private beach steps and a quieter stretch. Allow about 16 min to Fonville Press. The closer Alys Beach map marker is not the café.'),
  'dune-allen-4kings':spot('Quiet beach','vue','Private sand and a bike trail. Vue has closed. The listing puts Stinky’s about 17 min away. Plan a ride to Gulf Place for more choice.'),
  'sea-turtle-cottage':spot('Gated beach lane','seagrove','Mi Casita is about 8 min away. The listing names more cafés on 30A, but check crossings. The dune hides beachgoers from the porch.'),
  'five-oclock':spot('Food walk unclear','outlets','Private shoreline. No café route confirmed within 10 min. Plan to drive to Silver Sands rather than count on crossing US 98 on foot.'),
  'beachside-paradise':spot('Food walk unclear','outlets','The house faces a quieter stretch of Gulf Pines. No meal walk confirmed within 10 min. Treat Silver Sands shops and dining as a drive.'),
  'esmeralda':spot('One café stop','camille','Both listings are Camille’s, about 5 min away. Breakfast, dinner and some live music share one address. The dune screens the terrace.'),
  'dunes-205':spot('One café stop','camille','A low balcony overlooks beach activity. The two food stops are one destination, Camille’s, about 5 min away for breakfast or music.'),
  'dunes-101':spot('One café stop','camille','Same building as 205. Camille’s café and restaurant are about 5 min away. The extra map pin here is weak evidence of more variety.'),
  'whale-rested':spot('Beach cafés','joes','The porch faces sand. Coffee takes about 6 min across Scenic Gulf Drive and Pompano Joe’s about 7. A few destinations along the road.'),
  stargazer:spot('Beach cafés','trail','About 5 min to coffee and 8 to Pompano Joe’s. The coastal path is good for a stroll. Check the crossing on Scenic Gulf Drive.'),
  'little-house':spot('Beach cafés','whale','Coffee is just across Scenic Gulf Drive, about 2 min. Walk about 9 min along the shore road to Whale’s Tail for a beach bar.'),
  'the-brookie':spot('Beach cafés','trail','Coffee in about 3 min across Scenic Gulf Drive. Pompano Joe’s and Whale’s Tail are each about 10 min in opposite directions.'),
  'sea-winds-9':spot('Beach bar nearby','whale','Watch umbrellas from the deck. Whale’s Tail is about 5 min away. For coffee and Pascalli, cross Scenic Gulf Drive.'),
  'sunchase-1':spot('Beach bar nearby','whale','About 4 min to Whale’s Tail on the beach or across Scenic Gulf Drive for coffee and Pascalli. A small cluster along the road.'),

  'rendon-house':spot('Resort dining','shores','See beachgoers from the patio. Two of three stops share The Shores resort, about 5 min away. Check visitor access. Drive north for the Boardwalk.'),
  'ocean-vistas-502':spot('Two local stops','daytona','About 5 min to Venn Bar or 7 to Daytona Diner. The pier and Boardwalk restaurants are a separate outing farther north.'),
  'flagler-patio':spot('Near Flagler Ave','nsb','Coffee and seafood in about 7–8 min. Vrbo puts Flagler Avenue Park about 12 min away, at the end of a lively shopping street.'),
  'turquoise-turtle':spot('Local cafés','nsb','Boston’s Fish House in about 7 min and coffee in 10. The shops and restaurants on Flagler Avenue are farther north.'),
  'grand-pelican':spot('Longer outing','jacksonville','About 10 min to Metro Diner from this second-row house. The Jacksonville Beach pier and central restaurants are a separate outing.'),
  'quiet-tide':spot('Quiet shoreline','jacksonville','The lawn faces a dune. No confirmed meal within 10 min on foot. Plan a bike ride or drive to the Jacksonville Beach pier.'),
  'astral-weeks':spot('Small town center','melbourne','About 9 min to the mapped café by Ocean Avenue. Expect a residential beach with a small center. Check the 30-day rental rule first.'),
  'reel-lucky':spot('One beach bar','willy','About 9 min to Pineapple Willy’s, which lists a Dec 26 reopening. No second meal walk confirmed. Drive west for Pier Park.'),
  'french-kiss':spot('Beach bar nearby','willy','About 8 min to Pineapple Willy’s and 10 to Waffle House. The beach bar lists a Dec 26 reopening. Pier Park is a drive west.'),
  'burnt-bottom':spot('Beach bar nearby','willy','About 7 min to Pineapple Willy’s, reopening Dec 26, and 10 to Waffle House. Plan a ride for Pier Park’s shops and nightlife.'),
  'perfect-view':spot('Pier Park shops','pierpark','Watch the pier from the covered table. Shops and restaurants start about 3 min away across Front Beach Road. Check stroller crossings.',true),
  'azure-201':spot('Busy dining strip','stewbys','About 3 min to Stewby’s and 5 to breakfast at Asiago’s. Several walks cross Santa Rosa Boulevard. The pier is farther east.',true),
  'pugsys-paradise':spot('Roadside dining','sandbar','Sandbar Seafood is about 5 min away. Several stops are fast food on Front Beach Road. The main Pier Park cluster is farther east.'),
  'kokomo-30a':spot('One music spot','winter','Allow 8 min to Local Catch for dinner and live music. Check the 30A crossing. Café Tango has closed and Goatfeathers lists a temporary closure.'),
  'le-fortune':spot('Beach cafés','pascalli','From the same row as The Brookie, cross Scenic Gulf Drive for coffee in 3 min or Pascalli in 6. Allow 10 min to Pompano Joe’s or Whale’s Tail.'),
  'el-dorado-clearwater':spot('North Clearwater Beach','clearwater','Cross the street for sand in 1–2 min. No food stops mapped within 10 min. Plan a ride south for Mandalay Avenue dining and sunset at Pier 60.'),
  'modern-oceana':spot('Treasure Island beachfront','treasure','Watch the beach from the shared deck. Subway is the only mapped stop within 10 min. Plan a separate outing north for the Beach Trail.'),
  'hollywood-broadwalk-pool':spot('Broadwalk & heated pool','broadwalk','Half a block (~1 min) to Hollywood Beach Broadwalk and 2–5 min to 8 cafés and bars including Taco Beach Shack and Taverna Opa. 20 local Indian Uber Eats spots.',true,'~35 min'),
  'toast-to-the-coast':spot('Rosemary border · Gulf front','rosemary','Direct wooden boardwalk onto white sand and private oceanfront pool. About 8–9 min to Shades and Donut Hole, and ~10–12 min on foot into Rosemary Beach Town Square.',true),
  'winston-at-rosemary':spot('Rosemary Town Square','rosemary','Bordering Rosemary Beach with 10 mapped restaurants inside 10 min (Shades 4 min, Restaurant Paradis 7 min, Amavida Coffee & La Crema 8 min). Allow 2–5 min on foot south to sand.',true),
  'white-haven-rosemary':spot('Rosemary Town Square','rosemary','Bordering Rosemary Beach inside Pinecrest with 10 mapped stops (Shades 3 min, Paradis 7 min, La Crema & Amavida 9 min). Aerial confirms an inland ~5 min walk to sand.',true),
  'feeling-good-seaside':spot('Seaside Town Center','seaside','Right on Seaside Ave with 23 Town Center cafés, food trucks and shops within 5 min (Black Bear Bread Co. 2 min, Great Southern Café 2 min). Flat ~3 min walk to Seaside’s private beach.',true),
  'selah-seaside':spot('Seaside Town Center','seaside','Steps off the amphitheater on E Ruskin St with 23 Town Center stops inside 5 min (Black Bear Bread Co. & Pickle’s 2–3 min) and a flat ~2 min walk down to Ruskin beach pavilion.',true),
  'seven-isles-8br':spot('Seven Isles · Las Olas','lasolas','Gated Seven Isles waterfront ~10 min walk to Fort Lauderdale Beach and ~10–12 min out the bridge to Las Olas Blvd dining (2 min Uber). 23 open Indian Uber Eats spots incl. Bombay DARBAR on Las Olas.',true,'~35 min'),
  'saltaire-key':spot('Coral Ridge canals','a1a','Secluded Coral Ridge waterfront canal (~8 min drive to Fort Lauderdale Beach and ~10 min to Las Olas Blvd). 23 open Indian Uber Eats spots deliver.',false,'~42 min'),
  'hollywood-north-lake-7br':spot('North Lake · Broadwalk','broadwalk','Waterfront dock on Hollywood’s North Lake, ~7–10 min walk over the bridge to Hollywood Beach Broadwalk restaurants and sand. 20 open Indian Uber Eats spots.',true,'~35 min'),
  'luna-seven-isles':spot('Seven Isles · Las Olas','lasolas','Closest Seven Isles waterfront home to Fort Lauderdale Beach (~8 min walk) with 3 mapped Las Olas Beach spots inside 800 m and 23 open Indian Uber Eats options.',true,'~35 min'),
  'all-glass-las-olas':spot('Seven Isles · Las Olas','lasolas','All-glass canal villa in Seven Isles ~12 min walk to Fort Lauderdale Beach and a 2-min Uber to Las Olas Blvd dining & nightlife. 23 open Indian Uber Eats spots.',true,'~35 min'),
  'surfside-cove':spot('Surfside · Harding Avenue','surfside','Quiet cove at the house. Walk about 26–28 minutes to cafés and restaurants on Harding Avenue or take a ride to Bal Harbour Shops. Plan extra travel time for New Year’s Eve.',false,'~28 min'),
  'middle-river-estate':spot('Middle River · East FLL','a1a','Central East Fort Lauderdale riverfront: ~9–19 min walk (3m drive) to The Galleria & Sunrise Blvd (10+ cafés/restaurants) and 4–14 min walk to George English Park depending on exact block (ask host for cross-streets); 4m drive to FLL Beach, Trader Joe’s & Whole Foods, 5m drive to Moksha Indian, 10m to Brightline FLL. 23 open Indian Uber Eats options.',false,'47m off-peak (Brightline ~40m)'),
  'mango-key':spot('Harbor Beach · No canal','lasolas','Landlocked upscale Harbor Beach pocket: 8–9 min walk to newly reopened Pier Sixty-Six marina dining (Calusso, Sotogrande, Pelican Landing, Garni Café), 9–11 min walk (1–2m golf cart) to FLL Beach & Marriott (Sea Level, 3030 Ocean, Riva, Starbucks), 12m to B Ocean, 6m drive to Bombay DARBAR & 10m to Brightline FLL. Zero canal; 23 Indian UE.',true,'43m off-peak (Brightline ~40m)'),
  'victoria-park-luxe':spot('Victoria Park · Las Olas','lasolas','Leafy Victoria Park just 0.28 mi from Hendrick Key and ~14–15 min walk to Las Olas Blvd & Bombay DARBAR. Zero canal/lake; 23 open Indian Uber Eats options.',true,'~38 min'),
  'rio-vista-5king':spot('Tarpon River · Las Olas','lasolas','Residential Tarpon River / Rio Vista ~1.1 mi from Las Olas Blvd with 8 nearby cafés/restaurants (~11–14 min walk) and 23 open Indian Uber Eats options. Zero canal/lake.',true,'~35 min'),
  'hollywood-modern-6br':spot('Hollywood Lakes · No canal','broadwalk','Quiet residential Hollywood Lakes ~1.2 mi (~5-min drive) to Hollywood Beach Broadwalk and ~25–30 min to Miami. Zero canal/lake; 20 open Indian Uber Eats options.',false,'~28 min'),
  'hollywood-beach-villa':spot('Hollywood Lakes · Broadwalk','broadwalk','Walkable Hollywood Lakes ~0.53 mi (~10–12 min walk) from Hollywood Beach Broadwalk, Margaritaville and 23 beachfront cafés. Zero canal/lake; 20 open Indian Uber Eats options.',true,'~30 min'),
  'hollywood-lakes-8br':spot('Hollywood Lakes · Broadwalk','broadwalk','Leafy Hollywood Lakes ~0.66 mi (~12–14 min walk) to Hollywood Beach Broadwalk and ~25–30 min to Miami. Zero canal/lake; 20 open Indian Uber Eats options.',true,'~30 min'),
  'lbts-pickleball-6br':spot('Lauderdale-by-the-Sea','a1a','Commercial Blvd / Lauderdale-by-the-Sea with 10 mapped OSM food stops inside 800 m and ~4-min drive to LBTS beach pier. Zero canal/lake; 23 open Indian Uber Eats options.',true,'~45 min'),
  'hollywood-playground-5br':spot('Hollywood Lakes North','broadwalk','Residential Hollywood Lakes North ~1.27 mi (~5-min drive) to Hollywood Beach Broadwalk and ~25–30 min to Miami. Zero canal/lake; 20 open Indian Uber Eats options.',false,'~28 min'),
  'the-verdant-design':spot('Miami Design District','designDistrict','Buena Vista / Miami Design District with 23 mapped OSM food stops in 10 min (Harry’s Pizzeria 4 min, ZZ’s Sushi 5 min, Swan & Michael’s Genuine 6 min, Pura Vida 7 min). 10–15 min drive to Brickell/Downtown NYE and ~15–20 min to South Beach. Zero canal; 20 Miami Indian UE.',true,'~10–12 min'),
  'design-district-villa':spot('Buena Vista · Design District','designDistrict','1 block north of Miami Design District with 26 mapped OSM food stops in 10 min (The District 4 min, L’Atelier & Le Jardinier 4 min, ZZ’s Sushi 5 min, MC Kitchen 5 min) plus supermarket & Walgreens 1 min away. 10 min drive to Downtown NYE & MIA, 15 min to South Beach. Zero canal; 20 Miami Indian UE.',true,'~10 min'),
  'ivory-rook-house':spot('Upper Buena Vista · Design District','designDistrict','Walkable Upper Buena Vista with 6 mapped OSM stops in 10 min (Casa Vigil 6 min, Shokudo 8 min, Palat 9 min, Michelin-starred Boia De 9 min) and Upper Buena Vista shops. 12–15 min drive to Miami Beach, Brickell NYE & MIA. Zero canal; 20 Miami Indian UE.',true,'~12 min'),
  'mimosa-manor':spot('Edgewater · Midtown / Design District','designDistrict','Historic Edgewater pocket tucked between Design District, Midtown & Wynwood with 10 mapped OSM stops in 10 min (Old Greg’s Pizza 7 min, Lagniappe wine garden 8 min, Sofia & COTE Miami 9 min). 10 min drive to South Beach & Downtown NYE. Zero canal; 20 Miami Indian UE.',true,'~10 min'),
  'hollywood-young-circle-6br':spot('Downtown Hollywood · Young Circle','youngCircle','Single-story pool villa 5 min walk from ArtsPark at Young Circle & Downtown Hollywood Blvd restaurants (3 OSM stops inside 800 m: Farmer’s Milk, Iron Sushi, Lemonica; 20+ more cafes just past Young Circle) and 5–7 min drive (~18m walk) to Hollywood Beach Broadwalk. Zero canal; 20 Indian UE.',true,'~30 min')
}

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
export function locationLine(s){
  const place=neighborhoods[s.id]
  if(!place)return 'Area check pending'
  return esc(place.label)+' · '+esc(s.drive||place.drive).replaceAll(' ','&nbsp;')+'&nbsp;to&nbsp;Miami'
}
export function neighborhoodNote(s){
  const place=neighborhoods[s.id]
  if(!place)return ''
  const origin=encodeURIComponent(s.local.origin.join(','))
  const route='https://www.google.com/maps/dir/?api=1&amp;origin='+origin+'&amp;destination=Downtown%20Miami%2C%20FL&amp;travelmode=driving'
  return `<div class="nearby-note"><strong>${esc(place.label)}</strong> · <a href="${route}" target="_blank" rel="noreferrer" title="Driving route from approximate pin. Allow extra time in holiday traffic.">${esc(s.drive||place.drive)} to Miami ↗</a>
    <div>${esc(place.note)} <a href="${esc(place.url)}" target="_blank" rel="noreferrer">Local guide ↗</a></div></div>`
}
