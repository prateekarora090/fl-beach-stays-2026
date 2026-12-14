// Research only. One row per physical property, including room-count variants.
// Airbnb checkout previews on Dec 13, 2026 ET. Amounts are USD for the group.
export const dishes = {
  738759:['Sajna','aloo chole'],25122452:['Golden Chariot','chana masala'],
  1378538:['C4eats','veggie wrap'],663952:['Bombay Darbar','saag paneer'],
  1595951:['The Indian Harbor','palak tofu'],88836:['Bombay Cafe','vegetable pakora'],
  610639:['Moksha','saag aloo'],29865360:['Ethos Greek Bistro','falafel'],
  35884737:['Ethos Greek Bistro','falafel'],35391455:['The Nukkad Cafe','palak paneer']
}

export const waterfrontHomes = [
  {
    name:'Villa Utopia', folder:'utopia-canal', area:'Hollywood', label:'Lowest total · new listing',
    id:'1837915076617515485', base:5434.40, tax:706.47, total:6140.87,
    pin:[26.0229,-80.1648], miles:20.3, drive:30, walkCount:0,
    profile:'5 bedrooms · 3 baths · No reviews yet',
    outside:'Sliding doors open from the living and dining room to the pool, deck and canal. All on one level. The living area looks out over the water.',
    walk:'No mapped food within 10 minutes. The nearest pizza stop in the sample is about 24 minutes away. Ride to Hollywood Boulevard and ArtsPark for dinner and people-watching.',
    food:[[738759,1.4],[35391455,4.5],[1378538,1.4]],
    beds:'The floor plan shows two kings, a queen plus twin, and a two-queen room for the couples. Adult nine gets bedroom four with a twin.',
    risk:'New listing and unheated pool. The plan shows seven beds, the header says eleven and the sleep section lists only three rooms. Verify the plan, bedroom doors and pool barrier.',
    note:'The host says about eight minutes by car to Hollywood Beach. Confirm the outdoor table size. Price reflects a $1,283.60 special offer.',
    nearby:['ArtsPark','https://hollywoodfl.org/Facilities/Facility/Details/ArtsPark-at-Young-Circle-87']
  },
  {
    name:'Sunset Dock', folder:'sunset-canal', area:'Fort Lauderdale', label:'Pool and dock · best refund window',
    id:'1630079786752239874', base:6832.23, tax:888.19, total:7720.42,
    pin:[26.14915,-80.12278], miles:31.2, drive:45, walkCount:0,
    profile:'5 bedrooms · 4 baths · 4.60/5 from 15 reviews',
    outside:'A shaded swing right over the water, plus a covered patio, pool and game tables. A good spot to have coffee and watch the water.',
    walk:'Dunkin’ sits right at the cutoff (about 800–860 m). Just Salad and CAO Bakery are about 12–14 minutes away around busy Federal Highway. Las Olas dining is a 2½-mile ride.',
    food:[[88836,1.2],[610639,1.6],[29865360,1.1]],
    beds:'Two king rooms and a queen for three couples. Couple four gets a room with two doubles. Adult nine gets a twin in room five.',
    risk:'Longest Miami trip here. Check pool and deck barriers. Heat costs $50 per day extra with at least 48 hours’ notice.',
    refund:'Full refund before Dec 21 per preview.',
    note:'Host lists 2,544 ft² and about two miles to the beach. Allow a drive. Confirm seating for ten. The price includes a $1,729.77 last-minute discount.',
    nearby:['CAO Bakery','https://caobakerycafe.com/']
  },
  {
    name:'Tiki Hut', folder:'tiki-canal', area:'Las Olas, Fort Lauderdale', label:'Strongest dinner walk from a house',
    id:'827530738822895671', base:18433, tax:2396.29, total:20829.29, request:true,
    pin:[26.11694,-80.12197], miles:29.3, drive:43, walkCount:0,
    profile:'5 bedrooms · 5 baths · No reviews for this home',
    outside:'The tiki bar is right on the dock. Sofas face the canal, with a heated pool, outdoor dining and two family rooms. Good for staying together while people come and go.',
    walk:'Walk out along Coconut Isle to East Las Olas. Bombay Darbar is about 965 m (13 min), Rocco’s Tacos and Luigi’s about 1.1 km (14–15 min). The lively stretch starts beyond the ten-minute cutoff.',
    food:[[663952,0.4],[1595951,1.2],[35884737,1.1]],
    beds:'One king plus three rooms with XL twins the host says can be joined into kings. Adult nine needs a suitable lower bunk in room five. Pack and play listed.',
    risk:'Request only, with no property reviews. Get the three king conversions and adult bunk confirmed. Check the open dock and pool perimeter.',
    note:'The host suggests a beach walk. The easier attraction here is dinner. Verify the full route to sand and table capacity.',
    nearby:['Bombay Darbar','https://www.visitlauderdale.com/listing/bombay-darbar/15565/'],
    extra:['Rocco’s Tacos','https://www.roccostacos.com/location/roccos-tacos-fort-lauderdale/']
  },
  {
    name:'Golden Isles', folder:'hallandale-canal', area:'Hallandale Beach', label:'Miami access · private pool',
    id:'1431360797671758853', base:12765.88, tax:1659.56, total:14425.44,
    pin:[25.97759,-80.12523], miles:20.2, drive:32, walkCount:0,
    profile:'5 bedrooms · 4 baths · 4.52/5 from 21 reviews',
    outside:'Wide glass doors, a pool just outside, a lawn and a dock beyond the trees. Good sightlines to the pool. The clearest canal views are by the water.',
    walk:'Residential island. The routing services disagree on the way out. Plan a ride to Gulfstream Park for shops and dinner, around 2½ miles. No dependable café stroll.',
    food:[[738759,2.7],[25122452,2.7],[1378538,2.7]],
    beds:'Three kings and one queen give the couples four rooms. Adult nine can take the room with two queens.',
    risk:'Lowest rating here, including one-star reviews. Verify recent maintenance, pool heat, dock access and child barriers. No events.',
    note:'Immediately south of Hollywood. The host estimates five minutes by car to Hallandale Beach. Ask how many fit at the outdoor table. Price includes a $1,443.12 discount.',
    nearby:['Gulfstream dining','https://www.gulfstreampark.com/app-dining-and-drinks/']
  },
  {
    name:'Seven Isles', folder:'seven-canal', area:'Fort Lauderdale', label:'Room for 14 at dinner',
    id:'50624136', base:17881, tax:2324.53, total:20205.53,
    pin:[26.1227,-80.1117], miles:29.9, drive:44, walkCount:0,
    profile:'8 bedrooms advertised · 4.95/5 from 41 reviews',
    outside:'Heated saltwater pool, canal lawn and outdoor tables, with room for 14 at the indoor table. Glass doors and upstairs terraces keep the water in view.',
    walk:'The boulevard is nearby but its restaurants are farther. The first mapped café is about 1.6 km (21 min) and Bombay Darbar about 1.9 km (24 min). Take a short ride for dinner.',
    food:[[663952,1],[1595951,1.8],[35884737,1.8]],
    beds:'Four king bedrooms for couples, then a choice of queen rooms for adult nine. The group fits without counting the sofa room.',
    risk:'Confirm the layout. The headline and description differ on rooms and baths. Check the floating stairs, elevator, pool and dock access.',
    note:'The host quotes 7,100 ft² of total area. Interior-only area is unclear. Verify the walk across the bridge to the beach.',
    nearby:['Matching Vrbo listing','https://www.vrbo.com/4069383']
  },
  {
    name:'Hollywood South Lake', folder:'south-lake', area:'Hollywood Lakes', label:'Broadwalk access · road to pier',
    id:'48733369', base:21898.20, tax:2846.77, total:24744.97,
    pin:[26.0105,-80.1201], miles:21.8, drive:34, walkCount:0,
    profile:'7 bedrooms · 5½ baths · 4.82/5 from 108 reviews',
    outside:'Water views upstairs. The aerial shows a road between the house and pier. The pool and outdoor dining sit behind the house, away from the lake.',
    walk:'Cross the Hollywood Boulevard bridge. About 945 m to Taco Beach Shack (13 min) or 1.17 km to the Broadwalk by Mamacita’s (16 min). Allow extra time for the drawbridge and A1A.',
    food:[[738759,1.6],[25122452,4.9],[1378538,1.7]],
    beds:'Five king rooms and two rooms with two queens apiece. Four couples and adult nine each get their own room. Dining table for 12.',
    risk:'Only $255.03 left under the ceiling. The host also specifies $2,000 in holiday security deposits. That puts cash exposure at $26,744.97 before optional heat.',
    note:'The host advertises seven minutes to the beach. Vrbo shows 14–17 minutes to nearby food. Verify the stroller route, deposit terms, balcony locks and direct pool access from two rooms.',
    nearby:['Taco Beach Shack','https://tacobeachshack.com/contact-us/'],
    extra:['Vrbo walk estimates','https://www.vrbo.com/2256764']
  },
  {
    name:'Dania Canal', folder:'dania-canal', area:'Dania Beach area', label:'One house · two room counts',
    id:'1021669576373936640', base:5720.10, tax:743.61, total:6463.71,
    variant:{id:'774226186773850471', base:5448, tax:708.24, total:6156.24},
    pin:[26.06344,-80.18867], miles:23.9, drive:33, walkCount:1,
    profile:'6 bedrooms · 4 baths · 4.76/5 from 29 reviews',
    outside:'A small dock, hot tub and upper terrace in a residential canal neighborhood. The photos show outdoor seating, with most of the space to eat indoors. No swimming pool shown.',
    walk:'My Big Fat Greek Restaurant is about 300–530 m (4–7 min) depending on the listing pin. One restaurant, quiet streets. Ride about three miles to Dania Pointe for more choice.',
    food:[[35391455,2.9],[738759,4.4],[1378538,4.5]],
    beds:'Six-room version has two kings, three queens and a double. Five rooms still work with two kings and two queens for couples, then a double for adult nine.',
    risk:'Same home with different bedroom access codes. Check the unlocked rooms, hot tub cover, dock gate, stairs and airport noise. Delivery comes from farther away.',
    note:'Both show a ten-guest limit. The five-room listing has 4.89/5 from 61 reviews. Photos and delivery distances here use the six-room version. Allow a drive to the beach.'
  },
  {
    name:'Hollywood Kayaks', folder:'kayak-canal', area:'Hollywood', label:'Strong reviews · verify the patio',
    id:'54377299', base:7352, tax:955.76, total:8307.76, request:true,
    pin:[26.02536,-80.16268], miles:20.3, drive:30, walkCount:0,
    profile:'5 bedrooms · 3 baths · 5/5 from 26 reviews',
    outside:'The host describes a private dock, hot tub, large patio and kayaks. The available gallery shows the rooms and game table. The view from inside is still a question.',
    walk:'About 19 minutes to Dunkin’ or pizza. Take a ride to Young Circle and the restaurants on Hollywood Boulevard, about 2 miles away.',
    food:[[738759,1.4],[35391455,4.6],[1378538,1.4]],
    beds:'Two kings and two queen rooms for the couples, plus a fifth room with two queens for adult nine. An extra twin shares one queen room.',
    risk:'Request only. Ask for current pictures from the sofa to the dock, including the water barrier, spa cover and outdoor table. No swimming pool confirmed.',
    note:'Beach access requires a trip out. The listing shows an island and separate dining table. Confirm seating for ten.',
    nearby:['ArtsPark','https://hollywoodfl.org/Facilities/Facility/Details/ArtsPark-at-Young-Circle-87']
  },
  {
    name:'Hollywood Corner Loft', folder:'loft-canal', area:'Hollywood Beach', label:'Most nearby cafés · sharing required',
    id:'781763098050377997', base:19750, tax:2567.50, total:22317.50, request:true,
    pin:[25.9869,-80.1203], miles:19.9, drive:31, walkCount:6,
    profile:'3 bedrooms + den · 3 baths · 4.75/5 from 8 reviews',
    outside:'Big windows above the Intracoastal and a balcony for watching boats. Shared resort pools and a beach club across Ocean Drive. No private yard or dock.',
    walk:'Terrazas at Hyde and Patagonia Nahuen café are around 4 minutes away. Six mapped stops include hotel dining and require checking A1A crossings. More resort activity than a neighborhood strip.',
    food:[[738759,2.4],[25122452,3.5],[1378538,2.3]],
    beds:'Two kings, a room with two doubles and a queen listed as bedroom four. The description calls it a den. Even with a closing door, adult nine shares.',
    risk:'Request only. Verify den privacy, stairs, balcony locks, beach club access, resort fees and parking. Weakest bedroom fit here.',
    note:'Included for the walk and the view. Check seating for the whole group and whether all ten can use the club. The host confirms a road crossing to sand.'
  },
  {
    name:'SaltAire Key', folder:'saltaire-canal', area:'Fort Lauderdale', label:'Four private entrances · one booking',
    id:'47710123', week:true, suites:4, base:17763.80, tax:2309.29, total:20073.09,
    pin:[26.1463,-80.1098], miles:31.6, drive:46, walkCount:0,
    profile:'6 bedrooms · 4 separate suites · Airbnb 5/5 from 28 reviews',
    outside:'The outdoor table is right by the dock, with passing boats, a heated pool and cabanas. The table and biggest kitchen each seat eight, so plan extra chairs or split meals.',
    walk:'A quiet block. About 17–19 minutes to food near the Galleria, including Seasons 52 and coffee. Vrbo puts the mall at 15 minutes and the beach a four-minute drive away.',
    food:[[610639,1.5],[88836,1.7],[29865360,2]],
    beds:'One three-bedroom suite plus three one-bedroom suites. Put one couple in each suite and adult nine in a spare main-suite bedroom. Check exact bed sizes. The manager mentions a queen where Airbnb shows kings.',
    risk:'Seven-night holiday minimum. No indoor connections verified. Plan on going outside to gather. Check pool gates, dock access and the outside stairs. Vrbo has a much smaller review sample at 7.4/10 from three.',
    note:'The same total appeared for ten adults and for nine adults plus one infant. Includes a $1,906.20 weekly discount. Host requires age 25+, an agreement and guest verification. Docking a boat can cost extra. Airbnb lists a work area and 322 Mbps Wi-Fi.',
    nearby:['Manager layout','https://latitudekey.com/rentals/SaltAireKey/'],
    extra:['Vrbo reviews and walks','https://www.vrbo.com/3156541']
  },
  {
    name:'Seven Isles Glass House', folder:'glass-canal', area:'Fort Lauderdale', label:'One house · living room to pool',
    id:'1729634358343037172', week:true, base:19499, tax:2534.87, total:22033.87, request:true,
    pin:[26.12212,-80.11306], miles:29.8, drive:44, walkCount:0,
    profile:'6 bedrooms · 6½ baths · No reviews yet',
    outside:'A wall of glass pulls the water into the living room. Long table by the pool, canal seating, spa and six en-suite bedrooms. The living room opens directly onto the pool terrace.',
    walk:'Roughly 18 minutes to the first mapped café and 22 minutes to Bombay Darbar on Las Olas. Airbnb estimates about 20 minutes to Las Olas Beach. Take a ride with the stroller.',
    food:[[663952,0.9],[1595951,1.7],[35884737,1.7]],
    beds:'Six bedrooms and nine beds advertised. The photos suggest double beds for four couples with space left for adult nine. No detailed bed grid, so confirm the mattress sizes and room doors.',
    risk:'Request only and no reviews for this property. Ask for a current walk-through from the living area to the water, child barriers and a bed-by-bed breakdown.',
    refund:'Full refund before Dec 25 per preview.',
    note:'The quote includes a $4,700 special offer. Confirm heating charges, table capacity and any separate deposit.'
  },
  {
    name:'Hendrick Key', folder:'hendrick-canal', area:'Fort Lauderdale', label:'Two private entrances · one booking',
    id:'1816001900820835639', week:true, suites:2, base:21525.60, tax:2798.33, total:24323.93,
    pin:[26.1268,-80.1223], miles:29.6, drive:44, walkCount:0,
    profile:'6 bedrooms · 5 baths · New listing',
    outside:'The table sits between the canal and heated pool. Two living rooms and two kitchens give people space to spread out. Upstairs dining seats eight.',
    walk:'About 17–18 minutes down Hendricks Isle to Bombay Darbar and 19–20 minutes to Rocco’s Tacos. A decent walk for adults, longer with a stroller.',
    food:[[663952,0.6],[1595951,1.8],[35884737,1.8]],
    beds:'Two three-bedroom suites. Put two couples and adult nine downstairs, two couples upstairs. The first three beds show two kings and a single. Verify upstairs sizes and access.',
    risk:'Open canal edge. No continuous railing between the dining table, dock and pool is confirmed. Separate entrances and no property reviews. No confirmed indoor connection. Check the upstairs route, pool fencing and whether the dock table seats everyone.',
    refund:'Full refund before Dec 25 per preview.',
    note:'The host lists an adult maximum of six downstairs and four upstairs and requires a full holiday week. Price includes a $5,229.40 offer. Treat the beach as a drive.'
  }
]

export const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
export const ref=(label,url)=>`<a href="${url.replaceAll('&','&amp;')}" target="_blank" rel="noreferrer">${label} ↗</a>`
const source=c=>ref('Airbnb',`https://www.airbnb.com/rooms/${c.id}?check_in=2026-12-26&check_out=2027-01-0${c.week?2:1}&adults=9&infants=1`)
const terms=c=>`${source(c)} · Dec 13 ET · ${usd(c.base)} + ${usd(c.tax)} tax = ${usd(c.total)}`
export function coastGallery(c,screened){
  const photos=screened.filter(p=>p.folder===c.folder)
  const shots=photos.slice(0,6).map((p,i)=>`<button class="coast-shot" data-screen="${p.folder}" data-index="${p.id}" aria-label="${c.name} · ${p.cap}">
    <img ${i?'loading="lazy"':''} src="photos/${p.folder}/${String(p.id).padStart(2,'0')}_t.webp" alt="${p.cap}"><span>${p.cap}</span></button>`).join('')
  return `<div class="coast-gallery">${shots}</div>
    <button class="coast-album" data-screen="${c.folder}" data-index="0">View all ${photos.length} photos${c.folder==='utopia-canal'?' and floor plan':''} ↗</button>`
}
export function waterfrontCard(c,screened){
  const nearby=[c.nearby,c.extra].filter(Boolean).map(x=>ref(...x))
  const directions=ref('Drive to Bayfront',`https://www.google.com/maps/dir/?api=1&origin=${c.pin.join(',')}&destination=Bayfront+Park+Miami+FL&travelmode=driving`)
  const menus=c.food.map(([id,mi])=>`${ref(dishes[id][0],'https://www.doordash.com/store/'+id)} · ${mi} mi · ${dishes[id][1]}`)
  return `<article id="wf-${c.folder}" tabindex="-1">
    <div class="coast-title"><span class="kicker">${c.label}</span><h2>${c.name}</h2>
      <div>${c.area} · ~${c.drive} min to Miami off-peak</div></div>
    ${coastGallery(c,screened)}
    <div class="coast-text"><div class="coast-price"><strong>${usd(c.total)}</strong><b>Dec 26 – Jan ${c.week?'2 · 7':'1 · 6'} nights</b></div>
      <small>${source(c)} · Dec 13, 2026 ET · includes tax and shown fees</small>
      <p><b>${c.profile}</b></p>
      ${c.variant?`<p><b>Five bedrooms · ${usd(c.variant.total)}</b><br>${source(c.variant)} · Dec 13 ET · Same six nights with tax. Save ${usd(c.total-c.variant.total)}.</p>`:''}
      <p>${c.outside}</p>
      <p><b>On foot · ${c.walkCount?c.walkCount+' within 10 min':'None mapped in 10 min'}</b><br>${c.walk}</p>
      <p><b>Delivery</b> · ${c.food.map(([i])=>dishes[i][0]).join(', ')}. Try ${dishes[c.food[0][0]][1]} or ${dishes[c.food[1][0]][1]}.</p>
      <p><b>Beds</b> · ${c.beds}</p>
      <p class="coast-warning">${c.risk}</p>
      <details><summary>Refund, route and delivery checks</summary>
        <p>${terms(c)}. ${c.request?'Host acceptance required. ':''}${c.refund||'Full refund within 24 hours of booking per preview.'}</p>
        ${c.variant?`<p>Five bedrooms · ${terms(c.variant)}. Same refund window.</p>`:''}
        <p>${c.note}</p><p>${directions} · about ${c.miles} mi from the approximate pin. ${nearby.join(' · ')}</p>
        <p>DoorDash · Dec 13 · Approximate pin, holiday availability unknown.</p>
        <ul>${menus.map(m=>`<li>${m}</li>`).join('')}</ul></details>
    </div></article>`
}

export function waterfrontReview(screened){
  const homes=waterfrontHomes.filter(c=>!c.week)
  const weekly=waterfrontHomes.filter(c=>c.week)
  const main=['tiki-canal','seven-canal','hallandale-canal','south-lake','loft-canal','sunset-canal','utopia-canal','kayak-canal','dania-canal'].map(k=>homes.find(c=>c.folder===k))
  const jump=c=>`<option value="wf-${c.folder}">${c.name} · ${c.drive} min to Miami</option>`
  const group=rows=>`<div class="coast-list">${rows.map(c=>waterfrontCard(c,screened)).join('')}</div>`
  return `<section class="coast-review waterfront">
    <div class="kicker">Research · Dec 26, 2026 – Jan 1 or 2, 2027 · 9 adults + 1 infant · $25,000 limit</div>
    <h1>Waterfront homes near Miami</h1>
    <p class="coast-lede"><b>For dinners on foot, look first at Tiki Hut. For one big house where everyone can eat together, start with Seven Isles.</b> Golden Isles shortens the Miami drive. If you can stay through Jan 2, compare SaltAire’s dockside table with the Glass House’s open living room.</p>
    <div class="coast-nav"><a href="#research/views">Views from the sofa and terrace →</a><a href="#research/hendrick">Hendrick Key alternatives · water access and fences →</a><a href="#research/vrbo">Beachfront comparisons →</a><a href="#research">All research →</a></div>
    <div class="wf-tools"><label>Jump to a home <select id="wf-jump"><option value="">All 12 properties</option>
    <optgroup label="Seven nights">${weekly.map(jump).join('')}</optgroup>
    <optgroup label="Six nights">${main.map(jump).join('')}</optgroup></select></label>
    <small>Airbnb checkout previews · Dec 13 ET · Tax included · Off-peak drive times</small></div>
    <details class="paper wf-nye"><summary>New Year’s Eve · Miami with a stroller, plus two local plans</summary>
      <p><b>Miami</b> · ${ref('Bayfront Park','https://www.bayfrontparkmiami.com/events/the-countdown-miami-2027')} opens at 5 pm on Dec 31. ${ref('The organizer','https://thecountdownmiami.com/2027/')} lists free, all-ages general admission, a free RSVP, strollers and baby food. The viewing deck is 21+.</p>
      <p><b>Getting back</b> · Treat 30–46 minutes as an ordinary drive only. Arrange a return ride with room for the group and a child seat before committing to midnight. No late train or holiday traffic estimate verified.</p>
      <p><b>Nearby</b> · ${ref('Hollywood Beach Theatre','https://www.hollywoodfl.org/Calendar.aspx?EID=11533')} lists live music from 7 to 9 pm. Fort Lauderdale’s ${ref('Downtown Countdown','https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown')} runs 4:30 pm–1 am with a kids’ countdown, live music and a midnight anchor drop. Check road closures.</p>
    </details>
    <h2 class="wf-band">Full week · Dec 26 – Jan 2</h2>
    <p class="wf-intro">SaltAire and Hendrick are multi-suite rentals with separate entrances. The Glass House is a single home. All three are in Fort Lauderdale.</p>
    ${group(weekly)}
    <h2 class="wf-band">Six nights · Dec 26 – Jan 1</h2>
    <p class="wf-intro">The Las Olas restaurant strip is an easy adult walk from Tiki Hut. Seven Isles has more room, while Golden Isles is closer to Miami. All three have private pools.</p>
    ${group(main.slice(0,3))}
    <h2 class="wf-band">Six nights · More ways to be near the action</h2>
    <p class="wf-intro">South Lake reaches the Broadwalk across a bridge. The loft has the most food nearby but requires sharing. Sunset Dock has a beautiful perch by the water, near everyday dining.</p>
    ${group(main.slice(3,6))}
    <h2 class="wf-band">Six nights · Quieter canals</h2>
    <p class="wf-intro">These homes keep the waterfront and put more of the budget toward outings. Expect to ride to dinner. Look at Villa Utopia’s floor plan in photo two.</p>
    ${group(main.slice(6))}
    <details class="paper coast-log"><summary>What we searched and what still needs checking</summary>
      <p>Dec 13, 2026 ET · Airbnb entire places, waterfront, 4+ bedrooms for nine adults and an infant. Six overlapping maps around Fort Lauderdale, Hollywood, Dania and Hallandale returned 22 distinct listing IDs for the main dates. We also checked Dec 27–Jan 2 and two seven-night windows in the core areas. Ten checkout previews cover nine properties for the original six nights. Three more homes were checked for a full week, including both guest counts for SaltAire Key. No booking was made. Prices can change. Deposits and optional charges are separate.</p>
      <p>We grouped the Dania room variants. Its four-room version leaves adult nine without a separate room. Other results included over-budget homes, separate apartments and ${ref('Villa Riviera','https://www.airbnb.com/rooms/1839419902649714916')} with four rooms and an air mattress. We checked seven Vrbo pages for additional evidence. The totals on this page all come from Airbnb.</p>
      <p>Walking counts use the guide’s 800 m street sample around approximate pins, with extra checks beyond that distance. Missing map entries, drawbridges and busy crossings can change the picture. Routes and mileage use ${ref('OpenStreetMap contributors','https://www.openstreetmap.org/copyright')} and ${ref('OSRM','https://project-osrm.org/')}. Driving estimates end near Bayfront Park and exclude parking. No verified stroller routes or neighborhood safety assessment.</p>
      <p>DoorDash showed delivery at the public pins. Confirm the actual address, vegetarian preparation and holiday hours. Photos come from the linked listings. Before booking, verify occupancy, crib space, stairs, water barriers, Wi-Fi and work space, table size, any outside fees and cancellation deadline. Interior area is unverified unless stated. These are research leads outside the beachfront list.</p>
    </details>
  </section>`
}
