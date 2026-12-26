import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {runInNewContext} from 'node:vm'
import {alternateBoarding, alternateStop, boardingBarriers, lanes, comparisonFor, chooseLane, decision, doubleTime, schedule, fmt, costGap, perOuting} from '../public/commute/report/model.js'
import {files, filterRows} from '../public/commute/vendors/registry.js'

const read=path=>readFileSync(path,'utf8')
const json=path=>JSON.parse(read(path))
const root='public/commute/'
const html=read(root+'report/index.html')
const app=read(root+'report/report.js')
execFileSync(process.execPath,['--check',root+'report/report.js'])
const places=runInNewContext(read('public/commute-map/places.js')+';PLACES')
const rows=files.flatMap(k=>json(root+'data/vendors/'+k+'.json'))
const byId=new Map(rows.map(r=>[r.id,r]))
assert.ok(html.includes('src="../../commute-map/places.js"'))
for(const path of ['public/commute-map/index.html',root+'index.html',root+'vendors/index.html']){
  assert.ok(read(path).includes('report/'),path+' needs report link')
}
for(const [,key] of app.matchAll(/evidence\('([\w-]+)'\)/g)) assert.ok(byId.has(key),key)
for(const file of ['ride','routes','road','review']) assert.ok(existsSync('research/p0/'+file+'.md'))
const holiday=places.find(p=>p.id==='holiday_beach')
assert.equal(chooseLane(holiday,'pair','walk'),'access')
assert.equal(chooseLane(holiday,'pair','bike'),'delivery')
for (const id of ['pier66_dining','marina_village']) assert.equal(chooseLane(places.find(p=>p.id===id),'pair','bike'),'pedal')
assert.match(decision(places.find(p=>p.id==='anchor_beach'),'pair','walk').back,/S Ocean Drive.*Mayan/)
const localStops=JSON.parse(readFileSync('public/commute/data/route40-local.json','utf8'))
assert.match(boardingBarriers(localStops.beach_south).join(' '),/outbound #2687/)
assert.match(boardingBarriers(localStops.holiday_beach).join(' '),/return #3056/)
assert.match(boardingBarriers(localStops.marina_village).join(' '),/outbound #1893/)
assert.deepEqual(boardingBarriers(localStops.pier66_dining),[])
assert.deepEqual(boardingBarriers(undefined),[])
for (const area of ['beach_south','holiday_beach','marina_village']){
  const alt=alternateBoarding(localStops,area)
  assert.deepEqual(boardingBarriers(alt),[])
  for (const day of Object.keys(alt.calendar)) {
    const pair=schedule(alt,day,'10:00','13:30')
    assert.ok(pair.first && pair.back && alternateStop(alt,pair))
    for (const t of alt.return[pair.service])assert.ok(alternateStop(alt,{service:pair.service,back:t}))
    for (const t of alt.outbound[pair.service])assert.ok(t.arrive>t.depart)
  }
  assert.equal(alt.outbound.to,area==='marina_village'?'3620':'1892')
  assert.equal(alt.return.from,area==='marina_village'?'3510':'1894')
}
assert.equal(alternateBoarding(localStops,'pier66_dining'),null)
assert.equal(schedule(alternateBoarding(localStops,'marina_village'),'2026-12-28','10:00','13:30').first.arrive,'10:04')
assert.ok(lanes.access[3].includes('holiday-walk'))
for(const id of ['pier66_main','pier66_dining']) {
  const p=places.find(place=>place.id===id)
  for (const mode of ['walk','bike','ebike']) {
    const plan=decision(p,'pair',mode)
    assert.match(plan.out,/Mayan.*south sidewalk.*SE 23rd/)
    assert.match(plan.back,/south.*SE 23rd.*Mayan/)
    if (mode!=='walk') assert.match(plan.out,/Push/)
  }
}
assert.match(places.find(place=>place.id==='marina_village').cycleBack,/cross east.*collect the bikes/)
assert.match(places.find(place=>place.id==='las_olas').cyclePath,/promenade.*cross west.*rack/)
assert.match(places.find(place=>place.id==='pier66_dining').path,/resort lobby/)
assert.match(places.find(place=>place.id==='beach_south').cycleBack,/ocean sidewalk.*west sidewalk.*ocean side/)
assert.match(decision(holiday,'pair').reason,/Holiday Drive/)
assert.deepEqual(lanes.jetski[3],['jetskifl-pair','doctor-ocean','blue-moon-ocean'])
assert.deepEqual(comparisonFor('jetski','2026-12-26')[3],['jetskifl-sat'])
assert.deepEqual(comparisonFor('jetski','2026-12-27')[3],['jetskifl-sun','doctor-sun','blue-moon-sun'])
assert.deepEqual(comparisonFor('jetski','2026-12-29')[3],['jetskifl-tue','doctor-tue','blue-moon-tue'])
assert.deepEqual(comparisonFor('jetgroup','2026-12-29')[3],['jetskifl-tue-double','doctor-tue-four','jetskifl-tue-four'])
for (const date of ['2026-12-28','2026-12-29']) {
  for(const key of ['trial','delivery','jetski','jetgroup']){
    for(const id of comparisonFor(key,date)[3]) {
      const record=byId.get(id)
      assert.ok(record,id)
      if(!id.startsWith('big-cat')&&!id.startsWith('baby-borrow'))assert.ok(record.price.unit.includes('Dec '+date.slice(-2)),id)
    }
  }
}
assert.equal(chooseLane(places.find(p=>p.id==='beach_south'),'pair'),'delivery')
assert.match(decision(places.find(p=>p.id==='beach_south'),'pair').back,/Holiday Drive/)
assert.match(decision(places.find(p=>p.id==='anchor_beach'),'stroller').reason,/sidewalk gaps/)
assert.doesNotMatch(decision(places.find(p=>p.id==='anchor_beach'),'pair','walk').back,/Holiday/)
assert.ok(comparisonFor('trial','2026-12-27')[3].includes('ezebike-trial'))
assert.deepEqual(comparisonFor('ocean','2026-12-29')[3],['doctor-tue','american-hour','blue-moon-tue'])
assert.deepEqual(comparisonFor('keepbikes','2026-12-27')[3],['ezebike-sun-pair','ezebike-sun-four'])
assert.deepEqual(comparisonFor('keepbikes','2026-12-28')[3],['ezebike-mid-pair','ezebike-mid-four'])
for(const profile of ['pair','group','stroller','mobility']){
  const path=decision(places.find(p=>p.id==='pelican_wt5'),profile,'walk')
  assert.match(path.reason,/unverified/)
  assert.match(path.back,/access gaps.*SE 23rd/)
  assert.doesNotMatch(path.back,/Same sidewalk/i)
}
assert.equal(perOuting(byId.get('baby-borrow-weekdays'),3),null)
for(const p of places){
  if(p.corridor==='north'||(p.corridor==='holiday'&&p.id!=='anchor_beach'))assert.match(p.path,/Parkway.*uncertain/)
  assert.doesNotMatch(p.path,/Bike\/E-Bike: NB A1A/)
  for (const mode of ['bike','ebike','walk']) {
    const route=decision(p,'pair',mode)
    assert.equal(route.mode,mode)
    assert.equal(route.out,mode==='walk'?p.path:p.cyclePath)
    if (mode!=='walk') {
      assert.ok(p.cyclePath && p.cycleBack,p.id)
      assert.equal(route.back,p.cycleBack)
      assert.doesNotMatch(route.title,/bus|taxi|route 40|a ride across/i)
    }
  }
  for(const profile of ['pair','group','stroller','mobility']){
    assert.ok(Object.hasOwn(lanes,chooseLane(p,profile)),p.id)
    const d=decision(p,profile)
    assert.ok(d.title && d.reason && d.back && !d.back.includes('undefined'),p.id+' '+profile)
  }
}
for(const [key,[,,,ids]] of Object.entries(lanes)){
  assert.ok(ids.length>=2 && ids.length<=3 && ids.length===new Set(ids).size,key)
  const list=ids.map(id=>byId.get(id))
  assert.ok(list.every(Boolean),key+' has missing offers')
  assert.doesNotMatch(costGap(key,list),/undefined|NaN/)
}
for(const key of ['pedal','electric','mobility','trial']){
  assert.equal(costGap(key,lanes[key][3].map(id=>byId.get(id))),'','No savings claim across rental periods')
}
const tueSkis=comparisonFor('jetski','2026-12-29')[3].map(id=>byId.get(id))
assert.match(costGap('jetski',tueSkis),/one hour.*\$40/)
assert.equal(costGap('jetski',[tueSkis[0],tueSkis[2]]),'')
assert.equal(costGap('jetski',[tueSkis[0],byId.get('doctor-ocean')]),'')
assert.equal(doubleTime('~15–18m w/ stroller'),'30–36 min')
assert.equal(doubleTime('~18 min'),'36 min')
assert.equal(doubleTime('7–8m road / ~10–12m barrier'),'Check return')
assert.equal(fmt('00:05'),'12:05 am')
assert.equal(fmt('12:10'),'12:10 pm')
assert.equal(perOuting({price:{amount:698}},3),232.67)
assert.equal(perOuting({price:{amount:698},status:'blocked'},3),null)
assert.equal(perOuting({price:null},1),null)
assert.equal(perOuting({price:{amount:10}},0),null)
const findReview=review=>filterRows(rows,{review})
for(const k of ['repeat','challenger','pending']){
  for(const r of findReview(k))assert.equal(k==='pending'?!r.checks.some(c=>c.review):r.checks.some(c=>c.review===k),true)
}
for (const row of json('research/p0/challengers.json')){
  assert.ok(findReview('challenger').some(r=>r.id===row.id),row.id)
}
for(const [id,entries] of Object.entries(json('research/p0/rechecks.json'))){
  for (const {url,checkedAt} of entries) assert.ok(byId.get(id)?.checks.some(c=>c.review==='repeat' && c.url===url && c.checkedAt===checkedAt),id)
}
const grocery=json(root+'data/route40.json'), beach=json(root+'data/route40-beach.json')
assert.deepEqual(grocery.calendar,beach.calendar)
let pairs=['weekday','saturday','sunday'].reduce((n,day)=>n+localStops.marina_village.alternateOutbound[day].length,0)
assert.equal(pairs,91)
const local=json(root+'data/route40-local.json')
for(const [id,feed] of Object.entries(local)){
  assert.ok(places.some(p=>p.id===id) && feed.note)
  assert.equal(feed.routeId,'BCT40')
  assert.deepEqual(grocery.calendar,feed.calendar)
}
assert.ok(app.includes('../#racks') && app.includes('alternateStop(feed,s)'))
for(const lane of ['lowstep','sunboat','riverboat','keepbikes','longskis','dine']){
  assert.ok(app.includes(lane+':['),'Missing date warning for '+lane)
  assert.ok(lanes[lane][3].every(id=>byId.has(id)))
}
assert.ok(lanes.driver[3].includes('art-family') && lanes.ride[3].includes('art-family'))
assert.deepEqual(alternateStop(grocery,{service:'weekday',first:{depart:'15:33'}}),{time:'15:42',boarding:true})
assert.deepEqual(alternateStop(beach,{service:'saturday',back:{arrive:'16:02'}}),{time:'16:11',boarding:false})
for(const feed of [grocery,beach,...Object.values(local)]){
  for(const service of new Set(Object.values(feed.calendar))){
    const departing = feed.outbound.from==='2498'
    for (const leg of feed[departing?'outbound':'return'][service]){
      const alt=alternateStop(feed,{service,[departing?'first':'back']:leg})
      if(feed.outbound.to==='1897')assert.equal(alt,null)
      else assert.ok(alt && alt.time>(departing? leg.depart:leg.arrive),'Missing match at #1897')
    }
  }
  assert.equal(feed.calendar['2027-01-01'],'sunday')
  assert.equal(Object.keys(feed.calendar).length,8)
  assert.equal(feed.timeZone,'America/New_York')
  assert.equal(new URL(feed.source).protocol,'https:')
  for(const leg of [feed.outbound,feed.return]){
    for(const id of [leg.from,leg.to])assert.equal(new URL(feed.stops[id].url).protocol,'https:')
    for(const service of new Set(Object.values(feed.calendar))){
      let last=''
      for(const {depart,arrive} of leg[service]){
        assert.match(depart,/^([01]\d|2[0-3]):[0-5]\d$/)
        assert.match(arrive,/^([01]\d|2[0-3]):[0-5]\d$/)
        assert.ok(depart>last && arrive>depart, service+' '+depart)
        last=depart
        pairs++
      }
    }
  }
  for(const day of Object.keys(feed.calendar)){
    const t=schedule(feed,day,'10:00','12:00')
    assert.ok(t.first.depart>='10:00' && t.back.depart>='12:00' && t.last.depart>t.reserve.depart)
    assert.ok(!schedule(feed,day,'10:00','23:59').back)
    assert.ok(!schedule(feed,day,'23:59','23:59').first)
  }
  assert.equal(schedule(feed,'2026-12-25','10:00','12:00'),null)
}
assert.equal(schedule(grocery,'2027-01-01','10:00','12:00').last.depart,'20:15')
assert.equal(schedule(beach,'2027-01-01','10:00','12:00').first.arrive,'10:17')
console.log('Trip report passed for '+places.length+' stops, four profiles, '+Object.keys(lanes).length+' comparisons and '+pairs+' scheduled trips.')
