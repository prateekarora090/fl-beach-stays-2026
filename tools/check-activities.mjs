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

// New Year's Eve: named acts, whole nights made of timed steps, dinner in two cities, the ways to Miami, and the full list.
const { TOP, ACTS, NIGHTS, DINNER, ROUTES, ALL } = counts.nye
const NYE_STATUS = ['sale', 'few', 'sold', 'free', 'walkin', 'ask', 'unknown', 'closed']
assert.ok(TOP.frame && TOP.points.length >= 3 && TOP.points.length <= 5, 'NYE top: a frame sentence and three to five answers')
const actIds = new Set()
for (const a of ACTS) {
  assert.ok(!actIds.has(a.id), `Duplicate act id ${a.id}`); actIds.add(a.id)
  assert.ok(['mia', 'fll'].includes(a.city), `${a.id}: city`)
  assert.ok(NYE_STATUS.includes(a.status), `${a.id}: status ${a.status}`)
  for (const k of ['headline', 'kind', 'venue', 'what', 'price', 'hours', 'reach']) assert.ok(a[k], `${a.id}: missing ${k}`)
  assert.ok(['free', 'dj', 'show'].includes(a.group), `${a.id}: group`)
  assert.ok(a.url?.startsWith('https://'), `${a.id}: needs a link`)
  if (!a.photos?.length) bare++
}
assert.ok(ACTS.length >= 20, 'Too few named acts')
const nightIds = new Set()
for (const n of NIGHTS) {
  assert.ok(!nightIds.has(n.id), `Duplicate night ${n.id}`); nightIds.add(n.id)
  for (const k of ['n', 'title', 'pitch', 'cost', 'catch']) assert.ok(n[k], `night ${n.id}: missing ${k}`)
  assert.ok(n.cover?.src, `night ${n.id}: needs a cover photo`)
  assert.ok(n.story.length >= 5, `night ${n.id}: too few steps`)
  for (const m of n.story) {
    assert.ok(['all', 'home', 'out'].includes(m.who), `night ${n.id}: who ${m.who}`)
    assert.ok(m.t && m.title && m.line, `night ${n.id}: step incomplete: ${m.title}`)
    if (m.book) { assert.ok(NYE_STATUS.includes(m.book.status) && m.book.label, `night ${n.id}: booking status on ${m.title}`); assert.ok(m.book.url?.startsWith('https://'), `night ${n.id}: booking link on ${m.title}`) }
  }
  assert.ok(n.story.filter(m => m.photo?.src).length >= 2, `night ${n.id}: needs photos of its steps`)
  // The steps must read in three parts, in this order: everyone, the parents and the baby going home, the five who stay out.
  const order = n.story.map(m => m.who).filter((w, i, a) => w !== a[i - 1]).join('>')
  assert.equal(order, 'all>home>out', `night ${n.id}: steps must run everyone, then home, then out`)
  for (const c of TOP.nightCols) assert.ok(n.row[c.key], `night ${n.id}: missing ${c.key}`)
  for (const id of n.midnight?.ids || []) assert.ok(actIds.has(id), `night ${n.id}: unknown act ${id}`)
}
assert.equal(DINNER.cols.length, 2, 'Dinner compares two cities')
let tables = 0
for (const c of DINNER.cols) {
  assert.ok(c.items.length >= 4, `dinner ${c.id}: too few restaurants`)
  for (const r of c.items) { for (const k of ['name', 'cuisine', 'where', 'times', 'menu', 'veg']) assert.ok(r[k], `dinner ${r.name}: missing ${k}`); assert.ok(NYE_STATUS.includes(r.status), `dinner ${r.name}: status`) }
  for (const r of c.rows) { assert.ok(r.name && r.times && r.url.startsWith('https://'), `dinner row: ${r.name}`); tables++ }
  tables += c.items.length
}
for (const r of DINNER.compare) assert.equal(r.cells.length, 2, `dinner comparison row ${r.label}`)
assert.ok(ROUTES.ways.length >= 2, 'Ways to Miami')
let listed = 0
for (const g of ALL.groups) for (const r of g.items) { assert.ok(r.name && NYE_STATUS.includes(r.status), `list row: ${r.name}`); listed++ }
assert.ok(listed >= 300, 'The full list looks too short')
assert.ok(new Set(ALL.groups.flatMap(g => g.items.map(r => r.name))).size === listed, 'The full list has the same name twice')

// Every image file in the section should be used, and stay a sensible size.
const all = readdirSync(path.join(root, 'photos'), { recursive: true }).filter(f => /\.(webp|jpe?g|png)$/i.test(f))
for (const f of all) assert.ok(statSync(path.join(root, 'photos', f)).size < 900_000, `Photo over 900 KB: ${f}`)
for (const html of ['index.html', 'yacht/index.html', 'marriott/index.html', 'nye/index.html']) {
  const text = readFileSync(path.join(root, html), 'utf8')
  assert.ok(text.includes('activities.css'), `${html}: stylesheet link`)
}
console.log(`Activities: ${BOATS.length} boats, ${SIGHTS.length} sights, ${ACTS.length} NYE acts, ${NIGHTS.length} NYE nights, ${listed} NYE options listed, ${tables} dinner tables, ${photos} photo references (${all.length} files), ${bare} cards without a photo, ${links} https links.`)
