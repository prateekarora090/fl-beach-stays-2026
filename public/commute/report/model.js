import {money} from '../vendors/registry.js'

// A lane is an editorial comparison set. All prices and offer statuses come from the live registry.
export const lanes = {
  jetski: ['Jet skis','GalleryONE has dated offers','Local 2.5-mile Intracoastal ride. The booking form priced fuel at $20 per ski. No verified pickup at the house or the nearby Marriott.', ['jetskifl-pair','jetskifl-single','bouyah-marriott']],
  access: ['Walking','Start with the free routes','Choose Holiday Drive for public sand, the park for facilities or the Pier 66 lobby for coffee. Costs here cover transport on foot only. Budget separately for food or tickets.', ['holiday-walk','beach-park-walk','pier66-walk']],
  trike: ['Trikes','Verify the motor and the frame','A three-wheel frame can help with cargo. The local electric models remain unresolved. The Hollywood pedal trike requires a separate trip.', ['big-cat-trike','cloud-trike','shack-trike']],
  ride: ['Car seats','Reserve the exact seat','Ask for the correct rear-facing seat and a compatible vehicle before relying on a ride. A generic large car category cannot establish seat availability.', ['ilimo','kidmoto','uber']],
  local: ['Local services','Check the pickup zone first','A zero fare helps only if both pins are served. Check the last return, accessibility and any car-seat requirement. Keep a metered ride as backup.', ['laudergo-beach','circuit','rideyellow-meter']],
  pedal: ['Pedal bikes','Two bikes over six dates','Compare delivery and collection with the round trip to Hollywood. Equal day counts can still have different return times.', ['bike-dude-pair','easy-pedal-six','sun-fun-six']],
  electric: ['E-bikes','Two assisted bikes over six dates','Confirm that two suitable bikes are available at once. Check class, driver ID policy, chargers, locks and taxes before comparing a subtotal with delivery.', ['ezebike-pair','easy-electric-six']],
  trial: ['Short rides','A low-commitment outing','Check the four-hour window against pickup, the ride home and return. The pedal-bike day rate is a separate fallback.', ['beach-step-four','ezebike-trial','bike-dude-day']],
  scooter: ['Kick scooters','Two storefronts, one restriction','Greetwell names WOW as the supplier. Treat the license requirement as applying to both unless the supplier confirms an exception. Consider a pedal bike instead.', ['wow-kick','greetwell-kick','bike-dude-day']],
  mobility: ['Mobility','Two mobility scooters for the week','Confirm four wheels, fit, width, range, charging and collection by checkout. On the published Scootaround pair, adding $84 basic equipment protection and $20 basic cancellation protection brings the example to $476 before delivery. Coverage differs between vendors.', ['mobimed-portable','scootaround-pair','scootaround-short']],
  sand: ['Beach access','Getting from pavement to sand','Verify transfer assistance, reservation rules and the return to the road. Keep ordinary mobility scooters off sand. Confirm any accessible vehicle accepts the specific device.', ['beach-chair','mobimed-beach','eta-wheelchair']],
  bus: ['Groceries','Getting across the drawbridge','A taxi meter starts with a flag drop. Add distance, waiting and tip. For a heavy shop, price delivery before paying for two rides.', ['route-40','rideyellow-meter','instacart']],
  water: ['Water Taxi','Which ticket and which dock?','The older nine-adult checkout may reflect an evening pass. Check ticket type before paying. F5 access on foot does not guarantee boarding or space for a group.', ['taxi-day','taxi-evening','taxi-cart']],
  carts: ['Golf carts','Six seats with a licensed driver','Prime excludes state roads. Both approach roads are SR A1A. Check the other contracts, posted limits, parking, insurance and charge point. None takes all ten together.', ['latitude-six','ocean-six','prime-sirius']],
  driver: ['With a driver','One group outing','Ask for two separate legs and continuous waiting. The host Sprinter has an hourly rate. Confirm bags, restraint installation, minimums, fees and gratuity.', ['latitude-sprinter','rightway-sprinter','florida-shuttle']],
  transfer: ['Transfers','Ten passengers and their luggage','FLL is a comparison scenario only. The residence tier deserves the first quote. Hotel pricing does not automatically extend to a private home.', ['florida-shuttle','fort-shuttle-ten','diamond-fll-vip']],
  van: ['Self-drive','All ten in one vehicle','Compare a 12-seat configuration with a 15-seat van. A seven-seat minivan needs a second vehicle. Check driver experience, exact liability coverage, restraints and parking clearance.', ['nation-week','tigertail-week','enterprise-twelve']]
}
export function chooseLane(p,profile) {
  if (profile==='group') return 'driver'
  if (profile==='stroller') return 'ride'
  if (profile==='mobility') return 'mobility'
  if (p.id==='publix') return 'bus'
  if (p.cats.includes('taxi')) return 'water'
  if (p.corridor==='west'||parseInt(p.walkTime,10)>18) return 'local'
  return ['holiday_beach','beach_south','beach_park','pier66_dining'].includes(p.id)?'access':'pedal'
}
export function decision(p,profile) {
  const grocery=p.id==='publix', taxi=p.cats.includes('taxi')
  const beach=['holiday_beach','beach_south','beach_park'].includes(p.id)
  const west=p.corridor==='west', far=parseInt(p.walkTime,10)>18
  const options = {
    pair: grocery ? ['Take Route 40 for a light shop','For a full grocery run, compare delivery with a taxi back. Walk to the correct stop before the scheduled time.'] :
      west ? ['Use a ride across the bridge','Allow for bridge openings and arrange the return pickup before leaving. The walking route includes a sustained climb.'] :
      far ? ['Plan a walk out and a ride back','Allow time for crossings. Check the return fare before leaving, especially after dark.'] :
      ['Start on foot',p.id==='holiday_beach' ? 'The state lists public access at the north end of Holiday Drive. For restrooms and the playground, choose Beach Park instead.' : beach ? 'Use the public park entrance. The nearby Surf Club is private. For restrooms and the playground, continue north inside the park.' : 'This short trip avoids delivery, unlocking and parking. A bike saves moving time but shares exposed road sections.'],
    stroller: west || far ? ['Arrange a ride with a suitable seat','Check the actual restraint and folded stroller space. For shopping, delivery may cover the entire errand.'] :
      ['Use the sidewalk with the stroller','Check curb cuts and the crossing on the way back. Allow the longer stroller estimate. Have a restraint ready for any car pickup.'],
    mobility: grocery || west ? ['Prefer a confirmed accessible ride','Check loading, space for the exact device, and a return booking. For groceries, delivery avoids both bridge approaches.'] :
      ['Check the paved route first',beach ? 'Use paved surfaces only. Step-free access to sand is unverified. The city beach chair service is at Sebastian Street, a different destination. Confirm transfer and availability before leaving.' : 'Check continuous pavement, curb cuts, device width, battery for both legs and the entrance. Arrange an accessible pickup if any link fails.'],
    group: !west && !far ? ['Walk together if the route suits everyone','Use the slowest traveler’s pace. If the route does not work for all ten, reserve a suitably equipped chauffeured van for both directions.'] :
      ['Price one chauffeured van first','Verify room for all ten, the child restraint and gear. Compare the price of waiting with two pickups. A six-seat cart or seven-seat van would split the group.']
  }
  const [title,reason]=options[profile]
  let back={
    sw:'Return via the Seabreeze sidewalk. FDOT records a short shared section near Mayan Drive. Allow for turning traffic at the driveways.',
    north:'Shared markings near Bahia Mar give way to striped lanes near Harbor Drive going south. Use marked crossings. Dismount before restricted beachfront paths.',
    holiday:'Return on the south-side Holiday Drive sidewalk. Use the marked crossing at Seabreeze. Allow extra time from the resort interior.',
    west:'Use the correct bridge approach in each direction and allow for an opening. Cordova has no bike lane. Avoid a loaded bike return.'
  }[p.corridor]
  if (p.id==='holiday_beach') back='Retrace Holiday Drive to the signal. Cross Seabreeze back to the house side and head south on the sidewalk.'
  if (grocery) back='From Harbor Shops take the eastbound bus on the south side of SE 17th at Cordova. Get off at Mayan Drive and use a marked crossing back. Keep taxi money in reserve.'
  if (taxi) back+=' Check the final sailing in your direction. Motorized or non-folding wheelchairs use an F4 return loop by approval. Ask separately about scooters.'
  return {title,reason,back,beach,west,taxi,grocery}
}
export function doubleTime(text) {
  // Summarize a symmetric moving-time estimate only. Mixed routes cannot safely be doubled.
  const match = text.match(/^~?(\d+)(?:–(\d+))?\s*(?:min|m)(?: w\/ stroller)?$/)
  return match ? (match[1]*2)+(match[2] ? '–'+match[2]*2 : '')+' min' : 'Check return'
}
export function schedule(feed, date, ready, home) {
  const service=feed.calendar[date]
  if (!service || date<feed.validFrom || date>feed.validThrough) return null
  const first=feed.outbound[service].find(t=>t.depart>=ready)
  const returns=feed.return[service]
  return {service, first, back:first && returns.find(t=>t.depart>=home && t.depart>first.arrive),
    reserve:returns.at(-2),last:returns.at(-1)}
}
export function costGap(key, list) {
  const pair = {pedal:[0,2],electric:[0,1],mobility:[0,1],trial:[1,0]}[key]
  if(!pair) return ''
  const [base,rival]=pair.map(i=>list[i])
  if([base,rival].some(r=>!r?.price || r.price.max || ['conflict','blocked','lead'].includes(r.status)))return ''
  const diff=Math.round((base.price.amount-rival.price.amount)*100)/100
  return diff>0 ? rival.vendor+' starts '+money(diff)+' below '+base.vendor+'. Delivery, fees or a different rental window can erase that gap.' : ''
}
export const fmt = t => (Number(t.slice(0,2))%12||12)+t.slice(2)+(Number(t.slice(0,2))>=12?' pm':' am')

export function perOuting(offer,n){
  if (!Number.isInteger(n)||n<1||n>6||!offer?.price||offer.price.max!=null||offer.status==='blocked'||offer.status==='conflict') return null
  return Math.round(offer.price.amount*100/n)/100
}
