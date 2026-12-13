import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {waterfrontHomes,waterfrontReview} from '../public/family/waterfront.js'
const photos=JSON.parse(readFileSync('public/family/data/screened-photos.json','utf8'))
const html=waterfrontReview(photos)
assert(!/undefined|NaN/.test(html))
assert.equal(waterfrontHomes.length,12)
assert.equal(new Set(waterfrontHomes.map(c=>c.folder)).size,12)
assert.equal(waterfrontHomes.filter(c=>c.week).length,3)
assert.equal((html.match(/class="coast-shot"/g)||[]).length,72)
const seen=new Set()
for(const c of waterfrontHomes){
  const rows=photos.filter(p=>p.folder===c.folder)
  assert(rows.length>=6)
  assert(rows.every((p,i)=>p.name===c.name&&p.id===i&&p.cap&&p.creditUrl.startsWith('https://a0.muscache.com/')))
  assert.equal(html.split('id="wf-'+c.folder+'"').length,2)
  assert(c.walkCount>=0&&c.food.length>=3&&c.miles&&c.drive)
  for(const q of [c,c.variant].filter(Boolean)){
    assert(!seen.has(q.id))
    seen.add(q.id)
    assert.equal(Math.round(q.base*100)+Math.round(q.tax*100),Math.round(q.total*100))
    assert(q.total<=25000)
    assert(html.includes('/rooms/'+q.id+'?check_in=2026-12-26&amp;check_out=2027-01-0'+(c.week?2:1)+'&amp;adults=9&amp;infants=1'))
  }
}
assert.equal(seen.size,13)
const salt=waterfrontHomes.find(c=>c.id==='47710123')
assert(salt.week&&salt.suites===4&&salt.total===20073.09)
console.log('Waterfront research verified · 12 properties, 13 quotes and six visible photos per card.')
