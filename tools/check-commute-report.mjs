import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {runInNewContext} from 'node:vm'
import {lanes, chooseLane, decision, doubleTime, schedule, fmt, costGap, perOuting} from '../public/commute/report/model.js'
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
assert.equal(chooseLane(holiday,'pair'),'access')
assert.ok(lanes.access[3].includes('holiday-walk'))
assert.match(decision(holiday,'pair').reason,/Holiday Drive/)
assert.deepEqual(lanes.jetski[3],['jetskifl-pair','jetskifl-single','bouyah-marriott'])
for(const p of places){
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
let pairs=0
for(const feed of [grocery,beach]){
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
