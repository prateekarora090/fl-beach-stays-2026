import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stays} from '../public/family/stays.js'
import {delivery,foodScore,dining,mealResearch} from '../public/family/food-check.js'
import {pricing} from '../public/family/evidence.js'
const data=name=>JSON.parse(readFileSync('public/family/data/'+name+'.json','utf8'))
const log=data('food-sweep'),walks=data('walks'),market=data('quotes'),images=data('photos')
const cards=new Map(log.rows.map(r=>[r.id,r]))
assert.equal(cards.size,log.rows.length)
assert.deepEqual(log.dates[2],['2026-12-26','2027-01-01'])
const air=new Set(),extras=new Set()
for(const search of log.airSearches){
  const u=new URL(search.url),q=u.searchParams
  assert.equal(u.hostname,'www.airbnb.com')
  assert.deepEqual(['checkin','checkout','adults','infants','min_bedrooms','room_types[]','kg_and_tags[]'].map(k=>q.get(k)),
    [...log.dates[search.window],'9','1','4','Entire home/apt','Tag:789'])
  for(const p of search.pages){
    for(const id of p.returned){air.add(id);assert(cards.get(id).prices[search.window]>0)}
    for(const id of p.suggestions){extras.add(id);assert(cards.get(id).extra[search.window]>0)}
  }
}
assert.equal(air.size,425)
assert.equal([...extras].filter(k=>!air.has(k)).length,128)
assert.equal(log.airSearches.flatMap(r=>r.pages).length,201)
const vrbo=Object.keys(data('vrbo-statewide').listings)
assert.equal(vrbo.length,493)
for(const id of [...vrbo,...log.liveVrbo.pages.flat()])assert.equal(cards.get(id).source,'Vrbo')
const sampled=log.rows.filter(r=>r.source==='Vrbo'&&r.walk)
assert.equal(sampled.length,260)
assert.equal(sampled.filter(r=>r.walk.length>=9).length,11)
assert.equal(sampled.filter(r=>r.walk.length>=5).length,33)
for(const row of log.rows){
  assert.match(row.id,/^(?:pdp\/lo\/)?\d+(?:ha)?$/)
  assert.equal(row.prices.length,5)
  assert(row.prices.every(n=>n===null||Number.isFinite(n)&&n>0))
  assert(!row.walk||row.walk.every(([name,m])=>name&&m>=0&&m<=800))
}
const sample=stays.filter(s=>s.id in delivery).map(s=>({...s,...pricing(s,market),local:walks[s.id],pics:images[s.id].map(p=>({...p,thumb:p.creditUrl}))}))
assert.equal(sample.length,6)
for(const home of sample){
  const d=delivery[home.id],full=foodScore(home)
  assert.equal(full.total,home.scores[2])
  assert.equal(full.walk,home.foodCheck.foot)
  assert.deepEqual(d.indian.map(([,miles])=>miles),home.foodCheck.indianMiles)
  assert.equal(new Set([...d.indian,...d.other].map(([k])=>k)).size,d.indian.length+d.other.length)
  const id=home.evidence.url.split('?')[0].split('/').at(-1)
  assert.equal(cards.get(id).stay,home.id)
  assert.equal(cards.get(id).walk.length,home.local.food.length)
  assert.deepEqual([home.evidence.checkin,home.evidence.checkout],log.dates[2])
  assert(home.taxIncluded&&home.price<=25000&&d.indian.length>=2&&d.other.length>=3)
  const html=dining(home,u=>u)
  for(const [k] of [...d.indian,...d.other])assert(html.includes('https://www.doordash.com/store/'+k))
  assert(!html.includes('undefined'))
}
const out=mealResearch(sample,u=>u,n=>String(n))
assert(!out.includes('undefined'))
assert(out.includes('data-show="perfect-view"')&&!out.includes('#stay/perfect-view'))
console.log('Verified dated search records, six checkout previews, vegetarian menus and separate walking and delivery scores.')
