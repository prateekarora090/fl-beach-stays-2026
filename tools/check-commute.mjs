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
  querySelector: selector => selector==='[data-clock]' ? null : stub(),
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
const offers = ['transit','watercraft','cycles','docks','mobility','road'].flatMap(file =>
  JSON.parse(readFileSync('public/commute/data/vendors/'+file+'.json', 'utf8')))
const offer = id => offers.find(o => o.id === id)
const {modes,guideTarget}=await import('../public/commute/vendors/registry.js')
const {decisionTime,scheduleET}=await import('../public/commute/timing.js')
for(const key of Object.keys(modes)){
  assert.ok(intro.includes('data-mode-guide="'+key+'"') && intro.includes('vendors/?mode='+key+'"'),key)
  assert.ok(html.includes('id="'+guideTarget(key)+'"'),key)
}
assert.equal(guideTarget('pedal-bike'),'pick-pedal')
assert.equal(guideTarget('dock'),'docks')
for(const [milestone,key] of [['pickup','pickup'],['trial','trial'],['lastDelivery','mobility'],['jetDeparture','jet'],['weekendEnd','weekend']]){
  const when=Date.parse(scheduleET[milestone])
  assert.equal(decisionTime(when-1).elapsed[key],false)
  assert.equal(decisionTime(when).elapsed[key],true)
}
assert.equal(decisionTime(Date.parse('2026-12-26T18:39:59Z')).upcoming,true)
assert.match(decisionTime(Date.parse('2026-12-26T18:40:00Z')).alert[1],/no voluntary refund/)
assert.equal(decisionTime(Date.parse('2027-01-02T15:00:00Z')).closed,true)
for(const [kind,one] of [['elite','cj-mobility'],['sport','cj-sport-week']]){
  const pair=offer('cj-'+kind+'-pair'),split=offer('cj-'+kind+'-split')
  assert.equal(pair.price.amount,2*offer(one).price.amount-59)
  assert.equal(split.price.amount,pair.price.amount+59)
  assert.ok(split.price.unit.includes('Sun Dec 27 at 8 am'))
  for(const row of [pair,split,offer(one),offer('cj-go-chair')]){
    assert.ok(intro.includes('vendors/?offer='+row.id+'">$'+row.price.amount),row.id)
    assert.ok(row.checks.some(c=>c.url.endsWith('terms-of-service')))
  }
}
assert.equal(guideTarget('seated-scooter'),'seated-433')
assert.equal(decisionTime(Date.parse('2026-12-27T13:00:00Z')).elapsed.secondScooter,true)
assert.ok(intro.includes('Limited walking · no pedals')&&intro.includes('Two wheels, saddle and pedals'))
assert.equal(TRIP_META.returnDepartureET,'2027-01-01T12:54:00-05:00')
assert.match(intro,/Fri Jan 1 at 12:54 pm ET/)
const [late,early,five]=['cloud-seated','cloud-four-dec31','cloud-five-dec31'].map(offer)
assert.equal(late.price.amount-early.price.amount,100)
assert.equal(five.price.amount-late.price.amount,65)
for (const r of [late,early,five]) {
  assert.equal(r.checks[0].kind,'checkout')
  assert.ok(intro.includes('vendors/?offer='+r.id+'">$'+r.price.amount))
  assert.ok(r.price.unit.includes(r===late?'Jan 1, 8–10 am':'Dec 31, 4–6 pm'))
}
assert.equal(offer('cj-mobility').price.unit.includes('6 billed days'),true)
assert.ok(offer('cj-elite-split').price.unit.includes('5 billed days'))
const excerpt=readFileSync('public/commute/gear/cloud-four-checkout.png')
assert.equal(excerpt.readUInt32BE(20),692,'Only the form above the contact fields is public')
assert.ok(intro.includes('src="gear/cloud-four-checkout.png"'))
const overnight=offer('ezebike-day')
assert.equal(overnight.status,'conflict')
assert.equal(250-overnight.price.amount,34)
assert.ok(intro.includes('under 750 W') && intro.includes('id="ezebike"'))
const quick = intro.split('<div class="today"')[1].split('<div class="answers">')[0]
assert.equal((quick.match(/id="pick-/g)||[]).length,7)
assert.equal((quick.match(/<summary><img /g)||[]).length,7)
const quoteList=[...quick.matchAll(/data-quote="([^"]+)">([^<]+)/g)]
assert.equal(quoteList.length,6)
for(const [,id,val] of quoteList){
  const price=offer(id).price.amount
  const label=id==='cj-sport-week'?offer('cj-mobility').price.amount+'–'+price:(Number.isInteger(price)?price:price.toFixed(2))
  assert.ok(val.startsWith('$'+label+' · '),id)
  if(id==='cj-sport-week')assert.equal(price-offer('cj-mobility').price.amount,22)
  assert.match(val,/hour|week|days|nights/)
}
for(const [,path,alt] of quick.matchAll(/<img [^>]*src="([^"]+)" alt="([^"]+)"/g)){
  assert.ok(existsSync('public/commute/'+path)&&alt.length>=18,path)
}
assert.ok(quick.includes('$952.50')&&quick.includes('$352.50')&&quick.includes('Sat 1:40 pm ET'))
assert.ok(quick.replaceAll('&amp;', '&').includes(offer('jetskifl-sun').checks[0].url))
const decisions = intro.split('<div class="answers">')[1].split('<p class="as-of">')[0]
const targetIds = [...intro.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
assert.equal(new Set(targetIds).size,targetIds.length,'Duplicate guide anchor')
for (const [,target] of intro.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(targetIds.includes(target) || directory.includes('id="'+target+'"'), 'Missing navigation target '+target)
}
for(const id of ['prices','rentals','scooters','directions','dividers','water','launch-map','docks','conditions']){
  assert.ok(decisions.includes('href="#'+id+'"') && intro.includes('<details id="'+id+'">'),'Opening screen jump '+id)
}
const roadPhotos=[...intro.matchAll(/<img [^>]*src="(\.\.\/commute-map\/streetview\/sv_\w+\.jpg)" alt="([^"]+)"/g)]
assert.equal(new Set(roadPhotos.map(m=>m[1])).size,4)
for(const [,photo] of roadPhotos)assert.ok(existsSync(path.resolve('public/commute',photo)),photo)
assert.match(intro,/between the sidewalk and water/)
// Reserve the first screen for the takeaways. Check each amount against
// the exact offer, including a different record for the weekly rate.
assert.doesNotMatch(decisions,/\$\d/)
assert.match(decisions,/Skip swimming and wading/)
assert.match(decisions,/Rip currents can pull people offshore/)
const periods = {
  'big-cat-pair':'return by closing that day', 'carvelle-st':'1 day', 'carvelle-st-week':'1 week',
  'baby-borrow-weekdays':'four calendar days', 'big-cat-hour':'1 hour', 'prime-ebike-4h':'4 hours',
  'ezebike-trial':'4 hours','big-cat-trial':'4 hours','ezebike-day':'24 hours',
  'jetskifl-sun':'1 hour', 'doctor-sun':'1 hour', 'blue-moon-sun':'1 hour'
}
const cards=[...intro.matchAll(/<li data-rate="([^"]+)">([\s\S]*?)<\/li>/g)]
assert.deepEqual(cards.map(m=>m[1]),Object.keys(periods))
for(const [,id,card] of cards) {
  const price=offer(id).price, amount=price.amount
  const label=(price.minimum?'From ':'')+'$'+(Number.isInteger(amount)?amount:amount.toFixed(2))
  assert.ok(card.includes('<strong>'+label+'</strong>') && card.includes('vendors/?offer='+id+'"'),id)
  assert.match(card,/<span>2 (?:bikes|e-bikes|jet skis) · /,id)
  assert.ok(card.includes(periods[id]),id)
}
for(const [,summary] of intro.matchAll(/<summary>([^<]*\$\d[^<]*)<\/summary>/g)){
  assert.match(summary,/hour|days|Dec 28–31|bus passes|Buying/, 'Explain price in '+summary)
}
for(const phrase of ['Home delivery unconfirmed','Painted lanes offer no barrier','No stops verified'])assert.ok(decisions.includes(phrase),'Lost first-screen qualification '+phrase)
assert.equal(offer('holiday-walk').price.amount, 0)
assert.equal((intro.match(/<details\b/g)||[]).length,(intro.match(/<\/details>/g)||[]).length)
assert.equal((intro.match(/<summary>/g)||[]).length,(intro.match(/<details\b/g)||[]).length)
for(const id of ['jungle-ten','bay-one','bay-express','bay-cabin','bay-evening','baymingo-four','sun-bare'])assert.match(offer(id).con+' '+offer(id).next,/infant ashore/i)
assert.ok(offer('beach-park-walk').checks.some(c=>c.url.includes('Beach-Rules-and-Regulations')))
assert.ok(intro.includes('Prime · 2 e-bikes · 4 hours · $118') && intro.includes('EzeBike · 4 hours · $130 for 2'))
assert.ok(intro.includes('15th Street Fisheries') && intro.includes('Port security'))
assert.equal(offer('sun-dania-6').price.amount*100-offer('sun-bare').price.amount*100,14980)
assert.ok(offer('sun-river-4').checks.some(c=>c.url.includes('ZoningDistrict')))
assert.ok(intro.includes('vendors/?offer=holiday-walk'))
for (const id of ['jetskifl-pair','jetskifl-single']) {
  const {price,checks} = offer(id)
  assert.equal(checks[0].kind, 'checkout')
  assert.ok(intro.replaceAll('&amp;', '&').includes(checks[0].url), 'Outdated booking link for ' + id)
  assert.ok(intro.includes('$'+price.amount.toFixed(2)) && intro.includes('$'+price.hold+' '),
    'Review the displayed total and security for ' + id)
}
for(const [,id] of intro.matchAll(/href="vendors\/\?offer=([\w-]+)"/g)) assert.ok(offer(id),'Broken featured offer '+id)
for(const id of ['ezebike-monday','ezebike-monday-four','ezebike-tuesday','ezebike-tuesday-four','doctor-tue','doctor-tue-four','jetskifl-tue','jetskifl-tue-four','jetskifl-tue-double','blue-moon-tue','baby-borrow-weekdays','baby-borrow-week','birch-cruisers','birch-four','birch-tandem','doctor-ocean','doctor-ocean-four','doctor-ocean-half','jetskifl-four','jetskifl-double-pair','blue-moon-hour','blue-moon-90','blue-moon-ocean','blue-moon-ocean-four','ferretti-pier','galeon-bahia','monterey-extra','jungle-ten','bay-evening','bay-cabin','dockwa-bahia-mar','dockwa-las-olas','dockwa-seventeenth','marina-village-pwc','big-cat-pair','scootaround-short','mobimed-beach','bahia-pass','ac-room','abc-pair','abc-four','bike-dude-mon-1','bike-dude-mon-3','bike-dude-mon-4','downtown-purchase','baby-borrow-four','localbird-pair','localbird-four','bay-one','bay-express','baymingo-four','eden-trial','eden-five','eden-six','bike-dude-sun-4','bike-dude-sun-5','birch-kayak','birch-solo','las-olas-mini','las-olas-two','blue-pedal-pair','blue-pedal-four','blue-pedal-long','american-hour','american-half','exotic-pair','exotic-four','rent-ski-1','rent-ski-2','rent-ski-3','rent-ski-4','rent-ski-6','lamboat-hour','lamboat-repeat','sff-dine-3','sff-dine-4','sff-dine-5','take-boat-test','bike-dude-transfer','ezebike-mid-four','ezebike-mid-pair','ezebike-sun-pair','ezebike-sun-four','sun-dania-2','sun-dania-3','sun-bare','sun-dania-5','sun-dania-6','sun-dania-7','sun-dania-8','sun-crew','sun-river-4','sobe-bikes','sobe-kick','prime-ebike-4h','prime-ebike-3d','prime-ebike-week','trikke-aria','us1-kick','us1-bikes','mia-passport']) {
  const amount=offer(id).price.amount
  const value=amount.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(amount)?0:2})
  assert.ok(intro.includes('vendors/?offer='+id) && intro.includes(value),'Check guide price and link for '+id)
}
for (const id of ['out','back','directions','other-places','rentals','water','docks','family','launch-map','conditions','other-water','water-id','jetcar','carriers','collect-pair','racks','sun-dania','sun-river','charter-skis','dine','long-skis','bike-pickup','wake']) assert.ok(intro.includes('id="'+id+'"'))
assert.ok(intro.includes('east across Seabreeze') && intro.includes('cross Seabreeze west'))
const maps=intro.split('<details id="launch-map">')[1].split('</details>')[0]
assert.equal((maps.match(/role="group" aria-label="[^"]+North up/g)||[]).length,2)
const pins=[...maps.matchAll(/<a href="vendors\/\?offer=([\w-]+)" aria-label="([^"]+) by air\. Open evidence\.">/g)]
assert.ok(pins.length>=11)
for(const [,id,label] of pins) {
  assert.ok(offer(id),id)
  assert.match(label,/\d+\.\d mi$/)
}
for(const [id,text] of [['jetskifl-tue','GalleryONE, Inland'],['doctor-tue','Ocean Sky, Atlantic'],['blue-moon-tue','Blue Moon, Guided'],['bouyah-marriott','Marriott, No date found'],['marina-village-pwc','Marina Village, PWC visitor']]) {
  assert.ok(pins.some(([,key,label])=>key===id && label.startsWith(text)))
}
assert.ok(intro.includes('park-bike') && intro.includes('anchor-gate'))
for (const id of ['jetskifl-tue','doctor-tue','blue-moon-tue','ezebike-monday','ezebike-monday-four']) {
  assert.ok(intro.replaceAll('&amp;', '&').includes(offer(id).checks[0].url),'Verify featured trip link '+id)
}
for (const [id,security] of [['jetskifl-tue',600],['doctor-tue',0],['blue-moon-tue',0]]) {
  const total=offer(id).price.amount+10+2*(id==='jetskifl-tue'?10:offer('fwc-temporary').price.amount)
  for(const n of [total,total+security])assert.ok(intro.includes('$'+n.toFixed(2)),'Verify costs with fares and two tests for '+id)
}
assert.equal(offer('doctor-tue').price.hold,undefined,'Review the deposit scenarios once the policy is settled')
const marriottForms = offer('bouyah-marriott').checks.filter(c=>c.kind==='calendar' && c.checkedAt.startsWith('2026-12-26'))
assert.equal(new Set(marriottForms.map(c=>c.url)).size,4,'Keep evidence for both rental and tour lengths')
assert.equal(offer('bouyah-marriott').status, 'blocked', 'Revisit the Marriott advice when slots appear')
const threeDays = 3*offer('carvelle-st').price.amount
for (const [id,transit] of [['five-points-van',30], ['lugg-local',20], ['depot-transfer',26]]) {
  const {price}=offer(id)
  for (const amount of [price.amount,price.max].filter(Number.isFinite)) {
    const total=(threeDays+transit+amount).toFixed(2).replace(/\.00$/,'')
    assert.ok(intro.includes('$'+total), 'Check combined bike and carrier estimate for '+id)
  }
}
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
