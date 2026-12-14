import {mealResearch} from './food-check.js?v=family5'
import {photoReview,wireReview} from './photo-review.js?v=family5'
import {vrboReview} from './vrbo-coast.js?v=family5'
import {waterfrontReview} from './waterfront.js?v=family5'
import {scenicReview} from './scenic.js?v=family5'
import {hendrickReview} from './hendrick.js?v=family5'
import {showSweep} from './food-sweep.js?v=coast1'
import {statewide} from './statewide.js?v=tide3'
import {shortlist,listed} from './shortlist.js?v=family5'
import {loadAudit} from './audit.js?v=tide1'
// This view surfaces search evidence. A hit in a date column never means a booking.
let activeMap
const dates=['Dec 25–31','Dec 25–Jan 1','Dec 26–Jan 1','Dec 26–Jan 2','Dec 27–Jan 2']
const areas={
 outer:['Northern barrier',26.272,-80.082],
 extension:['Deerfield & north',26.3164,-80.0756],
 north:['Fort Lauderdale',26.135,-80.104],
 barrier:['Barrier island',26.179,-80.098],
 central:['Hollywood Beach',26.016,-80.116],
 sunny:['Sunny Isles',25.941,-80.121],
 south:['Miami Beach',25.809,-80.125],
 key:['Key Biscayne',25.69,-80.159]
}
function coast(groups,focus){
  const el=document.getElementById('coast')
  if(!el)return
  if(!window.maplibregl){
    const script=document.createElement('script')
    script.src='../vendor/maplibre-gl.js'
    script.onload=()=>{if(window.maplibregl&&el.isConnected)coast(groups,focus)}
    document.head.append(script)
    return
  }
  try{
    activeMap?.remove()
    activeMap=new maplibregl.Map({container:el,style:'https://tiles.openfreemap.org/styles/positron',center:[-80.12,26.0],zoom:8.5,scrollZoom:false})
    activeMap.fitBounds([[-80.21,25.65],[-80.05,26.40]],{duration:0,padding:45})
    const boundaries=groups.flatMap(([key,g])=>{
      const bounds=new URL(g.windows[0].url).searchParams.getAll('mapBounds')
      if(bounds.length!==2)return []
      const [[bottom,left],[top,right]]=bounds.map(b=>b.split(',').map(Number))
      return [{type:'Feature',properties:{key},geometry:{type:'Polygon',coordinates:[[[left,bottom],[right,bottom],[right,top],[left,top],[left,bottom]]]}}]
    })
    activeMap.on('load',()=>{
      if(!el.isConnected)return
      activeMap.addSource('bounds',{type:'geojson',data:{type:'FeatureCollection',features:boundaries}})
      activeMap.addLayer({id:'selected',source:'bounds',type:'fill',filter:['==','key',document.querySelector('.chosen')?.dataset.region||'central'],paint:{'fill-color':'#0b8372','fill-opacity':0.17,'fill-outline-color':'#185249'}})
    })
    activeMap.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right')
    for(const [key] of groups){
      const [name,lat,lon]=areas[key]
      const b=document.createElement('button')
      b.className='pin'
      b.textContent=name
      b.onclick=()=>focus(key)
      new maplibregl.Marker({element:b}).setLngLat([lon,lat]).addTo(activeMap)
    }
    window.addEventListener('hashchange',()=>{activeMap?.remove();activeMap=null},{once:true})
  }catch{el.textContent='Map unavailable. The same search areas are listed alongside.'}
}
export function research({site,coverage,screened,uberDelivery,stays,axes,weights,page,escape:e,join,link,fit,tile,dollars,researchLink}){
  if(location.hash==='#research/views'){
    page.innerHTML=scenicReview(screened)
    return
  }
  if(location.hash==='#research/hendrick'){
    page.innerHTML=hendrickReview(screened)
    return
  }
  if(location.hash==='#research/waterfront'){
    page.innerHTML=waterfrontReview(screened)
    page.querySelector('#wf-jump').onchange=event=>{
      const card=document.getElementById(event.target.value)
      if(!card)return
      card.focus({preventScroll:true})
      card.scrollIntoView({block:'start'})
      event.target.selectedIndex=0
    }
    return
  }
  if(location.hash==='#research/vrbo'){
    page.innerHTML=vrboReview(stays,screened)
    return
  }
  const groups=Object.entries(coverage).sort(([a],[b])=>areas[b][1]-areas[a][1])
  const priced=groups.reduce((sum,[,g])=>sum+g.windows.reduce((n,w)=>n+w.priced,0),0)
  const evidence=groups.flatMap(([key,g])=>(g.candidates||[]).map(c=>({...c,key})))
  const archive=groups.flatMap(([key,g])=>Object.entries(g.titles||{}).map(([name,sequence])=>({key,name,sequence})))
  const reference=stays.filter(s=>s.status)
  const alternatives=shortlist(stays).filter(s=>s.restriction&&s.compareWith)
  const shots=(folder,n)=>join(Array.from({length:n},(_,i)=>`<button class="photo" data-screen="${folder}" data-index="${i}"><img src="photos/${folder}/0${i}_t.webp" alt="${folder} · listing image ${i+1}"></button>`))
  page.innerHTML=`${photoReview(stays,uberDelivery.stays)}
   <section class="intro"><div><span class="kicker">Research · Dec 12–13, 2026 ET</span><h2>Search notes and evidence</h2>
   <p>Direct quotes plus searches on Vrbo and Airbnb for nine adults and a one-year-old. See the dates, prices and titles behind the shortlist.</p></div><a href="../">Full original explorer ↗</a></section>
   <div class="links subnav"><a href="#new-meals" data-anchor="new-meals">Meals &amp; delivery</a><a href="#coast-results" data-anchor="coast-results">Both sites · search log</a><a href="#full-party" data-anchor="full-party">All bedroom counts</a><a href="#zones" data-anchor="zones">4+ bedrooms</a><a href="#leads" data-anchor="leads">Vrbo listings</a><a href="#watch" data-anchor="watch">Near misses</a><a href="#rank" data-anchor="rank">Ratings</a><a href="#index" data-anchor="index">Original index</a></div>
   <section class="paper wcheck"><div class="kicker">Statewide brief · Dec 13</div>
    <h2>Could we spend the afternoon on the porch?</h2>
    <p>Start with the view from a chair just outside the living room. Can we eat there, see people coming and going on the sand and step back inside for a nap or a call? Look for a table, open doors and a short route to the beach. A high balcony, a quiet dune or a parking lot can change that experience even when a listing says “beachfront.”</p>
    <p>The group limit is $25,000 including taxes and required fees. Any Florida neighborhood can work. Compare the full price for our dates, interior space, sleeping together, food on foot and access to the sand. Check four couples’ rooms, a bed for adult nine, safe crossings and a usable route with a stroller. Flag neighborhood safety, holiday crowds and child barriers for verification.</p>
    <p><a href="#stay/villa-del-sol">Villa Del Sol</a> sets the benchmark at <b>$13,606.08</b> (SkyRun · Dec 13 · Dec 26–Jan 1). Four king rooms and nine mapped stops, with the Sandbar parking lot between the house and the beach. <a href="#stay/gritz-carlton">Gritz Carlton</a> has five mapped stops, direct beach stairs and a covered table above the dune for <b>$13,567</b> (Vrbo · Dec 13 · Dec 26–Jan 1). Choose a $1,500 refundable deposit or $59 coverage. It is nonrefundable and the Panhandle tends to be cooler. <a href="#compare/villa-del-sol,gritz-carlton">Compare the two homes →</a></p>
    <div class="links"><a href="#statewide" data-anchor="statewide">See 52 Vrbo results pages ↓</a>${link('https://github.com/prateekarora090/fl-beach-stays-2026/issues/3','Research follow-up · issue #3')}</div></section>
   ${mealResearch(stays,link,dollars)}
   <section class="paper meal-review" id="coast-results">Loading search results…</section>
   <section class="paper wcheck" id="statewide"><h2>Where we looked on Vrbo &amp; Airbnb</h2>
   <div id="statewide-table">Loading the statewide search log…</div>
   <p><b>Dec 13 zero-cap corridor sweep (Vrbo + Airbnb):</b> We followed up by slicing every Florida coastal corridor into tight map boxes across three windows (Dec 26–Jan 1, Dec 26–Jan 2 Sat–Sat, Dec 27–Jan 2) with zero 270/300 result caps and untagged village checks across Pinellas, Sarasota/AMI, SWFL, Southeast &amp; Northeast Atlantic, and 30A/Emerald Coast. That sweep uncovered 10 new Research homes above (including <a href="#stay/great-expectations">Great Expectations · $11,396 for 7 nights</a> next to Gritz Carlton and <a href="#stay/dunes-101">Dunes 101 · $4,539</a> at half the price of Dunes 205) plus major Airbnb-vs-Vrbo arbitrage: <a href="#stay/rendon-house">Daytona ($7,369 Airbnb vs $11,982 Vrbo)</a>, <a href="#stay/dune-allen-4kings">Dune Allen ($6,654 Airbnb vs $9,121+ Vrbo)</a>, <a href="#stay/grand-pelican">Grand Pelican ($12,461 Airbnb vs $15,481+ Vrbo)</a> and <a href="#stay/quiet-tide">Quiet Tide ($11,965 Airbnb vs $11,802+ pre-tax Vrbo)</a>.</p>
   <div class="links">${link('data/vrbo-statewide.json','Initial Vrbo log')}${link('data/statewide-vrbo-airbnb-sweep.json','Zero-cap Vrbo + Airbnb sweep')}${link('data/delivery.json','All Uber Eats delivery checks')}${link('data/delivery-statewide-additions.json','Statewide additions delivery')}${link('data/quotes.json','Checkout evidence')}</div>
   <details><summary>Other leads worth checking</summary>
    <p>Vrbo · Dec 13, 2026 ET · Search cards only, tax unverified. ${link('https://www.vrbo.com/9513467ha?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1','Beach Place 111')} showed $1,986 for Dec 26–Jan 2. Checkout failed twice. Madeira Beach has 12 mapped stops by John’s Pass across Gulf Boulevard, but cars and pavement sit below this balcony. Three bedrooms contain five queens. ${link('https://rentals-johnspasscondos.escapia.com/Unit/Details/167700','Confirm linens for ten')} and the full price.</p>
    <p>${link('https://www.vrbo.com/1416856','Cliffview · Blue Mountain Beach')} showed $4,602 for Dec 26–Jan 2 before tax confirmation. The screened dining porch and direct boardwalk are appealing. The nearest restaurant named by the host is 0.6 mile away, beyond the ten-minute sample. ${link('https://www.vrbo.com/791252','Port St. Joe · screened porch')} showed $4,575 for Dec 26–Jan 1 with five double or larger rooms and a bunk room. Coffee and restaurant walks need verification.</p>
    <p>${link('https://www.vrbo.com/5589676','Sunrise Pearl')} in South Ponte Vedra showed $11,511 for Dec 27–Jan 2. Seven bedrooms but no food in the ten-minute map sample. ${link('https://www.vrbo.com/5223362','Island Girl')} in Fort Myers Beach already showed $26,143 ($1,143 above target) for Dec 26–Jan 1 before tax confirmation. Verify the paths to food for ${link('https://www.vrbo.com/1025702','Surf Song in Melbourne Beach')} and the room count for ${link('https://www.vrbo.com/2313868','Vilano Beach')} before shortlisting.</p>
   </details></section>
   <div class="links"><a href="#stays/pairs">Two units · Separate bookings and the original W search →</a></div>
   ${alternatives.length?`<section class="short-checks"><h2>Different dates</h2>
    ${join(alternatives.map(researchLink))}
    ${alternatives.some(s=>s.town==='Anna Maria')?`<p class="fine"><a href="https://www.annamarialifevacationrentals.com/area-guide/getting-here/" target="_blank" rel="noreferrer">Sarasota Bradenton (SRQ)</a> is the nearest airport for Anna Maria. <a href="https://weatherspark.com/m/16814/12/Average-Weather-in-December-in-Anna-Maria-Florida-United-States" target="_blank" rel="noreferrer">Late December averages</a> are about 70°F by day and 57°F at night.</p>`:''}</section>`:''}
   <section id="full-party" aria-label="Full party, all bedroom counts"><p>Loading full-party search records…</p></section>
   <section id="zones" class="zones"><div id="coast" aria-label="Map of regional search centers"></div><div>
   <div class="kicker">Initial search · 4+ bedrooms only</div>
   <h2>${priced.toLocaleString()} priced appearances</h2>
   <p>${groups.length} overlapping searches × five date windows. These searches overlap the table above. Do not add the totals. Counts repeat homes across dates and areas. Choose an area for its method and map bounds where recorded. Select a count to reopen that search.</p>
   <div class="scroll"><table class="audit"><thead><tr><th>Search area</th>${join(dates.map(s=>`<th>${s}</th>`))}</tr></thead><tbody>
   ${join(groups.map(([key,g])=>`<tr data-region="${key}"><th><button data-zone="${key}">${areas[key][0]}</button></th>${join(g.windows.map(w=>`<td>${w.url?link(w.url,String(w.priced)):w.priced}</td>`))}</tr>`))}</tbody></table></div>
   <div id="explain" class="paper"></div></div></section>
   <p class="fine">Fort Lauderdale to Miami is about ${link('https://www.travelmath.com/driving-time/from/Fort%2BLauderdale%2C%2BFL/to/Miami%2C%2BFL','36 minutes city to city')}. Beach departures and holiday traffic can take longer than an hour. The Daytona Beach Shores and central Gulf homes are roughly four hours from Miami.</p>
   <p class="caution"><b>Where the search stops.</b> These are observed map results. A missing result can reflect a map boundary, ranking, occupancy rules or a minimum stay. The two-unit checks are targeted. The Miami-area two-bedroom pass screened another 288 priced pins on the main dates for five adults plus an infant. Only selected partners were repriced for four adults. Northern extensions are exploratory. The Gulf houses were priced separately. No checkout, hold or payment was submitted.</p>
   <details class="paper wcheck"><summary>W Fort Lauderdale · 10 additional searches · no confirmed pair</summary><p>We searched the block around 401 N Fort Lauderdale Beach Blvd for two-bedroom units, once for five adults and the infant and once for four adults, on all five dates. 56 appearances across nine titles. None was clearly at the W. Owners can omit the building name and pins can be approximate. ${link('data/vrbo-w.json','All W searches')}</p></details>
   <section class="paper wcheck"><h3>Remaining agency checks</h3>
    <p>Strictly one roof or at most two real multi-bedroom units (no 3×1BR splits). For Anna Maria, confirm the current permitted guest count with each manager before paying. Villa Del Sol and Happy Ours both priced nine adults and one child. Four AMI direct agencies (<code>annamaria.com</code>, <code>islandreal.com</code>, <code>amilocals.com</code>, <code>beachhouseami.com</code>) plus TripAdvisor/FlipKey and Priceline require local checks.</p>
    <div class="links">${link('https://github.com/prateekarora090/fl-beach-stays-2026/issues/3','Statewide 6-zone brief (Issue #3)')}${link('https://github.com/prateekarora090/fl-beach-stays-2026/issues/1','Platform coverage ledger (Issue #1)')}</div></section>
   <section class="paper wcheck"><h3>Second Vrbo pass · whole properties</h3>
    <p>Vrbo · Checked Dec 12, 2026 ET. Two checkout previews for 9 adults and one infant. <a href="#stay/surfside-house">Surf Side · $7,295.96</a> has three bedrooms. <a href="#stay/bungalow">Beachside Bungalow · $17,410.87</a> reserves both connecting halves for seven nights. <a href="#compare/surfside-house,bungalow,bw6">Compare with Broadwalk →</a></p>
    <p>We removed bedroom minimums on the northern maps and checked lower occupancies for discovery. Neither a nine-minute drive nor a listing that omitted the infant passed the family screen. All 13 large Alexander layouts in the manager calendar review blocked Dec 29. Those calendar records can lag. In the Gulf, changing to Saturday checkout surfaced the connected duplex.</p>
    <div class="links">${join(['north','central','south','gulf'].map(key=>link('data/vrbo-second-'+key+'.json',key[0].toUpperCase()+key.slice(1)+' notes')))}</div></section>
   <section id="leads"><div class="line"><h2>Vrbo listing checks</h2><input type="search" id="find" placeholder="Search title, ID or area" aria-label="Search Vrbo"></div>
   <p class="fine">Vrbo · Checked Dec 12, 2026 ET. Five columns follow the dates above. Fees are included where shown. Taxes are unresolved unless stated. A dash means no price captured. Rows labeled nightly use pin rates. Repeat URLs merge into the first region listed in the data. The original ledgers retain all sightings. Expand a title for notes and links.</p>
   <div id="matches"></div><details class="paper"><summary>Map title inventory · ${archive.length} regional title records</summary><p class="fine">One row per title and region. Each column counts priced pins. Near-identical titles or listings can refer to the same home.</p><div id="titles"></div></details></section>
   <section id="watch"><div class="line"><h2>Why these didn’t make the cut</h2></div>
   <div class="cards"><article class="paper"><div class="researchpics">${shots('delray',3)}</div><h3>Highland Beach oceanfront</h3><a href="#research/vrbo">New checkout total, photos and delivery checks →</a><p>Vrbo · Checked Dec 12 · Dec 26 – Jan 1 · $20,390 shown · six bedrooms. Two hotel dining options about six minutes away. The only review, 4/10 in 2023, describes hot water, air-conditioning and pool issues. Current condition unknown.</p>
   <div class="links">${link('https://www.vrbo.com/2581017','Vrbo 2581017')}${link('https://www.vacationrenter.com/p/376997488','Guest account')}</div></article>
   <article class="paper"><div class="researchpics">${shots('surf',4)}${shots('coastal',2)}</div><h3>Two addresses near the Broadwalk</h3><p>Vrbo · Checked Dec 12 · Dec 27 – Jan 2 · $9,902 shown. Surf Side, $6,516 for 3BR, is about one minute from sand and four from coffee. Coastal Sunset, $3,386 for 2BR, has a 6.8/10 rating and a nonrefundable rate. Pins are ~180 m apart. Verify access, visitor rules and extra fees.</p>
   <div class="links">${link('https://www.vrbo.com/4535771','Surf Side')}${link('https://www.vrbo.com/pdp/lo/100924322','Coastal Sunset')}</div></article>
   ${join(reference.map(tile))}</div></section>
   <section id="rank"><div class="line"><h2>What matters most?</h2><button class="text" id="reset">Reset weights</button></div>
   <p>Family fit is a weighted average of seven editorial ratings out of 10. The default gives half the weight to beach access and staying together. A high score cannot confirm availability.</p>
   <div class="weightset">${join(axes.map((a,i)=>`<label>${a} <output>${weights[i]}</output><input type="range" min="0" max="50" step="5" data-weight="${i}" value="${weights[i]}"></label>`))}</div><div id="ranking"></div><p class="fine">Adjustments here only affect this table. Five closed rooms assume four couples and one other adult. The price rating uses the group total and discounts estimates. Quality includes reviews and condition. Baby and work scores reflect setup, with unknown barriers, stairs, desks and Wi-Fi counted as uncertainties.</p></section>
   <section id="index"><div class="line"><h2>Original planner index</h2><input type="search" id="legacy" aria-label="Filter original planner" placeholder="Filter ${site.options.length} records"></div>
   <p>The December 7 import carried over 49 listings, 403 photo records, 1,200 food pins and 35 beach polygons. The December 12 review found 63 listings on GitHub. Availability labels and estimates in the original planner are historical.</p>
   <div class="links">${link('https://fl-beach-stays-2026.pplx.app/','Perplexity original')}${link('../','Main planner')}${link('data/quotes.json','Quote records')}${link('data/walks.json','Walk estimates')}</div><div id="legacyList"></div></section>`
  wireReview(page)
  showSweep(page.querySelector('#coast-results'),dates,e,link,dollars)
  statewide(page.querySelector('#statewide-table'),dates,e,link,dollars,stays)
  loadAudit(page.querySelector('#full-party'),dates,e,link,dollars)
  page.querySelectorAll('[data-anchor]').forEach(a=>a.onclick=ev=>{ev.preventDefault();const target=document.getElementById(a.dataset.anchor);if(target.tagName==='DETAILS')target.open=true;target.scrollIntoView()})
  function focus(key){
    const g=coverage[key]
    if(activeMap?.getLayer('selected')) activeMap.setFilter('selected',['==','key',key])
    page.querySelectorAll('[data-region]').forEach(tr=>tr.classList.toggle('chosen',tr.dataset.region===key))
    document.getElementById('explain').innerHTML=`<div class="split"><b>${e(g.area||areas[key][0])}</b>${link('data/vrbo-'+(g.ledger||key)+'.json','Ledger')}</div><p>${e(g.geography||'')}</p><p>${e(g.method||'')}</p>`
  }
  page.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>focus(b.dataset.zone))
  focus('central')
  coast(groups,focus)
  function listingTable(arr,render){
    return `<div class="scroll"><table class="audit"><thead><tr><th>${arr.length} records</th>${join(dates.map(d=>`<th>${d}</th>`))}</tr></thead><tbody>${join(arr.map(render))}</tbody></table></div>`
  }
  const input=page.querySelector('#find')
  input.oninput=()=>{
    const q=input.value.toLowerCase().trim()
    const matches=c=>(c.name+' '+c.url+' '+areas[c.key][0]+' '+(c.area||'')).toLowerCase().includes(q)
    const other=alternatives.filter(s=>[s.name,s.id,s.town,...s.quotes.map(o=>o.url)].join(' ').toLowerCase().includes(q))
    const standard=evidence.filter(matches)
    page.querySelector('#matches').innerHTML=(q?join(other.map(researchLink)):'')+(q&&other.length&&!standard.length?'':listingTable(standard,c=>{
      const amounts=c.stay||c.nightly||[]
      return `<tr><th><details><summary>${e(c.name)} <small>${areas[c.key][0]} ${c.nightly&&!c.stay?'· nightly':''}</small></summary>
      ${join(['decision','screen','layout','beach','food','rating','stage'].filter(k=>c[k]).map(k=>`<p>${e(c[k])}</p>`))}${c.url?link(c.url,'Vrbo listing'):''}</details></th>
      ${join(dates.map((_,i)=>`<td>${Array.isArray(amounts[i])?'from '+dollars(Math.min(...amounts[i])):amounts[i]?dollars(amounts[i]):'–'}</td>`))}</tr>`
    }))
    page.querySelector('#titles').innerHTML=listingTable(archive.filter(matches),c=>`<tr><th>${e(c.name)} <small>${areas[c.key][0]}</small></th>${join([...c.sequence].map(n=>`<td>${n}</td>`))}</tr>`)
  }
  input.oninput()
  const sliders=[...page.querySelectorAll('[data-weight]')]
  const rerank=()=>{
    const w=sliders.map(b=>Number(b.value)),total=w.reduce((a,b)=>a+b)
    sliders.forEach((s,i)=>s.previousElementSibling.value=w[i])
    const points=s=>total?Math.round(s.scores.reduce((a,b,i)=>a+b*w[i],0)*10/total):fit(s)
    const list=shortlist(stays,'all','rankings').sort((a,b)=>points(b)-points(a))
    page.querySelector('#ranking').innerHTML=`<div class="scroll"><table class="audit"><thead><tr><th>${total?'Stay':'Using default weights'}</th>${join(axes.map(a=>`<th>${a}</th>`))}<th>Fit / 100</th></tr></thead><tbody>${join(list.map(s=>`<tr><th><a href="#stay/${s.id}">${s.name}</a></th>${join(s.scores.map(v=>`<td>${v}</td>`))}<td><b>${points(s)}</b></td></tr>`))}</tbody></table></div>`
  }
  sliders.forEach(s=>s.oninput=rerank)
  page.querySelector('#reset').onclick=()=>{sliders.forEach((b,i)=>b.value=weights[i]);rerank()}
  rerank()
  const legacy=page.querySelector('#legacy')
  legacy.oninput=()=>{page.querySelector('#legacyList').innerHTML=join(site.options.filter(s=>(s.name+' '+s.short+' '+s.id+' '+s.area).toLowerCase().includes(legacy.value.trim().toLowerCase())).map(s=>{
    const match=stays.find(v=>v.id===s.id&&listed(v))
    const src=s.links?.find(l=>/^https?:/.test(l.url))
    return `<div>${s.photos[0]?`<img loading="lazy" alt="" src="../${e(s.photos[0].thumb)}">`:'<span></span>'}<span><b>${e(s.short)}</b><small> · ${e(s.area)} · ${s.photos.length} photos</small></span>${match?`<a href="#stay/${s.id}">Guide →</a>`:src?link(src.url,'Source'):''}</div>`
  }))}
  legacy.oninput()
}
