import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {views,scenicReview} from '../public/family/scenic.js'
const photos=JSON.parse(readFileSync('public/family/data/screened-photos.json','utf8'))
const html=scenicReview(photos)
assert(!/undefined|NaN/.test(html))
assert.equal(views.length,7)
assert.equal((html.match(/class="coast-shot"/g)||[]).length,42)
assert.equal((html.match(/class="coast-album"/g)||[]).length,7)
assert(html.includes('£12,837 GBP')&&html.includes('Two units'))
const seen=new Set()
for(const c of views){
  const rows=photos.filter(p=>p.folder===c.folder)
  assert(rows.length>=6&&rows.every((p,i)=>p.id===i&&p.cap&&p.creditUrl.startsWith('https://')))
  assert(html.includes('id="sv-'+c.folder+'"')&&html.includes('data-scroll="sv-'+c.folder+'"'))
  assert(c.view&&c.access&&c.rooms&&c.streets&&c.caveat&&c.drive)
  for(const q of c.quotes||[]){
    assert(!seen.has(q.id))
    seen.add(q.id)
    assert(q.total<=25000)
    assert.equal(Math.round(q.base*100)+Math.round(q.tax*100),Math.round(q.total*100))
    assert(html.includes(q.id+'?check_in=2026-12-26&amp;check_out=2027-01-02&amp;adults=9&amp;infants=1'))
  }
}
assert.equal(seen.size,9)
console.log('Verified scenic research, seven galleries, price math and weekly group links.')
