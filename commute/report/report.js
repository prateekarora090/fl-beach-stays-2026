import {offerPhoto, loadRows, checkedAt, money, kinds, statuses, priceLabel, modes, guideTarget} from '../vendors/registry.js?v=sunday7'
import {alternateBoarding, alternateStop, boardingBarriers, routeMode, decision, comparisonFor, lanes, chooseLane, doubleTime, schedule, fmt, costGap, perOuting} from './model.js?v=sunday7'

const el = id=>document.getElementById(id)
const query = new URLSearchParams(location.search)
const esc = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const notes = 'https://github.com/prateekarora090/fl-beach-stays-2026/blob/main/research/p0/'
const evidence = id=>'../vendors/?offer='+id
const hot = ['beach_south','holiday_beach','anchor_beach','bocean','pier66_dining','beach_park','pelican_wt5','publix']
function map(p,m){
  const q=new URLSearchParams({to:p.id,mode:m,profile:m==='ada'?'mobility':m==='walk'&&['group','stroller'].includes(el('profile').value)?el('profile').value:'pair',date:el('date').value})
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
function launch([rows,grocery,beach,local]) {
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
  const incoming=query.get('mode')||(['singlemobility','mobilepair','mobilesplit','mobilefit','mobility'].includes(query.get('lane'))?'ada':null), context=query.get('profile')
  choose('profile',incoming==='ada'?'mobility':incoming==='bike'?'pair':incoming==='ebike'?'ebike':
    incoming==='walk'&&!['stroller','group'].includes(context)?'walk':context||'pair')
  choose('date',query.get('date')||(['jetski','seatedgap','mobility'].includes(query.get('lane'))?'2026-12-27':['singlemobility','mobilepair','mobilesplit','mobilefit','satbikes','recscooter'].includes(query.get('lane'))?'2026-12-26':['jetgroup','waterid','assist','powerboat','ocean','privatewater','jetcar','longskis','dine'].includes(query.get('lane'))?'2026-12-29':['lagoon','waterbikes','park','familywater'].includes(query.get('lane'))?'2026-12-30':query.get('lane')==='sundaybikes'?'2026-12-27':'2026-12-28'))
  let lane = Object.hasOwn(lanes,query.get('lane')) ? query.get('lane') : null
  let times = ['out','back'].map((id,i)=>/^([01]\d|2[0-3]):[0-5]\d$/.test(query.get(id)) ? query.get(id) : ['10:00','12:00'][i])
  const place=()=>PLACES.find(p=>p.id===el('to').value)
  const profile=()=>['walk','ebike'].includes(el('profile').value)?'pair':el('profile').value
  const selectedMode=()=>routeMode(profile(),el('profile').value)
  let outings=/^[1-6]$/.test(query.get('outings'))?Number(query.get('outings')):3
  let busOpen=location.hash==='#bus'||query.get('bus')==='open'
  let lastPanel=location.hash
  function share(){
    const q=new URLSearchParams({to:place().id,profile:profile(),date:el('date').value,lane})
    if(el('out')){q.set('out',times[0]);q.set('back',times[1])}
    if (el('outings'))q.set('outings',outings)
    q.set('mode',selectedMode())
    for (const a of el('choice').querySelectorAll('a[href*="commute-map/"]')){
      const url=new URL(a.href)
      for(const key of ['out','back']) if(q.has(key))url.searchParams.set(key,q.get(key))
      a.href=url.href
    }
    const showTimetable=busOpen&&!el('bus').hidden
    const comparing=el('comparisons').open
    if(comparing&&showTimetable)q.set('bus','open')
    if(comparing&&showTimetable)q.set('compare','open')
    const fragment=showTimetable&&(!comparing||lastPanel==='#bus')?'#bus':
      comparing?'#comparisons':['#bus','#comparisons'].includes(location.hash)?'':location.hash
    history.replaceState(null,'','?'+q+fragment)
    el('share').textContent='Copy trip link'
  }
  el('share').onclick=async()=>{
    share()
    try{await navigator.clipboard.writeText(location.href);el('share').textContent='Link copied'}
    catch{el('share').textContent='Copy the address bar link'}
  }
  function renderTrip(){
    const p=place(),who=profile(),d=decision(p,who,selectedMode()),date=el('date').value
    const [photo,caption,month]=pics[p.corridor]
    const {cycling,mode}=d
    const routeLabel=({bike:'Pedal bike',ebike:'E-bike',ada:'Mobility aid',walk:who==='group'?'Group access':who==='stroller'?'Stroller':'Walking'})[mode]
    const access = {marina_village:cycling?['marina-bike','Stands outside Mainland Bar in 2024. Check space.']:['market-deli','Coffee and supplies at 801 Seabreeze from 7 am.'],speedway:['speedway-store','South sidewalk approach. Watch the active forecourt.'],las_olas:['las-olas-market','City lists a rack at Oceanside Park. Produce on Sunday Dec 27.'],bocean:['clipper-coffee','Café listed 6 am–3 pm in the east lobby.'],anchor_beach:['anchor-gate','State site FL2263. The gate is about 220 m from the sand.'],holiday_beach:['holiday-walk','Public access FL2150. The marked crossing and approach were checked against county aerials.'],pier66_dining:['pier66-walk','Elate in the lobby welcomes non-guests. Published hours are 6 am–3 pm.'],pelican_wt5:['taxi-day','Allow 35–45 minutes between boats. Confirm the final pickup at F5.'],beach_south:[cycling?'park-bike':'beach-park-walk',cycling?'South rack visible in June 2024. Current space unconfirmed.':'Use the pedestrian signal near Harbor Drive. Curb and ramp access unverified.'],beach_park:['beach-park-walk','1100 Seabreeze is the park listing. The lot is at 700 Seabreeze.']}[p.id]
    const clock=who==='stroller'||who==='group'?p.stroller:p.walkTime
    const labels=[['walk',who==='stroller'||who==='group'?'With stroller':'Walking',clock],['ada','Mobility scooter',p.adaTime],['bike','Pedal bike',p.bikeTime],['ebike','E-bike / trike',p.ebikeTime]]
    const errands=p.id==='publix'||p.id==='walgreens'
    const alerts={
      '2026-12-26':'4 pm check-in. NWS warned of dangerous rip currents through 7 pm and forecast gusts to 24 mph. Skip swimming and exposed cycling. Prefer a sheltered fitting in calm, dry conditions.',
      '2026-12-27':'High rip current risk forecast. Stay on dry sand. High tide around 10:45 am. Possible showers after 10 am.',
      '2026-12-28':cycling?'Dec 26 forecast showed possible gusts to 21 mph. Avoid an exposed first ride in strong wind.':'',
      '2026-12-31':'No midnight return on Route 40. Beach stops have last trips around 10:30 pm. Allow for New Year’s Eve closures.',
      '2027-01-01':'New Year’s Day uses the Sunday bus schedule.',
      '2027-01-02':'Checkout is at 10 am. Arrange collections earlier.'
    }
    const holidayHours={
      '2026-12-27':'Walgreens pharmacy closed. Publix pharmacy 11 am–6 pm.',
      '2026-12-31':'Publix groceries close at 9 pm.',
      '2027-01-01':'Publix groceries 7 am–7 pm, pharmacy closed. Walgreens store 8 am–6 pm, pharmacy 9 am–5 pm except 1:30–2 pm.'
    }
    const special=[alerts[date],errands&&holidayHours[date]].filter(Boolean).join(' ')
    el('choice').innerHTML=`<article class="feature">
      <div class="verdict">
        <p class="label">${routeLabel} &nbsp; / &nbsp; ${esc(cycling?p.bikeDist:p.walkDist)} mapped</p>
        <h2>${esc(d.title)}</h2><p>${esc(d.reason)}</p>
        ${mode==='ebike'?'<p class="sub">Use a legal pedal-assist model. Turn the motor off to push. Follow posted limits and yield to people on foot.</p>':''}
        ${special?'<p class="warning">'+special+'</p>':''}
        <a class="button" href="${map(p,mode)}">${d.grocery && mode==='walk'?'View the walking route':'View this route'} ↗</a>
      </div>
      ${p.id==='anchor_beach'?'<figure style="padding:20px;background:#edf5ef"><a href="https://www.google.com/maps/@?api=1&amp;map_action=pano&amp;pano=GywB2EUYnTcBa6T-NmTDWA&amp;heading=112&amp;pitch=-3&amp;fov=40">See the Anchor Drive entrance in Street View ↗</a><p>June 2024 · South Ocean Lane</p></figure>':`<figure><img alt="${caption}" src="../../commute-map/streetview/sv_${photo}.jpg"><figcaption>${caption} · Google Street View · ${month}</figcaption></figure>`}
    </article>
    <div class="legs">
      <div><h3>01 &nbsp; ${!cycling&&(d.west||parseInt(p.walkTime)>18)&&who!=='pair'?'Pavement and access':'Getting there'}</h3><p>${esc(d.out)}</p>${cycling?'<p><a href="../#'+(['marriott','sealevel'].includes(p.id)?'water':p.id.startsWith('beach_')?'directions':'other-places')+'">See the guide →</a></p>':'<p class="sub">'+esc(p.crossing)+'</p>'}${access?`<p class="sub">${access[1]} <a href="${evidence(access[0])}">Source ↗</a></p>`:''}</div>
      <div><h3>02 &nbsp; Getting home</h3><p>${esc(d.back)}</p></div>
    </div>
    <div class="times">${labels.map(([m,name,t])=>`<a href="${map(p,m)}"><span>${name} ↗</span><strong>${esc(t)}</strong><small>${p.cycleRoundTrip&&['bike','ebike'].includes(m)?p.cycleRoundTrip:doubleTime(t)==='Check return'?'Review both legs':doubleTime(t)+' both ways'}</small></a>`).join('')}</div>
    <p class="fine">Map estimates for one leg. Beach Park’s south entrance uses different bike routes out and back. Other round-trip estimates double the one-way time. Add waits, locking, transfers and bridge openings. ${who==='stroller'||who==='group'?'Bike times describe individual adult riders only.':''}</p>
    <details><summary>Route limitations and backup options</summary>
      <p>${esc(p.bikeLabel)}. ${esc(p.bikeDetail)}</p>
      <p>${esc(p.adaDetail)}</p>
      <p>${d.beach?'The public entrance is distinct from <a href="'+evidence('surf-club')+'">the private Surf Club</a>. ':''}${d.taxi?'<a href="../vendors/?mode=water-taxi-f5">Review fare and boarding conflicts</a>. ':''}Check a <a href="${evidence('rideyellow-meter')}">metered cab</a> or <a href="${evidence('ilimo')}">a prearranged ride with a seat</a> as a fallback. <a href="${notes}routes.md">Route evidence ↗</a></p>
    </details>`
    const chair=d.beach && who==='mobility'
    const area=({beach_park:'beach_south',marriott:'holiday_beach',sealevel:'holiday_beach',wt6:'marina_village',pier66_main:'pier66_dining',pelican_wt5:'pier66_dining'})[p.id]||p.id
    const feed=d.grocery?grocery:chair?beach:local[area]
    el('bus').hidden=!feed
    el('bus').innerHTML=''
    if(feed)renderBus(feed,chair,date,chair?local[area]:null,alternateBoarding(local,area))
    el('road').hidden=!(d.west||who==='group'||who==='stroller'||p.id==='pier66_dining')
    el('road').innerHTML=`<details><summary>Vehicles, child seats and bridge restrictions</summary>
      <p>FDOT lists 30 mph on Seabreeze and 35 mph across the SE 17th Street bridge. These centerline values cannot verify signs in each direction. The <a href="${evidence('prime-sirius')}">Prime agreement</a> excludes state roads including this corridor. Confirm both directions, parking, charging, insurance and authorized drivers with any other LSV supplier. <a href="${notes}road.md">FDOT query and assumptions ↗</a></p>
      <p>A seven-seat minivan leaves at least three people needing another ride. For ten, check baggage and child-seat installation in a chauffeured van. For car travel, arrange a compatible rear-facing restraint within the seat limits. <a href="https://www.nhtsa.gov/vehicle-safety/car-seats-and-booster-seats">NHTSA guidance ↗</a></p></details>`
    if(!Object.hasOwn(lanes,lane)) lane=chooseLane(p,who,mode)
    renderOffers()
  }
  function renderBus(feed,chair,date,original,nearby){
    const blocked=boardingBarriers(original)
    const stop=id=>`<a href="${esc(feed.stops[id].url)}">#${esc(id)} ${esc(feed.stops[id].name)} ↗</a>`
    const fare=byId.get('route-40').price
    const disabled=profile()==='mobility' && boardingBarriers(feed).length>0
    el('bus').innerHTML=`${blocked.length?'<p class="warning">At the selected beach, BCT flags '+esc(blocked.join(', '))+' as inaccessible for wheelchair boarding. The schedule below is for a different beach.</p>':''}<details${busOpen?' open':''}><summary>${disabled?'Boarding barrier':chair?'Sebastian Street sand chair':'Other option'} · Route 40 bus times</summary><div class="section-head"><div><p class="label">Broward County Transit · Route 40</p><h2>${chair?'Alternate beach trip for a sand chair':feed.note?'Stops near '+esc(place().name):'Harbor Shops by bus'}</h2></div><a href="${evidence('route-40')}">${fare?money(4*fare.amount)+' for two adults round trip':'See fares'} ↗</a></div>
    <p>${chair?'Sebastian Street is a different beach. City chair hours are 10 am–4:30 pm. Check <a href="'+evidence('beach-chair')+'">availability, assistance and any fee</a>. Allow time from the stop to the sand. Confirm space on the bus and a usable curb at both ends.':feed.note?esc(feed.note):'Allow for the walk to the pickup, the crossing from Cordova to the shops, and the walk back. The two directions use different stops.'}</p>
    <p><b>Stop #2498.</b> The west crossing at Parkway is uncertain. Only cross on an open marked crossing with a working pedestrian signal. <a href="../#racks">Alternative via Mayan and SE 23rd</a> · step-free access unverified.</p>
    <p class="fine">${disabled?'Do not rely on these stops for wheelchair boarding. ':''}This is a separate trip without bikes. Times cover the bus ride only. Allow for getting to each stop and the last stretch to the entrance.</p>
    <div class="controls"><label>Ready at outbound stop<input type="time" id="out" required value="${times[0]}"></label>
    <label>Ready at return stop<input type="time" id="back" required value="${times[1]}"></label></div>
    <div id="departures" aria-live="polite"></div>
    <p class="fine">Eastern time · Scheduled estimates only. Check <a href="https://myride.broward.org/">MyRide</a> for detours, live arrivals and boarding conditions. <a href="${esc(feed.source)}">Schedule source ↗</a> · ${checkedAt(feed.checkedAt)}</p></details>`
    function update(){
      const root=el('departures')
      if(!el('out').value||!el('back').value){root.textContent='Set both times to see departures.';return}
      times=[el('out').value,el('back').value]
      const s=schedule(feed,date,...times)
      if(!s){root.textContent='No service data for this date.';return}
      const box=(leg,t,dir)=>`<div><span>${dir}</span><strong>${t?fmt(t.depart)+' → '+fmt(t.arrive):'No matching bus'}</strong><p>${stop(leg.from)}<br>to ${stop(leg.to)}</p></div>`
      const warnings=[]
      if(!s.first || !s.back) warnings.push('No usable same-day pair after the selected times.')
      if(s.first && times[1]<=s.first.arrive) warnings.push('Allow time for the visit and the walk between stops.')
      if(s.back===s.last) warnings.push('This is the last scheduled return. There is no later bus in this schedule.')
      if((date==='2026-12-26' && s.first?.depart<'16:00')||(date==='2027-01-02' && s.back?.arrive>='10:00')) warnings.push('Outside the house stay. Check-in is at 4 pm and checkout at 10 am.')
      if(chair && (s.first?.arrive>='16:30'||s.back?.depart<='10:00')) warnings.push('The schedule misses beach chair hours.')
      if(disabled)warnings.push('At least one stop is flagged as inaccessible for wheelchair boarding.')
      const warning=warnings.join(' ')
      const alternative=alternateStop(feed,s)
      const extra=alternative?'<p><a href="../#racks">Same bus at #1897 instead of #2498</a> · '+(alternative.boarding?'Board':'Get off')+' near Pier Sixty-Six at about <b>'+fmt(alternative.time)+'</b>. Allow extra time via Mayan and SE 23rd.</p>':''
      const other=nearby && schedule(nearby,date,...times)
      const boarding=other && other.first && other.back ? `<details><summary>Other stops with wheelchair boarding · ${nearby.outbound.to==='3620'?'Bahia Mar area':'Holiday and Beach Park'}</summary>
        <p>${esc(nearby.note)} BCT marks all four boarding points accessible. Continuous curb, sidewalk, sand and device access remain unverified.</p>
        <p>For the times entered · Out from #${nearby.outbound.from} at <b>${fmt(other.first.depart)}</b> to <a href="${esc(nearby.stops[nearby.outbound.to].url)}">#${nearby.outbound.to}</a> at ${fmt(other.first.arrive)}. Back from <a href="${esc(nearby.stops[nearby.return.from].url)}">#${nearby.return.from}</a> at <b>${fmt(other.back.depart)}</b> to #2498 at ${fmt(other.back.arrive)}. ${other.back===other.last?'Last scheduled return. ':''}
        <a href="../#racks">To avoid the west Parkway crossing, stay aboard to #1897 at ${fmt(alternateStop(nearby,other).time)}.</a>
        ${(date==='2026-12-26' && other.first.depart<'16:00')||(date==='2027-01-02' && other.back.arrive>='10:00')?'Outside the house stay.':''} ${times[1]<=other.first.arrive?'Allow time for the visit and extra distance.':''}</p></details>` : ''
      root.innerHTML=`<div class="legs">${box(feed.outbound,s.first,'Out · '+s.service)}${box(feed.return,s.back,'Back · '+s.service)}</div>
        ${extra}${warning?'<p class="warning">'+warning+'</p>':''}
        <p>${s.back && s.back.depart<=s.reserve.depart?'For a backup, aim for <b>'+fmt(s.reserve.depart)+'</b> or earlier. ':''}The last scheduled return leaves at ${fmt(s.last.depart)}.</p>${boarding}`
      share()
    }
    const timetable=el('bus').querySelector('details')
    timetable.ontoggle=()=>{
      if(!timetable.isConnected||busOpen===timetable.open)return
      busOpen=timetable.open
      if(busOpen)lastPanel='#bus'
      share()
    }
    el('out').oninput=el('back').oninput=update
    update()
  }
  function renderOffers(){
    el('lanes').innerHTML=Object.entries(lanes).map(([k,[label]])=>`<option value="${k}" ${k===lane?'selected':''}>${label}</option>`).join('')
    const [,title,note,ids]=comparisonFor(lane,el('date').value), list=ids.map(id=>byId.get(id))
    const exampleDates={seatedgap:['27','28'],bananapair:['28'],cloudpickup:['26'],sunboat:['29'],riverboat:['29'],lowstep:['28'],longskis:['29'],dine:['29'],keepbikes:['27','28'],privatewater:['29','jan1'],assist:['29'],lagoon:['30'],waterbikes:['30'],jetcar:['29'],powerboat:['29'],sundaybikes:['27'],waterid:['29'],fourbikes:['28'],carriers:['28','31'],weekdays:['28'],nearby:['28'],trial:['27','28','29'],delivery:['27','28','29'],jetski:['26','27','28','29'],singlemobility:['26'],mobilepair:['26'],mobilesplit:['26'],mobilefit:['26'],jetgroup:['28','29'],ocean:['28','29'],park:['30'],familywater:['29','30']}
    const mismatch=exampleDates[lane]&&!exampleDates[lane].some(day=>el('date').value===(day==='jan1'?'2027-01-01':'2026-12-'+day))
    const gap=costGap(lane,list)
    const groupModes=[...new Set(list.flatMap(r=>r.modes))]
    const waterTrip=['sunboat','riverboat','longskis','dine','dock','slips','mobile','jetcar','powerboat','waterbikes','lagoon','privatewater','familywater','jetski','ocean','jetgroup','waterid','charterskis','charter'].includes(lane)
    const waterSections={sunboat:'sun-dania',riverboat:'sun-river',longskis:'long-skis',dine:'dine',jetcar:'jetcar',waterid:'water-id',charter:'charter-skis',charterskis:'charter-skis',
      powerboat:'other-water',waterbikes:'other-water',lagoon:'other-water',privatewater:'family',familywater:'family',slips:'docks',dock:'docks',mobile:'docks'}
    const target=lane==='jetski'&&el('date').value==='2026-12-27'?'pick-jet':waterSections[lane]||'water'
    const linkNote=waterTrip?'<p class="fine">The route above is for <b>'+esc(place().name)+'</b>. <a href="../#'+target+'">Find the launch and return for these offers →</a></p>':''
    el('offers').innerHTML=`<h3>${title}</h3><p>${note}</p>${linkNote}${mismatch?'<p class="warning">No matching checkout for this date in this comparison. The prices below are dated examples.</p>':''}${gap?'<p class="gap">'+esc(gap)+'</p>':''}
      <div class="offer-grid">${list.map(r=>`<article>
        <span class="badge ${r.status}">${statuses[r.status]}</span><h4><a href="${evidence(r.id)}">${esc(r.vendor)} ↗</a></h4><p>${esc(r.product)}</p>
        ${offerPhoto(r.id)}
        <div class="offer-price"><strong>${esc(priceLabel(r.price))}</strong><p>${esc(r.price?.unit||'Request exact terms')}</p></div>
        ${r.price?.hold!=null?'<p>Refundable security · '+money(r.price.hold)+'</p>':''}
        <p class="fine">${kinds[r.checks[0].kind]} · ${checkedAt(r.checks[0].checkedAt)}</p>
        <p class="constraint">${esc(r.con)}</p>
        ${lane==='seatedgap'||r.status==='booked'?`<p>${esc(r.next)}</p>`:''}
        <details><summary>Benefit and evidence</summary><p>${esc(r.pro)}</p>${lane==='seatedgap'||r.status==='booked'?'':`<p>${esc(r.next)}</p>`}<a href="${evidence(r.id)}">View all evidence ↗</a></details>
      </article>`).join('')}</div>
      <div class="links"><a class="button" href="../vendors/?${ids.length===1?'offer':'compare'}=${ids.join(',')}">${ids.length===1?'See offer':'Compare full terms'} ↗</a>${groupModes.map(m=>`<a href="../vendors/?mode=${m}">All ${esc(modes[m].toLowerCase())} ↗</a>`).join('')}<a href="../#${guideTarget(groupModes[0])}">Mode guide ↗</a></div>
      <p class="fine">Selected examples for comparison. The date changes the timetable, while each offer keeps its own dates and quantity. Missing charges and holds are unknown. Only records marked booked have a reservation. Delivery must be verified separately.</p>
      ${['pedal','electric','mobility'].includes(lane)?`<div class="controls usage"><label>Planned outings during the rental<select id="outings">${[1,2,3,4,5,6].map(n=>`<option value="${n}" ${outings===n?'selected':''}>${n} ${n===1?'outing':'outings'}</option>`).join('')}</select></label>
        <div><h3>Cost per outing for two people</h3><p id="usage" aria-live="polite"></p><p class="fine">Shown price divided by outings. Excludes unknown fees and refundable holds. <a href="${notes}ride.md">See short and weekly rates ↗</a></p></div></div>`:''}`
    if(el('outings')){
      const calculate=()=>{
        outings=Number(el('outings').value)
        const examples=lane==='mobility'?list.slice(0,2):list
        el('usage').textContent=examples.map(r=>{const v=perOuting(r,outings);return v==null?null:r.vendor+' ('+r.price.unit+') · '+money(v)+' per outing'}).filter(Boolean).join('\n')||'No comparable amounts.'
        share()
      }
      el('outings').onchange=calculate
      calculate()
    }
    share()
  }
  el('lanes').onchange=e=>{lane=e.target.value;renderOffers()}
  let compareOpen=location.hash==='#comparisons'||query.get('compare')==='open'
  el('comparisons').open=compareOpen
  el('comparisons').ontoggle=()=>{
    if(compareOpen===el('comparisons').open)return
    compareOpen=el('comparisons').open
    if(compareOpen)lastPanel='#comparisons'
    share()
  }
  el('planner').onchange=e=>{if(e.target.id!=='date')lane=null;renderTrip()}
  el('planner').onsubmit=e=>e.preventDefault()
  const count=key=>rows.filter(r=>r.status===key).length
  el('review').innerHTML=`<p class="label">Evidence across all modes</p><h2>What still needs checking</h2>
    <div class="links"><a href="../vendors/?list=all">${rows.length} records</a><a href="../vendors/?status=conflict">${count('conflict')} conflicting</a><a href="../vendors/?status=quote">${count('quote')} need quotes</a><a href="../vendors/?status=lead">${count('lead')} undated leads</a></div>
    <p>See the <a href="../vendors/?review=repeat">${rows.filter(r=>r.checks.some(c=>c.review==='repeat')).length} independently rechecked records</a> and <a href="../vendors/?review=challenger">${rows.filter(r=>r.checks.some(c=>c.review==='challenger')).length} new alternatives</a>. Each check applies only to its stated fact. The review could not establish simultaneous rentals or holiday handoffs from published rates alone.</p>
    <div class="links">${[['ride','Bikes and mobility'],['routes','Routes and transit'],['road','Group vehicles'],['review','Independent review']].map(([file,label])=>`<a href="${notes}${file}.md">${label} ↗</a>`).join('')}</div>`
  renderTrip()
  el('loading').hidden=true
  if(location.hash==='#review') el('checks').open=true
  if(location.hash==='#comparisons') el('comparisons').scrollIntoView()
  if(location.hash==='#bus'&&!el('bus').hidden)el('bus').scrollIntoView()
}
Promise.all([loadRows(),load('route40'),load('route40-beach'),load('route40-local')]).then(launch).catch(e=>{
  el('loading').innerHTML='The full report could not load. Check the <a href="../../commute-map/">route map</a> or <a href="../vendors/">offer registry</a> directly.'
  console.error(e)
})
