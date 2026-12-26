// Exercise the standalone widget offline, using only elements present in its HTML.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { runInNewContext } from 'node:vm'

const file = 'public/commute-map/index.html'
const html = readFileSync(file, 'utf8')
assert.ok(html.includes('src="places.js"'))
assert.doesNotMatch(html, />Road only<|>Sidewalks<|>No sidewalk cycling</i)
const infra = JSON.parse(readFileSync('public/commute-map/places.js','utf8').match(/^const GEO = (.+);/)[1]).bikeInfra
assert.ok(infra.painted.includes('L482,468L493,466L508,462L521,457L529,451L536,444L543,436'))
assert.equal(infra.shared.split(' ')[0],'M516,459L521,457')
assert.ok(infra.shared.includes('M619,257'))
assert.ok(html.includes('Shared on one or both sides'))
const script = readFileSync('public/commute-map/places.js','utf8') + '\n' + html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
assert.ok(script, 'Missing inline map script')
assert.ok(!html.includes('**'), 'Raw markdown ** found inside commute-map HTML')

// Minimal DOM for the map renderer. Layout and actual SVG appearance need a browser.
function element() {
  return {
    style: {}, children: [], attrs: {}, dataset: {}, classList: { contains: () => false, toggle() {} },
    set innerHTML(value) { this.html = value; this.children = [] },
    get innerHTML() { return this.html },
    setAttribute(key, value) { this.attrs[key] = value },
    addEventListener(type, handler) { this[type] = handler },
    appendChild(child) { this.children.push(child); return child },
    querySelector() { return element() },
    querySelectorAll() { return [] },
    showModal() { this.open = true },
    close() { this.open = false },
    getBBox() { return { width: 80 } }
  }
}
const shell = html.slice(0, html.indexOf('<script>'))
const nodes = new Map(Array.from(shell.matchAll(/\bid="([^"]+)"/g), m => [m[1], element()]))
const filters = Array.from(shell.matchAll(/data-cat="([^"]+)"/g), m => ({
  ...element(), dataset: { cat: m[1] }
}))
const get = id => nodes.get(id)
const document = {
  documentElement: element(), getElementById: get, createElement: element, createElementNS: element,
  querySelectorAll: selector => selector === '#filterBar button' ? filters : []
}
const { PLACES, GEO, QUICK_IDS, STREET_SEGMENTS } = runInNewContext(
  script + '\n;({ PLACES, GEO, QUICK_IDS, STREET_SEGMENTS })', { document, window: {} }, { filename: file }
)

// Verify all 12 Street View JPEGs exist on disk and every segment hover/modal works cleanly!
const svDir = 'public/commute-map/streetview'
const diskSv = readdirSync(svDir).filter(f => f.endsWith('.jpg')).sort()
assert.equal(diskSv.length, 12, `Expected 12 Street View JPEGs, found ${diskSv.length}`)
const usedSv = new Set()
assert.equal(STREET_SEGMENTS.length, 10, `Expected 10 interactive Street View segments, got ${STREET_SEGMENTS.length}`)
for (const seg of STREET_SEGMENTS) {
  for (const ph of seg.photos) {
    const full = path.join('public/commute-map', ph.img)
    assert.ok(existsSync(full) && statSync(full).size > 10000, `Missing or tiny Street View image: ${ph.img}`)
    usedSv.add(path.basename(ph.img))
  }
}
assert.deepEqual([...usedSv].sort(), diskSv, 'Every Street View JPEG on disk must be wired into STREET_SEGMENTS')
const hitPaths = get('svHitLayer').children.filter(c => c.attrs.class === 'sv-hit')
assert.equal(hitPaths.length, STREET_SEGMENTS.length, 'Missing SVG hover hit paths')
for (const hit of hitPaths) {
  hit.mouseenter()
  assert.ok(get('svPopover').innerHTML.includes('streetview/'), 'Hover popover missing Street View image')
  assert.doesNotMatch(get('svPopover').innerHTML, /undefined|NaN/)
  hit.click({})
  assert.ok(get('svModal').open && get('svModal').innerHTML.includes('Open in Google Street View'), 'Click modal failed')
  get('svModal').close()
  hit.mouseleave()
}
const ids = Array.from(PLACES, p => p.id)
assert.equal(new Set(ids).size, ids.length, 'Duplicate destination IDs')
assert.ok(ids.length && filters.length && QUICK_IDS.length, 'Missing map destinations or controls')
assert.ok(shell.includes(`All (${ids.length})`), 'Update the All filter count')
for (const id of QUICK_IDS) assert.ok(ids.includes(id), `Unknown quick pick: ${id}`)
for (const p of PLACES) {
  const path = GEO.routes[p.id]
  assert.ok(path?.startsWith('M' + GEO.home.join(',')), `Wrong route origin: ${p.id}`)
  assert.ok(path.endsWith('L' + GEO.ends[p.id].join(',')), `Pin off route: ${p.id}`)
  assert.ok(p.cats.length && p.cats.every(cat => filters.some(f => f.dataset.cat === cat)),
    `Missing destination filter: ${p.id}`)
}

const rows = () => Array.from(get('tableBody').innerHTML.matchAll(/<tr [^>]*data-id="([^"]+)"/g), m => m[1])
assert.ok(ids.includes('holiday_beach') && ids.includes('beach_south'))
assert.ok(ids.includes('anchor_beach'))
for (const id of ['beach_south','beach_park','holiday_beach','bocean','marriott','sealevel']) {
  const d=GEO.routes[id+'_bike']
  assert.ok(d.includes('L556,388L562,388') && d.endsWith('L'+GEO.ends[id].join(',')))
}
assert.ok(GEO.routes.beach_park_bike.startsWith(GEO.routes.beach_south_bike))
assert.ok(GEO.routes.bocean_bike.startsWith(GEO.routes.beach_south_bike), 'Coffee route reaches the rack first')
assert.equal(GEO.routes.las_olas_bike,GEO.routes.beach_south_bike + GEO.bikeInfra.promenadeLasOlasOnly.slice('M622,273'.length))
assert.ok(GEO.routes.las_olas_bike.endsWith('L'+GEO.ends.las_olas.join(',')))
assert.match(html,/FDOT lane records/)
assert.doesNotMatch(html+JSON.stringify(PLACES),/ZERO Physical Dividers|0 SB [Ll]ane|ZERO SB|ZERO lane|100% ADA legal|Ocean Jet Skis \(P1\)|Closest guaranteed public|NO physical divider on ANY/i)
assert.deepEqual(rows(), ids)
for (const mode of ['modeWalk', 'modeAda', 'modeEbike', 'modeBike']) {
  get(mode).click()
  assert.equal(get('bikeInfraLayer').style.display === 'none', mode === 'modeWalk')
  for (const [i, p] of PLACES.entries()) {
    get('pinsLayer').children[i].click()
    const detail = get('detailContent').innerHTML
    assert.ok(get('reportLink').href.includes('?to='+p.id+'&mode='+mode.slice(4).toLowerCase()))
    assert.doesNotMatch(detail, /undefined|NaN/)
    for (const value of [p.name, p.walkTime, p.adaTime, p.ebikeTime, p.bikeTime, p.stroller, p.bikeLabel]) {
      assert.ok(value && detail.includes(value), `Incomplete details: ${mode} / ${p.id}`)
    }
    const cycling = mode === 'modeEbike' || mode === 'modeBike'
    if(cycling) {
      assert.ok(p.cyclePath && p.cycleBack && detail.includes(p.cyclePath) && detail.includes(p.cycleBack))
    }
    const expectedPrimary = cycling && ['beach_south','beach_park','holiday_beach','bocean','marriott','sealevel','las_olas'].includes(p.id)
      ? GEO.routes[p.id + '_bike']
      : GEO.routes[p.id]
    assert.ok(get('activeRouteLayer').children.some(n => n.attrs.d === expectedPrimary),
      `Missing highlighted route: ${mode} / ${p.id}`)
    const purple = get('activeRouteLayer').children.filter(n => n.attrs.stroke === '#7c3aed').map(n => n.attrs.d)
    if (p.altKind === 'promenade') {
      if (mode === 'modeEbike') {
        assert.deepEqual(purple, [], `E-Bike mode must not draw purple promenade for ${p.id}`)
        assert.ok(detail.includes('Walk the e-bike on park paths'), `Missing park dismount advice: ${p.id}`)
      } else if (mode === 'modeAda' || mode === 'modeBike') {
        assert.deepEqual(purple, [p.sepAlt.routePath], `Missing trimmed purple promenade: ${mode} / ${p.id}`)
        if (p.id !== 'las_olas') assert.ok(!p.sepAlt.routePath.includes('655,39'), `Promenade overshoots to Las Olas: ${p.id}`)
      }
    }
    if (p.altKind === 'drawbridge' && mode !== 'modeWalk') {
      assert.deepEqual(purple, [GEO.bikeInfra.drawbridgeSidewalk], `Missing purple drawbridge highlight: ${mode} / ${p.id}`)
    }
  }
}
for (const filter of filters) {
  filter.click()
  const cat = filter.dataset.cat
  const expected = PLACES.filter(p => cat === 'all' || p.cats.includes(cat))
  assert.ok(expected.length, `Empty filter: ${cat}`)
  assert.deepEqual(rows(), Array.from(expected, p => p.id), `Incorrect table for ${cat}`)
}
get('resetBtn').click()
assert.deepEqual(rows(), ids)
assert.equal(get('activeRouteLayer').children.length, 0)
console.log(`Verified Walk, ADA Scooter, E-Bike and Pedal Bike for ${ids.length} stops, pin geometry, park path warnings, drawbridge overlays, filters and reset.`)
