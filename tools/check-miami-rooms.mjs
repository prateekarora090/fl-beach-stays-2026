import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const audit=JSON.parse(readFileSync('public/family/data/miami-room-check.json','utf8'))
const {rows,dates,centers,priceBand}=audit
assert.deepEqual([audit.adults,audit.childAges,audit.roomsRequested,audit.currency,priceBand],[9,[1],1,'USD',[12000,15000]])
assert.deepEqual(dates,JSON.parse(readFileSync('public/family/data/food-sweep.json','utf8')).dates)
assert.equal(centers.length,4)
assert.equal(rows.length,134)
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
const inRange=p=>p>=priceBand[0]&&p<=priceBand[1]
const sample=rows.filter(r=>r.prices.some(inRange))
let checks=0,additional=0
const large=[]
for(const {id,center,prices,maxGuests,beachfront,type} of rows){
  assert(centers[center]&&Number.isInteger(id))
  assert.equal(prices.length,dates.length)
  assert.equal(maxGuests.length,dates.length)
  const otherWindow=!prices.some(inRange)&&(beachfront||['Apartment','Condo Hotel','Vacation Home'].includes(type))
    ?[2,3,4,1,0].find(i=>prices[i]>0&&prices[i]<=25000):undefined
  for(const [i,guests] of maxGuests.entries()){
    if(i===otherWindow){
      assert(guests==='-'||Number.isInteger(guests)&&guests>0)
      additional++
    }else if(inRange(prices[i])){
      checks++
      assert(Number.isInteger(guests)&&guests>=2)
      if(beachfront)assert(guests<=4)
      if(guests>5)large.push([id,guests,beachfront])
    }else assert.equal(guests,null)
  }
}
assert.deepEqual([sample.length,sample.filter(r=>r.beachfront).length,checks,additional],[25,13,51,53])
assert.deepEqual(large,Array(4).fill([11277322,10,false]))
console.log('Verified the Miami search across all five windows, 51 in-range room checks and 53 additional samples.')
