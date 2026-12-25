import {loadRows, checkedAt, money, kinds, statuses, priceLabel, modes, related} from '../vendors/registry.js'
import {decision, lanes, chooseLane, doubleTime, schedule, fmt, costGap, perOuting} from './model.js'

const el = id=>document.getElementById(id)
const query = new URLSearchParams(location.search)
const esc = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const notes = 'https://github.com/prateekarora090/fl-beach-stays-2026/blob/main/research/p0/'
const evidence = id=>'../vendors/?offer='+id
const hot = ['holiday_beach','beach_south','pier66_dining','beach_park','pelican_wt5','publix']
function map(p,m){
  const q=new URLSearchParams({to:p.id,mode:m,profile:el('profile').value,date:el('date').value})
  return '../../commute-map/?'+esc(q.toString())
}
const pics = {
  north:['beach_park','Beach Park walkway','Jun 2024'],
  sw:['pier66_17th','Approach to Pier Sixty-Six','Nov 2024'],
  holiday:['holiday_dr','Holiday Drive','Jul 2024'],
  west:['drawbridge_span','SE 17th Street bridge','Jun 2024']
}
const load = async file=>{
  const r=await fetch('../data/'+file+'.json')
  if(!r.ok) throw Error('Missing '+file)
  return r.json()
}
function launch([rows,grocery,beach]) {
  const byId=new Map(rows.map(row=>[row.id,row]))
  const choose=(key,value)=>{if([...el(key).options].some(o=>o.value===value))el(key).value=value}
  for(const id of [...hot,...PLACES.map(p=>p.id).filter(id=>!hot.includes(id))]){
    el('to').add(new Option(PLACES.find(p=>p.id===id).name,id))
  }
  for(const day of Object.keys(grocery.calendar)){
    const text=new Date(day+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'America/New_York',weekday:'short',month:'short',day:'numeric'})
    el('date').add(new Option(text,day))
  }
  choose('to',query.get('to'))
  choose('profile',query.get('profile')||(query.get('mode')==='ada'?'mobility':'pair'))
  choose('date',query.get('date')||'2026-12-27')
  let lane = Object.hasOwn(lanes,query.get('lane')) ? query.get('lane') : ({bike:'pedal',ebike:'electric',ada:'mobility'})[query.get('mode')]
  let times = ['out','back'].map((id,i)=>/^([01]\d|2[0-3]):[0-5]\d$/.test(query.get(id)) ? query.get(id) : ['10:00','12:00'][i])
  const place=()=>PLACES.find(p=>p.id===el('to').value)
  const profile=()=>el('profile').value
  let outings=/^[1-6]$/.test(query.get('outings'))?Number(query.get('outings')):3
  function share(){
    const q=new URLSearchParams({to:place().id,profile:profile(),date:el('date').value,lane})
    if(el('out')){q.set('out',times[0]);q.set('back',times[1])}
    if (el('outings'))q.set('outings',outings)
    for (const a of el('choice').querySelectorAll('a[href*="commute-map/"]')){
      const url=new URL(a.href)
      for(const key of ['out','back']) if(q.has(key))url.searchParams.set(key,q.get(key))
      a.href=url.href
    }
    history.replaceState(null,'','?'+q+location.hash)
    el('share').textContent='Copy trip link'
  }
  el('share').onclick=async()=>{
    try{await navigator.clipboard.writeText(location.href);el('share').textContent='Link copied'}
    catch{el('share').textContent='Copy the address bar link'}
  }
  function renderTrip(){
    const p=place(),who=profile(),d=decision(p,who),date=el('date').value
    const [photo,caption,month]=pics[p.corridor]
    const mode=who==='mobility'?'ada':'walk'
    const access = {holiday_beach:['holiday-walk','Public access FL2150. The marked crossing and approach were checked against county aerials.'],pier66_dining:['pier66-walk','Elate in the lobby welcomes non-guests. Published hours are 6 am–3 pm.'],pelican_wt5:['pelican-walk','Allow a 30–45 minute interval for the boat. Confirm the final pickup at F5.'],beach_south:['beach-park-walk','Use a signalized crossing near Harbor Drive. Confirm curb and ramp access.'],beach_park:['beach-park-walk','1100 Seabreeze is the park listing. The lot is at 700 Seabreeze.']}[p.id]
    const clock=who==='stroller'||who==='group'?p.stroller:p.walkTime
    const labels=[['walk',who==='stroller'||who==='group'?'With stroller':'Walking',clock],['ada','Mobility scooter',p.adaTime],['bike','Pedal bike',p.bikeTime],['ebike','E-bike / trike',p.ebikeTime]]
    const special=date==='2026-12-26'?'Arrival day starts at 4 pm. Allow time for handoff.':date==='2027-01-02'?'Checkout is at 10 am. Arrange collections earlier.':date==='2027-01-01'?'New Year’s Day uses the Sunday bus schedule. Check holiday opening hours.':date==='2026-12-31'?'Allow for New Year’s Eve closures and early last trips.':''
    el('choice').innerHTML=`<article class="feature">
      <div class="verdict">
        <p class="label">First choice &nbsp; / &nbsp; ${esc(p.walkDist)} on foot</p>
        <h2>${esc(d.title)}</h2><p>${esc(d.reason)}</p>
        ${special?'<p class="warning">'+special+'</p>':''}
        <a class="button" href="${map(p,mode)}">${d.grocery && mode==='walk'?'View the walking route':'View this route'} ↗</a>
      </div>
      <figure><img alt="${caption}" src="../../commute-map/streetview/sv_${photo}.jpg"><figcaption>${caption} · Google Street View · ${month}</figcaption></figure>
    </article>
    <div class="legs">
      <div><h3>01 &nbsp; Getting there</h3><p>${esc(p.path)}</p><p class="sub">${esc(p.crossing)}</p>${access?`<p class="sub">${access[1]} <a href="${evidence(access[0])}">Source ↗</a></p>`:''}</div>
      <div><h3>02 &nbsp; Getting home</h3><p>${esc(d.back)}</p></div>
    </div>
    <div class="times">${labels.map(([m,name,t])=>`<a href="${map(p,m)}"><span>${name} ↗</span><strong>${esc(t)}</strong><small>${doubleTime(t)==='Check return'?'Review both legs':doubleTime(t)+' both ways'}</small></a>`).join('')}</div>
    <p class="fine">Map estimates for one leg. Totals double that estimate and exclude waits, locking, transfers and bridge openings. Check the return route separately. ${who==='stroller'||who==='group'?'Bike times describe individual adult riders only.':''}</p>
    <details><summary>Route limitations and backup options</summary>
      <p>${esc(p.bikeLabel)}. ${esc(p.bikeDetail)}</p>
      <p>${esc(p.adaDetail)}</p>
      <p>${d.beach?'The public entrance is distinct from <a href="'+evidence('surf-club')+'">the private Surf Club</a>. ':''}${d.taxi?'<a href="../vendors/?mode=water-taxi-f5">Review fare and boarding conflicts</a>. ':''}Check a <a href="${evidence('rideyellow-meter')}">metered cab</a> or <a href="${evidence('ilimo')}">a prearranged ride with a seat</a> as a fallback. <a href="${notes}routes.md">Route evidence ↗</a></p>
    </details>`
    const chair=d.beach && who==='mobility'
    const feed=d.grocery?grocery:chair?beach:null
    el('bus').hidden=!feed
    el('bus').innerHTML=''
    if(feed)renderBus(feed,chair,date)
    el('road').hidden=!(d.west||who==='group'||who==='stroller'||p.id==='pier66_dining')
    el('road').innerHTML=`<details><summary>Vehicles, child seats and bridge restrictions</summary>
      <p>FDOT lists 30 mph on Seabreeze and 35 mph across the SE 17th Street bridge. These centerline values cannot verify signs in each direction. The <a href="${evidence('prime-sirius')}">Prime agreement</a> excludes state roads including this corridor. Confirm both directions, parking, charging, insurance and authorized drivers with any other LSV supplier. <a href="${notes}road.md">FDOT query and assumptions ↗</a></p>
      <p>A seven-seat minivan leaves at least three people needing another ride. For ten, check baggage and child-seat installation in a chauffeured van. For car travel, arrange a compatible rear-facing restraint within the seat limits. <a href="https://www.nhtsa.gov/vehicle-safety/car-seats-and-booster-seats">NHTSA guidance ↗</a></p></details>`
    if(!Object.hasOwn(lanes,lane)) lane=chooseLane(p,who)
    renderOffers()
  }
  function renderBus(feed,chair,date){
    const stop=id=>`<a href="${esc(feed.stops[id].url)}">#${esc(id)} ${esc(feed.stops[id].name)} ↗</a>`
    const fare=byId.get('route-40').price
    el('bus').innerHTML=`<div class="section-head"><div><p class="label">Broward County Transit · Route 40</p><h2>${chair?'Alternate beach trip for a sand chair':'Harbor Shops by bus'}</h2></div><a href="${evidence('route-40')}">${fare?money(4*fare.amount)+' for two adults round trip':'See fares'} ↗</a></div>
    <p>${chair?'Sebastian Street is a different beach. City chair hours are 10 am–4:30 pm. Check <a href="'+evidence('beach-chair')+'">availability, assistance and any fee</a>. Allow time from the stop to the sand. Confirm space on the bus and a usable curb at both ends.':'Allow for the walk to the pickup, the crossing from Cordova to the shops, and the walk back. The two directions use different stops.'}</p>
    <div class="controls"><label>Ready at outbound stop<input type="time" id="out" required value="${times[0]}"></label>
    <label>Ready at return stop<input type="time" id="back" required value="${times[1]}"></label></div>
    <div id="departures" aria-live="polite"></div>
    <p class="fine">Eastern time · Scheduled estimates only. Check <a href="https://myride.broward.org/">MyRide</a> for detours, live arrivals and boarding conditions. <a href="${esc(feed.source)}">Schedule source ↗</a> · ${checkedAt(feed.checkedAt)}</p>`
    function update(){
      const root=el('departures')
      if(!el('out').value||!el('back').value){root.textContent='Set both times to see departures.';return}
      times=[el('out').value,el('back').value]
      const s=schedule(feed,date,...times)
      if(!s){root.textContent='No service data for this date.';return}
      const box=(leg,t,dir)=>`<div><span>${dir}</span><strong>${t?fmt(t.depart)+' → '+fmt(t.arrive):'No matching bus'}</strong><p>${stop(leg.from)}<br>to ${stop(leg.to)}</p></div>`
      let warning=''
      if(!s.first || !s.back) warning='No usable same-day pair after the selected times. Leave earlier or arrange a ride.'
      else if(times[1]<=s.first.arrive) warning='Set a later return time to allow for the visit and the walk between stops.'
      else if(s.back===s.last) warning='This is the last scheduled return. Choose an earlier trip or plan a ride home.'
      else if((date==='2026-12-26' && s.first.depart<'16:00')||(date==='2027-01-02' && s.back.arrive>='10:00')) warning='These times fall outside the house stay. Adjust the times or plan luggage arrangements.'
      else if(chair && (s.first.arrive>='16:30'||s.back.depart<='10:00'))warning='This schedule misses the beach chair hours.'
      root.innerHTML=`<div class="legs">${box(feed.outbound,s.first,'Out · '+s.service)}${box(feed.return,s.back,'Back · '+s.service)}</div>
        ${warning?'<p class="warning">'+warning+'</p>':''}
        <p>For a backup, aim for <b>${fmt(s.reserve.depart)}</b> or earlier. The last scheduled return leaves at ${fmt(s.last.depart)}.</p>`
      share()
    }
    el('out').oninput=el('back').oninput=update
    update()
  }
  function renderOffers(){
    el('lanes').innerHTML=Object.entries(lanes).map(([k,[label]])=>`<option value="${k}" ${k===lane?'selected':''}>${label}</option>`).join('')
    const [,title,note,ids]=lanes[lane], list=ids.map(id=>byId.get(id))
    const gap=costGap(lane,list)
    const groupModes=[...new Set(list.flatMap(r=>r.modes))]
    el('offers').innerHTML=`<h3>${title}</h3><p>${note}</p>${gap?'<p class="gap">'+esc(gap)+'</p>':''}
      <div class="offer-grid">${list.map(r=>`<article>
        <span class="badge ${r.status}">${statuses[r.status]}</span><h4><a href="${evidence(r.id)}">${esc(r.vendor)} ↗</a></h4><p>${esc(r.product)}</p>
        <strong>${esc(priceLabel(r.price))}</strong><p>${esc(r.price?.unit||'Request exact terms')}</p>
        ${r.price?.hold!=null?'<p>Refundable security · '+money(r.price.hold)+'</p>':''}
        <p class="fine">${kinds[r.checks[0].kind]} · ${checkedAt(r.checks[0].checkedAt)}</p>
        <p class="constraint">${esc(r.con)}</p>
        <details><summary>Benefit and next check</summary><p>${esc(r.pro)}</p><p>${esc(r.next)}</p><a href="${evidence(r.id)}">View all evidence ↗</a></details>
      </article>`).join('')}</div>
      <div class="links"><a class="button" href="../vendors/?compare=${ids.join(',')}">Compare full terms ↗</a>${groupModes.map(m=>`<a href="../vendors/?mode=${m}">All ${esc(modes[m].toLowerCase())} ↗</a>`).join('')}<a href="../#opt-${related[groupModes[0]]||groupModes[0]}">Mode guide ↗</a></div>
      <p class="fine">Selected examples for comparison. The date changes the timetable, while each offer keeps its own dates and quantity. Missing charges and holds are unknown. No inventory is reserved.</p>
      ${['pedal','electric','mobility'].includes(lane)?`<div class="controls usage"><label>Planned outings during the rental<select id="outings">${[1,2,3,4,5,6].map(n=>`<option value="${n}" ${outings===n?'selected':''}>${n} ${n===1?'outing':'outings'}</option>`).join('')}</select></label>
        <div><h3>Cost per outing for two people</h3><p id="usage" aria-live="polite"></p><p class="fine">Shown price divided by outings. Excludes unknown fees and refundable holds. <a href="${notes}ride.md">See short and weekly rates ↗</a></p></div></div>`:''}`
    if(el('outings')){
      const calculate=()=>{
        outings=Number(el('outings').value)
        const examples=lane==='mobility'?list.slice(0,2):list
        el('usage').textContent=examples.map(r=>{const v=perOuting(r,outings);return v==null?null:r.vendor+' '+money(v)}).filter(Boolean).join(' · ')||'No comparable amounts.'
        share()
      }
      el('outings').onchange=calculate
      calculate()
    }
    share()
  }
  el('lanes').onchange=e=>{lane=e.target.value;renderOffers()}
  el('comparisons').open=Object.hasOwn(lanes,query.get('lane')) || location.hash==='#comparisons'
  el('planner').onchange=e=>{if(e.target.id!=='date')lane=null;renderTrip()}
  el('planner').onsubmit=e=>e.preventDefault()
  const count=key=>rows.filter(r=>r.status===key).length
  el('review').innerHTML=`<p class="label">Evidence across all modes</p><h2>What still needs checking</h2>
    <div class="links"><a href="../vendors/">${rows.length} records</a><a href="../vendors/?status=conflict">${count('conflict')} conflicting</a><a href="../vendors/?status=quote">${count('quote')} need quotes</a><a href="../vendors/?status=lead">${count('lead')} undated leads</a></div>
    <p>See the <a href="../vendors/?review=repeat">${rows.filter(r=>r.checks.some(c=>c.review==='repeat')).length} independently rechecked records</a> and <a href="../vendors/?review=challenger">${rows.filter(r=>r.checks.some(c=>c.review==='challenger')).length} new alternatives</a>. Each check applies only to its stated fact. The review could not establish simultaneous rentals or holiday handoffs from published rates alone.</p>
    <div class="links">${[['ride','Bikes and mobility'],['routes','Routes and transit'],['road','Group vehicles'],['review','Independent review']].map(([file,label])=>`<a href="${notes}${file}.md">${label} ↗</a>`).join('')}</div>`
  renderTrip()
  el('loading').hidden=true
  if(location.hash==='#review') el('checks').open=true
  if(location.hash==='#comparisons') el('comparisons').scrollIntoView()
}
Promise.all([loadRows(),load('route40'),load('route40-beach')]).then(launch).catch(e=>{
  el('loading').innerHTML='The full report could not load. Check the <a href="../../commute-map/">route map</a> or <a href="../vendors/">offer registry</a> directly.'
  console.error(e)
})
