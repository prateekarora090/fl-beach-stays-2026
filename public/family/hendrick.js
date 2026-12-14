// Research only. Public listing pins are approximate. Dec 13, 2026, Eastern time.
import {waterfrontHomes, dishes, ref, usd, coastGallery} from './waterfront.js?v=family5'

const reference=waterfrontHomes.find(x=>x.folder==='hendrick-canal')
export const alternatives=[
  {
    name:'Freedom House',folder:'flagler-court',id:'953837904430594173',label:'Closest fit for dinners on foot',
    area:'Flagler Village · ~1.1 mi from Hendrick',pin:[26.133,-80.1387],miles:29.6,drive:41,
    base:18346.20,tax:2385.01,total:20731.21,
    profile:'7 king studios · 7 baths · 4.94 from 18 reviews',
    water:'No canal shown. The rooftop pool is at The Easton nearby. Photo 2 shows an open passage to suite 7’s hot tub. Require a secure gate and a locking safety cover. Leaving that suite empty won’t block the passage.',
    outside:'Private compound with gazebo dining, a grill and lawn games. Separate entrances and kitchenettes suit different schedules. The courtyard is the big shared room.',
    beds:'Each couple gets a king studio and adult nine gets another. That leaves two spare suites, so suite 7 can stay unused.',
    walkCount:26,walk:'The Whole Enchilada and Parlor Doughnuts are about 3 minutes away. Heritage and Circle House Coffee are about 4–5 minutes.',
    food:[[663952,1.2],[1595951,2.3],[88697,0.1]],
    note:'Includes a $7,648.80 weekly discount. Check the covered table size and whether there is indoor space for all nine adults if it rains.'
  },
  {
    name:'Middle River Estate',folder:'river-rail',vrbo:true,id:'2762266',label:'Closest waterfront layout · exposed pool',
    area:'East Fort Lauderdale · ~1.5 mi from Hendrick',pin:[26.147079,-80.114781],miles:31.5,drive:46,
    gbp:12837,profile:'6 king bedrooms · 7½ baths · sleeps 10',
    water:'Photo 3 shows a railing on one section. Photo 2 leaves the rest of the river edge unclear. The pool and spa are open to the terrace. Pass unless the host can show continuous protection at both.',
    outside:'The closest visual match to Hendrick. French doors open onto a shaded seating area with loungers, a lawn and boats in view. Large shared rooms inside.',
    beds:'Six separate kings give four couples and adult nine their own rooms, with one spare.',
    walkCount:0,walk:'Vrbo estimates 12 minutes to The Galleria and 17 to Hugh Taylor Birch State Park. Quieter than Las Olas for a dinner stroll.',
    food:[[88836,1.5],[610639,1.5],[29865360,1.7]],
    refund:'Partial refund before Dec 19, none after per Vrbo. Verify the exact cutoff, child policy and final USD charge first.',
    note:'Vrbo UK showed seven nights available for ten travelers, tax and fees included. GBP is the original quote. No USD checkout or exchange rate verified.'
  },
  {
    name:'Chic Miami Luxe',folder:'chic-garden',id:'1462544908590890609',label:'Pool fence offered · one big house',
    area:'Near Hallandale · ~10.8 mi south of Hendrick',pin:[25.97398,-80.16109],miles:18.3,drive:27,
    base:18504.55,tax:2405.59,total:20910.14,
    profile:'6 bedrooms · 4 baths · 4.83 from 47 reviews',
    water:'Host offers a pool safety fence with advance notice. The photos show it removed. Verify that it surrounds the attached spa too, and get installation confirmed for the whole stay. No canal shown.',
    outside:'A game court, den, outdoor dining for eight and another eight seats inside plus four at the counter. The shortest Miami drive here.',
    beds:'Four king rooms for couples, plus two rooms with two queens each. Adult nine gets a private room.',
    walkCount:0,walk:'Plan on rides to dinner. This gives up the Las Olas neighborhood and the water view.',
    food:[[25122452,2.3],[738759,2.8],[1378538,2.7]],
    note:'Optional pool heat costs $40 per day plus tax, minimum three days. Confirm any fee for the fence.'
  },
  {
    name:'Sunrise Dreams',folder:'sunrise-yard',id:'1750276256030475157',label:'Beach village · no private water listed',
    area:'Lauderdale-by-the-Sea · ~4.7 mi north',pin:[26.1904,-80.0964],miles:34.7,drive:48,
    base:4275,tax:555.75,total:4830.75,profile:'4 bedrooms · 7 beds · 2 baths · no reviews',
    water:'No private pool, hot tub or canal advertised. Confirm the yard exits, stairs and route to the street. The beach is a short walk according to the host.',
    outside:'A grill and private yard near the activity on Commercial Boulevard. Smaller indoor dining area and the longest Miami drive here.',
    beds:'Only four bedrooms. Adult nine would need to share or sleep outside a bedroom. Verify bed sizes before considering this.',
    walkCount:16,walk:'TacoCraft, El Mar Cafe and Pan’e Dolci bakery are all within about 125 m of the pin.',
    food:[[610639,1.7],[88836,2.4],[29865360,3.7]],
    refund:'Full refund before Dec 25 per preview.',note:'Confirm indoor seating capacity and how the two floors connect.'
  },
  {
    name:'Mills Pond',folder:'mills-yard',id:'52165245',label:'Dry yard in photos · sleeping compromise',
    area:'Fort Lauderdale · ~2.7 mi from Hendrick',pin:[26.1491,-80.1576],miles:29,drive:40,
    subtotal:4840,profile:'4 bedrooms · 6 beds · 2 baths · 4.81 from 59 reviews',
    water:'No pool, canal or hot tub listed. Verify yard access and the entire perimeter.',
    outside:'Outdoor sofas and a garden for evenings together. Less room and fewer nearby outings than Freedom House.',
    beds:'The sleep panel shows three king rooms. Verify the fourth room and whether adult nine would have to use a sofa bed.',
    walkCount:0,walk:'Expect to drive to dinner or coffee.',
    food:[[88836,2.4],[663952,2.8],[29865360,1.1]],
    refund:'Recheck cancellation terms before relying on this lead.',note:'The checkout total was unavailable. Do not compare this subtotal to the tax-inclusive quotes.'
  },
  {
    name:'Croissant Park',folder:'park-retreat',id:'1623257148798672273',label:'Five bedrooms · spa unresolved',
    area:'Fort Lauderdale · ~2.3 mi from Hendrick',pin:[26.10345,-80.14846],miles:26.4,drive:37,
    base:6769.85,tax:880.08,total:7649.93,profile:'5 bedrooms · 4½ baths · 4.55 from 11 reviews',
    water:'No canal or pool shown. The host lists a hot tub but its location and cover are unclear. Require a video showing the barrier and lock.',
    outside:'Shared lounge and third-floor balcony. Check stair gates and balcony locks. Less outdoor space for a big dinner.',
    beds:'Nine beds including bunks. Confirm four private couple rooms plus an adult-sized bed for the ninth person.',
    walkCount:0,walk:'China Panda is about 12 minutes away. Budget for a ride to Las Olas.',
    food:[[1595951,1.4],[663952,1.7],[35884737,1.3]],
    note:'Check the parking arrangements and recent reviews about communication.'
  },
  {
    name:'Pristine Mansion',folder:'pristine-court',id:'1365234866847540566',label:'Nearest by location · six nights only under cap',
    area:'Victoria Park · ~0.3 mi from Hendrick',pin:[26.1274,-80.1269],miles:29.3,drive:42,
    base:22426.63,tax:2915.46,total:25342.09,short:{base:19623.33,tax:2551.03,total:22174.36},
    profile:'5 bedrooms · 5½ baths · 4.86 from 22 reviews',
    water:'No direct canal shown. Glass doors lead straight to a narrow pool and spa. No fence shown or promised. Only revisit if the host can install a barrier.',
    outside:'The seven-night price is $342.09 over budget. A covered terrace, dining for eight and four counter seats make this a useful six-night comparison.',
    beds:'Three king rooms and two queen rooms, all en suite. One bedroom downstairs, four upstairs. Each couple and adult nine gets a room.',
    walkCount:0,walk:'About 14–15 minutes to Luigi’s Coal Oven Pizza, Bombay Darbar and Press & Grind. Similar dinner options to Hendrick.',
    food:[[663952,0.5],[1595951,1.8],[35884737,1.8]],
    note:'Pool heat is extra. Shorter stay requires leaving on New Year’s Day.'
  }
]

const menus={...dishes,88697:['The Whole Enchilada','vegetarian search result']}
function listing(c,short=false){
  return c.vrbo
    ? ref('Vrbo',`https://www.vrbo.com/${c.id}?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1`)
    : ref('Airbnb',`https://www.airbnb.com/rooms/${c.id}?check_in=2026-12-26&check_out=2027-01-0${short?1:2}&adults=9&infants=1`)
}
function quote(c){
  if(c.gbp)return '£'+c.gbp.toLocaleString('en-GB')+' GBP'
  if(c.subtotal)return usd(c.subtotal)+' before tax'
  return usd(c.total)
}
function card(c,screened){
  const food=c.food.map(([id,mi])=>`<li>${ref(menus[id][0],'https://www.doordash.com/store/'+id)} · ${mi} mi · ${menus[id][1]}</li>`)
  const route=ref('Drive to Bayfront Park',`https://www.google.com/maps/dir/?api=1&origin=${c.pin.join(',')}&destination=Bayfront+Park+Miami+FL&travelmode=driving`)
  const split=q=>`${usd(q.base)} + ${usd(q.tax)} tax = ${usd(q.total)}`
  return `<article id="hk-${c.folder}" tabindex="-1">
    <div class="coast-title"><span class="kicker">${c.label}</span><h2>${c.name}</h2>
      <div>${c.area}<br>~${c.drive} min to Miami off-peak</div></div>
    ${coastGallery(c,screened)}
    <div class="coast-text">
      <div class="coast-price"><strong>${quote(c)}</strong><b>Dec 26 – Jan 2</b></div>
      <small>${listing(c)} · 7 nights · ${c.subtotal?'tax unknown':'includes shown taxes and fees'}${c.short?' · over budget':''}</small>
      ${c.short?`<p><b>${usd(c.short.total)} · Dec 26 – Jan 1</b><br>${listing(c,true)} · 6 nights including tax</p>`:''}
      <p><b>${c.profile}</b></p>
      <p class="coast-warning"><b>Water access</b> · ${c.water}</p>
      <p>${c.outside}</p>
      <p><b>Beds</b> · ${c.beds}</p>
      <p><b>On foot · ${c.walkCount?c.walkCount+' stops in 10 min':'None mapped in 10 min'}</b><br>${c.walk}</p>
      <p><b>Delivery</b> · ${c.food.map(([id])=>menus[id][0]).join(', ')}. Try ${menus[c.food[0][0]][1]} or ${menus[c.food[1][0]][1]}.</p>
      <details><summary>Price, refund, route and menus</summary>
        ${c.total?`<p>Week · ${split(c)}. ${c.short?'Six nights · '+split(c.short)+'.':''}</p>`:''}
        <p>${c.refund||'Full refund within 24 hours of booking per preview.'} ${c.note}</p>
        <p>${route} · ~${c.miles} miles. DoorDash near the public pin on Dec 13. Verify the exact address, preparation and holiday hours.</p>
        <ul>${food.join('')}</ul>
      </details>
    </div></article>`
}
export function hendrickReview(screened){
  const original={...reference,label:'Original · exposed canal and pool',area:'Hendricks Isle · Fort Lauderdale',
    water:'The dining area sits between the pool and dock. No complete barrier confirmed from either suite. Ask the manager about both routes before reconsidering.'}
  const group=rows=>`<div class="coast-list">${rows.map(c=>card(c,screened)).join('')}</div>`
  const jump=c=>`<button type="button" data-scroll="hk-${c.folder}">${c.name}</button>`
  return `<section class="coast-review waterfront">
    <div class="kicker">Research · Dec 26, 2026 – Jan 2, 2027 · 9 adults + 1 infant · $25,000 limit</div>
    <h1>Homes like Hendrick Key</h1>
    <p class="coast-lede"><b>Start with Freedom House for a courtyard near restaurants, or Chic Miami Luxe for a house with a pool fence available.</b> Middle River keeps the waterfront view. No host has confirmed barriers around every water hazard for these dates.</p>
    <div class="coast-nav"><a href="#research/views">Views from the sofa and terrace →</a><a href="#research/waterfront">All waterfront homes →</a><a href="#research">All research →</a></div>
    <div class="hk-jumps">${[...alternatives,original].map(jump).join('')}</div>
    <details class="paper wf-nye"><summary>Before booking · what to ask the host</summary>
      <p>Could you send a current continuous video from each living area and outside door to the dining space and yard? Please show every route to the canal, dock, pool or spa, including both ends of each fence, gates closing and latching on their own, and any locked spa cover. Can you confirm in writing which barriers will be in place before check-in and throughout Dec 26–Jan 2, including any fee?</p>
      <p>For ${ref('Hendrick Key’s manager','https://latitudekey.com/vrp/unit/HendricksKey')}, include both suites and the steps down to the dock. For Freedom House, include the opening to suite 7 from the lawn.</p>
      <p>${ref('American Academy of Pediatrics','https://www.healthychildren.org/English/safety-prevention/at-play/pages/Water-Safety-And-Young-Children.aspx')} guidance includes four-sided isolation fencing at least four feet high, self-closing and self-latching gates and locked spa covers. Keep an adult within arm’s reach of a toddler in or near water. A fenced property alone can still leave a direct path to the water.</p>
    </details>
    <h2 class="wf-band">Three ways to keep the outdoor space</h2>
    <p class="wf-intro">Hendrick Key was $24,323.93 for the week, about 44 minutes to Miami in light traffic and 17–18 minutes on foot to Bombay Darbar. Open Freedom House’s second photo for the spa passage, and Middle River’s second and third for the water’s edge.</p>
    ${group(alternatives.slice(0,3))}
    <h2 class="wf-band">Backups with smaller gathering spaces</h2>
    <p class="wf-intro">Sunrise Dreams and Mills Pond have no private water advertised but only four bedrooms. Croissant Park has a fifth room and an unresolved hot tub.</p>
    ${group(alternatives.slice(3,6))}
    <h2 class="wf-band">Closest to Las Olas · compare with the original</h2>
    <p class="wf-intro">Pristine is about 0.3 miles from Hendrick Key. Both patios still open onto water.</p>
    <div class="hk-pair">${group([alternatives[6],original])}</div>
    <details class="paper coast-log"><summary>Waterfront homes ruled out and how we checked</summary>
      <p>${ref('Las Olas Isles, seven bedrooms','https://www.vrbo.com/en-gb/p4314432')} offers a pool and dock fence with 48 hours’ notice, but the calendar blocked the holiday dates. ${ref('The theater house','https://www.vrbo.com/4268268')} and ${ref('the pool and dock estate','https://www.vrbo.com/829223')} also lacked the week. ${ref('Another Las Olas canal house','https://www.airbnb.com/rooms/47964527')} lists a fence but caps occupancy at eight.</p>
      <p>Dec 13, 2026 ET · Overlapping Fort Lauderdale and Hollywood area searches surfaced 75 distinct Airbnb listings across date windows, plus 14 Vrbo results in the weekly Fort Lauderdale search. We also looked for explicit fence descriptions. These counts include homes that failed on dates, layout or price. Search results can change. No reservations or host confirmations.</p>
      <p>Airbnb checkout previews use nine adults and an infant except where only a subtotal is available. Vrbo showed ten travelers in GBP. Published prices exclude optional extras. Listing photos and amenity descriptions cannot establish that a yard is safe.</p>
      <p>Distances from Hendrick are straight-line estimates between approximate pins. Food counts use an 800 m walking network from ${ref('OpenStreetMap contributors','https://www.openstreetmap.org/copyright')}. Missing map data and crossings can change the walk. ${ref('OSRM','https://project-osrm.org/')} drive estimates to Bayfront Park exclude traffic and parking. Allow extra time on New Year’s Eve. Delivery is a DoorDash area check. Exact holiday service, stroller routes and neighborhood safety are unverified.</p>
    </details>
  </section>`
}
