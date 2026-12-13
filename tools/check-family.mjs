// Run with node tools/check-family.mjs from the project root (Node 22+).
import {stays,axes,weights} from '../public/family/stays.js'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
const root = 'public/family/'
const data = name => JSON.parse(readFileSync(root+'data/'+name+'.json'))
const site = JSON.parse(readFileSync('public/data/site_data.json'))
const market=data('quotes'), walks=data('walks'), photos=data('photos'), coverage=data('coverage')
const cents = n=>Math.round(100*n)
assert.equal(axes.length,7)
assert.equal(weights.reduce((a,b)=>a+b),100)
assert.equal(new Set(stays.map(x=>x.id)).size,stays.length)
const assets=new Set()
function checkPhoto(folder,id){
  for(const suffix of ['.webp','_t.webp']){
    const path='photos/'+folder+'/'+String(id).padStart(2,'0')+suffix
    assert.equal(readFileSync(root+path).toString('ascii',8,12),'WEBP',path)
    assets.add(path)
  }
}
for(const p of data('screened-photos'))checkPhoto(p.folder,p.id)
let pics=0
for(const s of stays){
  const {id,folder}=s
  const images=folder?photos[folder]:site.options.find(x=>x.id===id).photos
  assert(images.length>=5,id)
  pics+=images.length
  const ids=new Set()
  for(const [i,p] of images.entries()){
    assert(p.cap&&p.cat,id)
    if(folder){
      assert(p.creditUrl?.startsWith('https://'))
      checkPhoto(folder,p.id)
    }else for(const f of [p.thumb,p.src]) assert(existsSync('public/'+f),f)
    ids.add(folder?p.id:i)
  }
  assert.equal(ids.size,images.length)
  assert.equal(s.compare.length,5)
  for(const i of [...s.hero,...s.compare])assert(i==null||ids.has(i),id+' photo '+i)
  assert.equal(s.scores.length,axes.length)
  assert(s.scores.every(n=>Number.isFinite(n)&&n>=0&&n<=10))
  assert(walks[id].food.length&&walks[id].food.every(f=>f.m<=800&&f.path.length>0))
  const q=market.quotes.filter(o=>o.id===id)
  const pair=market.vrbo_pairs.find(x=>x.id===id)
  if(q.length) assert.equal((q.find(o=>o.checkin==='2026-12-26')||q[0]).usd_total,s.price)
  if(pair) assert.equal(pair.sum+(pair.resort_fee_high||0),s.price)
}
assert.equal(readdirSync(root+'photos',{recursive:true}).filter(n=>n.endsWith('.webp')).length,assets.size)
for(const q of market.quotes){
  const base=q.usd_before_tax??(q.usd_rent+q.usd_reservation_fees+q.usd_processing_fee+q.usd_linen_fee)
  assert.equal(cents(base+q.usd_tax),cents(q.usd_total))
}
for(const p of market.vrbo_pairs)assert.equal(p.units.reduce((v,o)=>v+o.rate,0),p.sum)
for(const p of market.pair_estimates)assert.equal(cents(p.unit_rates.reduce((a,b)=>a+b)),cents(p.sum))
const wCheck=data('vrbo-w')
assert.equal(wCheck.windows.length,5)
assert.equal(wCheck.windows.flatMap(d=>d.searches).reduce((n,o)=>n+o.priced,0),wCheck.totals.pricedPinObservations)
const research=readFileSync(root+'research.js','utf8')
const bounds=[]
for(const [region,g] of Object.entries(coverage)){
  assert(research.includes(region+":["),region+' missing from research view')
  assert.equal(g.windows.length,5)
  for(const w of g.windows){
    const url=new URL(w.url)
    for(const [k,value] of Object.entries({adults:'9',children:'1_1',bedroom_count_gt:'4',startDate:w.start,endDate:w.end}))
      assert.equal(url.searchParams.get(k),value,region+' '+k)
    assert.equal(url.hostname,'www.vrbo.com')
    assert(Number.isInteger(w.priced))
  }
  const pair=new URL(g.windows[0].url).searchParams.getAll('mapBounds')
  if(pair.length===2) bounds.push(pair.map(v=>Number(v.split(',')[0])))
}
bounds.sort((a,b)=>a[0]-b[0])
assert(bounds[0][0]<=25.68&&bounds.at(-1)[1]>=26.22)
for(let i=1;i<bounds.length;i++)assert(bounds[i-1][1]>=bounds[i][0],'Gap in latitude')
console.log(stays.length+' layouts, '+pics+' gallery images, '+assets.size/2+' new originals with thumbnails, '+Object.keys(coverage).length*5+' search links checked.')

// Validate the five displayed measures separately from the adjustable fit scores.
import {liveRows,baselineRows,place,pack,measures} from '../public/family/rankings.js'
const rows=liveRows(stays.map(s=>({...s,pics:[],quotes:market.quotes.filter(q=>q.id===s.id),local:walks[s.id]})))
const row=id=>rows.find(r=>r.id===id)
assert.deepEqual(measures.map(m=>m.id),['price','space','together','food','beach'])
assert(!row('w')&&!row('vrbo1939329'))
assert.deepEqual(row('surfside-house').values,[7295.96,1440,4,20,1])
assert.deepEqual(row('bungalow').values,[17410.87,1249,3,8,3])
assert.equal(row('surfside-house').uncertain,false)
assert.equal(row('bungalow').uncertain,false)
assert.equal(row('roami250').uncertain,true)
assert.equal(place(rows,row('surfside-house'),0).rank,1)
assert.equal(place(rows,row('bw6'),2).tie,true)
assert.equal(place(rows,row('bw6'),2).rank,1)
assert(place(rows,row('bungalow'),2).rank<place(rows,row('alexander'),2).rank)
assert.equal(place(rows,row('southern-exposure'),1),null)
assert.equal(place(rows,row('bw6'),1).n,rows.filter(r=>r.values[1]!=null).length)
assert.equal(place(rows,row('roami250'),3).rank,1)
assert.equal(place(rows,row('alexander'),4).rank,1)
const original=baselineRows(site)
assert.equal(original.length,site.options.length)
for(const group of [rows,original]){
  const {marks}=pack(group,2,{pos:v=>v/4},300,17)
  assert.equal(marks.length,group.filter(r=>r.values[2]!=null).length)
  for(const m of marks)assert(marks.every(o=>m===o||m.lane!==o.lane||Math.abs(m.x-o.x)>=17))
}
for(const region of ['north','central','south','gulf']) assert(data('vrbo-second-'+region).checked)
console.log(rows.length+' shortlisted stays, '+original.length+' historical options, five ranking measures and four supplemental records checked.')
