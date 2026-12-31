// Consistency checks for public/activities (boat day, Marriott day, New Year's Eve).
// Run from the repository root with Node 22: node tools/check-activities.mjs
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = 'public/activities'
const pages = { yacht: 'yacht', marriott: 'marriott', nye: 'nye', tonight: 'tonight' }
const DAY_KEYS = new Set(['12-28', '12-29', '12-30', '12-31', '01-01'])
const DAY_STATES = new Set(['open', 'few', 'sold', 'unknown', 'closed', 'na'])
let photos = 0, links = 0, bare = 0

for (const f of ['index.html', 'hub.js', 'ui.js', 'activities.css', 'yacht/index.html', 'yacht/yacht.js', 'marriott/index.html', 'marriott/marriott.js', 'nye/index.html', 'nye/nye.js', 'tonight/index.html', 'tonight/tonight.js', 'data/hub.js', 'data/yacht.js', 'data/marriott.js', 'data/nye.js', 'data/tonight.js'])
  assert.ok(existsSync(path.join(root, f)), `Missing ${root}/${f}`)
for (const f of ['hub.js', 'ui.js', 'yacht/yacht.js', 'marriott/marriott.js', 'nye/nye.js', 'tonight/tonight.js', 'data/hub.js', 'data/yacht.js', 'data/marriott.js', 'data/nye.js', 'data/tonight.js'])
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

const { BOATS, ROWS, SIGHTS, LOOPS, WAYS, OCEAN } = counts.yacht
assert.ok(BOATS.length >= 8, 'Boat catalogue looks too short')
// The ocean: a day-by-day sea forecast, and every boat says whether it goes out ('yes', 'ask', 'no' or '' for not stated).
assert.ok(OCEAN.line && OCEAN.seas.length >= 3 && OCEAN.points.length >= 3, 'Ocean section: a line, the sea by day and the short answers')
for (const d of OCEAN.seas) assert.ok(d.lo < d.hi && d.hi <= 10 && d.ft && d.word && ['good', 'warn', 'bad'].includes(d.kind), `Ocean forecast day ${d.dow}`)
assert.ok(OCEAN.seasSrc?.url?.startsWith('https://'), 'Ocean forecast needs its source')
const OCEAN_FLAGS = ['yes', 'ask', 'no', '']
const ids = new Set()
for (const r of ROWS) {
  assert.ok(!ids.has(r.id), `Duplicate boat id ${r.id}`); ids.add(r.id)
  assert.ok(OCEAN_FLAGS.includes(r.ocean), `${r.id}: ocean flag`)
  assert.ok(r.name && r.price && r.book?.startsWith('https://'), `${r.id}: row needs a name, a price and a link`)
}
assert.ok([...BOATS, ...ROWS].filter(b => b.ocean === 'yes').length >= 10, 'Too few boats marked as going out on the ocean')
for (const b of BOATS) {
  assert.ok(!ids.has(b.id), `Duplicate boat id ${b.id}`); ids.add(b.id)
  assert.ok(OCEAN_FLAGS.includes(b.ocean), `${b.id}: ocean flag`)
  if (b.ocean === 'yes' || b.ocean === 'ask') assert.ok(b.oceanNote, `${b.id}: says it goes out but gives no wording`)
  assert.ok(['captain', 'self', 'tickets'].includes(b.kind), `${b.id}: kind`)
  for (const k of ['name', 'operator', 'price', 'priceNote', 'drive', 'guests', 'dock', 'time', 'read']) assert.ok(b[k], `${b.id}: missing ${k}`)
  if (!b.photos?.length) bare++
  assert.ok(b.book || b.phone, `${b.id}: needs a booking link or phone`)
}
const sightIds = new Set(SIGHTS.map(s => s.id))
assert.ok(LOOPS.some(l => l.area === 'ocean') && LOOPS.some(l => l.area === 'inside'), 'The map needs routes on the waterway and on the ocean')
for (const l of LOOPS) {
  assert.ok(l.path.length >= 4, `${l.id}: route too short`)
  for (const sid of l.stops) assert.ok((SIGHTS.find(x => x.id === sid)?.area || 'inside') === (l.area || 'inside'), `${l.id}: stop ${sid} is on the other side of the coast`)
  for (const [lng, lat] of l.path) assert.ok(lng < -80.0 && lng > -80.2 && lat > 25.9 && lat < 26.3, `${l.id}: point off the map ${lng},${lat}`)
  for (const s of l.stops) assert.ok(sightIds.has(s), `${l.id}: unknown stop ${s}`)
}
for (const w of WAYS) assert.ok(['ocean', 'captain', 'self', 'tickets', 'all', 'bahia', 'wheel', 'ten'].includes(w.filter), `way filter ${w.filter}`)

// New Year's Eve: named acts, whole nights made of timed steps, dinner in two cities, the ways to Miami, and the full list.
const { PLAN, FLL, TOP, ACTS, NIGHTS, DINNER, ROUTES, ALL } = counts.nye
const NYE_STATUS = ['sale', 'few', 'sold', 'free', 'walkin', 'ask', 'unknown', 'closed']
assert.ok(PLAN.frame && PLAN.points.length >= 3 && PLAN.points.length <= 5, 'NYE top: a frame sentence and three to five answers')
// The day: the restaurant, each way of doing the day as timed steps, and every way to get there.
assert.ok(PLAN.watr.options.length >= 2 && PLAN.watr.facts.length >= 3 && PLAN.watr.photos.length >= 2, 'Watr: ways to eat there, the facts and photos')
for (const o of PLAN.watr.options) { assert.ok(o.label && o.time && o.price && NYE_STATUS.includes(o.status), `Watr option ${o.label}`); assert.ok(o.url?.startsWith('https://'), `Watr option ${o.label}: link`) }
assert.ok(PLAN.dayPlans.length >= 2, 'The day needs at least two ways of doing it')
for (const d of PLAN.dayPlans) {
  for (const k of ['id', 'tab', 'tabSub', 'title', 'pitch', 'cost', 'catch']) assert.ok(d[k], `day ${d.id}: missing ${k}`)
  assert.equal(d.facts.length, 4, `day ${d.id}: four facts`)
  assert.ok(d.lanes.rows.length >= 1 && d.lanes.end > d.lanes.start, `day ${d.id}: hour lanes`)
  for (const r of d.lanes.rows) for (const b of r.blocks) assert.ok(b.to > b.from && b.from >= d.lanes.start && b.to <= d.lanes.end, `day ${d.id}: block ${b.label} outside the lane`)
  assert.ok(d.steps.length >= 5, `day ${d.id}: too few steps`)
  for (const m of d.steps) { assert.ok(m.t && m.title && m.line, `day ${d.id}: step incomplete`); if (m.book) assert.ok(NYE_STATUS.includes(m.book.status) && m.book.label && m.book.url.startsWith('https://'), `day ${d.id}: booking on ${m.title}`) }
}
let wayCount = 0
for (const g of PLAN.ways.groups) {
  for (const w of g.items) { for (const k of ['id', 'name', 'big', 'catch']) assert.ok(w[k], `way ${w.id}: missing ${k}`); assert.ok(w.rows.length >= 3 && w.url?.startsWith('https://'), `way ${w.id}: rows and a link`); wayCount++ }
  for (const t of g.tables || []) for (const r of t.rows) { assert.ok(r.name && r.allin && NYE_STATUS.includes(r.status) && r.url.startsWith('https://'), `boat row ${r.name}`); wayCount++ }
}
assert.ok(wayCount >= 50, 'Ways to Miami: the boat list looks too short')
// The Fort Lauderdale night: cards and one-line rows, each with its drive from the house where known.
let fllCount = 0
const fllIds = new Set()
for (const g of FLL.groups) {
  assert.ok(g.id && g.title, 'Fort Lauderdale group needs a title')
  for (const a of g.items) {
    assert.ok(!fllIds.has(a.id), `Duplicate Fort Lauderdale card ${a.id}`); fllIds.add(a.id)
    for (const k of ['name', 'venue', 'kind', 'price', 'hours', 'reach']) assert.ok(a[k], `night card ${a.id}: missing ${k}`)
    assert.ok(NYE_STATUS.includes(a.status) && Number.isFinite(a.mins) && a.url?.startsWith('https://'), `night card ${a.id}: status, minutes and a link`)
    if (!a.photos?.length) bare++
    fllCount++
  }
  for (const t of g.tables) for (const r of t.rows) { assert.ok(r.name && NYE_STATUS.includes(r.status) && (r.mins === null || Number.isFinite(r.mins)), `night row ${r.name}`); assert.ok(!r.url || r.url.startsWith('https://'), `night row ${r.name}: link`); fllCount++ }
}
assert.ok(fllCount >= 150, 'The Fort Lauderdale night looks too short')
for (const [f] of FLL.filters) assert.ok(['all', 'baby', 'free', 'seated', 'late'].includes(f) || /^\d+$/.test(f), `night filter ${f}`)
assert.ok(FLL.after?.length >= 2 && FLL.baby?.length >= 3 && FLL.babyTitle, 'Fort Lauderdale night: what the Watr choice leaves, and taking the baby home')
for (const g of FLL.groups) for (const c of g.items) assert.equal(typeof c.late, 'boolean', `night card ${c.id}: late`)
assert.ok(FLL.groups.some(g => g.items.some(c => c.late)) && FLL.groups.some(g => g.items.some(c => !c.late)), 'Some night cards are still on after 9:30 pm and some are not')
assert.ok(PLAN.dayNotes?.length >= 2 && PLAN.ways.callouts?.length >= 1 && PLAN.ways.trains?.lines?.length >= 2, 'The day: notes for every plan, open answers and the train table')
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
  assert.ok(['mia', 'fll'].includes(n.city), `night ${n.id}: city`)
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
assert.ok(listed + fllCount >= 300, 'The two city lists together look too short')
assert.ok(new Set(ALL.groups.flatMap(g => g.items.map(r => r.name))).size === listed, 'The full list has the same name twice')

// Every image file in the section should be used, and stay a sensible size.
// Tonight, close by: two starting points, each a few rings of cards with minutes, a clock, and the ways home.
const { TONIGHT } = counts.tonight
assert.ok(TONIGHT.title && TONIGHT.frame && TONIGHT.quick.length >= 2 && TONIGHT.quick.every(q => q.title && q.items.length >= 2), 'Tonight: a title, a frame sentence and the short lists of minutes')
assert.ok(TONIGHT.starts.length >= 2 && TONIGHT.before?.items?.length >= 2, 'Tonight: the dinner table, the house, and what to do before dinner')
let tonightCards = 0
const tonightIds = new Set()
for (const s of TONIGHT.starts) {
  assert.ok(s.title && s.line && s.rings.length >= 1, `tonight start ${s.id}: title and rings`)
  for (const r of s.rings) {
    assert.ok(r.big && r.unit && r.title && r.items.length, `tonight ring ${r.title}`)
    for (const c of r.items) {
      assert.ok(c.id && c.name && c.where && c.what && c.tag && Number.isFinite(c.mins) && c.facts?.length >= 2, `tonight card ${c.id}: name, place, minutes and facts`)
      assert.ok(c.photos?.length, `tonight card ${c.id}: needs a photo`)
      assert.ok(!c.url || c.url.startsWith('https://'), `tonight card ${c.id}: link`)
      tonightIds.add(c.id); tonightCards++
    }
  }
  for (const p of s.map?.pins || []) { assert.ok(p.id, `tonight pin ${p.id} has no card`); assert.ok(p.lng < -80.0 && p.lng > -80.5 && p.lat > 25.85 && p.lat < 26.45, `tonight pin ${p.id} is off the map`) }
  for (const r of [...(s.rows || []), ...(s.rowGroups || []).flatMap(g => g.rows)]) assert.ok(r.name && r.mins && (!r.url || r.url.startsWith('https://')), `tonight row ${r.name}`)
  for (const g of s.rowGroups || []) assert.ok(g.title && g.rows.length, `tonight row group ${g.title}`)
}
for (const s of TONIGHT.starts) for (const p of s.map?.pins || []) assert.ok(tonightIds.has(p.id), `tonight pin ${p.id} has no card`)
assert.ok(TONIGHT.clock.rows.length >= 6 && TONIGHT.home.ways.length >= 2 && TONIGHT.coverage.searched.length && TONIGHT.coverage.not.length, 'Tonight: the clock, the ways home and what was checked')
assert.ok(existsSync(path.join(root, 'photos/tonight/share.jpg')), 'Tonight: the link preview picture is missing')

const all = readdirSync(path.join(root, 'photos'), { recursive: true }).filter(f => /\.(webp|jpe?g|png)$/i.test(f))
for (const f of all) assert.ok(statSync(path.join(root, 'photos', f)).size < 900_000, `Photo over 900 KB: ${f}`)
for (const html of ['index.html', 'yacht/index.html', 'marriott/index.html', 'nye/index.html', 'tonight/index.html']) {
  const text = readFileSync(path.join(root, html), 'utf8')
  assert.ok(text.includes('activities.css'), `${html}: stylesheet link`)
}
console.log(`Activities: ${BOATS.length + ROWS.length} boats (${[...BOATS, ...ROWS].filter(b => b.ocean === 'yes' || b.ocean === 'ask').length} go out on the ocean), ${SIGHTS.length} sights, ${wayCount} ways to Miami, ${fllCount} Fort Lauderdale NYE options, ${ACTS.length} NYE acts, ${NIGHTS.length} NYE nights, ${listed} Miami NYE options listed, ${tables} dinner tables, ${photos} photo references (${all.length} files), ${bare} cards without a photo, ${links} https links.`)
