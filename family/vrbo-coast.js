// Research only. These are dated checks, never placement records.
export const scans = [
  ['South Beach to Hollywood', '4+ bedrooms, no beach filter', [42,44,41,40,38]],
  ['Miami Beach through Dania', 'Wider strip, 4+ bedrooms', [46,49,44,45,43]],
  ['Southeast coast', 'Oceanfront, 4+ bedrooms', [2,5,2,5,6]],
  ['Southeast coast', 'On the beach, 4+ bedrooms', [18,18,18,17,18]],
  ['Southeast coast', 'On the beach, 3+ bedrooms', [19,19,19,18,19]],
  ['Southeast coast', 'On the beach, any bedrooms', [19,19,19,18,19]],
  ['Southeast coast', 'Near the beach, 4+ bedrooms', [48,54,51,48,48]],
  ['Broward coast', '4+ bedrooms, no beach filter', [23,26,24,24,23]],
  ['Broward coast', '3+ bedrooms, no beach filter', [29,31,30,30,30]],
  ['Palm Beach and north', '4+ bedrooms', [28,35,30,33,30]],
  ['Treasure Coast', '4+ bedrooms', [19,16,20,16,17]],
  ['Melbourne area', '4+ bedrooms', [4,4,5,4,4]],
  ['Cocoa Beach area', '4+ bedrooms', [4,5,8,5,4]]
]
const windows=['Dec 26–Jan 1','Dec 26–Jan 2','Dec 27–Jan 2','Dec 25–Jan 1','Dec 25–31']
const usd=amount=>amount.toLocaleString('en-US',{style:'currency',currency:'USD'})
const url=(id,day=26)=>`https://www.vrbo.com/${id}?chkin=2026-12-${day}&chkout=2027-01-01&adults=9&children=1_1`
const ref=(url,label)=>`<a href="${url.replaceAll('&','&amp;')}" target="_blank" rel="noreferrer">${label} ↗</a>`
const dd=(id,name)=>ref('https://www.doordash.com/store/'+id,name)
export const checks=[
  {
    id:2581017,folder:'delray',name:'Highland Beach Estate',label:'Oceanfront · serious concerns',
    drive:'~55 min',town:'Highland Beach',day:26,nights:6,base:20390,tax:2462.50,total:22852.50,
    shots:[1,15,3,9,8,10],pin:[26.425505,-80.06044],
    priceNote:'Partial refund deadline shown as Dec 19. Confirm the amount, cutoff and any deposit.',
    summary:'The living room looks past the pool and lawn to the ocean. The outdoor table sits by the pool. The beach feels a little removed.',
    beach:'Direct frontage, no street. The lawn and low vegetation separate you from beachgoers. Verify the last steps and stroller access. No marked aerial.',
    walk:'Vrbo puts Latitudes about 6 minutes away at Delray Sands. Both dining leads are at one resort. Atlantic Avenue is a drive.',
    food:'Four Indian menus checked, including palak paneer at Victor’s and palak tofu at Bombay Grove. Two more vegetarian options.',
    beds:'Three kings and three queens in six rooms. Each couple and adult nine get a private room, with one spare.',
    space:'6,000 ft² · 5½ baths · sleeps 12',
    risk:'I’d pass. The sole review (4/10, 2023) reported ant traps within reach of children, a dirty pool, hot water and AC problems. Repairs remain unverified.',
    more:'Request a current walkthrough, proof of repairs, pool and stair barriers, crib space and nine dining seats. Verify Wi-Fi in the spare room. The approximate pin is about 273 m from the mapped path network, so the hotel walk is a listing estimate.',
    sources:[['Latitudes','https://www.opalcollection.com/delray-sands/restaurants/latitudes/'],['Miami drive','https://www.travelmath.com/driving-time/from/Highland%2BBeach%2C%2BFL/to/Miami%2C%2BFL']],
    menus:[[24220366,'Persis Indian Grill',1.7],[2390207,'Victor’s Indian Palace',3.2],[22994420,'Bombay Grove',3.9],[2077618,'Aruns Indian Kitchen',4.1],[30737889,'Just Salad',1.1],[289711,'Whole Green Cafe',2.4]]
  },
  {
    id:3003845,stay:'hollywood-broadwalk-pool',name:'Broadwalk House',label:'Lively walk · shorter stay',
    drive:'~35 min',town:'Hollywood Beach',day:27,nights:5,base:19474.04,tax:2457.79,total:21931.83,deposit:500,
    full:{base:23560.52,tax:2959.26,total:26519.78},pin:[26.01372,-80.11627],
    shots:[2,3,0,5,8,10],
    priceNote:'Nonrefundable. The separate $500 refundable deposit brings the cash total to $22,431.83.',
    summary:'Best for stepping out into the action. Starting Sunday keeps New Year’s Eve. The backyard faces a private pool, half a block behind the beach.',
    beach:'About 118 m or 1–2 minutes via a residential lane and the Broadwalk. You have to leave the house to see people on the sand.',
    walk:'Taco Beach Shack and Taverna Opa are about 4–5 minutes away. Walk the Broadwalk for coffee, bars and the beach theatre.',
    food:'Sajna and Golden Chariot both list Indian vegetarian dishes. El Nopalito adds vegan tacos. The most restaurants within walking distance of these three.',
    beds:'Six bedrooms. Both listings give the couples and adult nine their own rooms. Vrbo shows three kings and four queens. Airbnb differs on room six.',
    space:'~2,800–3,000 ft² · 4 baths · sleeps 12 on Vrbo',
    risk:'Five nights only. Nonrefundable, plus a $500 refundable deposit. Check pool, spa and stair barriers. The indoor table seats about seven. Plan to split meals.',
    more:'Same physical house as the Airbnb Broadwalk entry. Its listing links to Vrbo 3003845. The pool, dining room and location match. Confirm the sixth bed, repairs after an appliance and leak report, crib and internet. Vrbo rating 9.2/10 from 24 reviews.',
    sources:[['Broadwalk','https://www.hollywoodfl.org/Facilities/Facility/Details/Hollywood-Beach-amp-Broadwalk-109'],['Theatre calendar','https://www.hollywoodfl.org/calendar.aspx?CID=27%2C28%2C37&month=12&view=list&year=2026']],
    menus:[[738759,'Sajna Indian Cuisine',1.9],[25122452,'Golden Chariot',5.2],[33427281,'El Nopalito Vegan Taqueria',3.5]]
  },
  {
    id:1025702,folder:'surf-song',name:'Surf Song',label:'Oceanfront · far from Miami',
    drive:'~3 hr',town:'South Melbourne Beach',day:26,nights:6,base:18210,tax:2013.60,total:20223.60,
    shots:[37,0,24,34,19,42],pin:[27.88276,-80.45953],
    priceNote:'Nonrefundable. Confirm damage terms and any separate deposit.',
    summary:'The walkover ends in seats above the sand. The family dining table is upstairs. A guest described a nearly empty beach.',
    beach:'A private boardwalk and steps lead to the beach. No street crossing. The seats over the dune are separate from the living room. No large beach table confirmed.',
    walk:'No café or meal found within the 800 m walk sample near Sebastian Inlet. Vrbo shows several restaurants 26–30 minutes away by car.',
    food:'No Indian results at this pin. The two vegetarian matches were roughly 16 miles away. Plan on groceries and a drive.',
    beds:'One king and three queen rooms for the couples. Adult nine has a separate twin room. The sixth room is an office with a futon.',
    space:'4,000 ft² · 3 full and 2 half baths · sleeps 12',
    risk:'Remote and nonrefundable. Vrbo shows 10/10 from 26 reviews. Check balcony locks and plan to carry the stroller on the beach steps.',
    more:'Three floors with an elevator. The listing mentions a crib and stair gate. Check the gate locations, desk, Wi-Fi speed and whether nine fit at one table. The aerial is unmarked. Confirm delivery before depending on it.',
    sources:[['Refuge coast','https://www.fws.gov/locations/archie-carr-national-wildlife-refuge'],['Miami drive from town','https://www.travelmath.com/driving-time/from/Melbourne%2BBeach%2C%2BFL/to/Miami%2C%2BFL']],
    menus:[[377413,'Skewers Mediterranean Grille',15.9],[27883450,'Pho Viet 3',16.9]]
  }
]
const scenes=['Beach setting','Outside','Living room','Beds','Dining','More']
const media=(c,stays,screened)=>{
  const images=c.stay?stays.find(s=>s.id===c.stay).pics:screened.filter(p=>p.folder===c.folder)
  const control=c.stay?`data-show="${c.stay}"`:`data-screen="${c.folder}"`
  const shots=c.shots.map((id,i)=>{
    const p=images.find(pic=>pic.id===id)
    const path=p.thumb||`photos/${p.folder}/${String(id).padStart(2,'0')}_t.webp`
    return `<button class="coast-shot" ${control} data-index="${id}" aria-label="${c.name} · ${scenes[i]}"><img src="${path}" alt="${scenes[i]}"><span>${scenes[i]}</span></button>`
  })
  return `<div class="coast-gallery">${shots.join('')}</div><button class="coast-album" ${control} data-index="${c.shots[0]}">View all ${images.length} photos ↗</button>`
}
function panel(c,stays,screened){
  const dates=`Dec ${c.day}–Jan 1 · ${c.nights} nights`
  const map='https://www.google.com/maps/search/?api=1&query='+c.pin.join(',')
  return `<article>
    <div class="coast-title"><span class="kicker">${c.label}</span><h2>${c.name}</h2>
    <div>${c.town} · ${c.drive} to Miami</div></div>
    ${media(c,stays,screened)}
    <div class="coast-text">
      <div class="coast-price"><strong>${usd(c.total)}</strong> <b>${dates}</b></div>
      <small>${ref(url(c.id,c.day),'Vrbo')} · Dec 13, 2026 ET · tax and shown fees included</small>
      <p>${c.summary}</p><p class="coast-warning">${c.risk}</p>
      <p><b>On foot</b> · ${c.walk}</p><p><b>Delivery</b> · ${c.food}</p>
      <p><b>Sleeping</b> · ${c.beds}</p><small>${c.space}</small>
      <details><summary>Beach route, family checks and price</summary>
        <p>${c.beach}</p><p>${c.more}</p>
        <p>Vrbo · Dec 13, 2026 ET · ${dates}. ${usd(c.base)} plus ${usd(c.tax)} tax. ${c.priceNote}</p>
        ${c.full?`<p>${ref(url(c.id),'Vrbo · Dec 13')} · Dec 26–Jan 1 · 6 nights. ${usd(c.full.base)} plus ${usd(c.full.tax)} tax comes to ${usd(c.full.total)}, ${usd(c.full.total-25000)} over budget before the deposit.</p>`:''}
        <p>${ref(map,'Approximate pin')} · ${c.sources.map(([label,link])=>ref(link,label)).join(' · ')}</p>
      </details>
      <details><summary>DoorDash menus checked</summary><p>Dec 13 · Delivery results at the approximate pin. Distances are DoorDash estimates. Confirm ingredients, availability and holiday service.</p>
        <ul>${c.menus.map(([id,name,mi])=>`<li>${dd(id,name)} · ${mi} mi</li>`).join('')}</ul></details>
    </div></article>`
}
export function vrboReview(stays,screened){
  return `<section class="coast-review">
    <div class="kicker">Vrbo · Dec 13, 2026 ET · 9 adults + 1 infant · $25,000 limit</div>
    <h1>A lively beach near Miami?</h1>
    <p class="coast-lede">No single home we could verify near Miami for $25,000 or less offered beachfront living, a lively café strip within walking distance and separate bedrooms for four couples. <b>Highland Beach</b> has the frontage but serious review concerns. <b>Hollywood</b> has the walk, and arriving Dec 27 saves $4,587.95 on Vrbo while keeping New Year’s Eve.</p>
    <div class="coast-nav"><a href="#research/waterfront">Waterfront near Miami · 12 properties →</a><a href="#research/shore">Lively beachfront homes statewide →</a><a href="#research">All research →</a></div>
    <div class="coast-list">${checks.map(c=>panel(c,stays,screened)).join('')}</div>
    <p class="fine">All three are research comparisons. Vrbo checkout previews for ten, subject to availability and host acceptance. Photos are from the linked listings. Dec 26–Jan 1 is the six-night baseline. DoorDash menu checks use approximate pins. Holiday delivery and stroller routes remain unconfirmed. Miami times are estimates before holiday traffic.</p>
    <details class="paper coast-log"><summary>What turned up in the five date searches?</summary>
      <p>For Dec 26–Jan 1, 17 of 18 southeast Florida results tagged “On the beach” with 4+ bedrooms used the same two-suite headline. Even the lowest displayed nightly rate for those suites exceeded $9,000. The remaining result was ${ref('https://www.vrbo.com/4624551','four hotel rooms')}. The 1 Hotel South Beach penthouse 1720 showed sold out across the five windows.</p>
      <p>Highland Beach appeared under “Near the beach.” That’s why the map searches also removed the beach filter. A separate search for nine adults found no extra priced 4+ bedroom beach results for the main dates. Every quote above includes the infant.</p>
      <div class="scroll"><table class="audit"><thead><tr><th>Map</th><th>Filter</th>${windows.map(d=>`<th>${d}</th>`).join('')}</tr></thead>
        <tbody>${scans.map(([area,filter,counts])=>`<tr><td>${area}</td><td>${filter}</td>${counts.map(n=>`<td>${n}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p>Vrbo · Dec 13. Each number is the displayed search count. Maps overlap and can include inland homes, repeat ads or properties beyond Florida. The southeast map ran from south of Key Biscayne to West Palm Beach. Dec 25–31 misses New Year’s Eve. Two extra five-night beach searches returned 19 entries for Dec 27–Jan 1 and 21 for Dec 26–31. No additional qualifying home emerged. These checks cannot rule out a cancellation or a listing Vrbo did not show.</p>
      <p>Other exclusions include ${ref('https://www.vrbo.com/1939329','the Fort Lauderdale beach house')} with three king rooms and two bunk rooms, and ${ref('https://www.vrbo.com/9908066ha','the Cocoa Beach Pier property')} with ten separate apartments. Walking checks use the guide’s 800 m street sample. ${ref('data/vrbo-coast-walks.json','Walk samples')} · ${ref('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors')}</p>
    </details>
  </section>`
}
