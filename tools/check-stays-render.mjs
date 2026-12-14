// Render the real HTML templates in Node with a minimal page and local fixtures.
// No browser packages, remote requests, personal votes or user storage required.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const page={innerHTML:'',addEventListener(){},querySelector:sel=>sel==='#map'||sel==='[data-anchor="page-costs"]'?{innerHTML:''}:null}
const stub=()=>({innerHTML:'',addEventListener(){},querySelector(){return null},querySelectorAll(){return []}})
globalThis.document={querySelector:sel=>sel==='#page'?page:stub(),querySelectorAll:()=>[],addEventListener(){},body:{append(){}},createElement:()=>({})}
globalThis.location={hash:'#stays'}
globalThis.history={replaceState(_,__,hash){location.hash=hash}}
let render
globalThis.window={scrollTo(){},addEventListener(name,fn){if(name==='hashchange')render=fn}}
globalThis.fetch=async url=>({ok:true,json:()=>JSON.parse(readFileSync('public/family/'+url.split('?')[0]))})
await import('../public/family/guide.js')
await new Promise(resolve=>setImmediate(resolve))
const open=hash=>{
  location.hash=hash
  render()
  assert(!page.innerHTML.includes('undefined'),hash)
  return page.innerHTML
}
const names=html=>Array.from(html.matchAll(/<article class="card" id="card-([^"]+)"/g),m=>m[1])
const favorites=['bw6','villa-del-sol','mango-key','middle-river-estate','surfside-cove']
assert.deepEqual(names(page.innerHTML),favorites,'Stays should open on the five top picks')
assert.deepEqual(names(open('#stays/picks')),favorites)
assert.deepEqual([...page.innerHTML.matchAll(/<a class="favorite" href="#stay\/([^"]+)"/g)].map(m=>m[1]),favorites)
assert.match(page.innerHTML,/\$21,931\.83 buys five nights/)
assert.match(page.innerHTML,/\$1,203 over budget/)
assert.match(page.innerHTML,/SkyRun.*Checked Dec 13/)
assert.deepEqual(names(open('#stays/second')),['gritz-carlton','feeling-good-seaside','selah-seaside','toast-to-the-coast','winston-at-rosemary'])
assert.match(page.innerHTML,/href="#stay\/hendrick-key"/)
assert.match(page.innerHTML,/Open canal edge/)
assert.match(open('#stay/hendrick-key'),/Two private entrances/)
assert.equal(document.title,'Hendrick Key')
assert.match(open('#stay/hollywood-broadwalk-pool'),/21,931.83/)
assert.equal(document.title,'The Broadwalk House')
assert.equal(location.hash,'#stay/bw6')
assert.match(page.innerHTML,/26,519.78/)
assert.doesNotMatch(page.innerHTML,/✅ 24h free cancel/)
assert.match(open('#compare/bw6,hollywood-broadwalk-pool,villa-del-sol'),/Villa Del Sol/)
assert.equal(location.hash,'#compare/bw6,villa-del-sol')
const main=names(open('#stays/all'))
assert.equal(main.length,20)
assert.equal(document.title,'Beach week · Florida 2026')
assert(!main.includes('hollywood-broadwalk-pool'))
assert.equal(names(open('#stays/pairs')).length,4)
assert.match(page.innerHTML,/What happened to the W/)
assert(!main.some(id=>names(page.innerHTML).includes(id)))
for(const filter of ['near','gulf','house','beach','new','all']){
  const html=open('#stays/'+filter)
  assert(names(html).every(id=>main.includes(id)),filter)
  assert(!html.includes('The Alexander')&&!html.includes('Lyfe Residences'),filter)
}
assert.match(page.innerHTML,/photos\/surf\/34.webp/)
assert.match(page.innerHTML,/No New Year’s Eve/)
assert.match(open('#compare/gritz-carlton,villa-del-sol'),/Covered|covered/)
assert.match(page.innerHTML,/13,567/)
assert.match(page.innerHTML,/13,606/)
assert.match(open('#compare/five-oclock,double-jack'),/Ten-minute walk unconfirmed/)
assert.doesNotMatch(page.innerHTML,/0 places in the ten-minute sample/)
assert.match(open('#compare/bw6,villa-del-sol,alexander'),/Separate apartments/)
assert.match(location.hash,/^#stays\/pairs\/compare\//)
assert(!open('#compare').includes('The Alexander'))
assert.match(open('#compare/villa-del-sol,happy-ours'),/5 nights only/)
const cove=open('#stay/surfside-cove')
assert.equal(document.title,'Surfside Cove')
assert.match(cove,/dining terrace railing 7\/10/)
assert.match(cove,/data-toggle-vote="surfside-cove"/)
assert.match(cove,/without a gate or lock/)
assert.match(cove,/26–28 min/)
assert.match(cove,/Taj Mahal Indian Cuisine/)
assert(!cove.includes('Awaiting approval'))
assert.doesNotMatch(cove,/🛗 Elevator/)
assert.match(cove,/step-free access unverified/)
assert.match(cove,/Where does the railing end/)
assert.match(cove,/4 Indian · DoorDash/)
assert.match(cove,/All 32 photos/)
console.log('Verified Stays rendering, nine filters, price labels and old comparison links.')

const {neighborhoods,locationLine,neighborhoodNote}=await import('../public/family/neighborhoods.js')
const {stays}=await import('../public/family/stays.js')
const walks=JSON.parse(readFileSync('public/family/data/walks.json','utf8'))
for(const s of stays){
  const place=neighborhoods[s.id]
  assert(place?.label&&place.note&&(s.drive||place.drive),s.id)
  assert.equal(new URL(place.url).protocol,'https:')
  const note=neighborhoodNote({...s,local:walks[s.id]})
  assert(!/undefined|NaN/.test(note+locationLine(s)))
  assert(note.includes(encodeURIComponent(walks[s.id].origin.join(',')))&&note.includes('to Miami'),s.id)
  assert(note.includes(place.url))
}
const occurrences=(html,cls)=>html.split('class="'+cls+'"').length-1
const catalog=open('#stays/all')
assert.equal(occurrences(catalog,'nearby-line'),main.length)
assert.equal(occurrences(catalog,'nearby-note'),main.length)
assert.equal(occurrences(open('#stays/pairs'),'nearby-note'),4)
assert.equal(occurrences(open('#compare/bw6,gritz-carlton,villa-del-sol'),'nearby-note'),3)
assert.match(page.innerHTML,/35 min to Miami/)
assert.match(page.innerHTML,/30A crossing/)

// Verify Indian delivery and Pool emoji chips appear on every Stays, Two units, Detail and Compare view.
const cardsOf=html=>html.split('<article class="card"').slice(1)
for(const [route,expected] of [['#stays',5],['#stays/all',20],['#stays/pairs',4]]){
  const html=open(route)
  const cards=cardsOf(html)
  assert.equal(cards.length,expected,route)
  for(const c of cards){
    assert(c.includes('🍛')&&(c.includes('Indian delivery')||c.includes('Indian (DoorDash)')),route+' card missing Indian delivery chip')
    assert(c.includes('🏊'),route+' card missing Pool chip')
  }
}
const staysHtml=open('#stays/all')
assert.equal((staysHtml.match(/class="peek-chips"/g)||[]).length,20,'Every quick-pick card should show Indian & Pool chips')
assert.match(staysHtml,/data-food-hint="bw6"/)
assert.match(staysHtml,/36 Indian delivery/)
assert.match(staysHtml,/2 Indian delivery/)
assert.match(staysHtml,/1 Indian delivery/)
assert.match(staysHtml,/4 Indian delivery/)
assert.match(staysHtml,/🏊 Private pool/)
assert.match(staysHtml,/🏊 Private swim spa/)
assert.match(staysHtml,/🏊 No pool/)
assert.match(open('#stay/bw6'),/Sajna Indian Cuisine/)
assert.match(open('#stay/villa-del-sol'),/Flavors of India/)
assert.match(open('#stay/gritz-carlton'),/Holi Indian Kitchen Miramar Beach/)
assert.match(open('#stay/five-oclock'),/Holi Indian Kitchen Miramar Beach/)
assert.match(open('#compare/bw6,villa-del-sol,gritz-carlton'),/Walk &amp; order in/)
assert.match(page.innerHTML,/36 Indian deliver/)
assert.match(page.innerHTML,/2 Indian deliver/)
assert.match(page.innerHTML,/1 Indian deliver/)
assert.match(page.innerHTML,/🏊 Private swim spa/)
assert.match(page.innerHTML,/Family votes/)

// Verify per-person voting UI on #vote, #stays, #stay/<id> and exclusion from #stays/pairs.
const voteHtml=open('#vote')
assert.match(voteHtml,/Myra’s Beach House Corner/)
assert.match(voteHtml,/Help Myra Vote/)
for(const name of ['Prateek','Shreya','UT (Utkarsh)','VB (Vaishali)','Myra','Pankaj','Seema','Simran','SP Singh','Tanuja Singh']){
  assert(voteHtml.includes(name),'Missing family member on #vote: '+name)
}
assert.equal((voteHtml.match(/class="vote-card/g)||[]).length,main.length,'Vote tab must list all main stays')
assert.match(voteHtml,/href="#stay\/surfside-cove"/)
assert.doesNotMatch(voteHtml,/hollywood-broadwalk-pool"/)
assert.equal((open('#stays').match(/class="stay-vote-strip/g)||[]).length,5)
const staysVoteHtml=open('#stays/all')
assert.match(staysVoteHtml,/voter-banner/)
assert.equal((staysVoteHtml.match(/class="stay-vote-strip/g)||[]).length,main.length,'Every main Stays card should have a vote strip')
assert(!open('#stays/pairs').includes('stay-vote-strip'),'Two units must not include main voting strips')
assert.match(open('#stay/bw6'),/stay-vote-strip/)
for(const id of [...main,'lyfe4111','roami250','sole_pair','alexander']){
  const stay=stays.find(s=>s.id===id)
  const path=main.includes(id)?'#stay/'+id:'#stays/pairs/'+id
  const html=open(path)
  assert.equal(document.title,stay.name,id)
  assert(html.includes('href="'+path+'"'),id)
  assert(html.includes('🍛')&&html.includes('🏊'),id)
  if(favorites.includes(id))assert(html.includes('🚶')&&html.includes('🏖️'),id)
}
console.log('Verified sources, Miami routes, Indian delivery labels, Pool labels and per-person family voting across '+stays.length+' layouts.')
