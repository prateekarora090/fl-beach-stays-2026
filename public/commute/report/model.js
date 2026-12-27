import {money} from '../vendors/registry.js?v=sunday7'

// A lane is an editorial comparison set. All prices and offer statuses come from the live registry.
export const lanes = {
  seatedgap:['4 more seated scooters','Any 1–4 helps · Sun Dec 27 to Thu Dec 31','Prime first from 8 am, opening uncertain. Banana misses Sunday. Sunshine Coral Springs is closed Sunday and its email failed. One Cloud unit booked. $688.01 remains for four, including both handoffs. Match saddle, throttle, flat footboard, no pedals and ID without a license.',['prime-seated','banana-pair-31','sunshine-seated']],
  bananapair:['Banana · shorter rentals','Monday start · 2 seated scooters before fees','Sunday blocked. Shorter pair checks from Saturday night. Mon–Thu showed $400 for two at 1:20 am Sunday. That leaves $288.01 for two more before fees. Verify delivery, ID and return before relying on any price.',['banana-pair-28','banana-pair-29','banana-pair-30']],
  sundaybikes:['Sunday bike pairs','Two bikes with different return risks','Earlier prices only. Saturday request sold out. Sun Dec 27. One cruiser and one city bike priced separately. The refund deadline has passed. Four full days would reach Dec 31, five or six would conflict with Jan 1 departure. The actual pickup date and time need confirmation.', ['bike-dude-sun-4','bike-dude-sun-5','bike-dude-pair']],
  lowstep:['E-bike trial prices','Four hours for two','Dec 28 priced at EzeBike. Prime and Big Cat publish undated rates. Only Big Cat explicitly accepts passports among these three. Delivery distance and charges may change the order.',['prime-ebike-4h','ezebike-monday','big-cat-trial']],
  keepbikes:['Multi-day e-bikes','Finish Dec 31 at 5 pm','Dec 28 at 8 am. Select two individual e-bikes or one four-bike package. No handoff, ID clearance, model or final fees confirmed. Check charging and overnight storage.', ['ezebike-mid-pair','ezebike-mid-four']],
  fourbikes:['Four bikes','Two pedal packages or a four-hour e-bike trial','Dec 28. Compare four cruisers for Dec 28–31 with a much shorter electric ride. Check the separate delivery floor, holiday cancellation and class rules.', ['baby-borrow-four','abc-four','ezebike-monday-four']],
  weekdays:['Dec 28 bike pairs','Short rentals for two','Bike Dude shows a single cruiser and a single city bike separately. Baby Borrow has a minimum delivery figure. A Baby’s Choice prices the beach zone, tax and fees. These are distinct rentals and ID and house approval remain open.', ['baby-borrow-weekdays','bike-dude-mon-3','abc-pair']],
  nearby:['Beach hotel bikes','Can visitors collect two nearby?','Rates for admission, a day room and a directory listing have different units. None establishes that two bikes can leave the property.', ['bahia-pass','ac-room','bahia-bike']],
  passport:['Passport pickup','Two adults at the shop','Big Cat and Carvelle publish passport acceptance. Different frames and hours. A shop quote does not include delivery or travel.', ['big-cat-pair','carvelle-st','carvelle-magnum']],
  carriers:['Transporting two bikes','How to move the bikes both ways','Transport only. Two trips per option before extras. Lugg carries the bikes separately. U-Haul and Home Depot need a licensed helper. Add bikes and $20, $30 or $26 for buses respectively. No guaranteed fit, clearance, stock or securement.', ['lugg-local','five-points-van','depot-transfer']],
  handoff:['Delivery terms','House approval and off-site alternatives','The manager’s approval rule may affect vendor entry. Cloud’s three-day rate is an example. Bike Dude can arrange off-site pickup.',['house-delivery','cloud-hybrid','bike-dude-mon-3']],
  longskis:['Longer jet ski rides','Two skis with fuel and fees','Dec 29 at 10 am. The form repeats 10 am as the finish. No jet ski radius, home pickup, return time or authorization for stops verified.', ['rent-ski-2','rent-ski-4','rent-ski-6']],
  sunboat:['Dania rental boat','Sun · two, four or six hours','Dec 29 at 10 am from Dania Beach Marina. Intracoastal only. The rental guide includes 15th Street Fisheries. A short slot cannot ensure time for lunch. No jet skis, guaranteed berth or passport clearance.',['sun-dania-2','sun-bare','sun-dania-6']],
  riverboat:['New River boat','Three, four or six hours','Dec 29 at 10 am. Advertised meeting point has a residential zoning restriction. Do not assume a valid rental dock there. Insurance and fuel are unresolved.',['sun-river-3','sun-river-4','sun-river-6']],
  dine:['Dining by boat','One boat, up to seven, no captain','Dec 29 at 10 am. The listing allows restaurant stops. No confirmation of launch, driver documentation, distance to the restaurant or available berth.', ['sff-dine-3','sff-dine-4','sff-dine-5']],
  dock:['Jet ski access','Can we use a nearby dock?','Marina Village prices short stops by water. The private lift has a zoning blocker. Lago Key has no confirmed outside access. None is a verified rental base.', ['marina-village-pwc','dockskipper','lago-key']],
  slips:['Marina estimates','Model berth costs for seven nights','Dec 26–Jan 2. Each model is 12 ft long, 4 ft high, 1 ft draft. Prices are for one berth. They do not establish PWC acceptance, launch access or two-craft storage.', ['dockwa-seventeenth','dockwa-bahia-mar','dockwa-las-olas']],
  mobile:['Jet ski delivery','Can a vendor bring skis here?','Jet Ski FL charges $500 just to transport two to an approved property. Miami 7 has a tow option with a separate licensed driver. No confirmed local match.',['jetskifl-delivery','miami-seven','sf-marina']],
  jetcar:['Self-drive jet cars','Hollywood · one driver and up to three passengers','Dec 29, 11:30 am. One hour. No road license required for the 18+ operator. Each rider needs photo ID. Boating credentials apply. Unknown deposit and possible tax. Everyone remains aboard and returns to the same dock.', ['exotic-pair','exotic-four']],
  powerboat:['Mini powerboats','Shared boat or one per adult?','Dec 29, 11:30 am. Las Olas Boat & Paddle uses a strict weight limit. The second boat can avoid sharing but adds another operator. The 100 Pro alternative requires prior experience.', ['las-olas-mini','las-olas-two','mini-powerboat']],
  waterbikes:['Water bikes','Pedal craft at George English Park','Dec 30, 11 am. The form repeats the start as the end despite priced durations. Confirm return time and permitted area. Allow 15 minutes for instructions. Ages 10+, 5′ to 6′7″, 250 lb max.', ['blue-pedal-pair','blue-pedal-long','blue-pedal-four']],
  lagoon:['Birch lagoon','Independent paddling for two','Dec 30 at 11 am. Add $12 for two adults entering on foot and taking Route 40 both ways. Bring a credit card and government photo ID. The canoe calendar is empty for both trip months.', ['birch-kayak','birch-solo','birch-canoe']],
  privatewater:['Private daytime boats','A private hour or two for up to ten','Dec 29 in Fort Lauderdale or Jan 1 on the separate express form. Amounts include separate captain pay. Meeting places conflict. Keep the infant ashore for recreational boating per Coast Guard advice.', ['bay-one','baymingo-four','bay-express']],
  familywater:['Ten on the water','Ten-person pricing and child restrictions','Dec 30 shared scenic cruise or Dec 29 private two-hour holiday tour. The private totals include separate captain pay before gratuity. A priced ticket does not establish safety. The Coast Guard advises against recreational boating with infants. No jet skis included.',['jungle-ten','bay-evening','bay-cabin']],
  continuous:['All ten · hourly','Four continuous hours with a driver','One vehicle, four hours including waiting. Verify the correct child seat, service area, exact pickup and holiday premiums. Separate return pickups may cost more.',['miami-limo-local','executive-local','latitude-sprinter-four']],
  jetski: ['Jet skis · two','Inland, Atlantic or guided tour','Dec 28 for two skis. Monday seas forecast at 4–6 ft in the Dec 26 bulletin. GalleryONE is inland. Doctor Jetski offers a bounded Atlantic ride. Blue Moon may reach the ocean on a two-hour tour. Security and ID terms differ.', ['jetskifl-pair','doctor-ocean','blue-moon-ocean']],
  ocean: ['Atlantic options','Different durations and departure points','Two skis on Dec 28. The 30 and 60 minute options are at Ocean Sky. Blue Moon starts at George English Park. Ocean conditions can cancel any ride.', ['doctor-ocean-half','doctor-ocean','blue-moon-ocean']],
  jetgroup: ['Four on jet skis','Compare seating before cost','One driver per ski. Jet Ski FL lists 350 lb combined. Blue Moon advertises 490 lb, above the older 400 lb proposal. Check the specific machine. No confirmed rider swaps.', ['jetskifl-double-pair','jetskifl-four','blue-moon-ocean-four']],
  waterid:['Jet ski ID','Which operator accepts a passport?','Dec 29, two solo riders. Localbird explicitly names passports for drivers but hides the launch. Doctor accepts passports to rent. Jan 1, 1988 or later needs photo ID plus boating proof. Earlier birthdays face a driver’s license rule. GalleryONE accepted passports for the weekend inquiry. Recheck for Tuesday. Security and taxes differ.', ['localbird-pair','doctor-tue','jetskifl-tue']],
  charterskis:['Charters with skis','Can a crewed boat include the ride?','Published four-hour boat prices. Bahia Mar lists equipment, Hollywood’s Prestige includes a ski, and the Azimut charges extra. No holiday, infant or operator clearance. Deposits are separate.', ['astondoa-bahia','prestige-hollywood','azimut-four']],
  charter: ['Nearby marinas','Boat boarding with possible jet skis','Crewed boat listings. Ski use, launch site, holiday pricing and baby arrangements remain unresolved. No independent rental verified at these docks.', ['galeon-bahia','ferretti-pier','intermarine-bahia']],
  park: ['State park bikes','One-hour outing inside Birch','Dec 30 at 10:30 am. Government photo ID held. Entry and bus add $6 per adult. The shared loop can close for flooding.', ['birch-cruisers','birch-tandem','birch-four']],
  access: ['Walking','Start with the free routes','Choose Holiday Drive for public sand, the park for facilities or the Pier 66 lobby for coffee. Costs here cover transport on foot only. Budget separately for food or tickets.', ['holiday-walk','beach-park-walk','pier66-walk']],
  trike: ['Trikes','Verify the motor and the frame','A three-wheel frame can help with cargo. The local electric models remain unresolved. The Hollywood pedal trike requires a separate trip.', ['big-cat-trike','cloud-trike','shack-trike']],
  ride: ['Car seats','Reserve the exact seat','Ask for the correct rear-facing seat and a compatible vehicle before relying on a ride. A generic large car category cannot establish seat availability.', ['art-family','kidmoto','ilimo']],
  local: ['Local services','Check the pickup zone first','A zero fare helps only if both pins are served. Check the last return, accessibility and any car-seat requirement. Keep a metered ride as backup.', ['laudergo-beach','circuit','rideyellow-meter']],
  pedal: ['Pedal bikes','Two pedal bikes · 6 rental days','Six full days can span seven calendar dates. Pickup, delivery and fees differ.', ['bike-dude-pair','easy-pedal-six','sun-fun-six']],
  electric: ['E-bikes','Two e-bikes · different rental windows','Earlier EzeBike quote ends Jan 1 at 5 pm, after departure. Easy lists six rental days without specific times.', ['ezebike-pair','easy-electric-six']],
  assist:['Pedal assist','Two adults for four hours','EzeBike’s Tuesday price comes from a dated form. Eden lists throttle-free bikes at published rates with conflicting coverage. Big Cat is a shop pickup. None gives a confirmed home handoff.', ['ezebike-tuesday','eden-trial','big-cat-trial']],
  trial: ['Short rides','Try four hours before a week','Dec 29, 10 am–2 pm at EzeBike. Choose one bundle for four. Delivery advertised, model and IDs unresolved. Big Cat accepts passports for shop pickup and return. Its rate has no date guarantee.', ['ezebike-tuesday','ezebike-tuesday-four','big-cat-trial']],
  delivery: ['Delivered bikes','Two cruisers or a short e-bike trial','Cruiser prices include minimum delivery only. The four-hour e-bike trial is a separate duration. All three need verified handoff and rider eligibility.', ['baby-borrow-weekdays','baby-borrow-week','ezebike-tuesday']],
  manual:['Buy kick scooters','One or two manual scooters to buy','Razor is priced for one scooter. The other prices cover two. Local pickup unconfirmed. The smallest model is intended for younger riders. Adult fit and transport after checkout matter.',['sprite-pair','dicks-hex','razor-manual']],
  scooter: ['Kick scooters','Two storefronts, one restriction','Greetwell names WOW as the supplier. Treat the license requirement as applying to both unless the supplier confirms an exception. Consider a pedal bike instead.', ['wow-kick','greetwell-kick','cloud-kick']],
  mobilepair:['Archive · Two mobility aids','Two mobility scooters · one doorstep visit','Six billed days each. Jan 1 pickup at 8 am for Elite or 10 am for Sport. Request an early guarantee. Ask if both can try before paying. One $59 fee shown with quantity two. Confirm the final charges. Weekend cancellations are nonrefundable.',['cj-elite-pair','cj-sport-pair']],
  mobilesplit:['Archive · Separate deliveries','One Saturday, one Sunday at 8 am','Elite returns at 8 am Jan 1 for 6 + 5 billed days. Sport at 10 am for 6 + 6. Neither pickup is guaranteed. Two $59 charges assumed. Sunday time selectable only. Request written timing before paying.',['cj-elite-split','cj-sport-split']],
  mobilefit:['Scooter or wheelchair','Steering and fit for limited walking','For a scooter, check transfers, seated stability and safe steering with the handlebars. If uncertain, arrange a mobility assessment. The joystick chair has a different service fee.',['cj-mobility','cj-sport-week','cj-go-chair']],
  singlemobility:['Archive · One mobility scooter','Four-wheel aids for limited walking','CJ’s Elite turns more tightly. The Sport adds range for $22. Both include the $59 doorstep option. Weekend starts are nonrefundable once paid. Scootaround excludes delivery. Confirm timing and local charges. No dispatch yet.', ['cj-mobility','cj-sport-week','scootaround']],
  satbikes:['Weekend trials','Two riders at the shop or by delivery','Big Cat’s one-hour e-bikes suit a trial. Carvelle’s pedal bikes work for multiple days. EzeBike offered 5 pm Saturday at the earliest. $216 for two for 24 hours with delivery. No passport or road license requested. Wait for motor labels and host permission. No appointment.', ['big-cat-hour','carvelle-st-week','ezebike-day']],
  cloudpickup:['Archive · Cloud · 4 or 5','Seated #433 · Dec 26 delivery, 4–6 pm','Earlier carts included $21.99 in fees. Four through Dec 31 saved $100. Five cost $65 above four through Jan 1. Superseded by one booked for Dec 27–31.',['cloud-four-dec31','cloud-five-dec31','cloud-seated']],
  recscooter:['One-person scooters','Compare a standing electric pair with manual and seated options','Miami Beach pickup only for the standing pair. Cloud confirmed 1 seated scooter for Dec 27–31. Both times missing. Other types do not match the reference.', ['sobe-kick','cloud-manual','cloud-one-dec31']],
  mobility: ['Mobility','Both four-wheel aids booked · Dec 27–31','Direct MobiMed booking supersedes the calendar. $199 each plus $50 protection for the pair. Sun 11 am–noon to Thu 4–5 pm. Check fit and controls. Scootaround shows different durations before delivery.', ['mobimed-booked','scootaround-pair','scootaround-short']],
  sand: ['Beach access','Getting from pavement to sand','Verify transfer assistance, reservation rules and the return to the road. Keep ordinary mobility scooters off sand. Confirm any accessible vehicle accepts the specific device.', ['beach-chair','birch-chair','mobimed-beach']],
  bus: ['Groceries','Getting across the drawbridge','A taxi meter starts with a flag drop. Add distance, waiting and tip. For a heavy shop, price delivery before paying for two rides.', ['route-40','rideyellow-meter','instacart']],
  water: ['Water Taxi','Which ticket and which dock?','The older nine-adult checkout may reflect an evening pass. Check ticket type before paying. F5 access on foot does not guarantee boarding or space for a group.', ['taxi-day','taxi-evening','taxi-cart']],
  carts: ['Golf carts','Six seats with a licensed driver','Prime excludes state roads. Both approach roads are SR A1A. Check the other contracts, posted limits, parking, insurance and charge point. None takes all ten together.', ['latitude-cart-day','latitude-six','prime-sirius']],
  driver: ['With a driver','One group outing','ART offers a rear-facing toddler seat by request. Its $20 charge is per transfer for the seat only. The host Sprinter has an hourly rate. Confirm bags, restraint installation, minimums, fees and gratuity.', ['kidmoto-twelve','art-family','latitude-sprinter']],
  transfer: ['Transfers','Ten passengers and their luggage','FLL is a comparison scenario only. The residence tier deserves the first quote. Hotel pricing does not automatically extend to a private home.', ['florida-shuttle','fort-shuttle-ten','diamond-fll-vip']],
  van: ['Self-drive','All ten in one vehicle','Compare a 12-seat configuration with a 15-seat van. A seven-seat minivan needs a second vehicle. Check driver experience, exact liability coverage, restraints and parking clearance.', ['nation-week','tigertail-week','enterprise-twelve']]
}
// Only substitute matching, checked products. Other days retain explicitly dated examples.
export function comparisonFor(lane,date) {
  const base = lanes[lane]
  if(date==='2026-12-26' && lane==='jetski') return [base[0],'Saturday · one dated checkout',
    'Dec 26, 4:15 pm. Skip given check-in timing and rough exposed water. Choose Dec 27 for three alternatives.', ['jetskifl-sat']]
  if(date==='2026-12-27' && lane==='jetski') return [base[0],'Sunday · two skis for one hour',
    'Dec 27. GalleryONE is inland, $50.40 below Ocean Sky with a $600 hold. Blue Moon is guided, $18.76 above GalleryONE with no security hold. Check conditions. No stops verified.',
    ['jetskifl-sun','doctor-sun','blue-moon-sun']]
  if(date==='2026-12-27' && lane==='keepbikes')return [base[0],base[1],
    'Dec 27 at 8 am. Five days for a pair or one bundle of four. Sunday delivery and high tides need attention. The separate six-day pair option ends on New Year’s Day.',
    ['ezebike-sun-pair','ezebike-sun-four']]
  if(date==='2026-12-27' && lane==='trial') return [base[0],'Two e-bikes · four hours or a day',
    'EzeBike on Sunday 9 am–1 pm overlaps high tide. Verify class and motor labels on both bikes. Big Cat lists four hours and Carvelle one day. Both shop rates are undated.',
    ['ezebike-trial','big-cat-trial','carvelle-magnum']]
  if(date==='2026-12-27' && lane==='delivery') return [base[0],base[1],
    'Dec 27. EzeBike trial or longer Baby Borrow rental with Sunday fees still open. Read the property terms before planning delivery.',
    ['ezebike-trial','baby-borrow-week','house-delivery']]
  if(date==='2026-12-29' && lane==='ocean') return [base[0],'Atlantic options for two skis',
    'Dec 29. Pompano’s one-hour pair saves $11.30 over Ocean Sky but starts ~9.7 miles from home by air. Blue Moon is a guided two-hour tour. Security and ID terms differ.',
    ['doctor-tue','american-hour','blue-moon-tue']]
  if(date==='2026-12-28' && (lane==='trial'||lane==='delivery')){
    const [label,title,note,ids]=base
    return [label,title,note.replace('Dec 29','Dec 28'),ids.map(id=>id.replace('ezebike-tuesday','ezebike-monday'))]
  }
  if(date==='2026-12-29' && lane==='jetski') return [base[0],base[1],
    'Dec 29 · GalleryONE stays inland. Ocean Sky offers an Atlantic riding area. Blue Moon runs a guided tour.',
    ['jetskifl-tue','doctor-tue','blue-moon-tue']]
  if(date==='2026-12-29' && lane==='jetgroup') return [base[0],'Four adults on two or four skis',
    'Dec 29. Ocean Sky priced four at 9:30 am, before the contact hours. Its later forms capped at two. GalleryONE priced two or four skis at 11 am. On doubles, limit 350 lb combined and plan one driver per ski.',
    ['jetskifl-tue-double','doctor-tue-four','jetskifl-tue-four']]
  return base
}
// Keep the original boarding warning. Alternate combinations use the same published feed.
export function alternateBoarding(local,area) {
  const marina=area==='marina_village'
  if(!marina && area!=='beach_south' && area!=='holiday_beach') return null
  const main=local[area]
  const leg=marina?main.alternateOutbound:local.holiday_beach.outbound
  const back=marina?main.return:local.beach_south.return
  const combined={...main,stops:marina?main.stops:{...local.beach_south.stops,...local.holiday_beach.stops},
    outbound:leg,return:back}
  if(!leg || !back || [leg.from,leg.to,back.from,back.to].some(id=>combined.stops[id]?.wheelchairBoarding!==1)) return null
  return {...combined,note:marina?
    'Get off at #3620, about 340 m north of #1893 in a straight line. Use signed crossings to reach the marina side. Return from #3510.':
    'Get off at Holiday Drive #1892. Return from Harbor Drive #1894 on the west side. These stops are about 0.2 mi apart. Allow time for the extra distance and signal crossings.'}
}
export function boardingBarriers(feed){
  if(!feed)return []
  return ['outbound','return'].flatMap(leg=>[feed[leg].from,feed[leg].to]
    .filter(id=>feed.stops[id]?.wheelchairBoarding===2)
    .map(id=>leg+' #'+id+' '+feed.stops[id].name))
}

export function routeMode(profile,requested) {
  if (profile==='mobility') return 'ada'
  if (profile!=='pair') return 'walk'
  return ['bike','ebike','walk'].includes(requested) ? requested : 'bike'
}
export function chooseLane(p,profile,mode='bike') {
  if (profile==='group') return 'driver'
  if (profile==='stroller') return 'ride'
  if (profile==='mobility') return 'mobility'
  if (mode==='walk') return p.id==='publix'?'bus':p.cats.includes('taxi')?'water':'access'
  if (mode==='ebike') return 'trial'
  return ['beach_south','beach_park','holiday_beach','anchor_beach','bocean','marriott','sealevel'].includes(p.id)?'delivery':'pedal'
}
export function decision(p,profile,requested) {
  const mode=routeMode(profile,requested), cycling=['bike','ebike'].includes(mode)
  const grocery=p.id==='publix', taxi=p.cats.includes('taxi')
  const beach=['anchor_beach','holiday_beach','beach_south','beach_park'].includes(p.id)
  const west=p.corridor==='west', far=parseInt(p.walkTime,10)>18
  const options = {
    pair: !cycling ? [p.id==='anchor_beach'?'Sidewalk gaps before the gate':west?'Bridge climb and two approaches':'Pedestrian route',p.id==='anchor_beach'?'No continuous pedestrian route established.':p.crossing] :
      p.id==='anchor_beach' ? ['Shared roads to the public gate','This avoids riding on A1A but uses streets shared with cars and buses. Bike parking and the final 220 m on foot are separate issues.'] :
      ['beach_south','beach_park'].includes(p.id) ? ['Ride slowly and push at crossings','Only for confident adults in daylight on clear, permitted sidewalk sections. No continuous protection. About 9 minutes to the south rack and 8 back before signal waits, locking and walking farther into the park.'] :
      p.id==='holiday_beach' ? ['Use Beach Park for a bike trip','Holiday Drive has the shortest mapped public approach to sand, but no verified bike rack. Continue north to the south park entrance to look for the silver rack.'] :
      p.id==='bocean' ? ['Use the south park rack for coffee','The café is in the Clipper lobby on the ocean side. Its public access is less certain than Elate’s. The park rack is visible in older images, with no current capacity check.'] :
      ['marriott','sealevel'].includes(p.id) ? ['Push bikes on the resort approach','Holiday Drive lacks a verified secure bike destination. Restaurant entry does not guarantee watersports or beach access.'] :
      p.id==='pier66_dining' ? ['Coffee is open to visitors','Push via the Mayan islands and SE 23rd to avoid Haskins. Elate is in the cashless lobby. No confirmed bike parking.'] :
      grocery ? ['Avoid a loaded bike trip','The drawbridge barrier protects the walkway on the span. Both approaches, Cordova and the parking lot interrupt the ride. No protected door-to-door route or confirmed bike rack.'] :
      west ? ['The bridge barrier covers only the span','The bike lane is in traffic. Ramps and approaches interrupt the walkway. Avoid this as a first ride.'] :
      p.id==='speedway' ? ['Push to the convenience store','The south sidewalk avoids Haskins. You still cross at Mayan and negotiate turning lanes and an active forecourt. No verified rack.'] :
      p.id==='pier66_main' ? ['Push via the south sidewalk','Use the Mayan islands, then cross north at SE 23rd. No confirmed bike storage.'] :
      p.corridor==='sw' ? ['An uncertain link at Haskins','The rail on the small bridge is on the water side of the sidewalk. Road cyclists remain beside traffic. No secure bike parking verified.'] :
      p.id==='las_olas' ? ['The destination has a rack','The city lists a rack at Las Olas Oceanside Park. It does not verify a protected ride there. Push along the beachfront.'] :
      p.id==='marina_village' ? ['Stands visible in 2024','Three loops outside Mainland Bar. Unverified space today. Push on the west sidewalk, or use the Beach Park rack and cross at Bahia Mar Road on foot.'] :
      p.id==='wt6' ? ['Plan to push north','The west sidewalk faces traffic on the way out. Near Bahia Mar some road markings share space with cars. Bike parking is unverified.'] :
      ['Beyond the verified beach segment','The one-way split and shared sections change the ride. The map shows the destination corridor. It cannot establish a protected path past Beach Park.'],
    stroller: west || far ? ['Arrange a ride with a suitable seat','Check the actual restraint and folded stroller space. For shopping, delivery may cover the entire errand.'] :
      ['Use the sidewalk with the stroller','Check curb cuts and the crossing on the way back. Allow the longer stroller estimate. Have a restraint ready for any car pickup.'],
    mobility: grocery || west ? ['Prefer a confirmed accessible ride','Check loading, space for the exact device, and a return booking. For groceries, delivery avoids both bridge approaches.'] :
      ['Check the paved route first',beach ? 'Use paved surfaces only. Step-free access to sand is unverified. The city beach chair service is at Sebastian Street, a different destination. Confirm transfer and availability before leaving.' : 'Check continuous pavement, curb cuts, device width, battery for both legs and the entrance. Arrange an accessible pickup if any link fails.'],
    group: !west && !far ? ['Walk together if the route suits everyone','Use the slowest traveler’s pace. If the route does not work for all ten, reserve a suitably equipped chauffeured van for both directions.'] :
      ['Price one chauffeured van first','Verify room for all ten, the child restraint and gear. Compare the price of waiting with two pickups. A six-seat cart or seven-seat van would split the group.']
  }
  const [title,reason]=options[profile]
  const out=cycling ? p.cyclePath : profile==='mobility' ? p.adaDetail+' '+p.path : p.path
  let back={
    sw:'Return via the Seabreeze sidewalk. FDOT records a short shared section near Mayan Drive. Allow for turning traffic at the driveways.',
    north:'Shared markings near Bahia Mar give way to striped lanes near Harbor Drive going south. Use marked crossings. Dismount before restricted beachfront paths.',
    holiday:'Return on the south-side Holiday Drive sidewalk. Use the marked crossing at Seabreeze. Allow extra time from the resort interior.',
    west:'Use the correct bridge approach in each direction and allow for an opening. Cordova has no bike lane. Avoid a loaded bike return.'
  }[p.corridor]
  if (p.id==='holiday_beach') back='Retrace Holiday Drive to the signal. Cross Seabreeze back to the house side and head south on the sidewalk.'
  if(cycling) back=p.cycleBack
  else if(west) back='Retrace on the bridge sidewalk only if open and accessible. Allow for the incline, gates and ramps. Confirm a suitable pickup if either approach is blocked.'
  else if(p.corridor==='north') back='Return on the sidewalk using marked crossings and pedestrian signals to regain the house side. Check curb ramps at driveways.'
  else if(p.corridor==='sw') back='Return over the small canal bridge toward Mayan. The Haskins sidewalk connection is uncertain. Avoid entering traffic at any gap.'
  if(!cycling && ['pier66_main','pier66_dining'].includes(p.id)) back=p.cycleBack.replace('Push throughout. ','')
  if(!cycling && p.id==='speedway') back='Return east on the south sidewalk. Watch SE 25th and use all marked island links at Mayan to reach the house side.'
  if(profile==='group' && (west||far)) back='Arrange a second pickup or waiting time for all ten, with the correct child restraint and luggage space.'
  if(profile==='stroller' && (west||far)) back='Keep the rear-facing seat for the return. Verify the pickup location and room for the folded stroller.'
  if(profile==='mobility' && west) back='Book accessible pickup from a step-free entrance. Confirm loading and securement for this device in both directions.'
  if(p.corridor==='holiday' && p.id!=='anchor_beach' && !cycling) {
    const caution='The city shows planned sidewalk sections along Holiday. Continuity in either direction and step-free access are unverified.'
    return {out,mode,cycling,title:profile==='pair'?'Use the Holiday signal':'No continuous accessible approach verified',reason:caution,back:back+' Turn back at any break. Do not enter traffic.',beach,west,taxi,grocery}
  }
  if(p.id==='anchor_beach' && !cycling) return {out,mode,cycling,title:'No continuous accessible approach verified',reason:'Mayan and South Ocean Drive have sidewalk gaps. Use Beach Park for a paved entrance and facilities.',back:profile==='pair'?'From S Ocean Lane retrace Anchor west to S Ocean Drive, turn north, then west on Mayan. Cross using the islands. Sidewalk gaps remain.':'Avoid planning a return with limited mobility or a stroller. The same gaps affect Anchor, S Ocean Drive and Mayan.',beach,west,taxi,grocery}
  if (!cycling && p.corridor==='north') back+=' On the house side of Parkway, check the crossing and signal again before proceeding.'
  if (p.id==='pelican_wt5' && !cycling) {
    return {out,mode,cycling,title:'Haskins and the marina approach are uncertain',
      reason:'The restaurant accepts walk-ins. A continuous accessible route to the marina is unverified. Fold and stow strollers aboard. F5 cannot board motorized or non-folding wheelchairs. Scooter access is unresolved.',
      back:'The same access gaps apply on return. From the Pier entrance, cross south at SE 23rd and use the south sidewalk to the Mayan islands. Avoid the uncertain Haskins link. If using F5, check the final sailing and allow for boarding.',beach,west,taxi,grocery}
  }
  if (taxi && !cycling) back+=' Check the final sailing in your direction. Motorized or non-folding wheelchairs use an F4 return loop by approval. Ask separately about scooters.'
  return {title,reason,out,back,beach,west,taxi,grocery,cycling,mode}
}
export function doubleTime(text) {
  // Summarize a symmetric moving-time estimate only. Mixed routes cannot safely be doubled.
  const match = text.match(/^~?(\d+)(?:–(\d+))?\s*(?:min|m)(?: w\/ stroller)?$/)
  return match ? (match[1]*2)+(match[2] ? '–'+match[2]*2 : '')+' min' : 'Check return'
}
// Matched within the same BCT40 trip_id, GTFS S20261122_E20270130_TS20261110201158.
// 2498 and 1897 are estimates. Four runs divert via Ocean Drive, so no fixed offset works.
const viaPier = {
  weekday: {"06:29":"06:31","06:59":"07:01","07:29":"07:31","08:04":"08:06","08:33":"08:35","09:03":"09:05","09:31":"09:34","10:01":"10:04","10:23":"10:26","10:53":"10:56","11:30":"11:33","12:00":"12:03","12:29":"12:32","13:00":"13:03","13:37":"13:39","14:04":"14:06","14:35":"14:37","15:07":"15:09","15:33":"15:42","16:06":"16:08","16:27":"16:35","16:56":"16:59","17:17":"17:20","17:39":"17:42","18:11":"18:14","18:47":"18:50","19:17":"19:20","19:37":"19:39","20:01":"20:03","20:21":"20:23","20:41":"20:43","21:06":"21:08","21:37":"21:39","22:00":"22:02","22:33":"22:35"},
  saturday: {"06:03":"06:05","06:33":"06:35","07:03":"07:05","07:32":"07:34","08:03":"08:05","08:34":"08:36","09:03":"09:05","09:35":"09:37","10:07":"10:09","10:36":"10:38","11:08":"11:11","11:37":"11:39","12:03":"12:05","12:33":"12:35","13:03":"13:05","13:33":"13:35","14:03":"14:06","14:33":"14:36","15:03":"15:06","15:34":"15:37","16:02":"16:11","16:32":"16:35","17:00":"17:09","17:28":"17:31","17:56":"17:59","18:25":"18:28","18:50":"18:53","19:28":"19:31","20:12":"20:15","20:42":"20:45","21:18":"21:20","21:57":"21:59"},
  sunday: {"08:15":"08:17","08:55":"08:57","09:35":"09:37","10:15":"10:17","10:55":"10:57","11:36":"11:39","12:16":"12:19","12:57":"12:59","13:36":"13:39","14:16":"14:19","14:56":"14:59","15:37":"15:40","16:21":"16:23","17:02":"17:04","17:43":"17:45","18:25":"18:28","19:06":"19:08","19:41":"19:44"}
}
export function alternateStop(feed, result) {
  if (!result) return null
  const boarding=feed.outbound.from==='2498'
  if (boarding && feed.outbound.to==='1897') return null
  if (!boarding && feed.return.to!=='2498') return null
  const base=boarding ? result.first?.depart : result.back?.arrive
  const time=viaPier[result.service]?.[base]
  return time?{time,boarding}:null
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
  // Compare only two solo skis for the same date, duration and fee basis.
  if(key!=='jetski') return ''
  const [base,rival]=list
  if(![['jetskifl-tue','doctor-tue'],['jetskifl-pair','doctor-ocean']].some(([a,b])=>base?.id===a && rival?.id===b)) return ''
  if([base,rival].some(r=>!r?.price || r.price.minimum || r.price.max || r.checks?.[0]?.kind!=='checkout' || ['blocked','lead'].includes(r.status)))return ''
  const diff=Math.round((base.price.amount-rival.price.amount)*100)/100
  return diff>0 ? 'At checkout, two skis for one hour cost '+money(diff)+' less at Ocean Sky than at GalleryONE. Security deposits are extra.' : ''
}
export const fmt = t => (Number(t.slice(0,2))%12||12)+t.slice(2)+(Number(t.slice(0,2))>=12?' pm':' am')

export function perOuting(offer,n){
  if (!Number.isInteger(n)||n<1||n>6||!offer?.price||offer.price.minimum||offer.price.max!=null||offer.status==='blocked'||offer.status==='conflict') return null
  return Math.round(offer.price.amount*100/n)/100
}
