// Build the visible date-by-area audit strictly from observed Vrbo results.
// Run with node tools/family-shoreline.mjs. Does not send web requests.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
const base='public/family/data/'
const read=name=>JSON.parse(readFileSync(base+name+'.json','utf8'))
const coverage=read('coverage')
const north=read('vrbo-second-north')
const miami=read('vrbo-audit-south')
const sunny=read('vrbo-audit-sunny')
const central=read('vrbo-audit-central')
const windows=coverage.barrier.windows.map(w=>[w.start,w.end])
const earlier=Object.values(coverage).flatMap(g=>g.candidates??[])
const money='USD · tax unverified unless stated. Prices can change.'
const areas=[]
function add(key,name,source,days,priceNote=money){
  assert.equal(days.length,windows.length)
  for(const [i,w] of days.entries()){
    const [start,end]=windows[i]
    assert.equal(w.start,start)
    assert.equal(w.end,end)
    assert.equal(w.priced,w.results.reduce((n,r)=>n+r.count,0),key+' '+i)
    if(w.url){
      const q=new URL(w.url)
      assert.equal(q.hostname,'www.vrbo.com')
      for(const [k,value] of Object.entries({adults:'9',children:'1_1',startDate:start,endDate:end})){
        assert.equal(q.searchParams.get(k),value)
      }
      assert(!q.searchParams.has('bedroom_count_gt'))
      assert.equal(q.searchParams.getAll('mapBounds').length,2)
    }
    for(const r of w.results){
      assert(r.title&&Number.isInteger(r.count)&&r.count>0)
      if(r.url)assert(/^https:\/\/www\.vrbo\.com\//.test(r.url))
      if(r.nightly)assert(r.nightly.every(v=>Number.isFinite(v)&&v>0))
    }
  }
  areas.push({key,name,core:key!=='outer',source:source+'.json',priceNote,days})
}
function addNorth(key,name,tile){
  const t=north.tiles[tile]
  const days=windows.map(([start,end],j)=>{
    assert.deepEqual(north.order[j],[start,end,'9 adults + 1 infant age one'])
    const results=[]
    for(const [title,seq] of Object.entries(t.titles)){
      const count=Number(seq[j])
      if(!count)continue
      const prev=earlier.find(c=>c.name===title)
      const studio=title.startsWith('3 Beachfront Studios')
      results.push({title,count,url:studio?'https://www.vrbo.com/4003034':prev?.url,
        ...(studio&&j===2?{total:12632,note:'Separate cross-check in USD, all fees included. Three hotel studios. Connection unconfirmed.'}:{})})
    }
    return {start,end,priced:t.counts[j],results}
  })
  add(key,name,'vrbo-second-north',days,'Pin counts retained. Mixed US and Canadian currency, so most prices are omitted.')
}
addNorth('barrier','Fort Lauderdale',0)
function southernDays(){
  return miami.windows.map(({start,end,priced,url,rows},j)=>({start,end,priced,url,
    results:rows.map(({title,count,nightlyUSD})=>{
      const r=miami.records.find(x=>x.title===title)
      assert(r)
      return {title,count,nightly:nightlyUSD,url:r.url,total:r.stay?.[j]??undefined,note:r.note}
    })}))
}
function singleDays(group){
  return group.windows.map(({start,end,priced,url,ids,titles},j)=>({start,end,priced,url,
    results:(ids||titles).map(v=>{
      const r=ids?group.candidates.find(x=>x.id===v):group.hits.find(x=>x.title===v)
      assert(r)
      return {title:r.name||r.title,count:1,nightly:[r.nightly[j]],url:r.url,
        total:j===4?r.dec27StayUSD??undefined:undefined,note:r.screen||r.decision}
    })}))
}
for(const group of [central,sunny,miami]){
  assert.equal(group.minimumBedrooms,0)
  assert.equal(group.party.adults,9)
  assert.equal(group.party.infants,1)
  assert.equal(group.party.age,1)
}
add('central','Hollywood & Hallandale','vrbo-audit-central',singleDays(central))
add('sunny','Sunny Isles & Surfside','vrbo-audit-sunny',singleDays(sunny))
add('south','Miami Beach','vrbo-audit-south',southernDays())
addNorth('outer','Pompano to Delray',1)
// Enrich only exact title matches or these individually checked aliases.
// The observations, price and guest counts remain specific to each map.
const alias=[
 ['Bel Air Beauty','4516650'],['Spacious Modern Coastal Retreat','3507274'],
 ['Renovated 6BR |','5527052','Both similar ads showed a nine-minute drive to the beach. Possible duplicate.'],
 ['Renovated 6BR w/','5300274','Both similar ads showed a nine-minute drive to the beach. Possible duplicate.'],
 ['Chic 3 BR Villa','4509959','Describes a drive to the beach. Bed counts conflict.'],
 ['Bright & Modern Villa','4269035','Nine-minute drive to the beach.'],
 ['Villa by the Sea Heated Pool','2008344','Three bedrooms, four beds and a five-minute drive to the beach.'],
 ['Group Friendly Retreat','4997509','Three hotel units. No confirmed connecting layout.'],
 ['Bayview Regency Apartments',null,'Listing on Booking.com estimates 17 minutes on foot to Lauderdale-by-the-Sea Beach.']
]
const lookup=new Map()
for(const r of [...central.candidates,...sunny.hits,...earlier]){
  const title=r.name||r.title
  if(!title)continue
  if(!lookup.has(title)||!lookup.get(title).url)lookup.set(title,r)
}
for(const g of areas)for(const day of g.days)for(const r of day.results){
  const match=alias.find(([part])=>r.title.includes(part))
  const found=lookup.get(r.title)||(match?.[1]?earlier.find(c=>c.url?.endsWith('/'+match[1])):null)
  r.url??=found?.url||(match?.[1]?'https://www.vrbo.com/'+match[1]:undefined)
  r.note??=match?.[2]||found?.screen||found?.decision||found?.note
  if(r.title.startsWith('Bayview Regency'))r.info='https://www.booking.com/hotel/us/bayview-regency.html'
}
const all=areas.filter(a=>a.core).flatMap(a=>a.days.flatMap(w=>w.results))
const count=all.reduce((n,r)=>n+r.count,0)
const distinct=new Set(all.map(o=>o.title)).size
console.log(count+' priced pins, '+distinct+' unique title strings, including hotel bundles and overlapping results.')
writeFileSync(base+'shoreline.json',JSON.stringify({checked:'2026-12-12',adults:9,infants:1,age:1,minimumBedrooms:0,areas},null,2)+'\n')
