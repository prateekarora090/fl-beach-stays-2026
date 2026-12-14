import './verify-stays.mjs'
import {pricing,label,approaches,overage} from '../public/family/evidence.js'
// Run with node tools/check-family.mjs from the project root (Node 22+).
import {stays,axes,weights} from '../public/family/stays.js'
import {delivery as doorDash} from '../public/family/food-check.js'
import {pools} from '../public/family/pools.js'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
const root = 'public/family/'
const data = name => JSON.parse(readFileSync(root+'data/'+name+'.json'))
const site = JSON.parse(readFileSync('public/data/site_data.json'))
const market=data('quotes'), walks=data('walks'), delivery=data('delivery'), photos=data('photos'), coverage=data('coverage')
const cents = n=>Math.round(100*n)
assert.equal(axes.length,7)
assert.equal(weights.reduce((a,b)=>a+b),100)
assert.equal(new Set(stays.map(x=>x.id)).size,stays.length)
const assets=new Set()
function checkPhoto(folder,id){
  for(const suffix of ['.webp','_t.webp']){
    const path='photos/'+folder+'/'+String(id).padStart(2,'0')+suffix
    assert.equal(readFileSync(root+path).toString('ascii',8,12),'WEBP',path)
    assets.add(path)
  }
}
for(const p of data('screened-photos'))checkPhoto(p.folder,p.id)
let pics=0
for(const s of stays){
  const {id,folder}=s
  const images=folder?photos[folder]:site.options.find(x=>x.id===id).photos
  assert(images.length>=5,id)
  pics+=images.length
  const ids=new Set()
  for(const [i,p] of images.entries()){
    assert(p.cap&&p.cat,id)
    if(folder){
      assert(p.creditUrl?.startsWith('https://'))
      checkPhoto(folder,p.id)
    }else for(const f of [p.thumb,p.src]) assert(existsSync('public/'+f),f)
    ids.add(folder?p.id:i)
  }
  assert.equal(ids.size,images.length)
  assert.equal(s.compare.length,5)
  for(const i of [...s.hero,...s.compare])assert(i==null||ids.has(i),id+' photo '+i)
  assert.equal(s.scores.length,axes.length)
  assert(s.scores.every(n=>Number.isFinite(n)&&n>=0&&n<=10))
  assert((walks[id].food.length||dimensions[id]?.foodUnknown)&&walks[id].food.every(f=>f.m<=800&&f.path.length>0&&Array.isArray(f.point)&&f.point.length===2),id+' invalid walk food entry')
  const deliv=delivery.stays?.[id]
  if(deliv){
    assert(deliv.checked_local_date&&deliv.test_address&&Number.isInteger(deliv.indian_total)&&deliv.indian_open+deliv.indian_later===deliv.indian_total&&Array.isArray(deliv.indian)&&Array.isArray(deliv.veg)&&deliv.veg.length>0,id+' invalid delivery record')
  }else{
    assert(doorDash[id]?.indian?.length>0,id+' missing delivery record in delivery.json and food-check.js')
  }
  const pool=pools[id]
  assert(pool&&['private','shared','spa','none','unknown'].includes(pool.kind)&&['good','warn','bad'].includes(pool.cls)&&pool.label.startsWith('🏊 ')&&pool.short&&pool.note,id+' missing pool metadata')
  const q=market.quotes.filter(o=>o.id===id)
  const pair=market.vrbo_pairs.find(x=>x.id===id)
  if(q.length)assert(q.some(o=>o.usd_total===s.price),id+' no matching primary quote')
  if(pair) assert.equal(pair.sum+(pair.resort_fee_high||0),s.price)
}
assert.equal(readdirSync(root+'photos',{recursive:true}).filter(n=>n.endsWith('.webp')).length,assets.size)
for(const q of market.quotes){
  const stay=stays.find(s=>s.id===q.id)
  assert(stay,'Unregistered quote for '+q.id)
  assert.equal(q.nights,(Date.parse(q.checkout)-Date.parse(q.checkin))/86400000,q.id)
  if(!market.nights_supported.includes(q.nights))assert(q.short_stay||q.research_only,q.id+' missing date warning')
  assert(q.checked_local_date&&q.url.startsWith('https://')&&q.channel,q.id)
  if(q.research_only)assert(!listed(stay),q.id)
  const base=q.usd_before_tax??(q.usd_rent+q.usd_reservation_fees+q.usd_processing_fee+q.usd_linen_fee)
  assert.equal(cents(base+q.usd_tax),cents(q.usd_total))
}
for(const p of market.vrbo_pairs)assert.equal(p.units.reduce((v,o)=>v+o.rate,0),p.sum)
for(const p of market.pair_estimates)assert.equal(cents(p.unit_rates.reduce((a,b)=>a+b)),cents(p.sum))
const wCheck=data('vrbo-w')
assert.equal(wCheck.windows.length,5)
assert.equal(wCheck.windows.flatMap(d=>d.searches).reduce((n,o)=>n+o.priced,0),wCheck.totals.pricedPinObservations)
const research=readFileSync(root+'research.js','utf8')
const bounds=[]
for(const [region,g] of Object.entries(coverage)){
  assert(research.includes(region+":["),region+' missing from research view')
  assert.equal(g.windows.length,5)
  for(const w of g.windows){
    const url=new URL(w.url)
    for(const [k,value] of Object.entries({adults:'9',children:'1_1',bedroom_count_gt:'4',startDate:w.start,endDate:w.end}))
      assert.equal(url.searchParams.get(k),value,region+' '+k)
    assert.equal(url.hostname,'www.vrbo.com')
    assert(Number.isInteger(w.priced))
  }
  const pair=new URL(g.windows[0].url).searchParams.getAll('mapBounds')
  if(pair.length===2) bounds.push(pair.map(v=>Number(v.split(',')[0])))
}
bounds.sort((a,b)=>a[0]-b[0])
assert(bounds[0][0]<=25.68&&bounds.at(-1)[1]>=26.22)
for(let i=1;i<bounds.length;i++)assert(bounds[i-1][1]>=bounds[i][0],'Gap in latitude')
console.log(stays.length+' layouts, '+pics+' gallery images, '+assets.size/2+' new originals with thumbnails, '+Object.keys(coverage).length*5+' search links checked.')

// Validate the five displayed measures separately from the adjustable fit scores.
import {priceRows,measuredStay,liveRows,baselineRows,place,pack,measures,overview,dimensions} from '../public/family/rankings.js'
const populated=stays.map(s=>({...s,pics:[],...pricing(s,market),local:walks[s.id],delivery:delivery.stays?.[s.id]||null}))
const rows=liveRows(populated)
const row=id=>rows.find(r=>r.id===id)
for(const s of populated.filter(s=>s.compareWith)){
  assert(row(s.compareWith),s.id+' must reference a main stay')
  const panel=overview(populated,s.id,true)
  assert.equal((panel.match(/data-hint=/g)||[]).length,5,s.id)
}
const happy=populated.find(s=>s.id==='happy-ours')
assert.equal(happy.compareWith,'villa-del-sol')
assert.deepEqual(happy.quotes.map(q=>[q.nights,q.usd_total]),[[5,17768.12],[5,19472.61]])
assert.equal(photos[happy.folder].length,43)
assert.deepEqual([dimensions[happy.id].space,happy.units,happy.local.food.length,dimensions[happy.id].beach],[3800,1,8,0])
assert.deepEqual(measures.map(m=>m.id),['price','space','together','food','beach'])
assert(!row('w')&&!row('vrbo1939329'))
assert.deepEqual(row('surfside-house').values,[7295.96,1440,4,20,1])
assert.deepEqual(row('bungalow').values,[17410.87,1249,3,8,3])
assert.equal(row('surfside-house').uncertain,false)
assert.equal(row('bungalow').uncertain,false)
assert(!row('roami250')&&!row('alexander'))
assert.equal(place(rows,row('esmeralda'),0).rank,1)
assert.equal(place(rows,row('surfside-house'),0).rank,3)
assert.deepEqual(row('gritz-carlton').values,[13567,3300,4,5,0])
assert.deepEqual(row('five-oclock').values,[14659.03,null,4,null,0])
assert.equal(row('double-jack').values[3],null)
assert.equal(place(rows,row('bw6'),2).tie,true)
assert.equal(place(rows,row('bw6'),2).rank,1)
assert(place(rows,row('bungalow'),2).rank>1)
assert.equal(place(rows,row('southern-exposure'),1),null)
assert.equal(place(rows,row('bw6'),1).n,rows.filter(r=>r.values[1]!=null).length)
assert.equal(place(rows,row('surfside-house'),3).rank,3)
assert.equal(place(rows,row('feeling-good-seaside'),3).rank,1)
assert.equal(place(rows,row('selah-seaside'),3).rank,1)
assert(!row('hollywood-broadwalk-pool'))
const broadwalk=populated.find(s=>s.id==='bw6')
assert.equal(broadwalk.nights,5)
assert.equal(broadwalk.price,21931.83)
assert.deepEqual(broadwalk.quotes.filter(q=>q.checkin==='2026-12-26').map(q=>q.usd_total),[26203.12,26519.78])
assert.equal(broadwalk.evidence.usd_deposit_refundable,500)
assert.equal(place(rows,row('surfside-cove'),3),null)
assert.equal(place(rows,row('happy-ours'),4).rank,1)
assert.deepEqual(place(rows,row('happy-ours'),0),{rank:1,tie:false,n:2})
assert.deepEqual(place(rows,row('bungalow'),0),{rank:3,tie:false,n:3})
assert.deepEqual(place(rows,row('mango-key'),0),{rank:2,tie:false,n:3})
const six=priceRows(rows,'6'),nightly=priceRows(rows,'nightly')
assert.equal(six.filter(r=>r.values[0]!=null).length,15)
assert(six.filter(r=>r.id==='happy-ours'||r.id==='bungalow').every(r=>r.values[0]==null))
assert.deepEqual(six.map(r=>r.values.slice(1)),nightly.map(r=>r.values.slice(1)))
assert.equal(nightly.find(r=>r.id===happy.id).values[0],happy.price/5)
assert.equal(overage(26203.12),'$1,203 over $25k')
assert.match(label(populated.find(s=>s.id==='villa-del-sol')),/SkyRun · Checked Dec 13/)
assert.match(label(happy),/Once Upon a Beach · Checked Dec 13.*No New Year/)
assert.equal(approaches['surfside-house'].photo,34)
assert.equal(populated.find(s=>s.id==='surfside-house').hero[0],34)
const original=baselineRows(site)
assert.equal(original.length,site.options.length)
for(const group of [rows,original]){
  const {marks}=pack(group,2,{pos:v=>v/4},300,17)
  assert.equal(marks.length,group.filter(r=>r.values[2]!=null).length)
  for(const m of marks)assert(marks.every(o=>m===o||m.lane!==o.lane||Math.abs(m.x-o.x)>=17))
}
for(const region of ['north','central','south','gulf']) assert(data('vrbo-second-'+region).checked)
console.log(rows.length+' shortlisted stays, '+original.length+' historical options, five ranking measures and four supplemental records checked.')

// The unfiltered sweep overlaps the older four-bedroom search. Keep counts separate.
const shore=data('shoreline')
assert.deepEqual([shore.adults,shore.infants,shore.age,shore.minimumBedrooms],[9,1,1,0])
const core=shore.areas.filter(a=>a.core)
assert.deepEqual(core.map(a=>a.key),['barrier','central','sunny','south'])
let sum=0
const labels=new Set()
let southEdge=Infinity
for(const a of shore.areas){
  const source=data(a.source.replace('.json',''))
  assert.equal(a.days.length,5)
  const tile=source.tiles?.[a.key==='outer'?1:0]
  assert.equal(source.checked,shore.checked)
  for(const [i,day] of a.days.entries()){
    const w=coverage[a.key].windows[i]
    assert.deepEqual([day.start,day.end],[w.start,w.end])
    const recorded=source.windows?.[i]?.priced??tile?.counts[i]
    assert.equal(day.priced,recorded)
    assert.equal(day.priced,day.results.reduce((n,item)=>n+item.count,0))
    const bounds=new URL(w.url).searchParams.getAll('mapBounds')
    if(day.url)assert.deepEqual(new URL(day.url).searchParams.getAll('mapBounds'),bounds)
    else assert.deepEqual(bounds,[tile.mapBounds.south+','+tile.mapBounds.west,tile.mapBounds.north+','+tile.mapBounds.east])
    if(!a.core)continue
    sum+=day.priced
    for(const r of day.results){
      assert(r.title&&r.note,r.title)
      labels.add(r.title)
      if(r.url)assert.equal(new URL(r.url).hostname,'www.vrbo.com')
    }
  }
  if(a.core){
    const [sw,ne]=new URL(coverage[a.key].windows[0].url).searchParams.getAll('mapBounds')
    if(southEdge!==Infinity)assert(+ne.split(',')[0]>=southEdge,'Gap in coastal latitude')
    southEdge=+sw.split(',')[0]
  }
}
assert.equal(sum,366)
assert.equal(labels.size,60)
assert(!shore.areas.some(a=>a.key==='key'))
console.log('Verified 20 core map searches and 5 northern extension searches. Core totals match 366 pins under 60 titles.')

import {meaning} from '../public/family/rankings.js'
assert.match(meaning(row('bw6'),3),/16 restaurants, cafés.*10-minute/)
assert.match(meaning(row('bw6'),3),/Uber Eats.*36 Indian deliver/)
assert.match(meaning(row('villa-del-sol'),3),/Uber Eats.*2 Indian deliver/)
assert.match(meaning(row('gritz-carlton'),3),/Uber Eats.*1 Indian deliver/)
assert.match(overview(populated,'bw6',true),/data-food-hint="bw6"/)
assert.match(meaning(measuredStay(populated.find(s=>s.id==='alexander'),0),3),/on-site/)
for(const r of [...rows,...original]){
  assert(r.origin.every(Number.isFinite))
  assert(r.origin[0]>24&&r.origin[0]<31.1&&r.origin[1]<-79&&r.origin[1]>-88)
  for(let i=0;i<5;i++)assert(meaning(r,i).length>10)
}

import {countVotes} from '../public/family/welcome.js'
assert.deepEqual(countVotes('🌊 Guest → The Broadwalk House\n🌸 Tiny → Villa Del Sol\n🌊 Guest → Villa Del Sol\nOther text',stays),[{name:'Villa Del Sol',n:2}])
assert.deepEqual(countVotes('🌊 Alex → A missing home',stays),[])

import {ROSTER,MAX_VOTES,verifyPassword,toggleVote,getVoterPicks,getStayVoters,clearVoterPicks,encodeVoteState,decodeVoteState,mergeVoteStates,importVotesFromText} from '../public/family/votes.js'
assert.equal(ROSTER.length,10)
assert.equal(MAX_VOTES,5)
assert(ROSTER.find(m=>m.id==='myra')?.isKid)
for(const [id,good,bad] of [
  ['prateek',['iamprateek','I Am Prateek!','IAMPRATEEK'],'iamshreya'],
  ['shreya',['iamshreya'],'iamprateek'],
  ['ut',['iamut','iamutkarsh','I am UT'],'iamvb'],
  ['vb',['iamvb','iamvaishali'],'iamut'],
  ['myra',['iammyra','I am Myra'],'iamut'],
  ['pankaj',['iampankaj'],'iamseema'],
  ['seema',['iamseema'],'iampankaj'],
  ['simran',['iamsimran'],'iamshreya'],
  ['sp-singh',['iamspsingh','iamsp','I am SP Singh'],'iamtanuja'],
  ['tanuja-singh',['iamtanujasingh','iamtanuja','I am Tanuja'],'iamsp']
]){
  for(const pw of good)assert(verifyPassword(id,pw),id+' should accept '+pw)
  assert(!verifyPassword(id,bad),id+' should reject '+bad)
}
const legacy={prateek:{picks:['hollywood-broadwalk-pool','bw6','surfside-cove'],ts:1}}
assert.deepEqual(decodeVoteState(encodeVoteState(legacy)).prateek.picks,['bw6','surfside-cove'])
assert(toggleVote('hollywood-broadwalk-pool','prateek').ok)
assert.deepEqual(getVoterPicks('prateek'),['bw6'])
assert(toggleVote('bw6','prateek').ok)
assert(toggleVote('surfside-cove','prateek').ok)
assert.equal(getStayVoters('surfside-cove').length,1)
clearVoterPicks('prateek')
const sampleIds=['bw6','villa-del-sol','gritz-carlton','surfside-house','bungalow','happy-ours']
for(const id of sampleIds.slice(0,5))assert(toggleVote(id,'prateek').ok)
assert.equal(toggleVote(sampleIds[5],'prateek').reason,'max')
assert.equal(getVoterPicks('prateek').length,5)
assert(toggleVote('bw6','myra').ok)
assert.deepEqual(getStayVoters('bw6').map(m=>m.id),['prateek','myra'])
const encoded=encodeVoteState()
const decoded=decodeVoteState(encoded)
assert.deepEqual(decoded.prateek.picks,sampleIds.slice(0,5))
assert.deepEqual(decoded.myra.picks,['bw6'])
assert(mergeVoteStates({shreya:{picks:['villa-del-sol','gritz-carlton'],ts:Math.floor(Date.now()/1000)+50}}).changed)
assert.deepEqual(getVoterPicks('shreya'),['villa-del-sol','gritz-carlton'])
const chatRes=importVotesFromText('🏄 UT → The Broadwalk House\n🌴 VB → Gritz Carlton',stays)
assert.equal(chatRes.imported,2)
assert.deepEqual(getVoterPicks('ut'),['bw6'])
assert.deepEqual(getVoterPicks('vb'),['gritz-carlton'])
for(const m of ROSTER)clearVoterPicks(m.id)

import {shortlist,listed,pending,highlights} from '../public/family/shortlist.js'
import {spread} from '../public/family/explore.js'
const picks=shortlist(stays,'picks'), pairs=shortlist(stays,'pairs')
assert.deepEqual(picks.map(s=>s.id),['bw6','villa-del-sol','mango-key','middle-river-estate','surfside-cove'])
assert.deepEqual(shortlist(stays,'second').map(s=>s.id),['gritz-carlton','feeling-good-seaside','selah-seaside','toast-to-the-coast','winston-at-rosemary'])
assert(picks.every(s=>highlights[s.id]&&s.hero.length))
assert.deepEqual(pairs.map(s=>s.id),['lyfe4111','roami250','sole_pair','alexander'])
assert(pairs.every(s=>s.units===2&&!s.joined))
const mainIds=[...picks.map(s=>s.id),'surfside-house','bungalow','southern-exposure','summer-house','happy-ours','gritz-carlton','five-oclock','esmeralda','dunes-205','double-jack','sea-winds-9','feeling-good-seaside','selah-seaside','toast-to-the-coast','winston-at-rosemary']
const testLead={...stays[0],id:'future-candidate'}
assert(pending(testLead))
for(const tab of ['stays','home','map','rankings','compare','vote']){
  assert.deepEqual(shortlist([testLead,...stays.toReversed()],'all',tab).map(s=>s.id),mainIds,tab)
}
assert.deepEqual(rows.map(r=>r.id),mainIds)
assert.deepEqual(shortlist(stays,'beach').map(s=>s.id),['happy-ours','gritz-carlton','five-oclock','esmeralda','dunes-205','double-jack','sea-winds-9','toast-to-the-coast'])
assert.equal(shortlist(populated,'new').length,15)
for(const [width,height] of [[275,255],[357,329],[397,272],[745,423]]){
  const points=rows.map(r=>r.gulf?{x:60,y:50}:{x:width-73,y:height-86})
  const pins=spread(points,width,height)
  for(const [i,p] of pins.entries()){
    assert(p.x>=16&&p.x<=width-16&&p.y>=16&&p.y<=height-40)
    for(const q of pins.slice(0,i))assert(Math.hypot(q.x-p.x,q.y-p.y)>=35)
  }
}
console.log('Verified five approved picks, twenty main stays, four isolated pairs and map targets across four map sizes.')

// Keep the Dec 13 audit reproducible. Search cards are observations, not checkout totals.
const statewide=data('vrbo-statewide'), seen=new Set()
const expectedWindows=[['12-25','12-31'],['12-25','01-01'],['12-26','01-01'],['12-26','01-02'],['12-27','01-02']]
const searchKeys=new Set()
let positions=0,appearances=0
for(const s of [...statewide.searches,...statewide.maps]){
  const url=new URL(s.url),params=url.searchParams
  assert.equal(url.hostname,'www.vrbo.com')
  assert.equal(params.get('adults'),'9')
  assert.equal(params.get('children'),'1_1')
  assert.deepEqual(['startDate','endDate'].map(k=>params.get(k).slice(5)),expectedWindows[s.window])
  const key=(s.group||'rocks')+s.window
  assert(!searchKeys.has(key),key)
  searchKeys.add(key)
  if(s.pins){
    assert(s.pins.every(([name,n])=>name&&n>0))
    continue
  }
  assert(['sand','pen','ocean'].includes(s.group))
  assert.equal(params.get('bedroom_count_gt'),s.group==='sand'?'4':'0')
  assert.equal(s.group==='ocean'?params.get('location_group'):params.get('beach_access_group'),s.group==='ocean'?'oceanfront':'on_the_beach')
  let last=0
  for(const page of s.pages){
    const [,first,end]=page.range.match(/^(\d+) - (\d+) of /)
    assert.equal(+first,last+1)
    assert(page.cards.length>=end-first+1)
    last=+end
    appearances+=page.cards.length
    for(const [id,price] of page.cards){
      assert(/^(pdp\/lo\/)?\d+(ha)?$/.test(id)&&statewide.listings[id].title&&price>0)
      seen.add(id)
    }
  }
  positions+=last
}
assert.deepEqual([searchKeys.size,statewide.searches.flatMap(s=>s.pages).length,positions,appearances,seen.size,statewide.maps.flatMap(s=>s.pins).length],[20,52,2159,2180,493,174])
for(const id of ['whale-rested','stargazer','little-house','rendon-house','flagler-patio','ocean-vistas-502','double-jack']){
  const s=populated.find(x=>x.id===id)
  assert.equal(s.hero[0],approaches[id].photo)
  assert.equal(s.compare[0],s.hero[0])
  const q=s.quotes.find(x=>x.channel==='Vrbo'&&x.checked_local_date==='2026-12-13')
  assert(seen.has(new URL(q.url).pathname.slice(1)))
  if(pending(s))assert.equal((overview(populated,id,true).match(/data-hint=/g)||[]).length,5,id)
}
console.log('Verified 52 statewide results pages, 493 listing paths, 174 map pins and seven original checkout records.')

const panhandleIds=['gritz-carlton','five-oclock','esmeralda','dunes-205','double-jack','sea-winds-9','sunchase-1','blue-mountain','beachside-paradise']
const vrboPaths=['1502681','2504962','1991956','9665114ha','3846255','4028573','1395400','90949','935164']
for (const [index,id] of panhandleIds.entries()){
  const s=populated.find(x=>x.id===id)
  const path='/'+vrboPaths[index]
  const matches=market.quotes.filter(q=>new URL(q.url).pathname===path)
  assert.deepEqual([...new Set(matches.map(q=>q.id))],[id],path)
  assert.equal(s.evidence.checkin,'2026-12-26')
  assert.equal(s.evidence.checkout,'2027-01-01')
  assert(s.taxIncluded&&s.price<=25000&&s.nights===6)
  assert.equal(s.hero[0],approaches[id].photo)
  assert.equal(s.compare[0],s.hero[0])
  assert.equal(pending(s),index>=6)
  assert.equal((overview(populated,id,true).match(/data-hint=/g)||[]).length,5,id)
}
