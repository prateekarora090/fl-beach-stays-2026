// Editorial assessments of the exact layouts in this photo guide. Photo numbers refer
// to local source identifiers, never to the position of a slide on the screen.
export const axes = ['Beach','Together','Eating out','Price','Quality','Baby','Work']
export const weights = [25,25,20,10,10,5,5]
export const stays = [
  {
    id:'bw6', name:'The Broadwalk House', town:'Hollywood Beach', tag:'Near Miami', rooms:'6 bedrooms · 4 baths', units:1,
    extraQuote:{channel:'Vrbo',usd_total:25001,checked_local_date:'2026-12-12',url:'https://www.vrbo.com/3003845',note:'Dec 26 – Jan 1. Fees included, tax unverified. Two ads appear to show this same home.'},
    price:26203.12, kind:'Airbnb checkout', date:'Dec 26 – Jan 1', review:'4.71 / 5 · 56 Airbnb reviews',
    sand:'2 min to sand', walk:'118 m via North Surf Road. Cross a residential lane and the Broadwalk. The house sits behind the oceanfront row.',
    meal:'Taco Beach Shack', coffee:'El Aleph Coffee Haus', table:'Seven at the table. Two living areas, a kitchen island and a game room give everyone space.',
    beds:'Two kings, three queen rooms (one with two queens), plus a double and single in room six. Nobody needs the sofa.',
    baby:'Check the pool barrier and stair gates. A nap upstairs leaves the living rooms free.',
    work:'Six bedrooms and two sitting areas give calls some privacy. Check upload speed and desks.',
    note:'The easiest way to keep everyone near Miami. People can leave for the sand, coffee or a walk along the Broadwalk without arranging rides.',
    catch:'$1,203 over target for New Year’s. Arrive Dec 25 and leave Dec 31 for $25,045, missing New Year’s Eve.',
    risk:'Separate $500 security deposit. A September guest reported leaks and appliance issues. Ask what was fixed and how much late-night noise reaches the bedrooms.',
    scores:[9,9.5,9,5,7,5,8], hero:[0,2,1], compare:[20,3,6,11,17],
    links:[['Floor area','https://www.realtor.com/rentals/details/320-Polk-St_Hollywood_FL_33019_M61218-17224'],['Vrbo cross-listing','https://www.vrbo.com/3003845']]
  },
  {
    id:'villa-del-sol', folder:'villa', name:'Villa Del Sol', town:'Anna Maria', tag:'Gulf getaway', drive:'~4½ h', rooms:'5 bedrooms · 4½ baths', units:1,
    warning:'Behind Sandbar parking lot (not direct on sand)',
    banner:'Heads up — not directly on the sand: Sits two houses back directly behind The Sandbar Restaurant’s busy parking lot (the front balcony overlooks the parking lot, not the dunes), though it’s a flat ~1-minute walk to the beach. Also ~4½ hours from Miami; confirm SkyRun’s written refund terms and 10-guest occupancy.',
    price:13606.08, kind:'SkyRun quote', date:'Dec 26 – Jan 1', review:'Manager listing · review count unverified',
    sand:'1 min to sand',walk:'Two houses back from the Gulf, directly behind The Sandbar Restaurant’s parking lot (front balcony overlooks the lot). The manager’s aerial shows the main road behind the house. Verify the stroller route past the parking area.',
    meal:'The Sandbar Restaurant',coffee:"Ginny’s & Jane E’s",table:'Balcony off the open living room. The dining table looks small for nine, with four more places at the island.',
    beds:'Four king rooms. The ninth adult gets the fifth room with a queen lower bunk. Three private baths, one shared full bath. Check the bunk weight limit.',
    baby:'Elevator for the stroller. Check the swim spa cover, stair gates and travel crib location.',
    work:'Five private rooms and a reading nook, though nobody gets a spare office. Confirm Wi-Fi speed.',
    note:'My pick if the beach is the trip. Four king rooms, breakfast down the street and a short path to the Gulf save $12,597 against Hollywood.',
    catch:'Not directly on the sand — sits two houses back directly behind The Sandbar Restaurant’s parking lot (balcony overlooks the lot, not the dunes). Roughly 4½ hours each way to Miami; SkyRun wants full payment now and refund terms need written confirmation.',
    risk:'The manager priced nine adults and one child without asking age. Airbnb’s checkout with an infant cost $2,497.77 more and showed a 24-hour refund window.',
    scores:[9,9,8.5,10,7.5,6,7], hero:[2,1,6], compare:[71,1,57,21,66],
    links:[['Manager FAQ','https://skyrun.com/anna-maria-island/'],['Alternate floor plan details','https://homes-and-villas.marriott.com/en/properties/40742354-anna-maria-villa-del-sol'],['Breakfast','https://www.ginnysandjanees.com/contact-us'],['Sandbar','https://www.sandbardining.com/'],['Drive to Miami','https://www.rome2rio.com/s/Anna-Maria-Island/Miami']]
  },
  {
    id:'southern-exposure', folder:'sou', name:'Southern Exposure', town:'Siesta Key', tag:'Gulf getaway', drive:'~4 h', rooms:'5–6 bedrooms · 4 baths', units:1,
    price:18413.35, kind:'Airbnb checkout', date:'Dec 27 – Jan 2', review:'4.94 / 5 · 36 Airbnb reviews',
    sand:'2 min to sand',walk:'The host puts it two homes back. Vrbo estimates 0.2 km or two minutes to Siesta Key Beach and five minutes to Village restaurants. The exact route to the sand is unverified. Ask which access has the best stroller path.',
    meal:'The Hub Baja Grill', coffee:'Bean Coffeehouse',table:'One open lounge with a dining table beside it, three counter stools and a separate patio table. Verify seats for nine together.',
    beds:'Three kings, one queen, a room with two full beds and a bunk room in the Airbnb tour. Vrbo lists five bedrooms. Verify the sixth door.',
    baby:'Steps run down toward the water. A yard fence alone leaves the pool accessible. Ask about a separate barrier.',
    work:'Potential spare bedroom for calls. Confirm the room count, Wi-Fi speed and desks.',
    note:'A real bed for the ninth adult and an easy walk into Siesta Key Village. The strongest set of guest reviews among the three Gulf homes.',
    catch:'Shift both dates a day later. The original six nights were unavailable. The two listings disagree about the sixth room.',
    risk:'Full payment up front. Verify the private pool barrier and access to the upstairs rooms before deciding.',
    scores:[8.5,9,8.5,9,9,4.5,7.5], hero:[13,0,44], compare:[13,1,36,34,3],
    links:[['Vrbo','https://www.vrbo.com/5083430'],['Village breakfast','https://sungardencafe.com/'],['Drive to Miami','https://www.rome2rio.com/s/Siesta-Key/Miami']]
  },
  {
    id:'summer-house', folder:'sum', name:'Summer House', town:'Siesta Key', tag:'Gulf getaway', drive:'~4 h', rooms:'6 bedrooms · 6 baths', units:1,
    price:23682.60, kind:'Airbnb checkout', date:'Dec 26 – Jan 1', review:'4.84 / 5 · 25 Airbnb reviews',
    sand:'2–12 min to sand',walk:'Host estimates two minutes to beach and Village. The alternate listing estimates five minutes to sand and up to ten to some restaurants. The Vrbo search card shows 12 minutes to the beach. Verify the public entrance before relying on the shorter walk.',
    meal:'The Hub Baja Grill',coffee:'Bean Coffeehouse',table:'Open kitchen, a long dining table with a bench, and a porch with its own lounge. Check chair count.',
    beds:'Four king rooms plus two full-over-full bunk rooms. All six have a private bath. Confirm adult use of a lower bunk.',
    baby:'One level makes naps simpler. Pool, slide and spa sit close to the living area. Check door alarms and pool separation.',
    work:'One spare room under the four-couple plan, plus a covered lounge. Verify internet speed and a desk.',
    note:'The most privacy under one roof. Six en suites and a ground-level layout make it easy to disappear for a nap or a call.',
    catch:'It costs $10,077 more than Villa Del Sol. The dining options are farther on foot and the ninth adult still gets a bunk.',
    risk:'Full payment up front. Before booking, verify the pool barrier and where a crib fits.',
    scores:[6,9.5,7.5,7,8.5,6,8],hero:[4,2,22],compare:[null,2,22,37,0],
    links:[['Alternate listing','https://www.bookabach.co.nz/holiday-accommodation/p5231174vb'],['Village breakfast','https://sungardencafe.com/'],['Drive to Miami','https://www.rome2rio.com/s/Siesta-Key/Miami']]
  },
  {
    id:'lyfe4111',name:'Lyfe Residences',town:'Hollywood Beach',tag:'On the beach',rooms:'2 + 2 bedrooms · 4 baths',units:2,
    price:10345,priorQuote:{channel:'Ocean Miami',checked_local_date:'2026-12-13',nights:6},kind:'Prior card estimate',date:'Dec 26 – Jan 1',review:'8.4 / 10 · building rating in original guide',
    sand:'Direct beach',walk:'Oceanfront tower. Elevators down to the beach level, no public road to cross. Check beach chair inclusions and elevator waits.',
    meal:'Terrazas at Hyde',coffee:'Patagonia Nahuen',table:'Two furnished kitchens. Ask whether one living room can seat nine. Tower photos illustrate the property, specific apartments can differ.',
    beds:'Units 3611 and 3711 are one floor apart. Four bedrooms total. Confirm bed types, the ninth adult’s bed and the infant allowance.',
    baby:'Elevator and direct beach access. Confirm balcony locks, crib and west pool maintenance.',
    work:'Two living rooms, with the option of keeping one quiet during calls.',
    note:'The closest match to the original W idea with a better beach route. Two kitchens, one floor apart, right on the sand.',
    catch:'Dining is thinner than on the Broadwalk. Confirm both units, mandatory resort fees and the ninth adult’s bed together.',
    risk:'An earlier Ocean Miami card estimate. Recheck cancellation terms and all charges in writing. The prior guide reports the west pool closed for maintenance.',
    scores:[10,6,6,9,7,6.5,7],hero:[0,1,6],compare:[0,1,2,4,6],
    links:[['Ocean Miami 3611','https://www.oceanmiami.com/site/stays/hbr-3611?in=2026-12-26&out=2027-01-01&guests=5'],['Ocean Miami 3711','https://www.oceanmiami.com/site/stays/hbr-3711?in=2026-12-26&out=2027-01-01&guests=5']]
  },
  {
    id:'roami250',folder:'roami',name:'Roami at 250 Collins',town:'South of Fifth',tag:'Best dining range',rooms:'3 + 2 bedrooms · 4 baths',units:2,
    price:9440,kind:'Vrbo · tax unverified',date:'Dec 26 – Jan 1', review:'3BR 8.6 / 10 · 4 Vrbo reviews. 2BR unrated',
    sand:'~4 min to sand',walk:'About a block from the beach. Walk east across Ocean Drive to the public beach approach. Allow extra time for stairs.',
    meal:'The Local House',coffee:'Pura Vida',table:'A kitchen in each apartment. Use the three-bedroom as a base and verify how many seats it has.',
    beds:'One king and two queens in the larger unit, two queens in the other. Five closed rooms. Confirm the two rates refer to these layouts.',
    baby:'No elevator. Ask how many flights with the stroller and if ground floor units are possible.',
    work:'The larger unit shows a desk. Both list internet. The second kitchen and separate bedrooms help during calls.',
    note:'Best choice for people who want to wander out for breakfast and dinner on their own. Five bedrooms keep a living room free.',
    catch:'No elevator. Separate reservations, unknown floors and a partial refund only before Dec 19.',
    risk:'Each unit lists a $250 hold or $40 waiver. Ask about the stoves and cooling after one poor review. Check both bookings together, tax and placement.',
    scores:[7,7.5,10,9,6.5,4,8],hero:[0,1,5],compare:[1,0,50,45,5],
    links:[['Room size estimates','https://www.expedia.com/Miami-Hotels-Roami-At-250-Collins.h55307250.Hotel-Information'],['Three-bedroom details','https://www.vacasa.com/unit/1043106'],['Pura Vida','https://www.puravidamiami.com/locations/florida/southbeach']]
  },
  {
    id:'sole_pair',name:'Solé Miami',town:'Sunny Isles Beach',tag:'On the beach',rooms:'2 + 2 bedrooms · 4 baths',units:2,
    price:14484.34,kind:'Room rate estimate',date:'Dec 26 – Jan 1',review:'8.6 / 10 · hotel rating in original guide',
    sand:'Direct beach',walk:'Straight from the tower to the sand. The price is for city views. Many independent dining options require crossing busy Collins Avenue.',
    meal:'BALEENkitchen',coffee:'Wolsen Caffè',table:'Two kitchens, with breakfast downstairs. Ask if one living area can seat the whole family.',
    beds:'Four king rooms across two City View suites. The ninth adult uses a sleeper sofa, taking one living room out of use at night.',
    baby:'Direct beach access with elevator. Check crib availability and balcony locks.',
    work:'A lounge doubles as a bedroom and the suites could be far apart.',
    note:'Four king rooms and direct beach access with breakfast in the building. A simple beach day for everyone.',
    catch:'The ninth adult needs a sofa bed. The estimate doubles a nonrefundable rate and the suites could be on different floors.',
    risk:'Confirm placement, combined price, mandatory fees and the nonrefundable terms before paying.',
    scores:[10,5.5,7.5,8.5,7.5,6.5,6],hero:[3,1,2],compare:[0,1,4,2,3],
    links:[['Suite types','https://www.solemiami.com/sunny-isles-beach-suites/'],['Breakfast','https://www.solemiami.com/baleen-kitchen/']]
  }
]

// Reference layouts never enter the ready-to-price shortlist.
stays.push(
  {
    id:'w',compareIds:['lyfe4111','alexander'],name:'W Residences',town:'Fort Lauderdale',tag:'Original pair',rooms:'2 + 2 bedrooms · 4 baths',units:2,status:'Unavailable',
    price:14859.50,kind:'Old quote only',date:'Dec 26 – Jan 1',review:'4.91 / 5 for 602 · 4.89 for 709',
    sand:'~3 min to sand',walk:'About 239 m via a crossing on busy A1A. The beach looks closer from the balcony than the route on foot.',
    meal:'El Vez',coffee:'Village Café',table:'Two kitchens on different floors. Both living rooms can work as a gathering space until the sofa bed opens.',
    beds:'Four king rooms total. The ninth adult sleeps on a sofa in either 602 or 709.',
    baby:'A1A crossing and elevators between rooms. Verify cribs and balcony locks.',
    work:'A living room in each unit but one doubles as a bedroom.',
    note:'The original pair is useful for comparison. Both calendars blocked Dec 27–29. All five date choices overlap those nights.',
    catch:'A different private pair could open up. Three one-bedroom suites would lose a bedroom and split the group.',
    risk:'Ten Vrbo searches around the W found no confirmed two-bedroom pair. The historical total is for 709 and 602 only. Other owners and hotel inventory have different fees and pool rights.',
    scores:[6,5.5,8,8.5,9,5,6.5],hero:[1,0,18],compare:[22,0,4,5,18],
    links:[['709','https://www.airbnb.com/rooms/1028960941347114422'],['602','https://www.airbnb.com/rooms/1028960740715792846']]
  },
  {
    id:'vrbo1939329',name:'Galt Mile Paradise',town:'Fort Lauderdale',tag:'Investigate',rooms:'3–5 bedrooms · 3 baths',units:1,status:'Unverified',
    price:6056,kind:'Vrbo · tax unverified',date:'Dec 26 – Jan 1',review:'No reviews in the original check',
    sand:'~2 min to sand',walk:'Vrbo suggests a two-minute beach walk. Confirm the exact public entrance, street crossing and stroller route.',
    meal:'Greek Islands Taverna',coffee:"Pan’e Dolci bakery",table:'Living area, dining table and full kitchen in the photos. Confirm they belong to this exact rental.',
    beds:'Headline advertises five bedrooms but details identify only three. The description mentions two bunk rooms. Verify every room before relying on the layout.',
    baby:'Crib, stairs and water barriers need confirmation.',
    work:'Private call space depends on the real bedroom count.',
    note:'A strikingly low price and a seemingly excellent beach route. The missing bedroom detail and lack of review history keep it off the shortlist.',
    catch:'Check the bedroom plan, listing history, total and cancellation policy before considering payment.',
    risk:'The displayed price may exclude tax. No checkout verified. Keep communications and payment on the booking platform.',
    scores:[7,5,6.5,9,2,4,5],hero:[0,3,1],compare:[1,3,4,6,2],
    links:[['Vrbo 1939329','https://www.vrbo.com/1939329?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1']]
  }
)
stays.push({
  id:'alexander',folder:'alexander',name:'The Alexander',town:'Mid-Beach',tag:'On the beach',rooms:'2 + 2 bedrooms · 4 baths',units:2,
  price:14052,kind:'High estimate · pre-tax',date:'Dec 26 – Jan 1',review:'1415 has 1 review, 1515 has 3. Both 10/10.',
  sand:'Direct beach',walk:'Beach access through the resort. The hotel lists a coffee shop and Silan on site. Vrbo also names Wok Town Express, Bleu Barbecue and Louie’s within three minutes. Verify holiday hours and public access.',
  meal:'Silan',coffee:'Hotel coffee shop',table:'Two kitchens and two dining areas, with balcony seating. Verify how many people can sit in 1515.',
  beds:'1415 for four adults has one king and one queen plus a sofa bed. 1515 for five adults and the infant has a pair of queens and a pair of full beds. The ninth adult shares a room or uses a sofa.',
  baby:'Elevators and direct beach access help between naps. Check balcony latches and whether a crib can be added to 1515.',
  work:'Wi-Fi listed in both units. Keep one living room for calls and check for desks.',
  note:'A direct-beach alternative to the W. Both apartments have kitchens, balconies and two beach chairs each. The surrounding blocks have fewer independent cafés than South of Fifth.',
  catch:'Both Vrbo rates were nonrefundable. Exact floors and the walk between 1415 and 1515 need confirmation.',
  risk:'$13,476 displayed plus $528–576 in projected resort fees over six days. Unit 1515 lists both $40 and $48 a day. That gives $14,004–$14,052 before tax. Allow $250 refundable hold per unit and extra for parking.',
  scores:[10,6,6,8,7,6.5,7],hero:[3,0,48],compare:[52,42,10,51,2],
  links:[['1415 area','https://www.thecondoroom.com/miami/mid-beach/the-alexander/unit-1415/'],['1515 area','https://www.realtor.com/realestateandhomes-detail/5225-Collins-Ave-Apt-1515_Miami-Beach_FL_33140_M67173-02314'],['Hotel amenities','https://www.alexanderhotel.com/'],['Silan','https://www.alexanderhotel.com/silan']]
})

// This home can take the full family on its own. The separate second address
// from the original pass is retained as an unselected research alternative.
stays.splice(2,0,{
  id:'surfside-house',compareIds:['bw6','bungalow'],folder:'surf',name:'Surf Side Beach House',town:'Hollywood Beach',tag:'New · one home',rooms:'3 bedrooms · 3 baths',units:1,
  price:7295.96,kind:'Vrbo checkout',date:'Dec 27 – Jan 2',review:'10 / 10 · 15 Vrbo reviews',
  sand:'1 min to sand',walk:'The white pin marks the house behind the beachfront row. Vrbo puts both sand and the Broadwalk a minute away, Nick’s two minutes away and Margaritaville Coffee four. Charnow Park is close by. The map starts at an approximate pin near Broadwalk Restaurant. Verify the entrance and stroller route.',
  meal:'Broadwalk Restaurant',coffee:'Margaritaville Coffee',table:'One kitchen, living room and outdoor dining patio. Confirm whether the group can eat at one table. More crowded than the six-bedroom house.',
  beds:'Two king rooms and a third room with two queens. Four couples would fill those beds, with two couples sharing one bedroom. Adult nine needs the queen sofa bed. Check crib space.',
  baby:'Short walks make naps practical. Ask about steps, the crib and door latches before relying on an easy stroller route.',
  work:'A desk is visible in one bedroom. With three full rooms and the sofa in use, quiet calls will need planning.',
  note:'One house for all ten and a short walk to breakfast and the sand. The Dec 27 arrival keeps New Year’s Eve. This is the value choice if the whole family is comfortable sharing bedrooms.',
  catch:'Three bedrooms for nine adults. Two couples share the two-queen room, and another adult sleeps on the sofa.',
  risk:'Choose a $3,000 refundable deposit ($10,295.96 including the deposit) or $89 damage protection ($7,384.96 total). Vrbo showed a full refund before Dec 13 and a partial refund before Dec 20. Check the current deadline.',
  scores:[9,6.5,9.5,10,8.5,6,4.5],hero:[34,3,2],compare:[34,3,1,4,2],
  links:[['Property details and size','https://www.travelocity.com/Fort-Lauderdale-Hotels-Sea-Suite.h114943434.Hotel-Information']]
})

stays.splice(3,0,{
  id:'bungalow',compareIds:['bw6','surfside-house'],folder:'bungalow',name:'Beachside Bungalow',town:'South Siesta Key',tag:'New · connected',drive:'~4 h',rooms:'4 bedrooms · 2 baths',units:2,joined:true,
  price:17410.87,kind:'Vrbo checkout · 7 nights',date:'Dec 26 – Jan 2',review:'Review history for the full duplex is limited',
  sand:'3 min to sand',walk:'Vrbo gives three minutes to Crescent Beach and 14 to Siesta Key Beach. Toasted Mango Cafe and Miguel’s are listed at one minute, Anna’s Deli at two and Captain Curt’s at three. Allow a few extra minutes from the approximate map pin.',
  meal:'Captain Curt’s',coffee:'Toasted Mango Cafe',table:'Two kitchens and two living rooms. The shared yard has outdoor dining, grills and shaded seating. Confirm whether ten people can eat together indoors.',
  beds:'Each half has a king room and a queen room. Four couples get private rooms. The ninth adult gets a sleeper sofa. The listing calls it a double in the bed grid and a queen in the description. Confirm mattress size.',
  baby:'Two private hot tubs near the doors plus a community pool. Verify covers, locks and crib placement. Check the sidewalk and stroller access to Crescent Beach.',
  work:'One lounge can stay available for work while the family uses the other. Wi-Fi is listed. Check desks and upload speed.',
  note:'One booking reserves the entire duplex. The host explicitly says the two sides can open into each other. That gives everyone two kitchens, two lounges and a common yard near breakfast and the beach.',
  catch:'Seven nights, nonrefundable. Two bathrooms for nine adults and a sleeper sofa for the ninth adult. Confirm the connecting doors will be unlocked.',
  risk:'Vrbo showed $16,800.60 less a $1,260 discount, plus $1,870.27 tax. Nonrefundable. The full duplex is the relevant listing. Individual Sea Turtle or Crabby Bungalow bookings only cover one side.',
  scores:[8,8,9,9,7,5,7.5],hero:[0,3,10],compare:[10,3,20,2,47],
  links:[['Manager · full duplex','https://www.thecottagesonthekey.com/vacation-rentals/rental/beachside-bungalow-1136/'],['Area estimate','https://www.realtor.com/realestateandhomes-detail/1136-Seaside-Dr_Sarasota_FL_34242_M56225-43473'],['Drive to Miami','https://www.rome2rio.com/s/Siesta-Key/Miami']]
})

// The shorter quote is an approved candidate. Keep it out of six-night pricing.
stays.push({
  id:'happy-ours',folder:'happy-ours',name:'Happy Ours',town:'Anna Maria',tag:'Gulf front',drive:'~4½ h',rooms:'5 bedrooms · 3 baths',units:1,
  restriction:'5 nights only',warning:'2 bunk rooms (4th couple on bunks)',compareWith:'villa-del-sol',photoCredit:'Once Upon a Beach',
  banner:'Big caveats — No New Year’s Eve & two bunk rooms: Checkout is Dec 31 (5 nights only, before New Year’s Eve), and two of the five bedrooms are bunk rooms (so the 4th couple sleeps in a bunk room; spiral stairs inside). Villa Del Sol gives us four king rooms, an elevator, and New Year’s Eve for $4,162 less.',
  price:17768.12,kind:'Direct quote · 5 nights',date:'Dec 26 – 31',review:'Manager listing · review count unverified',
  sand:'Direct beach',walk:'A private path leads over the dunes to the Gulf. There are steps along the way. Vrbo estimates three minutes to Harry’s Grill and five to Mademoiselle Paris bakery. The mapped walks below start at the manager’s approximate pin.',
  coffee:'Mademoiselle Paris',meal:'Harry’s Grill',
  table:'The kitchen and table for eight are upstairs beside sliding doors to the covered porch. Plan an extra seat for the ninth adult and check for a high chair.',
  beds:'One king and two queen rooms for three couples. The fourth couple would use a bunk room. The ninth adult could take a separate twin in the second bunk room. Verify adult weight limits and bed sizes before paying.',
  baby:'A spiral stair connects the two living rooms. Stairs are required, including on the beach path. Ask about child gates, railing gaps and crib placement.',
  work:'Two lounges give us space for calls and naps on separate floors. There’s a desk in the upstairs hall. Check Wi-Fi speed.',
  note:'The covered porch looks straight out onto the Gulf. Downstairs, a second lounge opens toward the beach path. The manager confirms the whole house is ours despite “Unit A” in the address.',
  catch:'No New Year’s Eve (5 nights only, checkout Dec 31) and two of the five bedrooms are bunk rooms (4th couple on bunks; spiral stairs inside). Villa Del Sol gives us four kings, an elevator and an extra night for $4,162 less.',
  risk:'The direct price was due in full. The manager advertises room for 12 and lists license VR22-000002. Confirm the current permitted occupancy for nine adults and the baby in writing.',
  scores:[10,8,8.5,6,7,5,7.5],hero:[41,0,2],compare:[41,24,11,20,39],
  links:[['Manager and photos','https://www.onceuponabeachami.com/rentals/happy-ours'],['Cancellation terms','https://www.onceuponabeachami.com/cancellation-policy-trip-insurance'],['City rental information','https://www.cityofannamaria.com/240/Vacation-Rental-Ordinances-Previous-Reso']]
})
