// Validate and fingerprint the approved public cards. Never record approval
// for a change just to make CI pass. See HOUSE_REGISTRATION.md.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {stays,axes,weights} from '../public/family/stays.js'
import {placements,splitExceptions} from '../public/family/approvals.js'
import {approaches,pricing} from '../public/family/evidence.js'
import {dimensions} from '../public/family/rankings.js'
import {highlights,together,shortlist,listed,pending} from '../public/family/shortlist.js'

const json=file=>JSON.parse(readFileSync(file))
const data=name=>json('public/family/data/'+name+'.json')
const photos=data('photos'),walks=data('walks'),market=data('quotes')
const original=json('public/data/site_data.json').options
const lockPath='tools/approved-stays.json'
const hash=input=>createHash('sha256').update(input).digest('hex')
const date=v=>/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))
const byId=id=>stays.find(s=>s.id===id)
const scopes=['stays','home','map','rankings','compare','vote']
const ids=placements.map(p=>p.id)
assert.equal(ids.length,new Set(ids).size,'Duplicate Stays approval')
assert.equal(stays.length,new Set(stays.map(s=>s.id)).size)
for(const x of splitExceptions){
  assert(date(x.approved)&&scopes.includes(x.surface)&&placements.some(p=>p.id===x.id&&p.view==='pairs'), 'Invalid separate-unit exception')
}
for(const p of placements){
  const s=byId(p.id)
  assert(s&&!s.status&&date(p.approved),'Check approval for '+p.id)
  assert(['homes','pairs'].includes(p.view))
  assert.equal(p.view==='homes',together(s),s.id+' layout mismatch')
  if(p.connected)assert(s.units===2&&s.joined,s.id+' needs evidence of an internal connection')
  if(p.topPick)assert(listed(s)&&p.view==='homes',s.id+' Top Pick must be an approved main stay')
}
for(const s of stays){
  const id=s.id
  assert(/^[a-z0-9_-]+$/.test(id),id)
  const pos=walks[id]?.origin
  assert(pos?.every(Number.isFinite)&&pos[0]>24&&pos[0]<31.1&&pos[1]<-79&&pos[1]>-88,id+' needs Florida coordinates')
  assert(s.name&&s.town&&s.rooms&&s.beds&&s.baby&&s.work&&s.walk&&s.risk&&s.table&&s.review&&s.catch&&s.links?.length,id+' missing evidence')
  if(s.status)continue
  const d=dimensions[id],access=approaches[id]
  assert(Number.isInteger(s.units)&&s.units>0&&s.units<=2,id+' unit count')
  assert(d&&(Number.isFinite(d.beach)||d.beachNote)&&(d.space>0?d.source:d.spaceNote),id+' requires beach and floor-area evidence or explicit gaps')
  assert(access?.label&&access.note,id+' needs an orientation photo or documented fallback')
  const gallery=s.folder?photos[s.folder]:original.find(x=>x.id===id).photos.map((p,id)=>({...p,id}))
  for(const key of ['photo','second'])if(access[key]!=null)assert(gallery.some(p=>p.id===access[key]),id+' missing orientation photo')
  if(access.second!=null)assert(access.photo!=null)
  assert(walks[id].food.length>0||d.foodUnknown&&d.foodNote,id+' missing food evidence')
  const {evidence,nights}=pricing(s,market)
  assert(evidence&&date(evidence.rechecked_local_date||evidence.checked_local_date)&&nights>0&&s.price>0,id+' needs a dated price source')
  if(evidence.usd_total!=null){
    const fmt=v=>new Date(v+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'America/New_York',month:'short',day:'numeric'})
    const end=evidence.checkout.startsWith('2026-12-')?String(+evidence.checkout.slice(-2)):fmt(evidence.checkout)
    assert.equal(s.date,fmt(evidence.checkin)+' – '+end,id+' price dates')
  }
  if(!market.nights_supported.includes(nights))assert(s.restriction,id+' needs a duration warning')
  if(pending(s))for(const surface of scopes)assert(!listed(s,surface),id+' not approved for '+surface)
  if(!together(s)&&!pending(s)){
    for(const surface of scopes)assert.equal(shortlist(stays,'all',surface).includes(s),splitExceptions.some(x=>x.id===id&&x.surface===surface),id+' leaking to '+surface)
  }
}
function fingerprint(p,i){
  const s=byId(p.id),id=s.id
  const gallery=s.folder?photos[s.folder]:original.find(x=>x.id===id).photos
  const files=gallery.flatMap(pic=>{
    const base='family/photos/'+s.folder+'/'+String(pic.id).padStart(2,'0')
    return (s.folder?[base+'.webp',base+'_t.webp']:[pic.src,pic.thumb]).map(path=>hash(readFileSync('public/'+path)))
  })
  const costs=pricing(s,market)
  return hash(JSON.stringify({p,i,exceptions:splitExceptions.filter(x=>x.id===id),s,axes,weights,
    highlights:highlights[id],access:approaches[id],measurements:dimensions[id],walks:walks[id],
    gallery,files,costs,party:market.party,currency:market.currency,timezone:market.timezone}))
}
const current=Object.fromEntries(placements.map((p,i)=>[p.id,fingerprint(p,i)]))
const locked=existsSync(lockPath)?json(lockPath):{}
const changed=[...new Set([...Object.keys(locked),...ids])].filter(id=>current[id]!==locked[id]).sort()
if(changed.length){
  const [action,...approved]=process.argv.slice(2)
  if(action!=='--record-owner-approval'||approved.sort().join(',')!==changed.join(',')){
    throw new Error('Stays content or placement changed for '+changed.join(', ')+'. Stop and obtain explicit owner approval for these exact edits. See HOUSE_REGISTRATION.md.')
  }
  writeFileSync(lockPath,JSON.stringify(current,null,2)+'\n')
  console.log('Recorded approved IDs: '+changed.join(', '))
}
console.log('Verified '+ids.length+' approved Stays records and '+splitExceptions.length+' separate-unit exceptions.')
