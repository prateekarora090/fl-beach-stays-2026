import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {alternatives,hendrickReview} from '../public/family/hendrick.js'
import {waterfrontHomes} from '../public/family/waterfront.js'
const photos=JSON.parse(readFileSync('public/family/data/screened-photos.json','utf8'))
const html=hendrickReview(photos)
assert(!/undefined|NaN/.test(html))
assert.equal(new Set(alternatives.map(c=>c.id)).size,7)
assert.equal((html.match(/class="coast-shot"/g)||[]).length,48)
assert(html.includes('hk-hendrick-canal')&&html.includes('£12,837 GBP')&&html.includes('before tax'))
for(const c of alternatives){
  assert(!waterfrontHomes.some(w=>w.id===c.id))
  const rows=photos.filter(p=>p.folder===c.folder)
  assert(rows.length>=6&&rows.every((p,i)=>p.name===c.name&&p.id===i&&p.cap&&p.creditUrl.startsWith(c.vrbo?'https://media.vrbo.com/':'https://a0.muscache.com/')))
  assert(html.includes('id="hk-'+c.folder+'"')&&html.includes('data-scroll="hk-'+c.folder+'"'))
  assert(c.water&&c.beds&&c.walkCount>=0&&c.food.length>=3&&c.drive)
  assert(html.includes(c.vrbo?c.id+'?chkin=2026-12-26&amp;chkout=2027-01-02&amp;adults=9&amp;children=1_1':c.id+'?check_in=2026-12-26&amp;check_out=2027-01-02&amp;adults=9&amp;infants=1'))
  assert.equal([c.gbp,c.subtotal,c.total].filter(Boolean).length,1)
  for(const q of [c,c.short].filter(q=>q?.total))assert.equal(Math.round(q.base*100)+Math.round(q.tax*100),Math.round(q.total*100))
  if(c.total>25000)assert(c.short.total<=25000&&html.includes(c.id+'?check_in=2026-12-26&amp;check_out=2027-01-01'))
}
console.log('Hendrick comparison verified · seven alternatives, original, photos, links, price types and dates.')
