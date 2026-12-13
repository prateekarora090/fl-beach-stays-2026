const url='data/food-sweep.json?v=walks2'
export async function showSweep(host,dates,e,link,dollars){
  if(!host)return
  try{
    const res=await fetch(url)
    if(!res.ok)throw new Error('Log unavailable')
    const log=await res.json()
    const rows=log.rows
    const air=rows.filter(r=>r.source==='Airbnb')
    const pages=log.airSearches.flatMap(s=>s.pages)
    const main=air.filter(r=>r.prices.some(Boolean))
    const states=[...new Set(rows.map(r=>r.status))].sort()
    host.innerHTML=`<div class="kicker">Search log · Dec 13 · Florida</div><h2>Check the rest of the search</h2>
      <p>${rows.length-air.length} Vrbo listings across 52 saved results pages. All property pages were checked for map pins. A fresh search with shopping, beachfront and oceanfront selected reported 112 results and returned ${new Set(log.liveVrbo.pages.flat()).size} distinct links across three pages, all in the original search.</p>
      <p>${pages.length} Airbnb pages produced ${main.length} distinct beachfront-filter results, including ${main.filter(r=>r.prices[2]).length} for Dec 26 – Jan 1, plus ${air.length-main.length} suggestions outside the filter. Regional searches recovered homes missing from the statewide pages. Some results are inland, out of state or a walk from the beach.</p>
      <p>These are listing IDs. The same home can appear on both platforms. Each price comes from a search card, before any additional tax or fees. Vrbo shows the lowest observation. Airbnb shows the last saved card per window. Only checkout previews above include verified taxes. Open a price to recheck it for ten people. A dash means no matching card was saved. A price alone does not establish availability or suitability.</p>
      <details><summary>Which beach areas had as many food stops as Anna Maria?</summary>
      <p>All 260 previously unregistered Florida Vrbo pins with a main-date card up to $25,000 and at least four advertised bedrooms got a street check. Of those, 33 had five or more food stops and 11 reached Villa Del Sol’s nine. That last group includes hotel room bundles, bayfront homes and two Daytona Ocean Walk listings with assigned units. A Perfect View combines a low deck with 18 mapped stops, but one bedroom is detached.</p>
      <p>Try “Most mapped stops” to inspect the names, distances and tradeoffs. The list includes snacks and coffee. A high count alone cannot tell you whether an Indian dinner will reach the house.</p></details>
      <div class="sweep-inputs">
        <label>Search<input type="search" placeholder="Town, listing, ID or restaurant" aria-label="Search the Florida sweep"></label>
        <label>Platform<select data-source><option value="">Both sites</option><option>Vrbo</option><option>Airbnb</option></select></label>
        <label>Review<select data-stage><option value="">All stages</option>${states.map(s=>`<option>${e(s)}</option>`).join('')}</select></label>
        <label>Card found<select data-slot><option value="">Any dates</option>${dates.map((d,i)=>`<option value="${i}">${d}</option>`).join('')}</select></label>
        <label>Order<select data-order><option value="check">Checked first</option><option value="walk">Most mapped stops</option><option value="price">Lowest card</option></select></label>
      </div><p data-count aria-live="polite"></p>
      <div class="scroll"><table class="audit"><thead><tr><th>Listing and stage</th><th>Food on foot</th>${dates.map(d=>`<th>${d}</th>`).join('')}</tr></thead><tbody></tbody></table></div>
      <div class="links"><button data-prev>Previous</button><button data-next>Next</button>${link(url,'Download search log')}${link('https://github.com/prateekarora090/fl-beach-stays-2026/pull/7','Related research · PR #7')}</div>
      <p>${rows.filter(r=>r.walk).length} listing pins have preliminary street routes. Each sample covers up to 800 m. Zero means no mapped match. A blank means the route is still unchecked. Delivery checks cover six new quotes plus the Ocean Walk lead. Venue status, safety, stroller access and holiday schedules need confirmation. Map data © ${link('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')}.</p>`
    const get=sel=>host.querySelector(sel)
    const prev=get('[data-prev]'),next=get('[data-next]')
    const limit=12
    let offset=0
    function display(){
      const source=get('[data-source]').value,stage=get('[data-stage]').value,slot=get('[data-slot]').value
      const order=get('[data-order]').value,q=get('input').value.trim().toLowerCase()
      const price=(r,i)=>r.prices[i]??(r.status==='Suggestion only'?r.extra?.[i]:null)
      const list=rows.filter(r=>(!source||source===r.source)&&(!stage||stage===r.status)&&
        (!slot||price(r,+slot))&&(!q||[r.id,r.town,r.title,r.note,r.walk?.flat()].join(' ').toLowerCase().includes(q)))
      const value=r=>order==='price'?price(r,slot?+slot:2)??Infinity:order==='walk'?-(r.walk?.length??-1):r.stay?0:r.status==='Needs review'?1:2
      list.sort((a,b)=>value(a)-value(b)||a.town.localeCompare(b.town)||a.id.localeCompare(b.id))
      get('[data-count]').textContent=list.length?`${offset+1}–${Math.min(offset+limit,list.length)} of ${list.length} · Lowest price sort uses the selected dates, or Dec 26 – Jan 1 by default.`:'No matches. Try clearing a filter.'
      prev.disabled=!offset
      next.disabled=offset+limit>=list.length
      get('tbody').innerHTML=list.slice(offset,offset+limit).map(r=>{
        const amounts=log.dates.map(([a,b],i)=>{
          const amount=price(r,i)
          const href=r.source==='Vrbo'?`https://www.vrbo.com/${r.id}?chkin=${a}&chkout=${b}&adults=9&children=1_1`:`https://www.airbnb.com/rooms/${r.id}?check_in=${a}&check_out=${b}&adults=9&infants=1`
          return `<td>${amount?link(href,dollars(amount)):'—'}</td>`
        }).join('')
        const places=r.walk?.length?`<details><summary>${r.walk.length} stops</summary>${r.walk.map(([name,m])=>e(name)+' · '+m+' m').join('<br>')}</details>`:r.walk?'0 mapped':'—'
        const title=r.stay&&r.stay!=='perfect-view'?`<a href="#stay/${e(r.stay)}">${e(r.title)}</a>`:e(r.title)
        return `<tr><td><b>${title}</b><br>${e(r.town)} · ${r.rooms??'?'} BR<br>${e(r.source)} ${e(r.id)} · ${e(r.status)}${r.note?'<br>'+e(r.note):''}</td><td>${places}</td>${amounts}</tr>`
      }).join('')
    }
    for(const input of host.querySelectorAll('select,input'))input.oninput=()=>{offset=0;display()}
    prev.onclick=()=>{offset-=limit;display();get('[data-count]').scrollIntoView({block:'center'})}
    next.onclick=()=>{offset+=limit;display();get('[data-count]').scrollIntoView({block:'center'})}
    display()
  }catch{host.innerHTML=`The interactive table could not load. ${link(url,'Open the search log')}`}
}
