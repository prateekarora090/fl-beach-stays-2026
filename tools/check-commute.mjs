// Automated integrity, rendered-DOM, voting & 42-photo parity verifier for public/commute/
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

// 1. JS syntax checks
for (const f of ['public/commute/commute.js', 'public/commute/answers.js', 'public/commute/votes.js', 'public/commute/data/commute-data.js']) {
  execFileSync(process.execPath, ['--check', f], { stdio: 'inherit' })
}

// 2. Structured data & 42-photo disk parity
const mod = await import(path.resolve('public/commute/data/commute-data.js'))
const { TRIP_META, OPTIONS, ALL_PHOTOS } = mod

const diskPhotos = readdirSync('public/commute/photos').filter(f => !f.startsWith('.')).sort()
assert.equal(diskPhotos.length, 42, `Expected 42 photos on disk, found ${diskPhotos.length}`)
assert.equal(ALL_PHOTOS.length, 42, `Expected 42 entries in ALL_PHOTOS, found ${ALL_PHOTOS.length}`)
assert.equal(TRIP_META.totalPhotos, diskPhotos.length)
assert.deepEqual(ALL_PHOTOS.map(p => p.src).sort(), diskPhotos.map(f => 'photos/' + f),
  'Check for stale gallery paths, missing photos or duplicate entries')

for (const file of diskPhotos) {
  const full = path.join('public/commute/photos', file)
  assert.ok(existsSync(full) && statSync(full).size > 5000, `Missing or corrupt image: ${file}`)
}

// 3. Execute ACTUAL public/commute/commute.js render in Node DOM harness
const appEl = { innerHTML: '', addEventListener() {}, querySelector() { return null }, querySelectorAll() { return [] } }
const stub = () => ({ innerHTML: '', value: '', style: {}, open: false, showModal() {}, close() {}, focus() {}, addEventListener() {}, querySelector() { return null }, querySelectorAll() { return [] }, setAttribute() {}, classList: { toggle() {} } })
const storage = new Map()
globalThis.window = {
  addEventListener() {},
  localStorage: {
    getItem: k => storage.has(k) ? storage.get(k) : null,
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  }
}
globalThis.location = { hash: '', search: '', pathname: '/commute/', href: 'https://prateekarora090.github.io/fl-beach-stays-2026/commute/' }
globalThis.history = { replaceState() {} }
globalThis.document = {
  getElementById: id => id === 'app' ? appEl : stub(),
  querySelector: () => stub(),
  querySelectorAll: () => [],
  addEventListener() {}
}

await import(path.resolve('public/commute/commute.js'))
const html = appEl.innerHTML
assert.ok(html.length > 40000, `Rendered HTML suspiciously short: ${html.length} bytes`)
assert.ok(!html.includes('undefined'), 'Rendered HTML contains literal "undefined"')
assert.ok(!html.includes('NaN'), 'Rendered HTML contains literal "NaN"')

// The three answers precede the directory. Check against the current evidence, not old captions.
const [intro, directory] = html.split('<details id="options">')
assert.ok(directory?.includes('id="vote"'))
assert.deepEqual([...intro.matchAll(/<section id="([^"]+)"/g)].map(m=>m[1]),
  ['transit-rides', 'land-nolicense', 'jetski-docks'])
assert.match(intro, /holiday_beach&amp;mode=walk/)
assert.match(intro, /both directions/)
assert.doesNotMatch(html, /ZERO SB|ZERO physical|zero southbound|no southbound lane|no license required/i)
const offers = ['transit','watercraft'].flatMap(file =>
  JSON.parse(readFileSync('public/commute/data/vendors/'+file+'.json', 'utf8')))
const offer = id => offers.find(o => o.id === id)
assert.equal(offer('holiday-walk').price.amount, 0)
assert.ok(intro.includes('vendors/?offer=holiday-walk'))
for (const id of ['jetskifl-pair','jetskifl-single']) {
  const {price,checks} = offer(id)
  assert.equal(checks[0].kind, 'checkout')
  assert.ok(intro.replaceAll('&amp;', '&').includes(checks[0].url), 'Outdated booking link for ' + id)
  assert.ok(intro.includes('$'+price.amount.toFixed(2)) && intro.includes('$'+price.hold+' '),
    'Review the displayed total and security for ' + id)
}
assert.equal(offer('bouyah-marriott').status, 'blocked', 'Revisit the Marriott advice when slots appear')
assert.ok(existsSync('research/three-answers.md'), 'Missing evidence notes')

// 4. Verify EVERY SINGLE ONE of the 42 photos is rendered as an <img src="photos/..."> in the live DOM!
const renderedImgs = new Set(Array.from(html.matchAll(/<img\s+src="photos\/([^"]+)"/g), m => m[1]))
const missingInDom = diskPhotos.filter(f => !renderedImgs.has(f))
assert.deepEqual(missingInDom, [], `Photos missing from rendered <img> DOM: ${missingInDom.join(', ')}`)

// 5. Verify all cards, sections, tables & 10 family members rendered
const cardMatches = Array.from(html.matchAll(/<article class="opt-card"/g))
assert.equal(cardMatches.length, OPTIONS.length, `Expected ${OPTIONS.length} rendered option cards, got ${cardMatches.length}`)
const optionIds = OPTIONS.map(o => o.id)
assert.equal(new Set(optionIds).size, optionIds.length, 'Vote targets must have unique option IDs')
for (const id of optionIds) {
  assert.ok(id && html.includes(`id="opt-${id}"`), `Missing option link target: ${id}`)
  assert.ok(html.includes(`href="vendors/?mode=${id}"`), `Missing vendor link for ${id}`)
}
for (const id of ['pedal-bike','group-charter','airport-van','group-van','dock']) {
  assert.ok(html.includes(`href="vendors/?mode=${id}"`), `Missing extra category ${id}`)
}
assert.ok(!/250–300 lb|8 verified spots in 10 min|Seabreeze Tram fixed-route|walk 9 min to P1|Marriott 9m walk/i.test(html), 'Stale fit, beach, launch or shuttle claim')
for (const member of ['Prateek', 'Shreya', 'UT (Utkarsh)', 'VB (Vaishali)', 'Myra', 'Pankaj', 'Seema', 'Simran', 'SP Singh', 'Tanuja Singh']) {
  assert.ok(html.includes(member), `Missing family roster member in rendered DOM: ${member}`)
}

// 6. Verify voting module round-trip + isolated localStorage key
const votes = await import(path.resolve('public/commute/votes.js'))
assert.equal(votes.verifyPassword('prateek', 'iamprateek'), true)
assert.equal(votes.verifyPassword('prateek', 'wrong'), false)
votes.setActiveVoter('prateek')
const v1 = votes.toggleVote('seadoo-switch', 'prateek')
assert.equal(v1.ok, true)
assert.equal(v1.voted, true)
const token = votes.encodeVoteState()
assert.ok(token.length > 5, 'Vote share token empty')
const decoded = votes.decodeVoteState(token)
assert.deepEqual(decoded.prateek.picks, ['seadoo-switch'])
assert.ok(storage.has('beach-commute-votes-v1'), 'Must save under isolated beach-commute-votes-v1 key')
assert.ok(!storage.has('beach-family-votes-v2'), 'Must never touch family house votes key')

// 7. Verify HTML shell references exact CSS/JS files
const indexHtml = readFileSync('public/commute/index.html', 'utf8')
assert.ok(indexHtml.includes('commute.css') && indexHtml.includes('commute.js'))

console.log(`check-commute.mjs PASSED: rendered ${html.length} chars, ${cardMatches.length} option cards, ${renderedImgs.size}/42 rendered <img> tags, 10/10 family voters, voting round-trip verified.`)
