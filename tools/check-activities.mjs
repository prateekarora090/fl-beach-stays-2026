// Consistency checks for public/activities (boat day, Marriott day, New Year's Eve).
// Run from the repository root with Node 22: node tools/check-activities.mjs
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = 'public/activities'
const pages = { yacht: 'yacht', marriott: 'marriott', nye: 'nye' }
const DAY_KEYS = new Set(['12-28', '12-29', '12-30', '12-31', '01-01'])
const DAY_STATES = new Set(['open', 'few', 'sold', 'unknown', 'closed', 'na'])
let photos = 0, links = 0, bare = 0

for (const f of ['index.html', 'hub.js', 'ui.js', 'activities.css', 'yacht/index.html', 'yacht/yacht.js', 'marriott/index.html', 'marriott/marriott.js', 'nye/index.html', 'nye/nye.js', 'data/hub.js', 'data/yacht.js', 'data/marriott.js', 'data/nye.js'])
  assert.ok(existsSync(path.join(root, f)), `Missing ${root}/${f}`)
for (const f of ['hub.js', 'ui.js', 'yacht/yacht.js', 'marriott/marriott.js', 'nye/nye.js', 'data/hub.js', 'data/yacht.js', 'data/marriott.js', 'data/nye.js'])
  execFileSync(process.execPath, ['--check', path.join(root, f)], { stdio: 'inherit' })
assert.ok(!existsSync(path.join(root, '_geo.html')), 'Remove the local map probe before publishing')

// Walk a data module: every photo must exist on disk, every link must be https, no placeholder text.
function walk(v, where, pageDir) {
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${where}[${i}]`, pageDir))
  if (v && typeof v === 'object') {
    if (typeof v.src === 'string') {
      const file = path.normalize(path.join(root, pageDir, v.src))
      assert.ok(existsSync(file), `${where}: photo not found: ${file}`)
      assert.ok(statSync(file).size > 3000, `${where}: photo is empty: ${file}`)
      assert.ok(v.alt && v.alt.length > 3, `${where}: photo needs alt text (${v.src})`)
      assert.ok(v.credit, `${where}: photo needs a credit (${v.src})`)
      photos++
    }
    for (const [k, x] of Object.entries(v)) {
      if (k === 'days') {
        for (const [d, s] of Object.entries(x)) {
          assert.ok(DAY_KEYS.has(d), `${where}.days: unknown day ${d}`)
          assert.ok(DAY_STATES.has(Array.isArray(s) ? s[0] : s), `${where}.days.${d}: unknown state ${s}`)
        }
      } else walk(x, `${where}.${k}`, pageDir)
    }
    return
  }
  if (typeof v === 'string') {
    assert.ok(!/placeholder|example\.com|lorem ipsum|TODO|TBD/i.test(v), `${where}: placeholder text left in: ${v.slice(0, 80)}`)
    if (/^https?:\/\//.test(v)) { assert.ok(v.startsWith('https://'), `${where}: use https: ${v}`); links++ }
    for (const m of v.matchAll(/href="([^"]+)"/g)) {
      const h = m[1]
      assert.ok(/^(https:\/\/|#|\.\.?\/|tel:|mailto:)/.test(h), `${where}: bad inline link ${h}`)
      if (h.startsWith('https://')) links++
    }
  }
}

const counts = {}
for (const [name, dir] of Object.entries(pages)) {
  const mod = await import(pathToFileURL(path.resolve(root, 'data', name + '.js')))
  for (const [key, value] of Object.entries(mod)) walk(value, `${name}.${key}`, dir)
  counts[name] = mod
}
const hub = await import(pathToFileURL(path.resolve(root, 'data/hub.js')))
for (const [key, value] of Object.entries(hub)) walk(value, `hub.${key}`, '.')

const { BOATS, SIGHTS, LOOPS, WAYS } = counts.yacht
assert.ok(BOATS.length >= 8, 'Boat catalogue looks too short')
const ids = new Set()
for (const b of BOATS) {
  assert.ok(!ids.has(b.id), `Duplicate boat id ${b.id}`); ids.add(b.id)
  assert.ok(['captain', 'self', 'tickets'].includes(b.kind), `${b.id}: kind`)
  for (const k of ['name', 'operator', 'price', 'priceNote', 'drive', 'guests', 'dock', 'time', 'read']) assert.ok(b[k], `${b.id}: missing ${k}`)
  if (!b.photos?.length) bare++
  assert.ok(b.book || b.phone, `${b.id}: needs a booking link or phone`)
}
const sightIds = new Set(SIGHTS.map(s => s.id))
for (const l of LOOPS) {
  assert.ok(l.path.length >= 4, `${l.id}: route too short`)
  for (const [lng, lat] of l.path) assert.ok(lng < -80.0 && lng > -80.2 && lat > 25.9 && lat < 26.3, `${l.id}: point off the map ${lng},${lat}`)
  for (const s of l.stops) assert.ok(sightIds.has(s), `${l.id}: unknown stop ${s}`)
}
for (const w of WAYS) assert.ok(['captain', 'self', 'tickets', 'all', 'bahia', 'wheel', 'ten'].includes(w.filter), `way filter ${w.filter}`)

const { PLANS, EVENTS, ROWS: NYE_ROWS, TABLES } = counts.nye
const eids = new Set()
for (const e of EVENTS) {
  assert.ok(!eids.has(e.id), `Duplicate event id ${e.id}`); eids.add(e.id)
  assert.ok(['fll', 'mia'].includes(e.where), `${e.id}: where`)
  assert.ok(['sale', 'few', 'sold', 'free', 'walkin', 'unknown', 'closed'].includes(e.status), `${e.id}: status ${e.status}`)
  for (const k of ['name', 'kind', 'kindLabel', 'price', 'time', 'place']) assert.ok(e[k], `${e.id}: missing ${k}`)
  if (!e.photos?.length) bare++
}
for (const e of NYE_ROWS) {
  assert.ok(!eids.has(e.id), `Duplicate event id ${e.id}`); eids.add(e.id)
  assert.ok(['sale', 'few', 'sold', 'free', 'walkin', 'unknown', 'closed'].includes(e.status), `${e.id}: status ${e.status}`)
}
// The dinner-for-ten table: every row needs a distance, at least one time and an OpenTable link for ten people on Dec 31.
assert.ok(TABLES.rows.length >= 100, 'Dinner table looks too short')
for (const r of TABLES.rows) {
  assert.ok(r.name && r.cuisine && Number.isFinite(r.mi) && r.times, `table row incomplete: ${r.name}`)
  assert.ok(r.url.startsWith('https://www.opentable.com/') && r.url.includes('covers=10') && r.url.includes('2026-12-31'), `table row link: ${r.name}`)
}
assert.deepEqual(TABLES.rows.map(r => r.mi), TABLES.rows.map(r => r.mi).sort((a, b) => a - b), 'Dinner table should be nearest first')
for (const p of PLANS) {
  assert.ok(p.steps.length >= 4, `plan ${p.id}: too few steps`)
  for (const s of p.steps) assert.ok(['all', 'home', 'five'].includes(s.who), `plan ${p.id}: who ${s.who}`)
  for (const r of p.lanes.rows) for (const b of r.blocks) assert.ok(b.from >= p.lanes.start && b.to <= p.lanes.end && b.to > b.from, `plan ${p.id}: block outside the lane: ${b.label}`)
}

// Every image file in the section should be used, and stay a sensible size.
const all = readdirSync(path.join(root, 'photos'), { recursive: true }).filter(f => /\.(webp|jpe?g|png)$/i.test(f))
for (const f of all) assert.ok(statSync(path.join(root, 'photos', f)).size < 900_000, `Photo over 900 KB: ${f}`)
for (const html of ['index.html', 'yacht/index.html', 'marriott/index.html', 'nye/index.html']) {
  const text = readFileSync(path.join(root, html), 'utf8')
  assert.ok(text.includes('activities.css'), `${html}: stylesheet link`)
}
console.log(`Activities: ${BOATS.length} boats, ${SIGHTS.length} sights, ${PLANS.length} NYE plans, ${EVENTS.length + NYE_ROWS.length} NYE options, ${TABLES.rows.length} dinner tables, ${photos} photo references (${all.length} files), ${bare} cards without a photo, ${links} https links.`)
