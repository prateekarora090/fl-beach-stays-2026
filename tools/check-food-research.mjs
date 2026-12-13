import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stays} from '../public/family/stays.js'
import {delivery,foodScore,dining,mealResearch} from '../public/family/food-check.js'
import {comparisons,photoReview,scenes} from '../public/family/photo-review.js'
import {pending} from '../public/family/shortlist.js'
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

const idsOfInterest=['gritz-carlton','villa-del-sol']
const additions=data('delivery-statewide-additions').stays
const uber=data('delivery').stays
const reviewHomes=stays.filter(s=>pending(s)||idsOfInterest.includes(s.id)).map(s=>({...s,...pricing(s,market),local:walks[s.id],delivery:uber[s.id]||null,
  pics:images[s.folder].map(p=>({...p,thumb:'photos/'+s.folder+'/'+String(p.id).padStart(2,'0')+'_t.webp'}))}))
const items=comparisons(reviewHomes,uber)
const preview=photoReview(reviewHomes,uber)
assert(!/undefined|NaN|null results|Indian unverified|Indian \?|#stay\/(perfect-view|turquoise-turtle)/.test(preview))
assert.equal(preview.match(/<img /g).length,items.length*6)
assert.equal(preview.match(/data-focus-scene=/g).length,scenes.length)
assert.equal(preview.match(/class="porch-tile"/g).length,items.length)
assert.deepEqual(new Set(items.map(x=>x.s.id)),new Set(reviewHomes.filter(s=>s.units===1||s.joined||s.id==='perfect-view').map(s=>s.id)))
assert.deepEqual(new Set(items.filter(x=>x.tests.includes('latest')).map(x=>x.s.id)),new Set(Object.keys(additions)))
for(const {s:home,dates,indian,walk,tests,r} of items){
  assert.notEqual(r.tag,'New research','Select matched photo IDs for '+home.id)
  assert.equal(preview.split('data-home="'+home.id+'"').length,2)
  const article=preview.split('id="review-'+home.id+'"')[1].split('</article>')[0]
  const ids=[...article.matchAll(/data-index="(\d+)" data-scene=/g)].map(m=>Number(m[1]))
  assert.deepEqual(ids,r.shots)
  assert.equal(new Set(ids).size,6)
  for(const id of ids){
    const p=home.pics.find(p=>p.id===id)
    assert(p?.cap&&article.includes('src="'+p.thumb+'"'))
    for(const path of [p.thumb,p.thumb.replace('_t.webp','.webp')])
      assert.equal(readFileSync('public/family/'+path).toString('ascii',8,12),'WEBP')
  }
  assert(article.includes(dates+' · '+home.nights+' nights')&&article.includes(walk))
  assert(article.includes('🍛'),home.id+' missing Indian chip in Research')
  assert(article.includes('🏊'),home.id+' missing Pool chip in Research')
  if(tests.includes('both'))assert(home.units===1&&home.local.food.length>=4&&indian>=2&&home.sand==='Direct beach')
  if(uber[home.id]){
    const u=uber[home.id]
    assert.equal(indian,u.indian_total)
    const vegExpected=u.veg_results!=null?u.veg_results+' results':(u.veg_breadth_note||u.breadth)
    assert(article.includes('Uber Eats')&&article.includes(vegExpected),home.id+' veg line')
    const featured=u.indian.find(x=>x.status==='open')||u.indian[0]
    assert(article.includes(featured.name.replaceAll('&','&amp;').replaceAll("'",'&#39;'))||article.includes(featured.name.replaceAll('&','&amp;')),home.id+' indian restaurant')
  }else if(delivery[home.id]){
    assert.equal(indian,delivery[home.id].indian.length)
    assert(article.includes('DoorDash'))
  }else assert.fail(home.id+' missing both Uber Eats and DoorDash delivery data')
}
assert(preview.includes('$7,368.75')&&preview.includes('$4,612.75')&&preview.includes('$11,981.50'))
const research=readFileSync('public/family/research.js','utf8')
assert(research.includes('page.innerHTML=`${photoReview(stays,uberDelivery.stays)}'))
assert(!research.includes('drafts.map(researchLink)'))
console.log('Verified six matched photos per home, date windows and both food checks across '+items.length+' comparisons.')

const {neighborhoods,locationLine,neighborhoodNote}=await import('../public/family/neighborhoods.js')
for(const {s,tests} of items){
  assert(preview.includes(locationLine(s))&&preview.includes(neighborhoodNote(s)),s.id)
  assert.equal(tests.includes('lively'),neighborhoods[s.id].lively)
}
assert.match(preview,/option value="lively"/)
