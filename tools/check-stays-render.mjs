// Render the real HTML templates in Node with a minimal page and local fixtures.
// No browser packages, remote requests, personal votes or user storage required.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const page={innerHTML:'',addEventListener(){}}
globalThis.document={querySelector:()=>page,querySelectorAll:()=>[],addEventListener(){},body:{append(){}},createElement:()=>({})}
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
assert.equal(main.length,13,'Stays failed to load')
assert.deepEqual(names(open('#stays/picks')),['bw6','villa-del-sol','gritz-carlton'])
assert.match(page.innerHTML,/\$1,203 over \$25k/)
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
console.log('Verified sources and Miami routes for '+stays.length+' layouts, plus Stays, Two units and Compare notes.')
