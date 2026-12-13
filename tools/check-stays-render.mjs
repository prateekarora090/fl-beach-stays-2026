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
