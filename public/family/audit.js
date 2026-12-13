// Render the unfiltered search independently of the original 4+ BR inventory.
export async function loadAudit(host,dates,escape,link,dollars){
  try{
    const response=await fetch('data/shoreline.json')
    if(!response.ok)throw Error('Unable to load the shoreline counts')
    const {areas}=await response.json()
    const core=areas.filter(g=>g.core)
    const total=core.flatMap(g=>g.days).reduce((n,w)=>n+w.priced,0)
    const titles=new Map()
    for(const g of core)for(const [day,w] of g.days.entries())for(const result of w.results){
      const row=titles.get(result.title)||{...result,counts:dates.map(()=>0),regions:new Set(),notes:new Set()}
      row.counts[day]+=result.count
      row.regions.add(g.name)
      if(result.note)row.notes.add(result.note)
      titles.set(row.title,row)
    }
    const unique=titles.size
    const join=arr=>arr.join('')
    const cells=areas.map((g,i)=>`<tr>
      <th scope="row">${escape(g.name)}${g.core?'':' <small>Extension</small>'}</th>
      ${join(g.days.map((day,j)=>`<td><button type="button" data-cell="${i}-${j}" aria-label="${escape(g.name)}, ${dates[j]}, ${day.priced} priced pins">${day.priced}</button></td>`))}
    </tr>`)
    host.innerHTML=`<div class="audit-top"><div><div class="kicker">Vrbo · 9 adults + 1 infant · no bedroom minimum</div><h2>Fort Lauderdale to Miami Beach</h2></div>
      <div class="audit-totals"><b>${core.length*dates.length} <small>map searches</small></b><b>${total} <small>priced pins</small></b><b>${unique} <small>distinct titles</small></b></div></div>
      <p>Every date below was checked with the full party. We kept all price levels and included places without a beach tag. Map pins can repeat across areas and dates. One listing title can represent multiple apartments.</p>
      <p class="fine">Select a number to see every recorded title in that search. The northern extension is separate from the totals above.</p>
      <div class="scroll"><table class="audit shoreline"><thead><tr><th scope="col">Coastal map</th>${join(dates.map(d=>`<th scope="col">${d}</th>`))}</tr></thead><tbody>${join(cells)}
        <tr><th scope="row">Key Biscayne <small>Extension</small></th><td colspan="5">Unverified · Vrbo requested human verification. Only 4+ bedroom checks completed.</td></tr>
      </tbody></table></div>
      <details class="all-titles"><summary>Browse all ${unique} titles and screening notes</summary>
        <input type="search" aria-label="Filter all shoreline titles" placeholder="Try studios, beachfront, or a listing number">
        <div class="scroll"><table class="audit all-records"><thead><tr><th>Title and screening notes</th>${join(dates.map(d=>`<th>${d}</th>`))}</tr></thead><tbody></tbody></table></div>
        <p class="fine">Counts show how often each exact title appeared across the four core map areas. One property can have multiple ads and some titles cover multiple units. Screening notes include earlier checks.</p>
      </details>
      <div id="pin-list"></div>
      <details class="search-notes"><summary>Which results actually touch the sand?</summary>
        <p>A beach tag alone does not establish direct access. The Fort Lauderdale Beach destination search on Dec 26–Jan 1 showed zero “On the beach” options, yet “Oceanfront” returned ${link('https://www.vrbo.com/4003034','three hotel studios')} at $12,632. That separate filter check is excluded from the table.</p>
        <p>${link('https://www.vrbo.com/967618','1 Hotel & Homes, unit 1540')} appeared on the beach for Dec 27–Jan 2 at $38,172. ${link('https://www.vrbo.com/4624549','A three-room hotel bundle')} was $7,897 for the main week, with no confirmed private living room. A ${link('https://www.vrbo.com/2581017','six-bedroom Highland Beach estate')} showed $20,390 for Dec 26–Jan 1. Its only verified review scored it 4/10 and reported serious maintenance issues. These search prices may exclude tax.</p>
        <p>${link('https://www.vrbo.com/3003845','The six-bedroom Broadwalk listing')} calls itself beachfront. The house sits behind the oceanfront row, with a short walk across a lane and the Broadwalk. <a href="#stay/surfside-house">Surf Side</a> also requires a walk.</p>
      </details>
      <p class="caution"><b>What these results establish.</b> We recorded the priced results that Vrbo displayed in these map areas. We have not verified every shoreline address, checked every potential pair of apartments or established that Vrbo returned every available home. A missing pin does not prove a sellout.</p>`
    const nameFor=r=>(r.url||r.info)?link(r.url||r.info,r.title):escape(r.title)
    const search=host.querySelector('.all-titles input')
    const records=[...titles.values()].sort((a,b)=>a.title.localeCompare(b.title))
    search.oninput=()=>{
      const q=search.value.toLowerCase().trim()
      const visible=records.filter(r=>[r.title,r.url,...r.notes,...r.regions].join(' ').toLowerCase().includes(q))
      host.querySelector('.all-records tbody').innerHTML=join(visible.map(r=>`<tr><th>${nameFor(r)}
        <small>${escape([...r.regions].join(' · '))}</small>${join([...r.notes].map(n=>`<p>${escape(n)}</p>`))}</th>
        ${join(r.counts.map(n=>`<td>${n||'–'}</td>`))}</tr>`))||'<tr><td colspan="6">No matching titles or notes.</td></tr>'
    }
    search.oninput()
    const pinList=host.querySelector('#pin-list')
    function show(cell){
      const [i,j]=cell.split('-').map(Number)
      const area=areas[i],day=area.days[j]
      host.querySelectorAll('[data-cell]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cell===cell)))
      const list=day.results.map(r=>{
        const name=nameFor(r)
        const price=r.total?dollars(r.total)+' stay':r.nightly?.length?(r.nightly.length>1?'from ':'')+dollars(Math.min(...r.nightly))+' / night':''
        return `<li><div>${name}${r.count>1?` <b>× ${r.count} pins</b>`:''}${r.note?`<small>${escape(r.note)}</small>`:''}</div><b>${price}</b></li>`
      })
      pinList.innerHTML=`<div class="audit-selection"><div><h3>${escape(area.name)} · ${dates[j]}</h3>
        <small>Vrbo · Checked Dec 12, 2026 ET · ${day.priced} priced pins · ${list.length} titles · ${escape(area.priceNote)}</small></div>
        <div class="links">${day.url?link(day.url,'Reopen search'):''}${link('data/'+area.source,'Source records')}</div></div>
        <ol tabindex="0" aria-label="Captured listing titles">${join(list)}</ol>`
    }
    host.querySelector('.shoreline').onclick=ev=>{
      const button=ev.target.closest('[data-cell]')
      if(button)show(button.dataset.cell)
    }
    show('1-2')
  }catch(err){
    console.error(err)
    host.innerHTML='<p>Unable to load the full-party search table. <a href="data/shoreline.json">Open the saved results</a></p>'
  }
}
