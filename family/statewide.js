// Card and map observations are kept separate from quote records and from each other.
export async function statewide(el,dates,e,link,dollars,stays){
  try{
    const response=await fetch('data/vrbo-statewide.json?v=tide3')
    if(!response.ok)throw Error(response.status)
    const {listings,searches,maps}=await response.json()
    if(!el.isConnected)return
    const index=new Map(Object.entries(listings).map(([path,record])=>[path,{
      ...record,path,prices:dates.map(()=>new Set()),
      stay:stays.find(s=>s.quotes.some(q=>q.channel==='Vrbo'&&new URL(q.url).pathname==='/'+path))
    }]))
    const groups=new Map()
    for(const s of searches){
      const cards=s.pages.flatMap(p=>p.cards)
      if(!groups.has(s.label))groups.set(s.label,[])
      groups.get(s.label)[s.window]=link(s.url,String(cards.length))
      for(const [path,price] of cards)index.get(path).prices[s.window].add(price)
    }
    groups.set('Indian Rocks to Madeira · unfiltered pins',maps.map(m=>link(m.url,String(m.pins.length))))
    const header=dates.map(d=>`<th>${d}</th>`).join('')
    el.innerHTML=`<p>Vrbo · Dec 13, 2026 ET · Nine adults and a one-year-old. We reached the last page of all 15 searches, with no price ceiling. Each link reopens a search. Counts include repeated ads and extra cards beyond the displayed page range.</p>
    <div class="scroll"><table class="audit"><thead><tr><th>Priced appearances</th>${header}</tr></thead><tbody>
    ${[...groups].map(([label,counts])=>`<tr><th>${e(label)}</th>${counts.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>
    <p class="fine">The peninsula map covers both coasts and the Keys, east of 84.63° W. The last row is a separate map check of 174 pins with no listing IDs. Searches overlap and include some out-of-state results. Listings may repeat under different IDs or be missed because of map bounds, filters, indexing or minimum stays. Smaller Panhandle homes were outside the statewide bedroom filter.</p>
    <details><summary>Search ${index.size} Vrbo listing links across five dates</summary>
    <p>These are rounded stay prices from the search cards. Tax is unverified. A blank means no price captured. Only the linked research records have a checkout review here.</p>
    <div class="line"><input type="search" placeholder="Name, Vrbo ID or layout" aria-label="Filter statewide Vrbo listings"><small aria-live="polite"></small></div>
    <div class="scroll ledger"><table class="audit"><thead><tr><th>Vrbo · Dec 13</th>${header}</tr></thead><tbody></tbody></table></div>
    </details>`
    const container=el.querySelector('details')
    const input=container.querySelector('input')
    const tbody=container.querySelector('tbody')
    function filter(){
      const q=input.value.trim().toLowerCase()
      const matches=[...index.values()].filter(r=>[r.path,r.title,r.layout,r.stay?.name,r.stay?.town].join(' ').toLowerCase().includes(q))
      container.querySelector('small').textContent=matches.length+' matches'
      tbody.innerHTML=matches.map(r=>`<tr><th>${link('https://www.vrbo.com/'+r.path,r.title)}
        <small>${e(r.path)} · ${e(r.layout)}</small>
        ${r.stay?`<a href="#stay/${r.stay.id}">${e(r.stay.name)} →</a>`:''}</th>
        ${r.prices.map(values=>`<td>${[...values].sort((a,b)=>a-b).map(n=>dollars(n)).join(' / ')||'–'}</td>`).join('')}</tr>`).join('')
    }
    input.oninput=filter
    container.ontoggle=()=>{if(container.open&&!tbody.childElementCount)filter()}
  }catch{
    el.textContent='The search table could not load. Open the full search log below.'
  }
}
