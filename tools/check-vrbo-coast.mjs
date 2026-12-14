import {checks,scans,vrboReview} from '../public/family/vrbo-coast.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const data=k=>JSON.parse(readFileSync('public/family/data/'+k+'.json','utf8'))
const gallery=data('screened-photos'),photos=data('photos'),walks=data('vrbo-coast-walks')
const cents=x=>Math.round(100*x)
import {stays} from '../public/family/stays.js'
const folder=c=>stays.find(s=>s.id===c.stay).folder
const views=checks.filter(c=>c.stay).map(c=>({id:c.stay,pics:photos[folder(c)].map(p=>({...p,thumb:'photos/'+folder(c)+'/'+String(p.id).padStart(2,'0')+'_t.webp'}))}))
const html=vrboReview(views,gallery)
assert(!html.includes('undefined'))
assert.equal(new Set(checks.map(c=>c.id)).size,3)
for(const c of checks){
  const images=c.stay?photos[folder(c)]:gallery.filter(p=>p.folder===c.folder)
  assert.equal(new Set(c.shots).size,6)
  for(const id of c.shots)assert(images.find(p=>p.id===id&&p.creditUrl.startsWith('https://')))
  assert.equal(c.nights,32-c.day)
  for(const q of [c,c.full].filter(Boolean))assert.equal(cents(q.base)+cents(q.tax),cents(q.total))
  assert(html.includes('View all '+images.length+' photos'))
  assert(html.includes('/'+c.id+'?chkin=2026-12-'+c.day+'&amp;chkout=2027-01-01&amp;adults=9&amp;children=1_1'))
  if(!c.stay){
    const sample=walks[c.id===2581017?'highland':'surf-song']
    assert.deepEqual(sample.origin,c.pin)
    assert(sample.coast.length&&sample.roads.length)
    assert.equal(sample.food.length,0)
  }
}
for(const [,filter,counts] of scans)assert(filter&&counts.length===5&&counts.every(Number.isInteger))
const h=checks.find(c=>c.id===3003845)
assert.equal(cents(h.full.total-h.total),458795)
assert.equal(cents(h.total+h.deposit),2243183)
assert.equal((html.match(/<img /g)||[]).length,18)
console.log('Verified separate coastal Research page, four Vrbo previews, galleries, walk samples and map counts.')
