import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { OPTIONS } from '../public/commute/data/commute-data.js'
import { files, modes, statuses, kinds, related, filterRows, checkedAt, priceLabel, ordered } from '../public/commute/vendors/registry.js'
import { card, comparison } from '../public/commute/vendors/render.js'
const root = 'public/commute'
const read = file => readFileSync(`${root}/${file}`, 'utf8')
const dir = 'data/vendors'
execFileSync(process.execPath, ['--check', `${root}/vendors/vendors.js`])
const paths = readdirSync(`${root}/${dir}`).filter(f => f.endsWith('.json'))
assert.deepEqual(paths.sort(), files.map(f => f+'.json').sort(), 'Update registry.js when adding a data file')
const rows = files.flatMap(file => JSON.parse(read(`${dir}/${file}.json`)))
const ids = new Set()
const names = new Set()
const validMoney = n => Number.isFinite(n) && n >= 0 && Math.abs(n*100-Math.round(n*100)) < 1e-7
const nonempty = str => typeof str === 'string' && str.trim().length > 0
for (const r of rows) {
  const id = r.id
  assert.ok(/^[a-z][a-z0-9-]+$/.test(id) && typeof id === 'string' && !ids.has(id), `Bad or duplicate ID ${id}`)
  ids.add(id)
  for (const field of ['vendor','product','pro','con','next']) assert.ok(nonempty(r[field]), `${id} needs ${field}`)
  names.add(r.vendor)
  assert.ok(Object.hasOwn(statuses,r.status), `Bad status on ${id}`)
  assert.ok(Array.isArray(r.modes) && r.modes.length && new Set(r.modes).size === r.modes.length, `Mode coverage on ${id}`)
  for (const mode of r.modes) assert.ok(Object.hasOwn(modes,mode), `${id} unknown mode ${mode}`)
  const {price:p} = r
  if (p !== null) {
    assert.ok(validMoney(p.amount) && nonempty(p.unit) && p.currency === 'USD', `Price scope ${id}`)
    if ('hold' in p) assert.ok(validMoney(p.hold), `Hold ${id}`)
    if ('max' in p) assert.ok(validMoney(p.max) && p.max > p.amount, `Range ${id}`)
    if (p.parts) {
      const parts = Object.values(p.parts)
      assert.ok(parts.length && parts.every(validMoney), `Breakdown ${id}`)
      assert.equal(parts.reduce((tot,x) => tot+Math.round(x*100),0), Math.round(p.amount*100), `Price sum for ${id}`)
    }
  }
  assert.ok(Array.isArray(r.checks) && r.checks.length, `Missing evidence ${id}`)
  for (const c of r.checks) {
    assert.ok(Object.hasOwn(kinds,c.kind) && nonempty(c.note), `Check fields ${id}`)
    if ('review' in c) assert.ok(c.kind!=='lead' && ['repeat','challenger'].includes(c.review), `Review scope ${id}`)
    const url = new URL(c.url)
    assert.ok(url.protocol === 'https:' && !url.username && !url.password && !/[?&](token|session|email|phone|votes|key|auth|cart|signature)=/i.test(c.url), `Public HTTPS source needed for ${id}`)
    if (c.kind === 'lead') assert.equal(c.checkedAt,null, `Undated lead ${id}`)
    else {
      const d = c.checkedAt
      assert.ok(typeof d === 'string' && /^\d{4}-\d\d-\d\d(?:T\d\d:\d\d:\d\dZ)?$/.test(d) &&
        Number.isFinite(Date.parse(d)) && new Date(d).toISOString().startsWith(d.slice(0,10)), `Invalid date on ${id}`)
    }
  }
  assert.equal(r.status === 'lead', r.checks[0].kind === 'lead', `Lead status ${id}`)
  if (r.status === 'lead') assert.equal(p,null, `No price on an unverified lead ${id}`)
  const html = card(r, new Set())
  assert.ok(html.includes(`?offer=${id}`) && !/undefined|Invalid Date|NaN/.test(html), `Render ${id}`)
  assert.equal((html.match(/class="check"/g)||[]).length,r.checks.length)
}
const guide = OPTIONS.map(o=>o.id)
assert.deepEqual([...guide,...Object.keys(related)].sort(),Object.keys(modes).sort())
for (const id of Object.values(related)) assert.ok(guide.includes(id))
for (const mode of Object.keys(modes)) {
  const matches = filterRows(rows,{mode})
  assert.ok(matches.length && matches.every(r=>r.modes.includes(mode)), `Check mode ${mode}`)
}
assert.ok(filterRows(rows,{q:'mobimed',mode:'ada-mobility-scooter',kind:'checkout'}).length)
assert.equal(filterRows(rows,{status:'lead',kind:'checkout'}).length,0)
const groups = ['0','1','multiple'].map(depth => filterRows(rows,{depth}))
assert.deepEqual(groups.flat().map(r=>r.id).sort(), [...ids].sort())
assert.ok(groups[0].every(r=>r.checks.every(c=>c.checkedAt === null)))
assert.ok(groups[2].every(r=>r.checks.filter(c=>c.checkedAt).length > 1))
const twoChecks = {...rows[0],status:'conflict',checks:[{checkedAt:'2026-12-24'},{checkedAt:'2026-12-25'}]}
assert.deepEqual(filterRows([twoChecks],{depth:'multiple',status:'conflict'}),[twoChecks])
assert.ok(filterRows(rows,{q:'lustre'}).length)
for (const [,group] of read('vendors/index.html').matchAll(/href="\?compare=([\w,-]+)"/g)) {
  const groupIds=group.split(',')
  assert.equal(new Set(groupIds).size,3)
  assert.ok(groupIds.every(id=>ids.has(id)), 'Unknown offer shortcut '+group)
}
assert.equal(priceLabel({amount:154,minimum:true}),'From $154')
assert.equal(priceLabel(null),'Price unknown')
assert.equal(priceLabel({amount:0}),'$0')
assert.match(checkedAt('2026-12-25T01:30:00Z'),/Dec 24, 2026/)
assert.match(comparison(ordered(rows).slice(0,3)), /<table>/)
assert.ok(card({...rows[0],product:'<img src=x>'},new Set()).includes('&lt;img src=x&gt;'))
assert.ok(read('index.html').includes('href="vendors/"') && read('../commute-map/index.html').includes('../commute/vendors/'))
assert.ok(read('vendors/index.html').includes('href="../../commute-map/"'))
console.log(`Vendor checks passed for ${ids.size} records, ${names.size} providers or access points and ${Object.keys(modes).length} categories.`)

// The same pictures must work in list, compare and portable views.
const {offerPhoto}=await import('../public/commute/vendors/registry.js')
const {answers}=await import('../public/commute/answers.js')
for (const row of rows) {
  const html=offerPhoto(row.id)
  if(!html)continue
  const file=html.match(/src="\.\.\/([^"]+)"/)?.[1]
  assert.ok(file && readFileSync(root+'/'+file).length>4096,'Invalid photo '+row.id)
  assert.ok(answers.includes('src="'+file+'"'),'Portable guide omits '+file)
  assert.ok(card(row,new Set()).includes(html) && comparison([row]).includes(html),row.id)
}
for(const id of ['cj-mobility','cj-sport-week','carvelle-st-week','big-cat-hour','sobe-kick','cloud-seated','cloud-manual','jetskifl-sun','doctor-sun','blue-moon-sun'])assert.ok(offerPhoto(id),id)
assert.match(offerPhoto('sobe-kick'),/example/)
