// Research only, Dec 13, 2026 ET. Quotes use USD unless labelled GBP.
import {waterfrontHomes,ref,usd,coastGallery} from './waterfront.js?v=family5'
import {alternatives} from './hendrick.js?v=family5'

const previous=folder=>waterfrontHomes.find(c=>c.folder===folder)
const food={
  hollywood:[[738759,'Sajna',2.3,'aloo chole'],[25122452,'Golden Chariot',3.5,'chana masala'],[27469477,'7 Spices',1.4,'falafel vegan bowl']],
  dania:[[35391455,'The Nukkad Cafe',2.9,'palak paneer'],[738759,'Sajna',4.4,'aloo chole'],[1378538,'C4eats',4.5,'veggie wrap']],
  miami:[[174004,'Bengal Indian Cuisine',0.9,'chana masala'],[46256287,'Bayside Biryani',1.5],[23859915,'Just Salad',0.3]],
  surfside:[[1390723,'Taj Mahal',1.7,'chana masala'],[225458,'Zaika',1.8,'palak paneer'],[27865886,'Rasoi',2.1,'paneer makhani'],[1206016,'Namaste',2.4,'vegan aloo gobhi']],
  river:[[88836,'Bombay Cafe',1.5,'vegetable pakora'],[610639,'Moksha',1.5,'saag aloo'],[29865360,'Ethos',1.7,'falafel']],
  salt:[[610639,'Moksha',1.5,'saag aloo'],[88836,'Bombay Cafe',1.7,'vegetable pakora'],[29865360,'Ethos',2,'falafel']]
}
const week=(label,id,base,tax,total)=>({label,id,base,tax,total})
export const views=[
  {
    ...previous('loft-canal'),label:'Best view from a shared living room',zone:'hollywood',order:[0,1,9,6,4,11],
    quotes:[week('Loft','781763098050377997',20455,2659.15,23114.15)],
    view:'Watch boats over breakfast on the glass-railed terrace. The water stays in sight from the sofa through double-height windows, even with the doors shut. Check how many people fit around one table.',
    access:'No private dock or pool off the living room. Verify locks on every balcony door, railing gaps and stair gates. Shared resort pools downstairs.',
    rooms:'Three bedrooms plus a den, three baths. Two kings, two doubles in one room and a queen in the den. Adult nine shares a room. Confirm the den closes.',
    streets:'About 3–5 minutes to Patagonia Nahuen and Terrazas. Six mapped stops in 10 minutes. Check Ocean Drive crossings. The Broadwalk is a separate outing.',
    caveat:'Host acceptance required. Check resort, beach club and parking charges. Only $1,885.85 remains under the cap.'
  },
  {
    ...previous('dania-canal'),label:'Whole house · raised canal terrace',zone:'dania',order:[9,8,0,2,4,7],
    quotes:[week('Six rooms','1021669576373936640',5948.90,773.36,6722.26),week('Five rooms','774226186773850471',5675.90,737.87,6413.77)],
    view:'The best perch is upstairs, with four seats and a fire table above a narrow canal. Trees screen part of the view. Most meals would be indoors.',
    access:'Railings on the upper terrace. Downstairs, the yard still reaches a dock and spa. Require a secure dock gate, locked spa cover and stair protection. No pool shown.',
    rooms:'One house with different unlocked bedrooms. Six rooms give four couples two kings and two queens, with a spare queen and double. Four baths.',
    streets:'One mapped restaurant within 10 minutes, My Big Fat Greek Restaurant. Drive to Dania Pointe for a busier evening.',
    caveat:'Photos show the six-room version. Verify terrace access for each rate, the fireplace controls and airport noise.'
  },
  {
    folder:'brickell-bay-four',name:'Brickell Bay View',area:'Miami · Brickell',drive:3,miles:1.1,pin:[25.762,-80.1904],
    label:'Best city life · partial view',zone:'miami',profile:'4.92 from 104 reviews',
    quotes:[week('Condo','47410646',10578.15,1375.16,11953.31)],
    view:'A slice of Biscayne Bay beyond the building pool. The balcony has a small table. The sofa faces the interior, so this falls short of the all-day water view.',
    access:'No backyard dock. Verify balcony door locks, rail gaps and shared pool access. The photo shows climbable furniture near the railing.',
    rooms:'Four bedrooms, two baths. A king, a queen and two doubles for couples. Adult nine would need a living-room sofa bed.',
    streets:'43 mapped stops within 10 minutes, including La Estacion Cafe and ARCH Café. Roughly one mile to Bayfront Park. Do not count on a three-minute drive on New Year’s Eve.',
    caveat:'Check the sofa bed, elevator waits and building check-in. This one is for prioritizing downtown outings.'
  },
  {
    folder:'hyde-corners',name:'Hyde Beach House',area:'Hollywood · Intracoastal',drive:31,miles:19.9,pin:[25.98779,-80.12125],
    label:'Two units · 3 bedrooms + 2 bedrooms',zone:'hollywood',request:true,
    quotes:[week('26th floor','48802006',14590,1896.70,16486.70),week('19th floor','50242363',12610,1639.30,14249.30),week('18th floor','49858929',20100,2613,22713)],
    view:'The plans show a 460 ft² wraparound terrace facing the Intracoastal for the three-bedroom unit and a 464 ft² terrace on the ocean side for the two-bedroom. Both open off the living rooms. The tables look small for nine.',
    access:'Shared pools and deck downstairs. The plans show two front doors and no interior connection. Verify child-resistant locks on every slider, balcony rails and the route between suites.',
    rooms:'One request for neighboring condos, 4½ baths total. On 26 and 18, two couples get kings, two get separate rooms with doubles and adult nine gets the twin room. The 19th-floor sleep panel shows only three of five rooms.',
    streets:'Patagonia Nahuen in about 3 minutes and Terrazas in 4–6. Five or six mapped stops in 10 minutes across the three pins. Some involve crossing Ocean Drive.',
    caveat:'26th floor rated 4.33 from 3 reviews. The 19th has no reviews, the 18th has one at 3/5. Host acceptance required. All three listings reuse the same 74 photos. Ask for a floor-specific video, private connection, elevator access and all charges for both units including resort fees and valet.'
  },
  {
    folder:'surfside-cove',name:'Surfside Cove',area:'Surfside · near Bal Harbour',drive:28,miles:13.5,pin:[25.87256,-80.13236],
    label:'Candidate · bayfront villa',zone:'surfside',request:true,order:[3,1,2,7,0,16],profile:'New listing · sleeps 10',
    quotes:[week('Villa','1804821679941103283',14500,1450,15950)],
    view:'A long wall of glass looks across the cove. Outdoor dining directly above the pool. The closest new house to the open, scenic feel of Hendrick Key.',
    access:'A white railing runs beside the outdoor table. It ends at open steps down to the pool. Airbnb discloses a pool without a gate or lock. No continuous barrier is visible along the bay.',
    rooms:'Five bedrooms, 4½ baths, six beds. Only one king and two queens confirmed in the sleep panel. Verify the other two rooms.',
    streets:'No food stops mapped within 10 minutes. From the approximate pin, allow 18 minutes to the 88th Street beach path and 26–28 minutes to Harding Avenue dining.',
    caveat:'Host describes 6,900+ square feet. No carbon monoxide alarm listed. Confirm the full bed plan and a continuous barrier on every path before booking.'
  },
  {
    ...alternatives.find(x=>x.folder==='river-rail'),zone:'river',label:'Fort Lauderdale · open pool',
    view:'Covered seats by French doors look across a big terrace and pool to the river. The best wide-water house view near Hendrick Key.',
    access:'Pass as pictured. There is a railing in photo 3. Photo 2 leaves part of the river edge unclear and the pool is open to the house.',
    rooms:'Six king bedrooms and 7½ baths. Plenty of room for four couples and adult nine.',
    streets:'No food mapped in 10 minutes. Vrbo puts the Galleria at a 12-minute walk. Less sidewalk activity here.',
    caveat:'Prior Vrbo quote for the same week in pounds, including fees and tax. No USD conversion. Partial refund before Dec 19, none after per listing. Confirm the cutoff.'
  },
  {
    ...previous('saltaire-canal'),zone:'salt',order:[2,8,7,1,0,5],label:'Fort Lauderdale · four suites',
    quotes:[{...previous('saltaire-canal'),label:'Four suites'}],
    view:'The corner lounge wraps around canal-facing windows. The outside table sits near the water and pool. The large table seats eight.',
    access:'Pass without physical separation. No continuous fence along the pool and dock verified. People may need to go outside between suites.',
    rooms:'Four separate entrances under one booking. Six bedrooms across one three-bedroom suite and three one-bedroom suites.',
    streets:'About 17–19 minutes on foot to food around the Galleria. Quiet compared with Hollywood.',
    caveat:'Prior full-week quote. Verify sleeping layout, outdoor routes, deposit and age requirements with the manager.'
  }
]

function price(q){
  const path=`https://www.airbnb.com/rooms/${q.id}?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1`
  return `<div class="coast-price"><strong>${usd(q.total)}</strong>${ref(q.label+' · Airbnb',path)}</div>`
}

function panel(c,screened){
  const rows=screened.filter(p=>p.folder===c.folder)
  const sorted=c.order?[...c.order.map(i=>rows[i]),...rows.filter(p=>!c.order.includes(p.id))]:rows
  const prices=c.quotes?c.quotes.map(price).join(''):`<div class="coast-price"><strong>£12,837 GBP</strong>${ref('Vrbo','https://www.vrbo.com/2762266?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1')}</div>`
  const options=food[c.zone]
  const route=ref('Route to Bayfront Park',`https://www.google.com/maps/dir/?api=1&origin=${c.pin.join(',')}&destination=Bayfront+Park+Miami+FL&travelmode=driving`)
  return `<article id="sv-${c.folder}" tabindex="-1">
    <div class="coast-title"><span class="kicker">${c.label}</span><h2>${c.name}</h2><div>${c.area} · ~${c.drive} min to Miami off-peak</div></div>
    ${coastGallery(c,sorted)}
    <div class="coast-text">
      ${prices}
      <small>7 nights · tax included · ${c.request?'host acceptance required':'check extra charges'}</small>
      ${c.folder==='surfside-cove'?'<p><a href="#stay/surfside-cove">Full candidate · water access, meals and both prices →</a></p>':''}
      <p>${c.view}</p>
      <p class="coast-warning"><b>Water access</b> · ${c.access}</p>
      <p><b>Sleeping plan</b> · ${c.rooms}</p>
      <p><b>On foot</b> · ${c.streets}</p>
      <p><b>Delivery</b> · ${options.map(m=>m[1]).join(', ')}. Try ${options[0][3]}.</p>
      <p><b>Check first</b> · ${c.caveat}</p>
      <details><summary>Pricing, refund terms, route and food</summary>
        ${(c.quotes||[]).map(q=>`<p>${q.label} · ${usd(q.base)} + ${usd(q.tax)} tax = ${usd(q.total)}</p>`).join('')}
        ${c.quotes?'<p>Full refund within 24 hours of booking in the preview. Verify current terms before booking.</p>':''}
        <p>${route} · ~${c.miles} mi. DoorDash near the public pin, subject to holiday hours.</p>
        <ul>${options.map(([id,name,mi,dish])=>`<li>${ref(name,'https://www.doordash.com/store/'+id)} · ${mi} mi${dish?' · '+dish:''}</li>`).join('')}</ul>
      </details>
    </div></article>`
}
export function scenicReview(screened){
  const group=items=>`<div class="coast-list">${items.map(c=>panel(c,screened)).join('')}</div>`
  const jump=c=>`<button type="button" data-scroll="sv-${c.folder}">${c.name}</button>`
  return `<section class="coast-review waterfront">
    <div class="kicker">Research · Dec 26, 2026 – Jan 2, 2027 · 9 adults + 1 infant · $25,000 limit</div>
    <h1>Water views from the living room</h1>
    <p class="coast-lede"><b>Hollywood Corner Loft</b> has the closest thing to a porch over the water, with boats in sight from the couch. For five bedrooms, compare the two adjacent condos at <b>Hyde Beach House</b>. No balcony locks or complete water barriers have been verified.</p>
    <div class="coast-nav"><a href="#research/hendrick">Hendrick Key comparison →</a><a href="#research/waterfront">All waterfront homes →</a><a href="#research">Research →</a></div>
    <div class="hk-jumps">${[0,3,1,2,4,5,6].map(i=>jump(views[i])).join('')}</div>
    <h2 class="wf-band">One place · three different views</h2>
    <p class="wf-intro">Hollywood has the strongest indoor view. Dania has a raised terrace but an open yard below. Brickell trades a narrower view for a short trip to downtown Miami.</p>
    ${group(views.slice(0,3))}
    <h2 class="wf-band">Two units · Hollywood Beach</h2>
    <p class="wf-intro">One booking for two neighboring condos. The 26th floor shows a workable bed for everyone. The 19th costs $2,237.40 less, but its bed list is incomplete. The gallery is shared across floors.</p>
    <div class="scenic-split">${group([views[3]])}</div>
    <h2 class="wf-band">Beautiful views with an open route to water</h2>
    <p class="wf-intro">Surfside Cove is a candidate. Compare the table railing and open steps below. The other two homes are here for visual comparison.</p>
    ${group(views.slice(4))}
    <details class="paper coast-log"><summary>What to verify and how we checked</summary>
      <p>Ask for one current video from the sofa and table, through each outside door, showing door locks, railings, stairs and every route to the pool, spa and shoreline. For condos, confirm the exact units, floor, connecting doors, total seating and both sets of mandatory fees.</p>
      <p>Dec 13, 2026 ET · Six overlapping Airbnb searches from Pompano Beach to Miami surfaced 64 distinct listing IDs including prior results. The eight new Airbnb checkout previews cover three floors at Hyde Beach House, the Hollywood loft, Brickell, Surfside and two layouts in Dania. SaltAire and Middle River use earlier same-week evidence. No bookings or host confirmations. Price and availability may change.</p>
      <p>Photos and plans from the linked listings. Walking counts use an 800 m street sample from approximate public pins. Crossings, business hours and stroller routes need checking. ${ref('OpenStreetMap contributors','https://www.openstreetmap.org/copyright')} and ${ref('OSRM','https://project-osrm.org/')} estimates to Bayfront Park exclude traffic and parking. Plan extra time on New Year’s Eve. DoorDash results at approximate pins do not guarantee exact-address delivery, vegetarian preparation or holiday service.</p>
    </details>
  </section>`
}
