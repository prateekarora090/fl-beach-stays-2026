// Check the dated handoff against what a reader can see, including closed cards.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {answers} from '../public/commute/answers.js'
import {decisionTime} from '../public/commute/timing.js'
import {files,filterRows,offerPhoto} from '../public/commute/vendors/registry.js'
import {card} from '../public/commute/vendors/render.js'
import {lanes,chooseLane} from '../public/commute/report/model.js'

const read = path => readFileSync(path,'utf8')
const rows = files.flatMap(name=>JSON.parse(read('public/commute/data/vendors/'+name+'.json')))
const byId = new Map(rows.map(row=>[row.id,row]))
const cents = id=>Math.round(byId.get(id).price.amount*100)
const check = (text, phrases) => {
  for(const phrase of phrases) assert.ok(text.includes(phrase),'Missing '+phrase)
}
const ledger = read('research/sunday-scooters.md')
const brief = answers.split('id="sunday"')[1].split('<details>')[0]
const planner = read('public/commute/report/index.html')
const registry = read('public/commute/vendors/index.html')
const cloud = 'cloud-one-dec31', aids = 'mobimed-booked'
const leads = ['prime-seated','banana-pair-31','sunshine-seated']
assert.deepEqual(filterRows(rows,{status:'booked'}).filter(r=>r.modes.some(m=>['seated-scooter','ada-mobility-scooter'].includes(m))).map(r=>r.id).sort(),[cloud,aids].sort())
assert.equal(cents(cloud),44199-28000)
assert.equal(cents(aids),2*19900+5000)
assert.equal(cents(cloud)+cents(aids),60999)
assert.equal(85000-cents(cloud),68801)
assert.equal(85000-cents(cloud)-cents('banana-pair-31'),28801)
for (const view of [brief,planner]) {
  check(view,['$161.99','$448','Dec 27–31','11 am–noon','4–5 pm','lane=seatedgap','1:21 am ET'])
}
check(brief,['3 booked','4 seated scooters still needed','Both times missing','$688.01','No reply yet',
  '8 am–6 pm','Sunday blocked','Mon–Thu','2 shown','$400 before fees','Coral Springs',
  'Mon–Sat 10 am–6 pm','Closed Sunday. Email failed.','gear/portable.webp','gear/seated.webp'])
check(answers,['$609.99','$280 refund','7–10 business days','10 am–noon window was for three','1:16 am','Archive · Dec 26','id="dividers"','id="docks"'])
check(registry,['status=booked','compare='+leads.join(',')])
assert.deepEqual(lanes.seatedgap[3],leads)
assert.deepEqual(leads.map(id=>byId.get(id).status),['pending','partial','bounced'])
assert.equal(byId.get(leads[0]).price,null)
assert.equal(byId.get(leads[2]).price,null)
assert.deepEqual([...lanes.bananapair[3],leads[1]].map(cents),[10000,20000,30000,40000])
assert.equal(lanes.mobility[3][0],aids)
assert.equal(chooseLane({id:'beach_south'},'mobility'),'mobility')
for(const id of [cloud,aids,...leads]){
  const row=byId.get(id)
  assert.ok(offerPhoto(id))
  check(card(row,new Set()).split('<details')[0],[row.next,row.product])
}
for(const id of ['cloud-four-dec31','cloud-five-dec31','cloud-seated','mobimed-portable','cj-mobility','cj-sport-week']){
  assert.equal(byId.get(id).status,'historical')
}
for(const [time,msg] of [['10:59','Paid'],['11:00','check arrival'],['12:00','Verify receipt']]){
  const status=decisionTime(Date.parse('2026-12-27T'+time+':00-05:00')).status
  check(status.mobility,[msg])
  check(status.seated,['Both times unconfirmed'])
}
for(const file of ['COMMUTE_TODAY.md','COMMUTE_HANDOFF.md','COMMUTE_RESEARCH.md','research/today-land.md','research/today-mobility.md']){
  check(read(file),['sunday-scooters.md'])
}
check(ledger,['1:21 am ET','1–4','wide flat footboard','passport or state ID','no pedals','charger','lock','helmet',
  'No capture','7:03 pm','12:39 am','12:54 and 12:56 am','1:16 am','1:20 am','$441.99','$280',
  '$161.99','$199','$398','$50','$448','$609.99','$850','$688.01','$172','$288.01','7–10 business days',
  '729 NW 1st St','954-826-0632','FindOpen','Nextdoor','JackRabbit','$159','$249','11520 Wiles Road',
  '561-428-2786','561-512-5000','Mon Dec 28 at 10 am','different location','C1S','GOTRAX A7',
  'E-MILE','EzeBike','WOW','Bike Ride SOBE','Boca SWFT','Lake Park','12:54 pm ET','without authorization'])
assert.doesNotMatch(ledger,/mailto:|@|order\s*#\s*\d+|\.eml\b/i)
assert.doesNotMatch(answers+registry+read('public/commute/report/report.js'),/No bookings or holds|No reservations\.|No inventory is reserved/)
console.log('Sunday handoff verified · 3 booked, 4 missing · costs, times, channels, photos, alternatives and archived scenarios.')
