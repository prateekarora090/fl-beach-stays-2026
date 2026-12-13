// Render the real HTML templates in Node with a minimal page and local fixtures.
// No browser packages, remote requests, personal votes or user storage required.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const page={innerHTML:'',addEventListener(){},querySelector:sel=>sel==='#map'?{innerHTML:''}:null}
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
const main=names(page.innerHTML)
assert.equal(main.length,18,'Stays failed to load')
assert.deepEqual(names(open('#stays/picks')),['bw6','villa-del-sol','gritz-carlton','feeling-good-seaside','selah-seaside','toast-to-the-coast','winston-at-rosemary','hollywood-broadwalk-pool'])
const topPicks=page.innerHTML
for(const [id,old] of [['bw6','$26,203.12'],['hollywood-broadwalk-pool','$26,519.78']]){
  const card=topPicks.split('id="card-'+id+'"')[1].split('</article>')[0]
  for(const text of ['$21,932','Dec 27 – Jan 1','Vrbo','5 nights','Nonrefundable','$500 refundable deposit'])assert(card.includes(text),id+' missing '+text)
  assert.doesNotMatch(card,/24h free cancel|Over \$25k|over \$25k/)
  const detail=open('#stay/'+id)
  assert(detail.includes('$21,931.83')&&detail.includes('$22,431.83')&&detail.includes(old))
  assert.doesNotMatch(detail,/24h free cancel|Airbnb showed full payment/)
}
open('#stays/picks')
assert.match(page.innerHTML,/SkyRun.*Checked Dec 13/)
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
console.log('Verified Stays rendering, eight filters, price labels and old comparison links.')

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
const catalog=open('#stays')
assert.equal(occurrences(catalog,'nearby-line'),main.length)
assert.equal(occurrences(catalog,'nearby-note'),main.length)
assert.equal(occurrences(open('#stays/pairs'),'nearby-note'),4)
assert.equal(occurrences(open('#compare/bw6,gritz-carlton,villa-del-sol'),'nearby-note'),3)
assert.match(page.innerHTML,/35 min to Miami/)
assert.match(page.innerHTML,/30A crossing/)

// Verify Indian delivery and Pool emoji chips appear on every Stays, Two units, Detail and Compare view.
const cardsOf=html=>html.split('<article class="card"').slice(1)
for(const [route,expected] of [['#stays',18],['#stays/pairs',4]]){
  const html=open(route)
  const cards=cardsOf(html)
  assert.equal(cards.length,expected,route)
  for(const c of cards){
    assert(c.includes('🍛')&&c.includes('Indian delivery'),route+' card missing Indian delivery chip')
    assert(c.includes('🏊'),route+' card missing Pool chip')
  }
}
const staysHtml=open('#stays')
assert.equal((staysHtml.match(/class="peek-chips"/g)||[]).length,18,'Every quick-pick card should show Indian & Pool chips')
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
const staysVoteHtml=open('#stays')
assert.match(staysVoteHtml,/voter-banner/)
assert.equal((staysVoteHtml.match(/class="stay-vote-strip/g)||[]).length,main.length,'Every main Stays card should have a vote strip')
assert(!open('#stays/pairs').includes('stay-vote-strip'),'Two units must not include main voting strips')
assert.match(open('#stay/bw6'),/stay-vote-strip/)
console.log('Verified sources, Miami routes, Indian delivery labels, Pool labels and per-person family voting across '+stays.length+' layouts.')
