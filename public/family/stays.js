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

// Dec 13 statewide research. Each Vrbo pin is approximate. See data/vrbo-statewide.json.
const miramar={
  town:'Miramar Beach',region:'Gulf Coast · Florida Panhandle',drive:'~10¾ h',tag:'Gulf front',
  coffee:'Bad Ass Coffee of Hawaii',meal:'Pascalli Kitchen',
  travel:'Fly into Destin–Fort Walton Beach (VPS), about 32 minutes away before traffic. Late December daytime highs average about 62°F. Beach activity in winter is uncertain.',
}
const miramarLinks=[
  ['Coffee address','https://www.waltoncountyfltourism.com/press/the-definitive-guide-eating-south-walton/'],
  ['Pascalli Kitchen','https://www.pascallikitchen.com/contact'],
  ['Walton County rentals','https://www.mywaltonfl.gov/1524/FAQs'],
  ['VPS airport','https://www.rome2rio.com/s/Nearby-Airports/Miramar-Beach'],
  ['December weather','https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States'],
  ['Drive to Miami','https://www.rome2rio.com/s/Miramar-Beach/Miami']
]
const joes=['Pompano Joe’s','https://www.pompano-joes.com/locations']
const volusia={
  town:'Daytona Beach Shores',region:'Atlantic Coast · east-central Florida',drive:'~4 h 10 min',tag:'Atlantic front',
  travel:'Daytona Beach International (DAB) is the closest commercial airport. Daytona’s typical high at the end of December is about 69°F. Check current beach traffic zones and staffed lifeguard hours.',
}
const volusiaLinks=[
  ['Beach traffic','https://www.volusia.org/services/public-protection/beach-safety/beach-driving-and-parking.stml'],
  ['December weather · Daytona','https://plainclimate.com/city/daytona-beach-fl/december'],
  ['Daytona airport','https://www.visitflorida.com/beaches/faq/beaches-near-airports/']
]
const daytonaDrive=['Drive to Miami','https://www.travelmath.com/driving-time/from/Daytona%2BBeach%2BShores%2C%2BFL/to/Miami%2C%2BFL']
stays.push({
  ...miramar,id:'whale-rested',folder:'whale',name:'Whale Rested',units:1,rooms:'5 bedrooms · 4 baths',
  price:6101,kind:'Vrbo checkout',date:'Dec 27 – Jan 2',review:'9.8 / 10 · 28 Vrbo reviews',
  sand:'Direct beach',walk:'Wooden steps from the lower terrace to the sand. Allow for carrying the stroller. Coffee and Pascalli are across Scenic Gulf Drive. Check the crossing, sidewalk and holiday service before relying on that walk.',
  beds:'Four private king rooms across three floors. Adult nine could use a lower bunk in room five. The bed grid shows twin bunks while the manager describes two full and two queen mattresses. Confirm size and adult weight rating.',
  table:'The living room opens to a covered dining table above the beach. An indoor table and kitchen counter give the group room to spread out. Verify nine seats together and a high chair.',
  baby:'Elevator connects all three floors. A downstairs bedroom opens by the splash pool. Verify door alarms, pool barrier, stair gates, railing gaps and crib space.',
  work:'Four closed bedrooms above and below the gathering space, including two kings on the top floor. Check upload speed, desk space and noise with the balcony open.',
  note:'Sit at the covered table just outside the living room and watch the beach while someone stays inside for a nap. Four couples each get a king. The table is one level above the sand on a quieter stretch of coast.',
  catch:'Arrive one day later. The bunk sizes conflict and the splash pool is right by a bedroom. Confirm cancellation terms immediately. Seasonal chair service ends Nov 30.',
  risk:'Up to $500 for incidental damage. The stated capacity is 16. Verify permitted occupancy for ten. The cancellation banner and the detailed cutoff differ.',
  scores:[10,9,6,10,9,5,7],hero:[15,13,6],compare:[15,6,13,37,0],
  links:[['Bluewater Rentals','https://bwrentalsdestin.com/rentals/whale-rested-at-frangista-beach'],['Floor area · Expedia','https://www.expedia.com/Miramar-Beach-Hotels-Remodeled-BeachfrontFrangista-DelosHeated-Splash-PoolElevator-Arcade-Games.h89990192.Hotel-Information'],joes,...miramarLinks]
},{
  ...miramar,id:'stargazer',folder:'delos',name:'Stargazer',units:1,rooms:'5 bedrooms · 4 baths',
  price:8656.08,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.8 / 10 · 88 Vrbo reviews',
  sand:'Direct beach',walk:'Private lower deck with stairs down to the beach. Plan to carry the stroller. Pompano Joe’s is along the shore road. Verify the crossing of Scenic Gulf Drive for coffee and breakfast.',
  beds:'Two king bedrooms on the third floor and a queen on each of the other floors. The fifth room lists two doubles and two twins. Verify that adult nine can use a lower bunk.',
  table:'The lounge opens to a Gulf balcony with a small dining set for about four. Use the indoor dining area and counter for group meals. Ask for the chair count.',
  baby:'The lower bedroom opens onto an 8½ by 6 ft splash pool. Confirm latches, stair gates, crib clearance and elevator availability.',
  work:'With five bedrooms occupied, plan calls in a bedroom. Check desk availability and upload speed.',
  note:'The green arrow shows the exact home in the beachfront row. Go from the living room to a furnished balcony overlooking the water. The lower deck has its own pool and beach stairs.',
  catch:'Nonrefundable. Four private rooms for couples, but the outdoor table fits only a few people. This stretch has fewer cafés than Anna Maria.',
  risk:'The listing sleeps 12. Verify permitted occupancy, adult bunk rating and pool heating charges. The neighboring Whale Rested has a different bedroom plan.',
  scores:[10,9,6,10,9,5,7],hero:[1,5,21],compare:[1,21,5,12,0],
  links:[['Floor area · Expedia','https://www.expedia.com/Miramar-Beach-Hotels-NEW-Luxury-Home.h57994502.Hotel-Information'],joes,...miramarLinks]
},{
  ...volusia,id:'rendon-house',folder:'rendon',name:'Beach house by Frank Rendon Park',units:1,rooms:'4 bedrooms + gym · 3 baths',
  price:7368.75,primaryChannel:'Airbnb',photoCredit:'Vrbo',kind:'Airbnb request preview',date:'Dec 26 – Jan 1',review:'10 / 10 · 7 Vrbo reviews',
  sand:'Direct beach',walk:'Private walkover with steps across a narrow lawn. Vrbo’s beach landmark is three minutes away. Top of Daytona is about seven minutes away. The other two stops, Azure and the Marketplace, share one resort building. Its map footprint connects to the street network but the door location is uncertain. Check walk-in access, sidewalks and crossings.',
  meal:'Top of Daytona',coffee:'The Shores Marketplace',
  beds:'A king room and a queen room on the beach level. The street level has a queen room and a two-queen room. Four couples get doors. Adult nine can share the two-queen room or use a temporary queen EZ Bed in the gym. Check privacy and setup.',
  table:'Indoor dining beside the windows, two lounges and sofas on the patio. The outdoor kitchen closes September through January. The barbecue requires two weeks’ notice.',
  baby:'Check open stair rails, gates, patio latches, crib room and elevator access. Vehicles use this beach. Check the active driving lanes before setting up near the water.',
  work:'A second living room can stay quiet during naps. Confirm the gym can close for calls, plus Wi-Fi speed and desk space.',
  note:'The lounge opens almost at beach level. Sit on the outdoor sofas, look across a short lawn and see people on the sand. The walkover keeps the beach in view without a road or a shared pool deck in the way.',
  catch:'Request to book, nonrefundable on Vrbo ($11,981.50). Same house (Sea + Slate Estate) priced at $7,368.75 all-in on Airbnb ($4,613 cheaper, 24h free cancel + partial refund before Dec 19). Note locked firearm safe, SMART slider HVAC shutoff, 4-car limit, outdoor kitchen closed in winter, and cars on beach.',
  risk:'The listing advertises 16 guests. Get the occupancy limit and sleeping layout in writing. Airbnb shows 1K + 5Q across 5 bedrooms (including gym room); confirm no crib/highchair and verify AC settings.',
  scores:[10,8,5.5,9,7,4,7.5],hero:[0,31,14],compare:[0,14,22,29,13],
  links:[['Airbnb ($7,368.75 · saves $4,613)','https://www.airbnb.com/rooms/1339708075630437374?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Resort coffee','https://www.shoresresort.com/dining/marketplace/'],['Resort dining','https://www.shoresresort.com/dining/'],['Azure reservations','https://www.opentable.com/azure-daytona-beach-shores'],daytonaDrive,...volusiaLinks]
},{
  ...miramar,id:'little-house',folder:'little',name:'Little House on the Beach',units:1,rooms:'5 bedrooms · 4½ baths',
  price:4059.12,kind:'Vrbo checkout',date:'Dec 27 – Jan 2',review:'8.8 / 10 · 43 Vrbo reviews',
  sand:'Direct beach',walk:'Steps off the lower deck lead to a sandy dune path. The stroller may need carrying. Check the crossing of Scenic Gulf Drive to coffee and Pascalli Kitchen. Whale’s Tail is about nine minutes away.',
  beds:'Two kings, a queen and a double for four couples. Adult nine could use the twin or trundle in bedroom five. Confirm dimensions and weight limits.',
  table:'The sofa sits beside the slider to a four-seat outdoor table. Eat together inside using the table and counter. Verify room for a high chair.',
  baby:'Three levels. Check crib clearance, sliding-door locks, stair gates, rails and whether there is an elevator.',
  work:'The only main lounge sits next to the balcony. Check desks and Wi-Fi speed in the bedrooms for calls.',
  note:'Open the living room slider and step straight out to breakfast above the beach. A second, lower deck leads down toward the sand. The outdoor table is small and the beach lacks a busy promenade.',
  catch:'Arrive one day later. One couple gets a double and adult nine needs the twin or trundle. The cancellation penalty increases on Dec 13. December beach chairs cost extra if available.',
  risk:'Primary guest 25+. The listing displays 15 guests while the description says 13. Verify the legal limit and exact townhouse. The star rating is lower than the other two Miramar homes.',
  scores:[10,8,6,10,7,5,6],hero:[4,9,20],compare:[4,9,12,33,43],
  links:[['Whale’s Tail','https://www.seascape-resort.com/'],['RealJoy','https://www.realjoy.com/beach-rentals/little-house-on-the-beach'],['Floor area · Booking.com','https://www.booking.com/hotel/us/little-house-on-the-beach-by-realjoy-vacations.html'],...miramarLinks]
},{
  ...volusia,id:'flagler-patio',folder:'flagler',name:'Oceanfront Rental near Flagler Avenue',town:'New Smyrna Beach',drive:'~3 h 35 min',units:1,rooms:'3 bedrooms · 3 baths',
  price:7287.95,kind:'Vrbo request preview',date:'Dec 26 – Jan 2',review:'10 / 10 · 27 Vrbo reviews',
  sand:'Direct beach',walk:'Lawn and dunes between the patio and sand. Verify steps and stroller access. Coffee and fish are in range from the approximate pin. Vrbo estimates 12 minutes to Flagler Avenue Park, outside the count. Wake Up Cafe at 749 E 3rd is another breakfast possibility without an exact map pin.',
  meal:'Boston’s Fish House',coffee:'Lines and Vines Coffee',
  beds:'A king, a queen and a third room with a queen and twin. Couple four needs a double futon in the bonus room. Adult nine can take the twin if adult-rated or the living room futon. Verify the raised bed and bonus room door.',
  table:'The indoor dining room faces the Atlantic. A stone patio has its own table just outside. Verify group seating and high chair space.',
  baby:'Vehicles are visible on the beach. Ask about the dune route, crib placement, stairs, locks and the ladder in bedroom three. Exterior cameras are listed.',
  work:'Using both futons for sleep cuts into daytime workspace. Verify upload speed, a door on the bonus room and desk space.',
  note:'A patio table close to the living space, coffee and a seafood restaurant on foot. The low chairs sit behind dune grass. Standing up gives a clearer ocean view than sitting down.',
  catch:'Seven nights, nonrefundable, request to book. Just three bedrooms. One couple needs a futon and the busier Flagler Avenue area takes a longer walk.',
  risk:'Up to $1,500 damage liability. Capacity shows ten in one place and 11 in another. Confirm nine adults and a child are permitted.',
  scores:[9.5,6,5,10,9,5,5],hero:[8,27,22],compare:[8,2,3,51,22],
  links:[['Wake Up Cafe','https://wakeupcafensb.com/'],['Nearest airport · DAB','https://www.visitnsbfl.com/daytona-airport'],['Drive to Miami','https://www.travelmath.com/driving-time/from/New%2BSmyrna%2BBeach%2C%2BFL/to/Miami%2C%2BFL'],...volusiaLinks]
},{
  ...volusia,id:'ocean-vistas-502',folder:'vistas',name:'Ocean Vistas 502',units:1,rooms:'4 bedrooms · 3 baths',
  price:3430.50,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.8 / 10 · 49 Vrbo reviews',
  sand:'Direct beach',walk:'The condo building fronts the ocean. Allow for the elevator, common pool terrace and beach gate. Confirm steps and stroller access. Venn Bar serves breakfast at a hotel. Daytona Diner at Castaways is about seven minutes away. Verify outside guests can enter and check street crossings.',
  meal:'Venn Bar',coffee:'Daytona Diner',
  beds:'Two king rooms and a queen room for three couples. The fourth couple would have separate twins. The host lists four rollaways. Confirm an adult-size one for adult nine and which room can take it.',
  table:'Large indoor dining area and a furnished balcony with a table and grill. The 500 ft² balcony is separate from the interior figure.',
  baby:'Check elevator access, balcony locks and railing gaps, pool gates, beach driving and space for a crib alongside a rollaway.',
  work:'The large lounge gives everyone space. Confirm whether any bedroom has a desk and ask about upload speed.',
  note:'The private balcony has a table and a wide beach view. The building sits directly on the beach, but the upper-floor unit feels removed from people on the sand.',
  catch:'Nonrefundable. One couple gets twins and adult nine needs a rollaway. A shared pool deck separates the building from the sand. Two breakfast stops, both in resort buildings.',
  risk:'The host lists 12 guests and requires a primary guest aged 25+. Verify occupancy and the $100 cash fee for arrival from 8 pm to midnight.',
  scores:[8,7,5,10,9,5,6],hero:[23,2,0],compare:[23,0,4,17,2],
  links:[['Daytona Diner','https://www.tripadvisor.ca/Restaurant_Review-g7791278-d438324-Reviews-Daytona_Diner-Daytona_Beach_Shores_Florida.html'],['Venn Bar','https://www.maxdaytona.com/eat-drink/venn-bar/'],daytonaDrive,...volusiaLinks]
})
stays.push({
  id:'double-jack',folder:'double-jack',name:'The Double Jack',town:'Seacrest · 30A',region:'Gulf Coast · Florida Panhandle',drive:'~10 h',tag:'Gulf front',units:1,rooms:'5 bedrooms · 6½ baths',
  price:8393.22,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.8 / 10 · 6 Vrbo reviews',
  sand:'Direct beach',walk:'A private wooden walkover leads down to the beach. Expect stairs with the stroller. Vrbo’s eight minutes to Alys Beach refers to a place marker. Expedia estimates 16 minutes to Fonville Press. No café or restaurant could be confirmed within 800 m of this pin. Check the route along 30A and crossings before counting on walks.',
  meal:'Fonville Press · ~16 min',coffee:'Beyond the sample',
  beds:'One king on the second floor. A king, two queens in separate rooms and a pair of regular twins on the third. Each room has its own bathroom. Four couples get private rooms and adult nine gets the twin room without using a bunk or sofa.',
  table:'The kitchen and living level opens onto a covered balcony with a dining table. Eight seats inside plus counter stools. Check the number of outdoor chairs and a high chair. The extra event tables on the lawn may require separate arrangements.',
  baby:'Three floors and beach stairs. Check gates, balcony locks, fire table, crib space and elevator availability before relying on easy stroller trips.',
  work:'Three living spaces make it easier to separate calls and naps. Verify upload speed and a desk behind a door.',
  note:'The living level opens onto a covered table looking right down the Gulf. The private shoreline and separate sitting rooms make it easy to come and go. A quieter beach and a longer walk to coffee are the compromises.',
  catch:'Nonrefundable. The address falls short on verified food walks. The nearest documented café is about 16 minutes away. The property advertises six bikes.',
  risk:'The manager lists 16 guests and requires a parent or legal guardian for guests under 25. Verify the permitted headcount, balcony seating and stairs. The review sample is small.',
  travel:'Northwest Florida Beaches International (ECP) is about 34 minutes away per Vrbo. Allow close to ten hours to Miami using Rosemary Beach as the starting point. Nearby Panama City Beach averages about 63°F by day at the end of December.',
  scores:[10,10,3,10,8,5,8.5],hero:[0,28,4],compare:[0,4,28,46,18],
  links:[['Manager · floor area','https://southernholidayhomes.com.livereznetwork.com/property/the-double-jack'],['Café walk · Expedia','https://www.expedia.com/Panama-City-Beach-Hotels-Gulf-Front-With-Private-Beach-Walk-To-Alys-Rosemary-6-Bikes-Included.h102234877.Hotel-Information'],['Walton County rentals','https://www.mywaltonfl.gov/1524/FAQs'],['December weather · Panama City Beach','https://weatherspark.com/m/14996/12/Average-Weather-in-December-in-Panama-City-Beach-Florida-United-States'],['Drive to Miami · Rosemary Beach','https://www.travelmath.com/driving-time/from/Rosemary%2BBeach%2C%2BFL/to/Miami%2C%2BFL']]
})

// Dec 13 Panhandle reviews. One record per physical home, including pending research.
stays.push(
  {
    id:"gritz-carlton",
    folder:"gritz-carlton",
    name:"Gritz Carlton",
    town:"Gulf Place · Santa Rosa Beach",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10½ h",
    tag:"Gulf front",
    units:1,
    rooms:"5 bedrooms · 6½ baths",
    price:13567.0,
    kind:"Vrbo checkout",
    date:"Dec 26 – Jan 1",
    review:"10/10 · 143 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Nonrefundable · deposit or $59 waiver",
    sand:"Direct beach",
    coffee:"Amor Cafe at 30A",
    meal:"The Perfect Pig",
    walk:"Private stairs lead from the house to the sand. Five places to eat are about 5–8 minutes away. Gulf Place also has shops. Check the crossing on 30A with a stroller. Shunk Gulley lists a Dec 30 show from 4 to 8 pm. The Ed Walline public access is roughly 540 m away by the street network. The webcam shows that access, a different stretch of sand.",
    beds:"One house with an elevator, two lounges and five en suite bedrooms. Three kings, a queen and a room with two queens give four couples private rooms and adult nine a real bed behind a door.",
    table:"The covered table sits beside glass doors upstairs. The second photo angle shows at least nine dining chairs. Downstairs, the family room opens to a separate covered porch by the pool. Private stairs descend to the sand. At about 23 feet above sea level, the house looks over a pool and dune. You can see beachgoers, but you’re above them.",
    baby:"Pool and spa off the lower lounge. Verify door alarms, gates, high chair and travel crib. The elevator serves the house. Beach stairs remain.",
    work:"Two lounges and five private rooms offer quiet corners during naps. Confirm upload speed and desk space.",
    note:"The first-floor lounge opens onto a covered porch. The upstairs table overlooks the pool and dune, with people visible on the beach below. Five food stops are within about eight minutes, including coffee and breakfast.",
    catch:"Nonrefundable. Cool Panhandle afternoons may thin the crowds. The dining porch sits above the beach. Choose a $1,500 refundable deposit or $59 coverage.",
    risk:"With the deposit the upfront payment is $15,067. With coverage the total is $13,626. Get a seated view from the table and confirm the current furniture, the path from the lounge, stair gates, pool barriers and a crossing of 30A suitable for a stroller. Pool heat costs extra. The spa has jets and is not advertised as a hot tub. Confirm the permitted occupancy for ten.",
    travel:"Check Northwest Florida Beaches (ECP) and Destin–Fort Walton Beach (VPS). Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[10,10,8,9,9.5,7,9],
    hero:[55,41,53],
    compare:[55,31,41,26,2],
    links:[["Gulf Place","https://www.visitsouthwalton.com/blog/first-timers-guide-gulf-place/"],["Pizza by the Sea","https://pizzabythesea.com/page/locations"],["Amor Cafe","https://30avisitorsguide.com/coffee/"],["Active café license","https://www.myfloridalicense.com/portalsearches/VerifyLicensee/InspectionDetail?ID=9483686&InspVisitID=13878614"],["Perfect Pig","https://www.theperfectpig.com/location/gulf-place/"],["Dec 30 music","https://30a.com/events/ronnie-presley-3/"],["Papa Surf","https://papasurf.com/"],["Nearby beach camera","https://sowal.com/beachcam/santa-rosa-beachcam-at-ed-walline-access"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]],
    banner:"Nonrefundable. Cool Panhandle afternoons may thin the crowds. The dining porch sits above the beach. Choose a $1,500 refundable deposit or $59 coverage."
  },
  {
    id:"five-oclock",
    folder:"five-oclock",
    name:"It’s 5 O’Clock Somewhere",
    town:"Tang-O-Mar · Miramar Beach",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10¾ h",
    tag:"Gulf front",
    units:1,
    rooms:"8 bedrooms · 8½ baths",
    price:14659.03,
    kind:"Vrbo checkout",
    date:"Dec 26 – Jan 1",
    review:"9.2/10 · 11 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Third-floor dining · food walk unknown",
    sand:"Direct beach",
    coffee:"Walk unconfirmed",
    meal:"Walk unconfirmed",
    walk:"The private raised walkover has steps. Check stroller access and the route across US 98 before relying on outlet shopping. No verified cluster of cafés within ten minutes. The nine-minute Silver Sands shopping landmark does not establish a walk to a specific restaurant or a safe route across US 98.",
    beds:"One home with an elevator and five king rooms. Each couple and adult nine can have their own room. The other bedrooms give extra space for naps and calls.",
    table:"The manager specifies 16 seats on the balcony off the third-floor living space. A private walkover leads down to the beach. The table solves group meals, but from this high up you are looking down on the beach.",
    baby:"Ask about gates around the pool, elevator access, crib and latches on balcony doors.",
    work:"Spare rooms can double as offices. Confirm a desk and upload speed.",
    note:"A covered balcony off the great room has a 16-seat table. Five king rooms let everyone retire behind a door.",
    catch:"Nonrefundable. The third-floor view is high above the beach. No confirmed ten-minute café walk.",
    risk:"Confirm the precise walking route to coffee, the pool barrier and the elevator. Manager lists pool heating at $35 per day. Pick this one for dinners at home. Confirm the permitted occupancy for ten.",
    travel:"Destin–Fort Walton Beach (VPS) serves this coast. Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[10,10,3,8.5,8,7,9],
    hero:[1,15,4],
    compare:[1,4,15,11,42],
    links:[["360 Blue layout and table","https://www.360blue.com/destinations/emerald-coast/walton-county/properties/miramar-beach-it-s-5-o-clock-somewhere-312-tang-o-mar-dr-547"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]]
  },
  {
    id:"esmeralda",
    folder:"esmeralda",
    name:"Esmeralda",
    town:"Henderson Beach Villas · Destin",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10¾ h",
    tag:"Gulf front",
    units:1,
    rooms:"6 bedrooms · 5½ baths",
    price:5349.29,
    kind:"Vrbo checkout",
    date:"Dec 26 – Jan 1",
    review:"7.6/10 · 20 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Confirm A/C repairs and bedrooms",
    sand:"Direct beach",
    coffee:"Camille’s Sidewalk Cafe",
    meal:"Camille’s Restaurant",
    walk:"A shared wooden staircase crosses the dune. The sidewalk café and restaurant are a five-minute walk to the same address. Check crossings and visitor access. Camille’s Sidewalk Café and restaurant share one address. Great for a quick coffee. One guest described the sand as quiet. Destin Commons lies beyond the ten-minute comparison.",
    beds:"One villa. The description gives four kings, a queen and a bunk room, an unusually strong plan for the price. The bed grid is incomplete. Confirm all five adult rooms and indoor access before relying on it.",
    table:"The living room slides open to a beach-level paved terrace. It looks easy to join the family outside mid-conversation. The photos show chairs and a grill, with a dune between the seats and sand. A dining table for nine outside is unconfirmed.",
    baby:"Confirm elevator access and whether the spiral roof stair can be secured. Ask about a crib and the pool barrier.",
    work:"The media room offers separation. Verify a quiet desk, internet speed and the cooling repair.",
    note:"Slide the living room open to a low beach terrace with chairs and a grill. A dune partly screens the sand. There is a café and restaurant at one address about five minutes away.",
    catch:"Nonrefundable. A guest reported air-conditioning problems in October. The bed grid omits details from the description. Confirm both before paying.",
    risk:"An October 2026 review reported air-conditioning and communication problems. Get repair evidence and confirmation of the bedrooms first. A spiral stair leads to the roof pool. Ask about locks and pool access. Confirm the permitted occupancy for ten.",
    travel:"Destin–Fort Walton Beach (VPS) serves this coast. Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[9.5,9,5,10,5,5,8],
    hero:[4,1,34],
    compare:[4,10,33,25,7],
    links:[["Manager and layout","https://www.fivestargulfrentals.com/vacation-rentals/rental/esmeralda/"],["Camille’s","https://www.camillesatcrystalbeach.com/location/camilles-at-crystal-beach/"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]]
  },
  {
    id:"dunes-205",
    folder:"dunes-205",
    name:"Dunes of Crystal Beach 205",
    town:"Crystal Beach · Destin",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10¾ h",
    tag:"Gulf front",
    units:1,
    rooms:"5 bedrooms · 4 baths",
    price:9019.92,
    kind:"Vrbo checkout",
    date:"Dec 26 – Jan 1",
    review:"9.6/10 · 5 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Adult nine needs a lower bunk",
    sand:"Direct beach",
    coffee:"Camille’s Sidewalk Cafe",
    meal:"Camille’s Restaurant",
    walk:"From the condo, take the common route out to the pool and gated boardwalk. Confirm elevator and beach stairs. Both Camille’s venues are roughly five minutes away. The café and restaurant at Camille’s are at the same address. Vrbo puts the public beach park about five minutes away. Photos show plenty of umbrellas in season.",
    beds:"One condo with four bathrooms. One king room and three queen rooms work for four couples. Adult nine needs an adult-rated lower bunk in room five.",
    table:"A low, 25-foot balcony gives a good view of people on the sand and room to sit outside. The round table looks small for nine. Beach trips use the shared condo route instead of private stairs off the balcony.",
    baby:"Ask about the bunk limit, pool gate, balcony locks, crib and elevator service.",
    work:"Confirm a desk away from the main lounge and Wi-Fi upload speed for calls.",
    note:"Watch beachgoers from a low balcony. The four double rooms suit the couples, with a fifth room for adult nine.",
    catch:"Nonrefundable. Adult nine needs a suitable bunk. Both food stops share an address and beach access runs through common areas.",
    risk:"Confirm bunk size and weight limit, elevator and access from the unit to the beach. Only five reviews support the score. Confirm the permitted occupancy for ten.",
    travel:"Destin–Fort Walton Beach (VPS) serves this coast. Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[9,8,5,10,8,6,7],
    hero:[34,0,20],
    compare:[34,12,20,41,16],
    links:[["Manager and floor area","https://www.destinvacation.com/rentals/unit/dunes-of-crystal-beach-205"],["Camille’s","https://www.camillesatcrystalbeach.com/location/camilles-at-crystal-beach/"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]]
  },
  {
    id:"sea-winds-9",
    folder:"sea-winds-9",
    name:"Sea Winds 9",
    town:"Miramar Beach",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10¾ h",
    tag:"Gulf front",
    units:1,
    rooms:"4 bedrooms · 4 baths",
    price:6662.66,
    kind:"Vrbo checkout",
    date:"Dec 26 – Jan 1",
    review:"8.8/10 · 24 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Two couples may need to share",
    sand:"Direct beach",
    coffee:"Bad Ass Coffee of Hawaii",
    meal:"Pascalli Kitchen",
    walk:"Beach steps and a sandy path lead over the dune. The coffee shop and Pascalli are across Scenic Gulf Drive. Check sidewalks and crossings. The short route to coffee and Pascalli crosses Scenic Gulf Drive. Whale’s Tail gives the group another place to eat right on the beach. The listing’s included beach service ends in October.",
    beds:"One townhome with four bathrooms. King room, queen room, two-queen room and a bunk room. Four couples either share a room or put one couple in bunks. Adult nine needs a bunk or a sofa.",
    table:"The photos show umbrellas and people just below the deck. Living space and a small table upstairs, shaded space closer to the sand below. The most convincing people-watching in the photos for the price.",
    baby:"Confirm gates, balcony locks, crib space and whether the sandy path works with a stroller.",
    work:"One main living room and shared bedrooms make private calls harder. Verify Wi-Fi.",
    note:"The small table looks directly down on umbrellas on the beach. Coffee and casual food are about four to five minutes away.",
    catch:"Nonrefundable. Two couples may share the two-queen room. Confirm the conflicting bunk sizes and sleeping plan for adult nine.",
    risk:"The bedroom grid and narrative disagree on bunk size. Check actual mattresses, weight limits, road crossing and outdoor seating. Confirm the permitted occupancy for ten.",
    travel:"Destin–Fort Walton Beach (VPS) serves this coast. Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[10,6,6,10,7.5,5,6],
    hero:[3,45,1],
    compare:[3,1,15,36,47],
    links:[["Floor area estimate","https://www.expedia.com/Miramar-Beach-Hotels-Seawinds-9-Renovated-Gulf-Front-Escape.h105655014.Hotel-Information"],["Pascalli Kitchen","https://www.pascallikitchen.com/contact"],["Whale’s Tail","https://www.seascape-resort.com/"],["Coffee address","https://www.waltoncountyfltourism.com/press/the-definitive-guide-eating-south-walton/"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]]
  },
  {
    id:"sunchase-1",
    folder:"sunchase-1",
    name:"Sunchase 1",
    town:"Miramar Beach",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10¾ h",
    tag:"Gulf front",
    units:1,
    rooms:"4 bedrooms · 3½ baths",
    price:3806.82,
    kind:"Vrbo checkout",
    date:"Dec 26 – Jan 1",
    review:"9.4/10 · 71 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Three adults may share the bunk room",
    sand:"Direct beach",
    coffee:"Bad Ass Coffee of Hawaii",
    meal:"Pascalli Kitchen",
    walk:"The lower deck opens to a sandy path. Coffee and Pascalli require crossing Scenic Gulf Drive. Check stroller access and the crossing. About four minutes to three options, with two across Scenic Gulf Drive. Similar convenience to Sea Winds. Coffee and casual meals are easy to picture even without a full shopping street.",
    beds:"One townhome with two king rooms, one queen room and one bunk room. A fourth couple and adult nine would need to share the bunk room under this plan. Compact for ten people.",
    table:"Living area on the second floor with direct access to a small balcony table. Three levels give everyone places to step outside. A full family dinner on this balcony seems unlikely.",
    baby:"Ask about both stairways, balcony locks and crib space near a king room.",
    work:"The open living floor offers limited privacy. Confirm Wi-Fi and a desk behind a door.",
    note:"Two levels of beach seating, plus quick walks to coffee and lunch. The price comes with a tight sleeping plan.",
    catch:"Three adults may need to share a bunk room. Verify twin versus full bunks and adult weight limits. Nonrefundable.",
    risk:"The bed grid lists twins but the description also mentions full bunks. Confirm each bed and its load rating. Check gates and the walking route across the road. Confirm the permitted occupancy for ten.",
    travel:"Destin–Fort Walton Beach (VPS) serves this coast. Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[10,5,6,10,8,5,5],
    hero:[35,13,0],
    compare:[35,0,13,24,32],
    links:[["Floor area estimate","https://www.expedia.com/Miramar-Beach-Hotels-BEACH-FRONT-Newly-Updated-Beach-Service-Sleeps-12-4BR-Sunchase-Townhouse-1.h27614136.Hotel-Information"],["Pascalli Kitchen","https://www.pascallikitchen.com/contact"],["Whale’s Tail","https://www.seascape-resort.com/"],["Coffee address","https://www.waltoncountyfltourism.com/press/the-definitive-guide-eating-south-walton/"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]]
  },
  {
    id:"blue-mountain",
    folder:"blue-mountain",
    name:"Oceanfront Getaway",
    town:"Blue Mountain Beach · 30A",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10½ h",
    tag:"Gulf front",
    units:1,
    rooms:"5 bedrooms · 4 baths",
    price:9316.6,
    kind:"Vrbo request preview",
    date:"Dec 26 – Jan 1",
    review:"10/10 · 100 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Confirm breezeway and separate suite",
    sand:"Direct beach",
    coffee:"Blue Mountain Bakery",
    meal:"Red Fish Taco",
    walk:"Private stairs lead straight down to the beach. The bakery is near the ten-minute limit. Check sidewalks and crossings on 30A. The bakery is near the ten-minute limit and the creamery is a dessert stop. Red Fish Taco is the strongest nearby meal option. A smaller and quieter cluster than Gulf Place.",
    beds:"Four rooms in the main home, including two twin rooms. A second king suite has a separate entrance by the breezeway. With two kings and a queen overall, one couple sleeps in twins. Adult nine gets the other twin room.",
    table:"A shaded table, long deck, chairs and private stairs to the sand. The host highlights seclusion. The advertised 1,200 sq ft refers to the deck. Interior area remains unknown.",
    baby:"Confirm stair gates on the deck and in the house. Check crib space and whether the breezeway is enclosed.",
    work:"A separate game room may help with calls. Verify Wi-Fi and the route to the suite.",
    note:"A long deck and a shaded table overlook a quieter stretch of shore. Four rooms are in the main house and one has a separate entrance.",
    catch:"Request to book, nonrefundable. One couple would sleep in twins. Confirm whether the separate suite requires walking outside.",
    risk:"Request to book. Get the indoor connection and sleeping plan confirmed before treating this as one connected home. Confirm the permitted occupancy for ten.",
    travel:"Check Northwest Florida Beaches (ECP) and Destin–Fort Walton Beach (VPS). Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[10,6,6,10,9,5,7],
    hero:[5,2,17],
    compare:[5,3,2,38,6],
    links:[["Bakery","https://30a.com/locations/blue-mountain-bakery/"],["Creamery","https://bluemountainbeachcreamery.com/"],["Dining in Blue Mountain","https://discover30a.com/30a-dining-locations/blue-mountain-beach/"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]]
  },
  {
    id:"beachside-paradise",
    folder:"beachside-paradise",
    name:"Beachside Paradise",
    town:"Gulf Pines · Miramar Beach",
    region:"Gulf Coast · Florida Panhandle",
    drive:"~10¾ h",
    tag:"Gulf front",
    units:1,
    rooms:"7 bedrooms · 6½ baths",
    price:20251.09,
    kind:"Vrbo checkout",
    date:"Dec 26 – Jan 1",
    review:"9.8/10 · 66 Vrbo reviews",
    photoCredit:"Vrbo",
    warning:"Food walk unconfirmed",
    sand:"Direct beach",
    coffee:"Walk unconfirmed",
    meal:"Walk unconfirmed",
    walk:"Use the beach walkover. Ask about steps and a stroller route. No substantiated food walk within ten minutes. No verified food walk within ten minutes. The pool terrace adds amenities, but there is little evidence of a busy beach here.",
    beds:"One home with five king rooms. Four couples and adult nine each have a private room. The remaining rooms have a mix of bunks and other beds.",
    table:"The second-level pool terrace has high-tops, a dining table for eight, a firepit and views of the beach. A walkover goes to the sand. Plenty of outdoor seating, split across tables.",
    baby:"Confirm pool alarms, balcony latches, firepit controls, elevator and crib space.",
    work:"Extra bedrooms and a game room may help separate calls from naps. Verify upload speed.",
    note:"Five king rooms and a private pool terrace with several places to eat together. The surroundings look quiet.",
    catch:"Nonrefundable. The main outdoor table seats eight. Verify pool protection and walking options before paying a premium.",
    risk:"Under budget. Choose this only if the pool wins the tradeoff. Ask about pool barriers, firepit controls and the quoted $60 per day heating option. Confirm the permitted occupancy for ten.",
    travel:"Destin–Fort Walton Beach (VPS) serves this coast. Allow for a long drive to Miami. Late-December highs on this coast average in the low 60s °F. Winter beach traffic and holiday hours are uncertain.",
    scores:[10,10,3,6,9,5,8],
    hero:[55,19,61],
    compare:[55,7,19,23,2],
    links:[["Manager and layout","https://www.360blue.com/destinations/emerald-coast/walton-county/properties/miramar-beach-beachside-paradise-138-beach-drive-west-539"],["Area weather","https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States"],["Miami drive · regional estimate","https://www.rome2rio.com/s/Miramar-Beach/Miami"]]
  }
)

// Dec 13 exhaustive zero-cap Florida Vrbo + Airbnb corridor sweep. All 10 stay in Research awaiting owner review.
stays.push(
  {
    id:'great-expectations',folder:'great-expectations',name:'Great Expectations',town:'Gulf Place · Santa Rosa Beach',region:'Gulf Coast · Florida Panhandle',drive:'~10½ h',tag:'Gulf front',units:1,
    rooms:'5 bedrooms · 5½ baths',price:11396.4,kind:'Vrbo request preview · 7 nights',date:'Dec 26 – Jan 2',review:'10/10 · 61 Vrbo reviews',photoCredit:'Vrbo',
    warning:'7 nights Sat–Sat · Request to book',
    sand:'Direct beach',coffee:'Amor Cafe · ~4 min',meal:'Shunk Gulley · ~5 min',
    walk:'A private boardwalk leads over the dune onto the sand. Across 30A, the same five places as Gritz are about 4–6 minutes away, including coffee at Amor Cafe and live music at Shunk Gulley. Check the stroller crossing. Uber Eats showed one open Indian option (Holi Miramar, 48 min) and 33 vegetarian results.',
    beds:'Five en-suite bedrooms (3 Gulf-front, 2 poolside) with 3 kings, 3 queens and 4 twin bunks total. Four couples and adult nine all fit comfortably in real king/queen beds with private baths.',
    table:'Two Travertine covered porches look directly over the Gulf off the open living/dining area, paired with 2 refrigerators, ice maker, wine fridge and gas + charcoal grills.',
    baby:'15×30 ft private gunite pool (heatable for an extra weekly fee) plus stairs and boardwalk to sand — no elevator. Smoke and CO detectors reported. Confirm pool fence/alarms and crib space.',
    work:'Five private en-suite rooms and two porch/lounge zones offer solid separation for calls. Verify upload speed and desks.',
    note:'Near Gritz Carlton at Gulf Place, with a 10/10 score across 61 reviews, direct private boardwalk, heated 15×30 pool and two covered Gulf porches — $2,171 cheaper than Gritz Carlton for an extra night (7 nights Sat–Sat).',
    catch:'Request to book (24h host approval), Sat–Sat 7-night window, nonrefundable on checkout, no elevator, and cooler Panhandle highs (~62–64°F). The Uber Eats check showed one open Indian restaurant.',
    risk:'Confirm exact per-room bed placement, weekly pool heat charge, pool fencing/door alarms for a 1-year-old, and written occupancy permission for ten before requesting.',
    travel:'Fly into VPS (~53 min) or ECP (~53 min). Roughly 10½ hours from Miami. Late-December highs average ~62–64°F.',
    scores:[10,9.5,8.5,10,9.5,6.5,8],hero:[1,0,48],compare:[1,5,42,2,0],
    links:[['Vrbo 144888','https://www.vrbo.com/144888?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1'],['Pizza by the Sea','https://pizzabythesea.com/page/locations'],['Amor Cafe','https://30avisitorsguide.com/coffee/'],['Perfect Pig','https://www.theperfectpig.com/location/gulf-place/'],['Papa Surf','https://papasurf.com/'],['Gulf Place dining','https://www.visitsouthwalton.com/blog/first-timers-guide-gulf-place/'],['Area weather','https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States']]
  },
  {
    id:'dune-allen-4kings',folder:'dune-allen-4kings',name:'4 Gulf-Front King Suites (Dune Allen)',town:'Dune Allen · 30A',region:'Gulf Coast · Florida Panhandle',drive:'~10½ h',tag:'Gulf front',units:1,
    rooms:'4 bedrooms · 4½ baths',price:6654.33,kind:'Airbnb request preview · 7 nights',date:'Dec 26 – Jan 2',review:'10/10 · 10 Vrbo twin reviews (0 Airbnb)',photoCredit:'Airbnb',
    warning:'7 nights Sat–Sat · Adult 9 in 2nd living room',
    sand:'Direct beach',coffee:'Beyond 800 m sample',meal:'Stinky’s · ~17 min',
    walk:'Direct access onto 64 ft of private Gulf beach with no road to cross; Timpoochee Trail bike path runs across the front street. No OSM food stops fall inside 800 m (Vrbo twin lists Tom Thumb 6 min, Renaissance French 16 min, Stinky’s 17 min). Vue on 30a has closed. Live Uber Eats check: 1 open Indian (Holi Miramar, 48 min) + 33 veg.',
    beds:'Four private Gulf-front King en-suite bedrooms (1 main floor, 3 top floor, each with Gulf balcony). Bedroom 3 includes 2 cribs and Bedroom 4 has a bunk; Living Room 2 holds a sofa bed and 4 bunk beds for adult nine.',
    table:'Large open main living/dining/kitchen area with 2.5 fridges and 2 coffee makers plus covered Gulf-front balconies and BBQ grill.',
    baby:'Includes 2 cribs, 2 pack-n-plays, 2 booster seats, high chair, smoke and CO alarms. No pool and no elevator (1 flight of stairs to front door). Exterior security cameras on driveway and beach.',
    work:'Two separate living rooms help split calls and naps, though using Living Room 2 for adult nine trims daytime space.',
    note:'Major cross-platform arbitrage find: Airbnb ($6,654.33 all-in for 7 nights, with 24h free cancel + partial refund before Dec 19) saves ~$3,500+ vs Vrbo twin 4574616 ($9,121 pre-tax) for 64 ft of private beach and four King en-suite Gulf balcony rooms.',
    catch:'Request to book for 7 nights Sat–Sat; adult nine sleeps in Living Room 2 rather than a 5th private bedroom; allow 16–17 min to the listed restaurants.',
    risk:'Zero Airbnb reviews yet (rely on Vrbo twin 4574616’s 10/10 across 10 reviews). Host requires photo ID and at least half of guests over 23. Confirm exact adult-nine bed comfort before booking.',
    travel:'VPS (~52 min) or ECP (~55 min). Roughly 10½ hours from Miami. Late-December highs average ~62–64°F.',
    scores:[10,8,5,10,9,7.5,7],hero:[13,30,0],compare:[13,0,3,4,30],
    links:[['Airbnb 45013458','https://www.airbnb.com/rooms/45013458?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02'],['Vrbo twin 4574616 (10/10 · 10 rev)','https://www.vrbo.com/4574616?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1'],['Area weather','https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States']]
  },
  {
    id:'winston-224',folder:'winston-224',name:'224 Winston Ln',town:'Inlet Beach · Rosemary border',region:'Gulf Coast · Florida Panhandle',drive:'~10 h',tag:'Gulf front',units:1,
    rooms:'5 bedrooms · 4½ baths',price:13835.01,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.2/10 · 21 Vrbo reviews',photoCredit:'Vrbo',
    warning:'$1,000 upfront deposit · past 4/10 & 6/10 reviews',
    sand:'Direct beach',coffee:'Summer Kitchen Cafe',meal:'La Crema Tapas',
    walk:'Direct private beach stairs right off the ground-floor fire-pit patio. Seven Rosemary Beach dining stops fall within 785 m on OSM (Restaurant Paradis 676 m, Shades 679 m, Summer Kitchen Cafe 747 m, Edward’s 768 m, La Crema 770 m, Playa Bowls 780 m, Cowgirl Kitchen 785 m). Live Uber Eats check: 4 Indian (2 open 62–64 min from PCB + 2 later) + 38 veg.',
    beds:'Two kings (1st & 3rd floor), one queen (1st floor), one 3rd-floor double/full office bedroom with crib, and a 2nd-floor bunkroom (3-story queen & twin bunks). Couple four gets a full/double bed or bunk.',
    table:'Covered 1st-floor Gulf patio with fire pit, 2nd-floor open kitchen/living/dining balcony and 3rd-floor master balcony. Includes 4 bikes and community pool access (no private pool).',
    baby:'Includes crib in 3rd-floor bedroom plus smoke and CO detectors, though 3 stories with no elevator and open beach stairs require supervision.',
    work:'Dedicated 2nd-floor office and 3rd-floor office-bedroom give solid workspace. Verify Wi-Fi stability (one past 4/10 review cited Wi-Fi outage).',
    note:'One of the very few true direct-on-sand homes within an 8–10 minute walk of Rosemary Beach’s café and dining core (7 mapped OSM stops).',
    catch:'Nonrefundable + $1,000 refundable deposit due at booking ($14,835.01 upfront); couple four gets a Double bed; max 3 vehicles; and two harsh past reviews (4/10 & 6/10) flagged cleanliness, bugs, worn patio cushions and a tiny 6-inch-deep kitchen fridge (main fridge downstairs).',
    risk:'Recent Mar & Nov 2026 reviews were 10/10, but confirm current appliance setup, pest control, construction next door, and 3-car limit in writing before paying.',
    travel:'Northwest Florida Beaches (ECP) ~30 min drive. ~10 hours from Miami. Late-December highs average ~62–63°F.',
    scores:[10,8,8.5,8.5,6.5,5.5,7.5],hero:[1,21,10],compare:[1,5,4,2,21],
    links:[['Vrbo 2707907','https://www.vrbo.com/2707907?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Airbnb twin ($13,550 pre-tax)','https://www.airbnb.com/rooms/625363385344291426?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Area weather','https://weatherspark.com/m/14996/12/Average-Weather-in-December-in-Panama-City-Beach-Florida-United-States']]
  },
  {
    id:'the-brookie',folder:'the-brookie',name:'The Brookie',town:'Frangista · Miramar Beach',region:'Gulf Coast · Florida Panhandle',drive:'~10¾ h',tag:'Gulf front',units:1,
    rooms:'5 bedrooms · 4 baths',price:6495.76,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.8/10 · 26 Vrbo reviews',photoCredit:'Vrbo',
    warning:'Nonrefundable · compact dining table (6+2)',
    sand:'Direct beach',coffee:'Bad Ass Coffee of Hawaii',meal:'Pascalli Kitchen',
    walk:'Wooden boardwalk runs straight from the beachfront row onto Miramar Beach sand. Four food stops fall within 732 m (Bad Ass Coffee 208 m, Pascalli Kitchen 448 m, Pompano Joe’s 728 m, Whale’s Tail 732 m; check Scenic Gulf Drive crossing). Live Uber Eats check: 4 open Indian (Holi Miramar 26 min, Taste of India 39 min) + 47 veg.',
    beds:'Four private King bedrooms across all 3 floors (all 4 couples get private Kings!) plus a 1st-floor converted-garage bunkroom with 4 Queen beds for adult nine.',
    table:'Three covered beachfront balconies overlooking the sand. Main 2nd-floor dining table seats 6 plus 2 bar stools — tight for all 9 adults eating together indoors.',
    baby:'Private elevator serves all 3 floors, fenced 6.5×5.5 ft private splash pool ($35/day + tax heat), smoke and CO detectors. One Sep 2026 review noted sandspurs along the beach path.',
    work:'Four closed King rooms and 3 balconies help isolate calls from naps. Verify upload speed and desk space.',
    note:'Stronger bedroom layout and primary Dec 26–Jan 1 dates than nearby Whale Rested: 4 private Kings, a 4-Queen 5th room, private elevator, fenced splash pool and 4 walkable Miramar stops at $6,496 all-in.',
    catch:'Nonrefundable, attached townhouse (connected to twin Third Day), compact indoor dining table (6+2), max 4 cars ($100/day HOA fine over 4), and cooler Panhandle highs (~62°F).',
    risk:'Nov 2026 8/10 review noted firm master mattress and mild wear; confirm pool heat fee, stroller path around sandspurs and occupancy for ten.',
    travel:'Destin–Fort Walton Beach (VPS) ~37 min. ~10¾ hours from Miami. Late-December highs average ~62°F.',
    scores:[10,9,6.5,10,9,7,7.5],hero:[0,12,17],compare:[0,20,21,2,12],
    links:[['Vrbo 9787745ha','https://www.vrbo.com/9787745ha?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Pascalli Kitchen','https://www.pascallikitchen.com/contact'],['Area weather','https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States']]
  },
  {
    id:'dunes-101',folder:'dunes-101',name:'Dunes of Crystal Beach 101',town:'Crystal Beach · Destin',region:'Gulf Coast · Florida Panhandle',drive:'~10¾ h',tag:'Gulf front',units:1,
    rooms:'5 bedrooms · 4 baths',price:4538.67,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.8/10 · 53 Vrbo reviews',photoCredit:'Vrbo',
    warning:'2 parking spaces max · smoke/CO unreported',
    sand:'Direct beach',coffee:'Camille’s Sidewalk Cafe',meal:'Camille’s Restaurant',
    walk:'1st-floor end condo with 38 ft Gulf balcony and shared boardwalk straight onto Crystal Beach. Three mapped OSM food stops within 756 m (Camille’s Restaurant 345 m, Camille’s Sidewalk Cafe 355 m, Graffiti 756 m), plus Beach Walk Cafe (3 min), Ruby Slipper (8 min) and Destin Commons (13 min). Live Uber Eats check: 4 open Indian (Taste of India Destin 29 min, Holi 43 min) + 48 veg.',
    beds:'Single-level 5BR layout: 2 King en-suites, 2 Queen en-suites (all 4 couples get private K/Q suites!) and 1 Twin-over-Twin bunkroom with trundle for adult nine.',
    table:'Open living/dining/kitchen looking over the Gulf with 2 refrigerators + ice maker and a 38-ft Gulf-front balcony.',
    baby:'Single-level floor plan avoids interior stairs (building elevator/walkway to shared pool & beach boardwalk). Smoke and CO detectors are NOT reported on Vrbo — bring portable alarms and verify sliding-door locks.',
    work:'Five closed rooms on one level help keep calls quiet. Verify upload speed and desk space.',
    note:'Exact same Crystal Beach building as Dunes 205 ($9,019.92) at HALF THE PRICE ($4,538.67 all-in — saves $4,481!), with 53 reviews (100% 10/10 from 2023–Oct 2026 vs 205’s 5 stale 2023 reviews) and 2 Kings + 2 Queens.',
    catch:'Nonrefundable, strict 2-car covered parking limit, shared condo pool (not private despite tag), adult nine gets a twin bunk, and smoke/CO detectors are not reported.',
    risk:'Confirm visitor parking for a 9-adult group, sliding-door child latches, bunk weight rating and portable smoke/CO detectors before booking.',
    travel:'Destin–Fort Walton Beach (VPS) ~33 min. ~10¾ hours from Miami. Late-December highs average ~62°F.',
    scores:[9,8.5,6.5,10,9,5.5,7],hero:[18,19,8],compare:[18,5,7,2,19],
    links:[['Vrbo 1105942','https://www.vrbo.com/1105942?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Camille’s','https://www.camillesatcrystalbeach.com/location/camilles-at-crystal-beach/'],['Area weather','https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States']]
  },
  {
    id:'sea-turtle-cottage',folder:'sea-turtle-cottage',name:'Sea Turtle Cottage',town:'Seagrove Beach · 30A',region:'Gulf Coast · Florida Panhandle',drive:'~10¼ h',tag:'Gulf front',units:1,
    rooms:'5 bedrooms · 4 baths',price:13426.9,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'10/10 · 14 Vrbo reviews',photoCredit:'Vrbo',
    warning:'No pool · back porch dune blocks sand view',
    sand:'Direct beach',coffee:'Canopy Road Cafe · ~8 min',meal:'Mi Casita Mexican Grill',
    walk:'50 ft of direct private beach on a gated Seagrove street with private boardwalk, outdoor shower and bench at top of walkover. OSM maps Mi Casita (597 m); Vrbo also lists Perfect Pig (3 min), Local Cantina (6 min), Canopy Road Cafe and Goatfeathers (8 min) along 30A. Live Uber Eats check: 4 Indian (2 open 62–67 min from PCB + 2 later) + 36 veg.',
    beds:'Four private King bedrooms (2 ground floor, 2 upstairs — all 4 couples get private Kings!) plus a ground-floor Twin bunkroom (2 twin-over-twin bunks) for adult nine. Upstairs BR4 closet fits a Pack-n-Play.',
    table:'Ground-floor open living/dining/kitchen (dining table 6 + island 4) opens onto a covered porch, turf lawn and fire pit. Note from Oct 2026 review: ocean is visible from the back porch, but the dune blocks seated views of beachgoers (walk to top of walkover bench to view the beach).',
    baby:'Ground-floor living and 2 ground-floor Kings reduce stair trips; 3 bathtubs; smoke and CO detectors reported. No pool and no elevator.',
    work:'Four closed King rooms across two floors plus porch/lawn areas separate calls from naps. Verify upload speed.',
    note:'Every single one of its 14 Vrbo reviews is 10/10 — 50 ft of private Seagrove beach, 4 private King bedrooms, ground-floor living, turf yard + fire pit, and Seagrove cafes within 3–8 minutes.',
    catch:'Nonrefundable, no private pool, no elevator, 5:00 PM check-in, adult nine takes a twin bunk, and the dune screens seated people-watching from the back porch.',
    risk:'Confirm exact indoor/outdoor chair count for nine adults, stroller crossing on 30A to Seagrove cafes, and 4-car parking limit.',
    travel:'ECP ~46 min or VPS ~64 min. ~10¼ hours from Miami. Late-December highs average ~62–63°F.',
    scores:[9.5,9,7,9,10,6.5,7.5],hero:[1,13,43],compare:[1,0,22,2,43],
    links:[['Vrbo 5465275','https://www.vrbo.com/5465275?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Area weather','https://weatherspark.com/m/14499/12/Average-Weather-in-December-in-Miramar-Beach-Florida-United-States']]
  },
  {
    id:'grand-pelican',folder:'grand-pelican',name:'The Grand Pelican',town:'Jacksonville Beach',region:'Atlantic Coast · northeast Florida',drive:'~5¼ h',tag:'Atlantic · 2nd row',units:1,
    rooms:'5 bedrooms · 4 baths',price:12461.17,kind:'Airbnb checkout',date:'Dec 27 – Jan 2',review:'5.0/5 · 7 Airbnb reviews (9.6 · 10 Vrbo)',photoCredit:'Airbnb',
    warning:'2nd row behind oceanfront homes · Dec 27–Jan 2',
    sand:'1 min to sand',coffee:'Metro Diner',meal:'Metro Diner',
    walk:'Drone aerial confirms a 2nd-row lot behind two oceanfront houses beside a public beach-access cul-de-sac (~1 min walk, no major highway). OSM maps Metro Diner (753 m); Vrbo twin also lists Sake House and Wild Ginger (6 min), plus Beaches Town Center 3 min drive. Live Uber Eats check: STRONGEST delivery in this batch — 6 open Indian (Karma Jax Beach 14 min, JaxSpice 20 min, 100% pure-veg Honest 46 min) + 236 veg!',
    beds:'Cross-referencing Vrbo twin 20092779ha: 3 Kings, 1 Queen and 1 Double Sofa Bed (plus 6th bed on Airbnb) including a ground-floor separate-entrance studio. Four couples get private K/Q rooms; confirm adult nine’s bed.',
    table:'Three 32-ft ocean-view balconies with outdoor dining/seating, grill and partially fenced yard, plus 2nd-floor game room.',
    baby:'Includes crib, travel crib, high chair, playroom, window guards, elevator on request, smoke and CO alarms. No pool.',
    work:'3,800 sq ft across 3 levels with a 2nd-floor game room and separate studio gives abundant call separation.',
    note:'Massive cross-platform arbitrage ($12,461.17 all-in on Airbnb vs $15,481 pre-tax on Vrbo — saves $3,000+), 5.0 rating, 3,800 sq ft, elevator, crib/high chair, and unbeatable Jax Beach Indian/veg delivery (14–20 min + pure-veg Honest).',
    catch:'NOT directly on the sand (drone aerial confirms 2nd row behind two oceanfront homes); shifted dates (Dec 27–Jan 2); adult nine likely uses a double sofa bed; ~67°F late-Dec highs.',
    risk:'Confirm exact bed types for all 5 bedrooms in writing (Airbnb omits structured room tags) and verify elevator availability before booking.',
    travel:'Jacksonville International (JAX) ~40 min. ~5¼ hours from Miami. Late-December highs average ~66–68°F.',
    scores:[8.5,8.5,8,9,9.5,7.5,8.5],hero:[58,50,47],compare:[58,0,2,3,47],
    links:[['Airbnb 1421089690721766842','https://www.airbnb.com/rooms/1421089690721766842?adults=9&infants=1&check_in=2026-12-27&check_out=2027-01-02'],['Vrbo twin 20092779ha ($15,481 pre-tax)','https://www.vrbo.com/20092779ha?chkin=2026-12-27&chkout=2027-01-02&adults=9&children=1_1'],['December weather · Jacksonville','https://weatherspark.com/m/17779/12/Average-Weather-in-December-in-Jacksonville-Florida-United-States']]
  },
  {
    id:'quiet-tide',folder:'quiet-tide',name:'The Quiet Tide (Heaven)',town:'Ponte Vedra · S. Jax Beach',region:'Atlantic Coast · northeast Florida',drive:'~5¼ h',tag:'Atlantic front',units:1,
    rooms:'6 bedrooms · 5½ baths',price:11965.17,kind:'Airbnb checkout',date:'Dec 26 – Jan 1',review:'2 positive Airbnb reviews (10/10 Vrbo twin)',photoCredit:'Airbnb',
    warning:'No cafés within 800 m · strict 8pm quiet hours',
    sand:'Direct beach',coffee:'Beyond 800 m sample',meal:'Outback · ~14 min',
    walk:'Direct beach access ~25 ft across a flat oceanfront lawn straight onto Ponte Vedra Beach (no road). No OSM food stops fall within 800 m (Outback Steakhouse ~14 min walk, Shake Shack ~18 min, Jax Beach Pier 15-min bike). Live Uber Eats check: STRONG — 7 open Indian (45–51 min: JaxSpice, Karma, 5th Element, Maa Kitchen) + 203 veg!',
    beds:'Six bedrooms (5 en-suite): 1st floor King suite, Queen suite, and 2-Twin room with built-in full-size crib; 2nd floor Oceanfront King suite with sundeck, Queen room, and 3-Twin room. Four couples get private K/Q rooms + adult nine gets a private twin room + real crib.',
    table:'Sunroom (dining for 8 + kids table for 4) opens straight onto a shaded oceanfront patio with dining table for 12 + private year-round hot tub.',
    baby:'Built-in full-size crib in 1st-floor room, flat lawn to dunes, smoke and CO alarms. No pool and no elevator; confirm hot tub cover/locks.',
    work:'3,800 sq ft and 6 real bedrooms (with 2 spare twin rooms after 4 couples) offer easy call separation. Verify upload speed.',
    note:'True direct-on-sand Atlantic home with a 12-seat shaded oceanfront patio, 6 real bedrooms + full-size crib, private hot tub, 7 open Indian delivery options, and $1,260+ Airbnb pre-tax savings vs Vrbo twin 5080002 ($11,802 pre-tax) with 24h free cancel.',
    catch:'Residential Ponte Vedra stretch has no cafés within a 10-minute walk; strict 8 PM–8 AM quiet hours; only 2 reviews so far; ~67°F late-Dec highs.',
    risk:'Confirm exact parking cap (Airbnb says 6 vehicles, Vrbo twin rules mentioned 3 cars max) and beach stair/dune path for a stroller.',
    travel:'Jacksonville International (JAX) ~39 min. ~5¼ hours from Miami. Late-December highs average ~66–68°F.',
    scores:[10,10,5.5,9.5,8.5,7.5,8.5],hero:[44,15,16],compare:[44,0,2,3,15],
    links:[['Airbnb 1605053788144705918','https://www.airbnb.com/rooms/1605053788144705918?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Vrbo twin 5080002 ($11,802 pre-tax)','https://www.vrbo.com/5080002?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['December weather · Jacksonville','https://weatherspark.com/m/17779/12/Average-Weather-in-December-in-Jacksonville-Florida-United-States']]
  },
  {
    id:'astral-weeks',folder:'astral-weeks',name:'Astral Weeks Beach House',town:'Melbourne Beach',region:'Atlantic Coast · Space Coast',drive:'~2¾ h',tag:'Atlantic front',units:1,
    rooms:'5 bedrooms · 7 baths',price:12264.0,kind:'Airbnb request preview · 7 nights',date:'Dec 26 – Jan 2',review:'New · 0 Airbnb reviews',photoCredit:'Airbnb',
    warning:'30-day min note · koi pond · no essentials · 0 rev',
    sand:'Direct beach',coffee:'Nautical Cafe',meal:'Nautical Cafe',
    walk:'100 ft of direct oceanfront dune with private boardwalk steps and no road to cross; ~5–8 min walk to Melbourne Beach town center / Ocean Park. OSM maps Nautical Cafe (663 m). Live Uber Eats check: 3 Melbourne Indian restaurants (2 open 53–65 min across causeway + 1 at 4:30 PM) + 110 veg.',
    beds:'3,484 sq ft across 3 floors with 5 bedrooms and 7 baths: ground-floor King master, dual office/bedroom with pull-out King, 2 bedrooms with Queen Smart Beds, plus BR5 beds unspecified in text — confirm exact BR5 bed before requesting.',
    table:'Two full kitchens, glass dining table right beside ocean sliders, outdoor kitchen with AOG grill, Solo Stove fire pit and two full-length oceanfront terraces.',
    baby:'HIGH TODDLER RISK: host discloses an unshielded front-yard koi/turtle pond plus unfenced oceanfront saltwater pool and direct ocean access, with no crib, no high chair and no elevator. Smoke and CO alarms installed.',
    work:'Dedicated office/bedroom, 2 kitchens and private gym give plenty of call privacy. Verify upload speed.',
    note:'Rare warmer-Florida (~72°F, <3 h from Miami) Airbnb-exclusive direct oceanfront walled estate with saltwater pool, 3,484 sq ft and 7 bathrooms for $12,264 all-in across 7 nights.',
    catch:'MAJOR BLOCKERS TO RESOLVE FIRST: description states a 30-day minimum stay despite allowing a 7-night Request to Book; amenities warn "essentials aren’t offered"; 0 reviews; BR5 bed unspecified; and unshielded front koi pond + unfenced pool pose serious toddler hazards.',
    risk:'Do not rely on this home until the host confirms 7-night legality, linen/towel essentials, exact BR5 beds, and pool/pond safety.',
    travel:'Melbourne Orlando (MLB) ~15 min or Orlando (MCO) ~1 h 10 min. ~2¾ hours from Miami. Late-December highs average ~71–73°F.',
    scores:[10,8,5.5,9,4,3,8],hero:[0,2,5],compare:[0,13,6,9,5],
    links:[['Airbnb 1267419447600237016','https://www.airbnb.com/rooms/1267419447600237016?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02'],['December weather · Melbourne','https://weatherspark.com/m/18099/12/Average-Weather-in-December-in-Melbourne-Florida-United-States']]
  },
  {
    id:'turquoise-turtle',folder:'turquoise-turtle',name:'Turquoise Turtle Beach House',town:'New Smyrna Beach',region:'Atlantic Coast · east-central Florida',drive:'~3½ h',tag:'Connected villas',units:2,joined:true,
    rooms:'7 bedrooms · 4 baths (2 stacked villas)',price:8278.88,kind:'Airbnb request preview',date:'Dec 26 – Jan 1',review:'4.91/5 · 46 Airbnb reviews (10/10 · 30 Vrbo)',photoCredit:'Airbnb',
    warning:'2 stacked villas via shared foyer · spiral stair',
    sand:'1 min to sand',coffee:'Lines and Vines Coffee',meal:'Boston’s Fish House',
    walk:'Sits one house off the oceanfront row on a quiet sand road (~70 steps to beach; cars drive on parts of NSB sand). OSM maps Boston’s Fish House (522 m) and Lines and Vines Coffee (791 m), with Flagler Ave cafes a bit further north. Live Uber Eats check: 10 Indian (2 open 37–47 min + 8 later) + 85 veg incl. 2 pure-veg cafes.',
    beds:'Upstairs Villa (4BR/2BA): 1 King + 1 Single, 1 Queen, 2 Singles, Loft Queen sofa. Downstairs Villa (3BR/2BA, step-free): 2 Queens, 2 Singles. Four couples get 1K + 3Q rooms and adult nine gets a private twin room.',
    table:'Two kitchens, two dining rooms, two laundries and covered porches on both levels with outdoor dining and BBQ grill. Up to 9 parking spaces.',
    baby:'Baby safety gates, smoke and CO alarms listed, and step-free ground-floor villa — BUT a Jun 2025 review warned of a "treacherous spiral staircase" and heavy knick-knack clutter / toddler choking hazards. No pool, no elevator.',
    work:'Two full villas with 7 bedrooms and two living areas make remote work calls straightforward.',
    note:'Well-reviewed budget Atlantic option ($8,278.88 all-in on Airbnb vs $8,031 pre-tax on Vrbo, 24h free cancel) with 7 bedrooms, 2 kitchens, 10 delivering Indian restaurants and ~70°F late-Dec warmth.',
    catch:'Not direct on sand (one house back, sliver ocean view); two stacked self-contained villas linked by an enclosed Common Foyer (photo 29) rather than one open floorplan; spiral staircase and cluttered decor flagged for toddlers; uphill sewage pump rules.',
    risk:'Confirm how the Common Foyer connects upstairs and downstairs indoors and review the Jun 2025 toddler-safety feedback before requesting.',
    travel:'Daytona Beach (DAB) ~35 min or Orlando (MCO) ~1 h 10 min. ~3½ hours from Miami. Late-December highs average ~69–71°F.',
    scores:[8,8,6.5,10,8,4.5,8],hero:[19,17,29],compare:[19,0,4,6,17],
    links:[['Airbnb 18999287','https://www.airbnb.com/rooms/18999287?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Vrbo twin 4193839ha (10/10 · 30 rev)','https://www.vrbo.com/4193839ha?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['December weather · Daytona/NSB','https://plainclimate.com/city/daytona-beach-fl/december']]
  }
)

// Panama City Beach research, pending review.
stays.push(
  {
    "id": "reel-lucky",
    "folder": "reel-lucky",
    "name": "Reel Lucky",
    "town": "Panama City Beach",
    "region": "Gulf Coast · Florida Panhandle",
    "drive": "~10¼ h",
    "tag": "Gulf front",
    "price": 7998.12,
    "kind": "Vrbo checkout",
    "date": "Dec 26 – Jan 1",
    "review": "10/10 · 10 Vrbo reviews",
    "photoCredit": "Vrbo",
    "warning": "Nonrefundable",
    "sand": "Direct beach",
    "travel": "Northwest Florida Beaches International (ECP) serves this stretch. Allow about 10 hours 10 minutes to Miami by car before stops. Winter afternoons can be cool and the sand quieter. Check the flag and surf conditions daily.",
    "scores": [
      9,
      10,
      4,
      10,
      9,
      7,
      8
    ],
    "hero": [
      4,
      12,
      16
    ],
    "compare": [
      4,
      16,
      12,
      38,
      18
    ],
    "foodCheck": {
      "indianMiles": [
        2.4,
        5.9
      ],
      "foot": 1
    },
    "units": 1,
    "rooms": "6 bedrooms · 6 baths",
    "coffee": "In Cahoots · route unverified",
    "meal": "Pineapple Willy’s",
    "walk": "Pineapple Willy’s is about 651 m away, around nine minutes at the guide’s walking pace. Pineapple Willy’s posts a Dec 26 reopening at 11 am after its winter break. In Cahoots serves coffee and breakfast at 9860 S Thomas. The route to its door is uncertain, so it is extra. Check the Thomas Drive sidewalk and crossing with a stroller.",
    "beds": "One house for up to 18. Four couples can take four separate king rooms. Adult nine can have the lower queen in a separate bunk room. A second bunk room is spare.",
    "table": "The second-floor living room opens to a Gulf-facing dining balcony. The round table looks best for a few people. Eat together indoors using the table and island. Ask how many dining chairs are there now. A second lounge sits by the pool.",
    "baby": "The elevator goes from the ground floor to the living floor only. One king room is on that level. Confirm crib space, balcony locks and a gate between the lower lounge and pool.",
    "work": "Use a spare bedroom for calls or work downstairs during naps. Confirm a desk and measured Wi-Fi speed.",
    "note": "Open the living room to breakfast above the beach. The small balcony table overlooks the Gulf, and the pool deck below connects to a private boardwalk. Four separate king rooms make the sleeping plan easy.",
    "catch": "One mapped food stop in ten minutes. Indian delivery looks promising, but confirm the house address. The table sits above beach traffic. Nonrefundable.",
    "risk": "Confirm licensed occupancy for ten, current pool alarms, steps to the beach, heat activation, fees and Wi-Fi speed. The primary renter must be at least 25 and stay on site. Check lighting and late-night noise before committing.",
    "links": [
      [
        "Manager",
        "https://www.holidaybeachrentals.com/vacation-rentals/rental/reel-lucky/"
      ],
      [
        "Floor area",
        "https://ownerdirect.com/property/reel-lucky-brand-new-luxury-beachfront-in-pcb/HA-3213650692"
      ],
      [
        "Pineapple Willy’s · beach camera and dates",
        "https://pwillys.com/current-conditions/"
      ],
      [
        "In Cahoots · breakfast",
        "https://incahootspcb.com/"
      ],
      [
        "Airport",
        "https://www.iflybeaches.com/airport-info/directions"
      ],
      [
        "Miami drive",
        "https://www.rome2rio.com/s/Panama-City-Beach/Miami"
      ],
      [
        "Beach conditions",
        "https://www.visitpanamacitybeach.com/plan-your-trip/weather/"
      ]
    ]
  },
  {
    "id": "french-kiss",
    "folder": "french-kiss",
    "name": "French Kiss",
    "town": "Panama City Beach",
    "region": "Gulf Coast · Florida Panhandle",
    "drive": "~10¼ h",
    "tag": "Gulf front",
    "price": 7825.62,
    "kind": "Vrbo checkout",
    "date": "Dec 26 – Jan 1",
    "review": "9.4/10 · 45 Vrbo reviews",
    "photoCredit": "Vrbo",
    "warning": "Nonrefundable",
    "sand": "Direct beach",
    "travel": "Northwest Florida Beaches International (ECP) serves this stretch. Allow about 10 hours 10 minutes to Miami by car before stops. Winter afternoons can be cool and the sand quieter. Check the flag and surf conditions daily.",
    "scores": [
      9,
      10,
      5,
      10,
      8,
      5,
      8
    ],
    "hero": [
      18,
      0,
      28
    ],
    "compare": [
      18,
      4,
      30,
      25,
      11
    ],
    "foodCheck": {
      "indianMiles": [
        2.5,
        6.0
      ],
      "foot": 2
    },
    "units": 1,
    "rooms": "6 bedrooms · 6 full + 2 half baths",
    "coffee": "Waffle House",
    "meal": "Pineapple Willy’s",
    "walk": "Pineapple Willy’s is about 579 m away and Waffle House is just inside the ten-minute limit at 783 m. Pineapple Willy’s posts a Dec 26 reopening at 11 am after its winter break. In Cahoots serves coffee and breakfast at 9860 S Thomas. The route to its door is uncertain, so it is extra. Check the Thomas Drive sidewalk and crossing with a stroller.",
    "beds": "The manager advertises 20 guests. Four separate rooms have three kings and a queen. Adult nine gets a lower king in one of the other two bedrooms, both with a queen bunk above.",
    "table": "The indoor round table seats ten, plus four at the island. Sliding doors open from the second-floor living area to the pool. A separate kitchenette and outdoor dining table are one flight below.",
    "baby": "The pool immediately outside the main room needs special attention. Confirm barrier, sliding door locks, alarms, stair gates, crib space and whether a lift is available.",
    "work": "An upstairs sitting room offers another place to work. Check upload speed and whether a bedroom has a desk.",
    "note": "The whole group fits around one indoor table. You can see the Gulf from the living room and step out to the pool. Two restaurants are mapped nearby, with two Indian kitchens showing delivery at the pin.",
    "catch": "Outdoor meals are downstairs. Pool access directly from the living area could be hard with a toddler. Nonrefundable.",
    "risk": "Confirm licensed occupancy for ten, current pool alarms, steps to the beach, heat activation, fees and Wi-Fi speed. The primary renter must be at least 25 and stay on site. Check lighting and late-night noise before committing.",
    "links": [
      [
        "Manager",
        "https://www.holidaybeachrentals.com/vacation-rentals/rental/french-kiss/"
      ],
      [
        "Floor area",
        "https://www.expedia.com/Panama-City-Beach-Hotels-French-Kiss-Beachfront-Private-Pool.h20255626.Hotel-Information"
      ],
      [
        "Pineapple Willy’s · beach camera and dates",
        "https://pwillys.com/current-conditions/"
      ],
      [
        "In Cahoots · breakfast",
        "https://incahootspcb.com/"
      ],
      [
        "Airport",
        "https://www.iflybeaches.com/airport-info/directions"
      ],
      [
        "Miami drive",
        "https://www.rome2rio.com/s/Panama-City-Beach/Miami"
      ],
      [
        "Beach conditions",
        "https://www.visitpanamacitybeach.com/plan-your-trip/weather/"
      ]
    ]
  },
  {
    "id": "perfect-view",
    "folder": "perfect-view",
    "name": "A Perfect View",
    "town": "Panama City Beach",
    "region": "Gulf Coast · Florida Panhandle",
    "drive": "~10¼ h",
    "tag": "Gulf front",
    "price": 4851,
    "kind": "Vrbo checkout",
    "date": "Dec 26 – Jan 1",
    "review": "9.8/10 · 45 Vrbo reviews",
    "photoCredit": "Vrbo",
    "warning": "Nonrefundable",
    "sand": "Direct beach",
    "travel": "Northwest Florida Beaches International (ECP) serves this stretch. Allow about 10 hours 10 minutes to Miami by car before stops. Winter afternoons can be cool and the sand quieter. Check the flag and surf conditions daily.",
    "scores": [
      10,
      6,
      8,
      10,
      8,
      6,
      7
    ],
    "hero": [
      28,
      31,
      6
    ],
    "compare": [
      28,
      20,
      0,
      38,
      6
    ],
    "foodCheck": {
      "indianMiles": [
        7.6,
        10.6
      ],
      "foot": 5
    },
    "units": 2,
    "rooms": "3 bedrooms + detached 4th · 3 baths",
    "coffee": "Cinnabon",
    "meal": "Great White Pizza",
    "walk": "Pier Park is across Front Beach Road. Great White Pizza is about 385 m away and Cinnabon about 560 m. Check crossing lights, curb cuts, traffic and holiday hours. The mapped sample includes snacks and dessert shops.",
    "beds": "One booking for up to 11, with three bedrooms in the house and one across the carport. Two kings, two queens and bunks. Adult nine would share a room with a couple. Confirm bunk dimensions and the listing’s conflicting bed counts.",
    "table": "A small round table and sofas sit under the covered deck. The open portion adds a picnic table. Check seats for ten, steps and the route through the living room.",
    "baby": "Keep the crib in the main house. Check space, deck gates, exterior access and beach steps. Confirm any mobility needs across the carport.",
    "work": "The cottage offers separation for calls. Check the reach of the Wi-Fi and desk availability.",
    "note": "A low, covered deck close to the sand and pier activity, plus the deepest walking selection of the three. The fourth bedroom opens across the carport.",
    "catch": "Two doors. Adult nine shares a bedroom. Indian kitchens are farther away. Nonrefundable.",
    "risk": "Confirm occupancy, doors, alarms, indoor area, noise, actual bed sizes and crossing safety. The price covers both spaces.",
    "links": [
      [
        "Pier Park dining",
        "https://www.simon.com/mall/pier-park/dining"
      ],
      [
        "Cinnabon",
        "https://www.simon.com/mall/pier-park/stores/cinnabon"
      ],
      [
        "Airport",
        "https://www.iflybeaches.com/airport-info/directions"
      ],
      [
        "Miami drive",
        "https://www.rome2rio.com/s/Panama-City-Beach/Miami"
      ],
      [
        "Beach conditions",
        "https://www.visitpanamacitybeach.com/plan-your-trip/weather/"
      ]
    ]
  },
  {
    "id": "burnt-bottom",
    "folder": "burnt-bottom",
    "name": "Burnt Bottom",
    "town": "Panama City Beach",
    "region": "Gulf Coast · Florida Panhandle",
    "drive": "~10¼ h",
    "tag": "Gulf front",
    "price": 7443.12,
    "kind": "Airbnb checkout",
    "date": "Dec 26 – Jan 1",
    "review": "4.86/5 · 7 Airbnb reviews",
    "photoCredit": "Airbnb",
    "warning": "24-hour refund window",
    "sand": "Direct beach",
    "travel": "Northwest Florida Beaches International (ECP) serves this stretch. Allow about 10 hours 10 minutes to Miami by car before stops. Winter afternoons can be cool and the sand quieter. Check the flag and surf conditions daily.",
    "scores": [
      10,
      10,
      5,
      10,
      8,
      6,
      8
    ],
    "hero": [
      33,
      6,
      16
    ],
    "compare": [
      33,
      3,
      6,
      8,
      15
    ],
    "foodCheck": {
      "indianMiles": [
        2.5,
        6.0
      ],
      "foot": 2
    },
    "units": 1,
    "rooms": "6 bedrooms · 6 baths",
    "coffee": "Waffle House",
    "meal": "Pineapple Willy’s",
    "walk": "Pineapple Willy’s is about 518 m from the approximate pin. Waffle House is about 722 m away. Pineapple Willy’s posts a Dec 26 reopening at 11 am after its winter break. In Cahoots serves coffee and breakfast at 9860 S Thomas. The route to its door is uncertain, so it is extra. Check the Thomas Drive sidewalk and crossing with a stroller.",
    "beds": "The description gives two king suites downstairs, a king and a queen upstairs and two separate queen bunk rooms. Four couples get their own rooms and adult nine gets a lower queen. Airbnb’s bed icons disagree with the captions. Confirm the layout before paying.",
    "table": "The kitchen opens directly to a covered counter with high seats, looking across the pool and boardwalk to the beach. The dune may hide people closest to the house. Plan to combine the indoor table and counter for ten. Verify seating and the view from a chair.",
    "baby": "Two king rooms on the living floor allow naps close by. Check crib space, slider locks, pool isolation, the boardwalk gate and stairs. The outside counter uses tall chairs.",
    "work": "An upstairs loft offers a second lounge, and a spare bedroom could take calls. Confirm a work surface and upload speed.",
    "note": "The kitchen opens straight to covered seating by the pool. The private walkover starts on that same level, so someone can stay home during a nap and still be part of the afternoon outside.",
    "catch": "Two food stops on foot. The outdoor seats are at a counter and the pool is right there. Check the inconsistent bed labels. Full refund only within 24 hours.",
    "risk": "Recheck cancellation time and the manager’s pool heat charge. Confirm permitted occupancy, access, locks, lighting and noise after dark. The sample is only seven reviews.",
    "links": [
      [
        "Manager",
        "https://www.holidaybeachrentals.com/vacation-rentals/rental/burnt-bottom/"
      ],
      [
        "Floor area",
        "https://www.expedia.com/Panama-City-Beach-Hotels-Burnt-Bottom-Private-Beach-Boardwalk-Pool.h20255585.Hotel-Information"
      ],
      [
        "Pineapple Willy’s · beach camera and dates",
        "https://pwillys.com/current-conditions/"
      ],
      [
        "In Cahoots · breakfast",
        "https://incahootspcb.com/"
      ],
      [
        "Airport",
        "https://www.iflybeaches.com/airport-info/directions"
      ],
      [
        "Miami drive",
        "https://www.rome2rio.com/s/Panama-City-Beach/Miami"
      ],
      [
        "Beach conditions",
        "https://www.visitpanamacitybeach.com/plan-your-trip/weather/"
      ]
    ]
  },
  {
    "id": "azure-201",
    "folder": "azure-201",
    "name": "Azure 201",
    "town": "Okaloosa Island · Fort Walton Beach",
    "region": "Gulf Coast · Florida Panhandle",
    "drive": "~11¼ h",
    "tag": "Gulf front",
    "price": 2711.9,
    "kind": "Vrbo checkout",
    "date": "Dec 26 – Jan 1",
    "review": "9.6/10 · 77 Vrbo reviews",
    "photoCredit": "Vrbo",
    "warning": "Nonrefundable",
    "sand": "Direct beach",
    "travel": "Destin–Fort Walton Beach Airport (VPS) serves the area. Allow roughly 11 hours 10 minutes to Miami by road before stops. Expect cooler Gulf evenings and less predictable beach activity in December.",
    "scores": [
      8,
      7,
      9,
      10,
      8,
      6,
      6
    ],
    "hero": [
      43,
      26,
      33
    ],
    "compare": [
      43,
      0,
      26,
      13,
      33
    ],
    "foodCheck": {
      "indianMiles": [
        1.6,
        2.6,
        6
      ],
      "foot": 5
    },
    "units": 1,
    "rooms": "4 bedrooms · 3 baths",
    "coffee": "Asiago’s Skillet",
    "meal": "FUBAR Pizza Bar",
    "walk": "Stewby’s is about 202 m away. Asiago’s Skillet serves breakfast at about 370 m and FUBAR Pizza Bar is about 451 m away. Several routes cross Santa Rosa Boulevard. Check signals and curb cuts. The map omits one unidentified business.",
    "beds": "Three king rooms and two full beds in room four. The fourth couple would share that room with adult nine. The host lists 12 guests, but verify mattress widths, occupancy for ten and crib space.",
    "table": "The living room and primary bedroom open to a long balcony with a small table. Eight fit at the indoor table and the breakfast bar adds stools. The balcony overlooks the dune. Rejoining the beach means going downstairs and through the resort.",
    "baby": "Check sliding door locks, the balcony railing, pool gates, lift availability and any steps at the end of the shared boardwalk.",
    "work": "No spare bedroom under this sleeping plan. Confirm Wi-Fi and a desk if anyone needs to take calls during naps.",
    "note": "An unusually low total for a second-floor corner condo on the Gulf. Six mapped food stops and three Indian delivery options, two within three miles of the pin. The shared boardwalk leads down to the beach.",
    "catch": "The fourth couple shares a room with adult nine. The balcony sits above the sand. Check the road crossing and confirm the nonrefundable rate.",
    "risk": "Confirm the five-bed configuration, building work, winter pool and beach service, occupancy, entrance lighting and any damage deposit. Minimum booking age 25.",
    "links": [
      [
        "Breakfast",
        "https://asiagoskillet.com/"
      ],
      [
        "Pizza menu",
        "https://fubarfwb.com/food-drink/food-menu/"
      ],
      [
        "Old Bay Steamer",
        "https://oldbaysteamerfwb.com/"
      ],
      [
        "Floor area",
        "https://www.expedia.com/Fort-Walton-Beach-Hotels-Azure-201-4-Bed3-Bath-Direct-Beach-Front-Condo-With-Beach-Service-VIEWS.h71602910.Hotel-Information"
      ],
      [
        "Airport",
        "https://flyvps.com/about/"
      ],
      [
        "Miami drive",
        "https://www.rome2rio.com/s/Fort-Walton-Beach/Miami"
      ]
    ]
  },
  {
    "id": "pugsys-paradise",
    "folder": "pugsys-paradise",
    "name": "Pugsy’s Paradise",
    "town": "Panama City Beach",
    "region": "Gulf Coast · Florida Panhandle",
    "drive": "~10¼ h",
    "tag": "Gulf front",
    "price": 3369.37,
    "kind": "Vrbo checkout",
    "date": "Dec 26 – Jan 1",
    "review": "8.4/10 · 51 Vrbo reviews",
    "photoCredit": "Vrbo",
    "warning": "Nonrefundable",
    "sand": "Direct beach",
    "travel": "Northwest Florida Beaches International (ECP) serves this stretch. Allow about 10 hours 10 minutes to Miami by car before stops. Winter afternoons can be cool and the sand quieter. Check the flag and surf conditions daily.",
    "scores": [
      9,
      7,
      8,
      10,
      6,
      6,
      6
    ],
    "hero": [
      8,
      0,
      10
    ],
    "compare": [
      8,
      10,
      0,
      32,
      2
    ],
    "foodCheck": {
      "indianMiles": [
        8.4,
        11.4
      ],
      "foot": 5
    },
    "units": 1,
    "rooms": "4 bedrooms · 3 baths",
    "coffee": "McDonald’s",
    "meal": "Sandbar Seafood and Deli",
    "walk": "The British Eatery and Sandbar Seafood are under 400 m by the street model. Coffee choices look more limited. Confirm the crossings along Front Beach Road, which businesses still operate and holiday schedules. Pier Park itself is outside the ten-minute count.",
    "beds": "The manager lists three rooms with king beds and a fourth with four queens. There are singles in one king room. The fourth couple gets a bunk room and adult nine shares a room. Confirm lower bed sizes, the bunk ratings and the posted 25+ rule for families with a child.",
    "table": "Broad glass doors face a raised deck with high chairs and a small round table. The dune is visible below. Great for a few people to sit out. Verify the current indoor seating plan for ten and any changes from the older pictures.",
    "baby": "Ask whether a one-year-old is allowed under the age wording. Check room for a crib, deck gaps and locks, stairs, dune route and road access. The zero-step claim needs confirmation.",
    "work": "All bedrooms are occupied. Check whether a door closes off the game area and ask for recent Wi-Fi speeds.",
    "note": "A round table on the beach deck and big living room windows bring the outside in. Six food stops mapped in ten minutes. The two Indian kitchens are over eight miles away.",
    "catch": "Request to book. Nonrefundable. Confirm child eligibility, shared sleeping, the current furniture and deck access. The photos show more than one arrangement.",
    "risk": "Vrbo shows a ten-person price, subject to host acceptance. Verify the age policy for a family, permitted occupancy, current condition, lighting, locks, construction and damage terms. Review score 8.4/10.",
    "links": [
      [
        "Manager and bed plan",
        "https://bensbeachhomes.com/vacation-rentals/pugsys-paradise/"
      ],
      [
        "Second listing",
        "https://www.floridarentals.com/30060/"
      ],
      [
        "Airport",
        "https://www.iflybeaches.com/airport-info/directions"
      ],
      [
        "Miami drive",
        "https://www.rome2rio.com/s/Panama-City-Beach/Miami"
      ],
      [
        "Beach conditions",
        "https://www.visitpanamacitybeach.com/plan-your-trip/weather/"
      ]
    ]
  },
  {
    id:'kokomo-30a',folder:'kokomo-30a',name:'Kokomo · 30A Gulf Front',town:'Old Florida Beach · Santa Rosa Beach',region:'Gulf Coast · Florida Panhandle',drive:'~10½ h',tag:'Gulf front',units:1,
    rooms:'5 bedrooms · 4 baths',price:5674.94,kind:'Vrbo request preview · 6 nights',date:'Dec 26 – Jan 1',review:'9.2/10 · 25 Vrbo reviews',photoCredit:'Vrbo',
    warning:'Nonrefundable · Request to book',
    sand:'Direct beach',coffee:'No café confirmed',meal:'Local Catch · ~8 min',
    walk:'Gated private wooden boardwalk runs straight from the house over the dune onto sugar-white 30A sand. Local Catch Bar & Grill is about 634 m away across 30A. Café Tango has closed and Goatfeathers reports a temporary closure. Heated community pool and coastal dune lake dock inside Old Florida Beach.',
    note:'Standout sub-$6k standalone Gulf-front 30A house: 2,351 ft², 5 real bedrooms (1 King + 6 Queens — reviewed as “perfect for 5 couples”), 4 ocean-facing porches with outdoor dining table, gated boardwalk to sand, and live music a short walk away — less than half the price of Gritz Carlton and Great Expectations.',
    catch:'Request to book, nonrefundable, no private pool (heated community pool in neighborhood), no elevator, and late-Dec Panhandle temps (~64°F) with sparse Indian Uber Eats delivery (1 restaurant).',
    beds:'Five real bedrooms sleeping 14: 2F Master (1 King), two 2F Guest BRs (1 Queen each), and two 1F Guest BRs (2 Queens each). All four couples + Adult #9 get dedicated beds with room to spare.',
    table:'Indoor dining table plus covered porch dining/picnic table overlooking the Gulf; four separate ocean-view porches.',
    baby:'Gated boardwalk entry and gated Old Florida Beach neighborhood; two stories with no elevator — verify stair gates and upper porch railings for a 1-year-old.',
    work:'2,351 ft² across two floors with four separate porches and five bedrooms for quiet call spaces.',
    travel:'VPS (Fort Walton Beach) ~54 min drive; ECP (Panama City) ~55 min. Late-Dec Panhandle averages ~64°F high / ~46°F low.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($5,127.24 + $547.70 tax = $5,674.94, Request to book, nonrefundable). Not submitted. Confirm host acceptance, community pool heating in Dec, and stair gates.',
    scores:[8.4,9.5,6.2,9.8,9.0,7.5,8.0],hero:[18,0,3],compare:[18,8,10,5,0],
    links:[['Vrbo 1416884','https://www.vrbo.com/1416884?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1']]
  },
  {
    id:'le-fortune',folder:'le-fortune',name:'Le Fortune · Beachfront Elevator',town:'Frangista · Miramar Beach',region:'Gulf Coast · Florida Panhandle',drive:'~10¾ h',tag:'Gulf front',units:1,
    rooms:'5 bedrooms · 4 baths',price:6238.54,kind:'Vrbo checkout · 6 nights',date:'Dec 26 – Jan 1',review:'9.6/10 · 7 Vrbo reviews',photoCredit:'Vrbo',
    warning:'Nonrefundable · Instant Book',
    sand:'Direct beach',coffee:'Bad Ass Coffee of Hawaii',meal:'Pascalli Kitchen',
    walk:'Direct beachfront townhouse row right beside The Brookie (~24 m west) with boardwalk straight onto Miramar Beach sand. Four mapped OSM food stops within 764 m (Bad Ass Coffee 251 m, Pascalli Kitchen 497 m, Pompano Joe’s 757 m, Whale’s Tail 764 m).',
    note:'Sister beachfront townhouse right next to The Brookie for $257 less ($6,238.54 all-in, Instant Book): 2,500 ft², 4 private King bedrooms + a 4-Queen room, private elevator, private Gulf-front splash pool, covered sunset dining porch overlooking the sand, and 4 open Indian Uber Eats options.',
    catch:'Attached beachfront townhouse (shared wall), nonrefundable Instant Book, fewer reviews (7 vs 26 on The Brookie), and Scenic Gulf Drive crossing for walkable restaurants.',
    beds:'Five bedrooms sleeping 16: four private King bedrooms (one per couple) plus BR1 with 4 Queen beds for Adult #9 and flexible family overflow.',
    table:'Covered sunset oceanfront dining table on the porch plus indoor dining area and kitchen island.',
    baby:'Private elevator serves the floors (huge win with stroller & grandparents); verify pool barrier/gate, balcony railings, and crib availability.',
    work:'2,500 ft² across three levels with private bedrooms and multiple balconies.',
    travel:'VPS ~45 min drive; ECP ~55 min. Late-Dec Panhandle averages ~64°F high / ~46°F low.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($6,034.26 − $390.00 discount = $5,644.26 + $594.28 tax = $6,238.54, Instant Book, nonrefundable). Not submitted. Confirm pool heat fee and parking cap.',
    scores:[8.8,9.5,8.0,9.8,9.0,8.5,8.2],hero:[0,21,1],compare:[0,2,20,6,21],
    links:[['Vrbo 20217459ha','https://www.vrbo.com/20217459ha?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1']]
  },
  {
    id:'el-dorado-clearwater',folder:'el-dorado-clearwater',name:'El Dorado by the Sea',town:'North Clearwater Beach · Pinellas',region:'Gulf Coast · Central Florida',drive:'~4¼ h',tag:'1 min across street',units:1,
    rooms:'5 bedrooms · 3½ baths',price:6726.55,kind:'Vrbo request preview · 7 nights',date:'Dec 26 – Jan 2',review:'9.4/10 · 60 Vrbo reviews',photoCredit:'Vrbo',
    warning:'7 nights Sat–Sat · Partial refund before Dec 19',
    sand:'Across quiet street (1–2 min)',coffee:'Clearwater Beach cafés (~3m drive)',meal:'Mandalay Ave dining (~3m drive)',
    walk:'Walk straight across a quiet residential North Clearwater Beach street onto the Clearwater Beach boardwalk (1–2 min to sand). No OSM restaurants mapped within 800 m; Pier 60 and Mandalay Ave restaurants are ~3 min drive (~15–20 min walk) south.',
    note:'Warm ~72°F Central Gulf 3,300 ft² standalone Mediterranean home for $6,726.55 all-in for 7 nights Sat–Sat (half the price of Villa Del Sol!), private backyard heated pool, 9.4/10 across 60 reviews, partial refund before Dec 19, and 10 local Indian Uber Eats restaurants (including pure-veg Kamat Vegetarian).',
    catch:'Older classic home (cleanliness 8.6/10; Mar 2026 6/10 review noted it could use updating/decluttering inside and yard upkeep), across a residential street from the beach (not direct on sand), 0 walkable stops under 800 m, and BR5 uses a Queen Futon. Confirm host availability (stale Dec 2024 out-of-country note still in listing).',
    beds:'Five bedrooms sleeping 10: Primary BR1 (1 King), Primary BR2 (1 Queen), Main Floor BR3 (1 Queen), Main Floor BR4 (1 Queen), and BR5 (1 Queen Futon for Adult #9).',
    table:'Indoor wooden dining room table plus poolside patio seating and barbecue grill.',
    baby:'Private backyard heated pool (confirm pool fence/door alarms) and two-story stairs without elevator; bathtubs in 3 of 4 bathrooms.',
    work:'Generous 3,300 ft² across two stories with sunroom overlooking the pool.',
    travel:'TPA (Tampa Intl.) ~42 min drive; PIE ~30 min. Warm ~72°F late-Dec Central Gulf highs.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($6,721.00 − $714.00 discount = $6,007.00 + $719.55 tax = $6,726.55 for 7 nights, Request to book, partial refund if cancelled by Dec 19, 2026, up to $1,000 damage clause). Not submitted.',
    scores:[7.8,8.0,7.2,9.5,8.2,7.2,7.8],hero:[3,14,9],compare:[3,12,2,4,9],
    links:[['Vrbo 291228','https://www.vrbo.com/291228?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1']]
  },
  {
    id:'modern-oceana',folder:'modern-oceana',name:'Modern Oceana · Connected Units',town:'Treasure Island · Pinellas',region:'Gulf Coast · Central Florida',drive:'~4 h',tag:'Gulf front · Joined units',units:2,joined:true,
    rooms:'4 bedrooms · 4 baths',price:7165.41,kind:'Vrbo request preview · 7 nights',date:'Dec 26 – Jan 2',review:'0 Vrbo reviews yet',photoCredit:'Vrbo',
    warning:'7 nights Sat–Sat · Nonrefundable · 0 reviews',
    sand:'Direct beach',coffee:'Gulf Blvd cafés',meal:'Subway (566 m)',
    walk:'Direct Treasure Island beachfront condo building on wide white sand with a shared beachfront sun deck, pool and hot tub. Only 1 OSM food stop within 800 m (Subway 566 m); Gulf Blvd restaurants sit just south. Five local Indian Uber Eats restaurants deliver (including Indian Bistro on Gulf Blvd).',
    note:'Warm ~72°F direct Treasure Island beachfront rental at $7,165.41 all-in for 7 nights Sat–Sat combining two side-by-side units via an internal pass-through door (3,804 ft² on checkout), shared beachfront sun deck and pool, and 5 local Indian Uber Eats options.',
    catch:'Zero Vrbo reviews, nonrefundable Request to book, only 4 bedrooms (2K + 2Q — verify sleeper sofa for Adult #9), all 4 bathrooms are shower-only (no tub for infant), and two joined condo units rather than a standalone private house.',
    beds:'Four bedrooms across two internally connected side-by-side units (2 Kings + 2 Queens for the four couples; sleeps 12 via living-room sleeper sofas — verify Adult #9 bed).',
    table:'Two open kitchens/dining spaces plus shared sunset beachfront sun deck with tables and chairs.',
    baby:'All four bathrooms are shower-only (no bathtub); verify crib, balcony locks, pass-through door layout, and shared pool gating.',
    work:'Two separate living areas across the pass-through door make quiet calls easy.',
    travel:'TPA ~40 min drive; PIE ~30 min. Warm ~72°F late-Dec Central Gulf highs.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($7,737.37 − $1,338.44 discount = $6,398.93 + $766.48 tax = $7,165.41 for 7 nights, Request to book, nonrefundable, up to $750 damage clause). Not submitted. Confirm zero-review history and exact sq ft (1,902 vs 3,804 ft²).',
    scores:[8.4,7.0,6.5,8.5,6.8,6.5,7.5],hero:[0,8,1],compare:[0,7,23,5,8],
    links:[['Vrbo 1286128','https://www.vrbo.com/1286128?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1']]
  },
  {
    id:'hollywood-broadwalk-pool',folder:'hollywood-broadwalk-pool',name:'Hollywood Broadwalk Pool Villa',town:'Hollywood Beach · Broadwalk',region:'Atlantic Coast · South Florida',tag:'1 min to Broadwalk & sand',units:1,
    rooms:'6 bedrooms · 4 baths',price:26519.78,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.2/10 · 24 Vrbo reviews',photoCredit:'Vrbo',
    warning:'$500 refundable deposit · Nonrefundable',
    sand:'Half block to Broadwalk & sand',coffee:'Hollywood Broadwalk cafés',meal:'Taco Beach Shack & Taverna Opa',
    walk:'Aerial confirms a detached house literally half a block (~1 min flat walk) off the Hollywood Beach Broadwalk and turquoise Atlantic sand. 21 mapped OSM food stops within 800 m (8 within 5 min: Logan’s Beach Bar 146 m, Hollywood Brewery 195 m, Taco Beach Shack 274 m, Bonny & Read’s 317 m, Billy’s Stone Crab 320 m, Taverna Opa 357 m). Live Uber Eats: 20 open Indian restaurants + 73 veg results.',
    note:'Warm ~77°F South Florida city-beach contender just $317 above The Broadwalk House ($26,519.78 vs $26,203.12): 2,992 ft², 6 real bedrooms (3 Kings + 4 Queens), private heated backyard pool, hot tub, billiards/ping-pong game room, 21 Broadwalk dining stops on foot, 20 Indian Uber Eats restaurants, and 15 min from FLL / 35 min from Miami.',
    catch:'$1,520 over the $25,000 ceiling (plus $500 refundable deposit), nonrefundable, half a block back from the Broadwalk (not direct ocean-view porch), indoor round dining table seats ~7 (split with poolside table for 9), and unfenced backyard pool.',
    beds:'Six real bedrooms sleeping 12 under one roof: BR1 King, BR2 King, BR3 2 Queens, BR4 Queen, BR5 Queen, BR6 King. Every couple + Adult #9 gets a private King/Queen room with one bedroom to spare.',
    table:'Indoor round dining table seating ~7 plus poolside patio dining table and outdoor BBQ grill.',
    baby:'Two-story home with private heated pool and hot tub (no elevator — confirm pool door alarms/barriers and crib/high chair; listing flags baby-gear friendly). Pool heater turns off if outside temp drops below 65°F (rare in 77°F Hollywood).',
    work:'2,992 ft² with 6 closed bedrooms and a separate billiards/game room for quiet calls.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~35 min. Warm ~77°F late-Dec South Florida highs.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($23,560.52 + $2,959.26 tax = $26,519.78; +$500 refundable deposit = $27,019.78, nonrefundable). Not submitted. Confirm pool safety alarms, dining seating for 9, and holiday parking.',
    scores:[9.0,8.5,10.0,10.0,9.2,7.5,9.5],hero:[2,3,0],compare:[2,0,8,20,3],
    links:[['Vrbo 3003845','https://www.vrbo.com/3003845?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Broadwalk info','https://www.hollywoodfl.org/Facilities/Facility/Details/Hollywood-Beach-amp-Broadwalk-109']]
  },
  {
    id:'toast-to-the-coast',folder:'toast-to-the-coast',name:'Toast to the Coast',town:'Inlet Beach · Edge of Rosemary',region:'Gulf Coast · Florida Panhandle',drive:'~10¼ h',tag:'Gulf front · Ocean pool',units:1,
    rooms:'5 King suites + bunk room · 6½ baths',price:20626.34,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'0 Vrbo reviews yet · Dune Vacation Rentals',photoCredit:'Vrbo',
    warning:'0 reviews · Elevator restricted · Nonrefundable',
    sand:'Direct beach',coffee:'Donut Hole & Rosemary cafés (~10 min)',meal:'Shades at the Loop (677 m)',
    walk:'Direct Gulf-front estate at 323 Pompano St with private wooden boardwalk straight onto white sand and a private covered Gulf-view pool overlooking the beach. OSM maps Shades at the Loop (677 m) and Donut Hole (717 m) inside 800 m, with Rosemary Beach Town Square starting right beyond (~10–12 min walk). Inlet/Rosemary Uber Eats zone: 4 Indian (2 open 62–64 min from PCB + 2 schedule-ahead) + 38 veg.',
    note:'Massive 5,239 ft² four-level direct Gulf-front home right beside Rosemary Beach for $20,626.34 all-in: five private King en-suites plus a 4-bunk room, covered Gulf-front porch with swing and table, private oceanfront swimming pool ($65/day heat), private sand boardwalk, and 5 cruiser bikes.',
    catch:'Zero Vrbo reviews yet, nonrefundable (50% deposit at booking), 4 stories with elevator locked unless pre-arranged for elderly/disabled guests, indoor round table seats ~4–6 (supplement with 6 island stools + porch table), only 2 mapped stops inside 800 m (Rosemary Square ~10–12 min walk), and cooler ~64°F Panhandle weather.',
    beds:'Five private King bedrooms with private en-suite bathrooms (all 4 couples AND Adult #9 each get their own King suite!) plus a 2nd-floor bunk room with 4 bunks.',
    table:'Covered Gulf-front porch dining table and swing chair overlooking the beach, plus indoor ocean-view round dining table (~4–6 seats) and large marble island with 6 stools.',
    baby:'Four stories — Dune Vacation Rentals locks the elevator unless pre-arranged for elderly or disabled guests (confirm in writing for grandparents/stroller!). Also confirm pool barrier/alarms and stair gates.',
    work:'5,239 ft² across four levels with five King en-suites and multiple Gulf-front balconies.',
    travel:'ECP (Panama City) ~30 min drive; VPS ~60 min. ~10¼ hours from Miami. Late-Dec Panhandle highs ~64°F.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($18,665.06 + $1,961.28 tax = $20,626.34, nonrefundable). Not submitted. Confirm elevator authorization, 0-review history, pool heating ($65/day), and 3-vehicle parking cap.',
    scores:[10.0,10.0,7.0,10.0,8.5,6.5,7.5],hero:[6,0,3],compare:[6,4,5,14,0],
    links:[['Vrbo 5360356','https://www.vrbo.com/5360356?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Rosemary Beach guide','https://www.visitsouthwalton.com/blog/first-timers-guide-rosemary-beach/']]
  },
  {
    id:'winston-at-rosemary',folder:'winston-at-rosemary',name:'Winston at Rosemary',town:'Inlet Beach · Edge of Rosemary',region:'Gulf Coast · Florida Panhandle',drive:'~10¼ h',tag:'Pool · 10 Rosemary walks',units:1,
    rooms:'6 King suites (4 main + 2 carriage) · 6 full + 2 half baths',price:12480.97,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.6/10 · 5 Vrbo reviews',photoCredit:'Vrbo',
    warning:'2–5 min to sand · 2 BR in carriage house · Nonrefundable',
    sand:'2–5 min walk',coffee:'Amavida Coffee (648 m)',meal:'Restaurant Paradis & La Crema',
    walk:'Sits at 32 Winston Ln bordering Rosemary Beach: 10 mapped Rosemary Beach stops within 800 m (Shades 323 m, Donut Hole 523 m, Restaurant Paradis 543 m, Wild Olives 603 m, Amavida Coffee 648 m, La Crema 657 m, Edward’s 704 m, Playa Bowls 710 m, Cowgirl Kitchen 715 m, Summer Kitchen Cafe 730 m). Listing claims 1–2 min walk to public beach access, though 32 Winston Ln is ~380–410 m north of the Gulf shoreline (~4–5 min on foot). Inlet/Rosemary Uber Eats zone: 4 Indian (2 open + 2 later) + 38 veg.',
    note:'Strong $12,480.97 value right in the $12k–$15k band bordering lively Rosemary Beach: 3,131 ft² walled whole-property compound with 6 King suites (4 in main house + 2 in detached carriage house), private pool ($65/day heat), putting green, ping-pong, 6 bikes, 9.6/10 across 5 reviews (one praising a 6-month-to-70 family stay), and 10 walkable Rosemary restaurants.',
    catch:'Not direct beachfront (~2–5 min walk south to public beach access), 2 of the 6 King bedrooms sit across the pool courtyard in a 2-story carriage house (though 4 Kings + 4-bunk alcove are inside the main house), elevator locked unless pre-arranged for elderly/disabled guests, nonrefundable, and ~64°F Panhandle winter temps.',
    beds:'Six King bedrooms sleeping 16: 3-story main house holds 4 King bedrooms + built-in 4-bunk alcove (fits all 4 couples in Kings + Adult #9 in bunk or carriage house), plus detached 2-story carriage house with 2 additional King suites with mini kitchens.',
    table:'Indoor wooden dining table seating 8+ plus kitchen island stools and a covered outdoor poolside dining table.',
    baby:'Reviewed positively by a 14-guest family with a 6-month-old and 70-year-olds. Confirm Dune Vacation Rentals elevator access for grandparents, pool alarms/barrier, and stair gates.',
    work:'3,131 ft² with 6 King suites across main house and carriage house plus multiple balconies and 4-car parking.',
    travel:'ECP ~30 min drive; VPS ~60 min. ~10¼ hours from Miami. Late-Dec Panhandle highs ~64°F.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($11,294.26 + $1,186.71 tax = $12,480.97, nonrefundable). Not submitted. Confirm exact walking time to public beach access, elevator access, and pool heat fee ($65/day).',
    scores:[7.2,9.2,8.5,9.5,9.5,7.8,7.8],hero:[3,17,6],compare:[3,6,1,14,17],
    links:[['Vrbo 5057410','https://www.vrbo.com/5057410?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Rosemary Beach guide','https://www.visitsouthwalton.com/blog/first-timers-guide-rosemary-beach/']]
  },
  {
    id:'white-haven-rosemary',folder:'white-haven-rosemary',name:'White Haven · Pinecrest',town:'Inlet Beach · Edge of Rosemary',region:'Gulf Coast · Florida Panhandle',drive:'~10¼ h',tag:'Not beachfront · 10 Rosemary walks',units:1,
    rooms:'6 en-suite bedrooms · 6 baths',price:14010.12,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'8.6/10 · 10 Vrbo reviews',photoCredit:'Vrbo',
    warning:'Inland (~5 min walk) · Spiral stair · Partial refund Dec 19',
    sand:'Inland (~5 min walk)',coffee:'Amavida Coffee (704 m)',meal:'Restaurant Paradis & La Crema',
    walk:'Aerial proves this house sits INLAND inside the gated Pinecrest cluster beside the shared 8-home pool (~325 m / ~5 min walk to the beach boardwalk — NOT direct beachfront despite Vrbo’s title). 10 mapped Rosemary Beach stops within 800 m (Shades 251 m, Donut Hole 464 m, Restaurant Paradis 572 m, Wild Olives 658 m, La Crema 687 m, Amavida 704 m, Edward’s 734 m, Playa Bowls 740 m, Cowgirl Kitchen 746 m, Summer Kitchen Cafe 761 m). Inlet/Rosemary Uber Eats zone: 4 Indian (2 open + 2 later) + 38 veg.',
    note:'One-roof 3,002 ft² 6-bedroom/6-en-suite home bordering Rosemary Beach at $14,010.12 all-in with a rare partial refund window until Dec 19, 2026, 4 King en-suites + 2 twin/bunk en-suites, and 10 walkable Rosemary cafés and restaurants.',
    catch:'Misleading Vrbo "Beachfront" title (aerial confirms ~5 min inland walk inside Pinecrest), shared 8-home community pool only (not private), Aug 2026 6/10 review flagged "very little outdoor space which makes it hard for a large family", and an open spiral staircase inside the main living room (toddler hazard).',
    beds:'Six en-suite bedrooms under one roof: 4 private King en-suites (two 1st-floor, two 2nd-floor) for all 4 couples, plus 1st-floor 2-Twin en-suite and 3rd-floor Full-over-Full bunk + trundle en-suite for Adult #9.',
    table:'Long wooden indoor dining table (~8 seats) plus 4 kitchen island stools, small covered front porch and modest upper bistro balcony.',
    baby:'Open spiral staircase right in the main living area poses a real toddler risk; 3 stories with no elevator. Two 1st-floor King suites help grandparents avoid stairs.',
    work:'3,002 ft² with a dedicated 3rd-floor loft desk area and 6 closed en-suite bedrooms.',
    travel:'ECP ~30 min drive; VPS ~60 min. ~10¼ hours from Miami. Late-Dec Panhandle highs ~64°F.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($12,678.00 + $1,332.12 tax = $14,010.12, partial refund if cancelled by Dec 19, 2026). Not submitted. Weigh its inland walk, small porch and spiral stair carefully against Winston at Rosemary ($1,529 cheaper with private pool).',
    scores:[6.0,8.2,8.5,9.5,8.2,5.5,7.8],hero:[29,2,0],compare:[29,0,1,6,2],
    links:[['Vrbo 4997772','https://www.vrbo.com/4997772?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Rosemary Beach guide','https://www.visitsouthwalton.com/blog/first-timers-guide-rosemary-beach/']]
  },
  {
    id:'feeling-good-seaside',folder:'feeling-good-seaside',name:'Feeling Good Again · Seaside Ave',town:'Seaside Town Center · 30A',region:'Gulf Coast · Florida Panhandle',drive:'~10¼ h',tag:'23 Seaside walks · 8 BR',units:1,
    rooms:'8 en-suite bedrooms · 8½ baths (main house)',price:13504.46,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'8.4/10 · 16 Vrbo reviews · Premier Host',photoCredit:'Vrbo',
    warning:'1 Indian delivery (Holi) · 3 min to sand · Pool pass $280/day',
    sand:'3 min walk (private beach)',coffee:'Black Bear Bread Co. (140 m)',meal:'Great Southern Café & Bud & Alley’s',
    walk:'Right on Seaside Avenue in the heart of Seaside Town Center: 23 mapped OSM food stops ALL within 5 minutes (400 m) — Black Bear Bread Co. (140 m), The Chicken Shack (143 m), Cocina Cubana (144 m), Great Southern Café (152 m), Pickle’s (159 m), Raw & Juicy (160 m), Crepes du Soleil (165 m), Airstream food trucks & amphitheater! Flat ~3 min walk to Seaside’s private East Ruskin beach pavilions (18 RFID beach cards + 6 bikes included). Live Uber Eats check: 1 dedicated Indian restaurant delivers to Seaside — Holi Indian Kitchen Miramar Beach (4.7★ Google / 4.5★ UE, $0.49 long-range fee, lunch & dinner 4:30–8:45 PM CT; full vegetarian Subzi & biryani menu) plus 71 veg results.',
    note:'Unmatched walkable beach-town energy at $13,504.46 all-in (inside the $12k–$15k band): 3,772 ft² main house with 8 en-suite bedrooms (3 Kings + 3 Queens + 2 twin/bunk rooms, including 1st-floor accessible suite), wraparound colonnaded Seaside porch, Gulf-view rooftop deck, 23 dining stops within 5 minutes, and private Seaside beach access.',
    catch:'No walkable Indian restaurant inside Seaside (only 1 delivering Indian kitchen — Holi Miramar Beach ~17 mi west during lunch/dinner hours), 3 min walk off the sand (not direct beachfront), Seaside community pools cost an extra $280/day, optional 2BR guest cottage beside the main house can be rented separately to other guests, steep ladder to rooftop cupola, and nonrefundable.',
    beds:'All 8 en-suite bedrooms are inside the main house for the quoted $13,504.46: 1st floor King + accessible Queen; 2nd floor 2 Kings + 2 Queens + Twin-over-Queen bunk; 3rd floor 3 Twins. Every couple + Adult #9 gets an en-suite bedroom with 3 spare bedrooms.',
    table:'Open main-floor living/dining area, large chef kitchen island (4 stools), plus wide wraparound Seaside Ave rocking-chair porches and rooftop sunset deck.',
    baby:'1st-floor handicap-accessible Queen suite helps grandparents avoid stairs, and 6 private parking spaces are rare in Seaside — but watch the steep vertical ship’s ladder to the rooftop deck around a toddler and verify stair gates.',
    work:'3,772 ft² with 8 en-suite bedrooms (3 spare bedrooms for private offices!) and multiple living areas.',
    travel:'ECP ~45 min or VPS ~50 min drive. ~10¼ hours from Miami. Late-Dec Panhandle highs ~64°F.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($12,198.86 + $1,305.60 tax = $13,504.46, nonrefundable). Not submitted. Confirm whether adjacent 2BR guest cottage is occupied during your stay and plan self-cooked/drove-out Indian meals.',
    scores:[7.5,9.5,7.2,10.0,8.2,7.0,7.8],hero:[0,37,36],compare:[37,2,11,18,0],
    links:[['Vrbo 1561103','https://www.vrbo.com/1561103?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Seaside guide','https://www.visitsouthwalton.com/neighborhoods/seaside/']]
  },
  {
    id:'selah-seaside',folder:'selah-seaside',name:'Selah · Seaside Pool & Tower',town:'Seaside Town Center · 30A',region:'Gulf Coast · Florida Panhandle',drive:'~10¼ h',tag:'23 Seaside walks · Private pool',units:1,
    rooms:'3 main King suites + 1 carriage Queen + 4 daybeds · 4½+ baths',price:16112.70,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'9.0/10 · 4 Vrbo reviews · Premier Host',photoCredit:'Vrbo',
    warning:'1 Indian delivery (Holi) · 3 main BR + carriage · 2 cars max',
    sand:'2 min walk (Gulf tower)',coffee:'Black Bear Bread Co. (194 m)',meal:'Great Southern Café & Bud & Alley’s',
    walk:'At 23 E Ruskin St in Seaside Town Center: 23 mapped OSM food stops ALL within 5 minutes (400 m) — Black Bear Bread Co. (194 m), Cocina Cubana (199 m), The Chicken Shack (212 m), Pickle’s (213 m), Raw & Juicy (214 m), Crepes du Soleil (219 m), Great Southern Café (221 m). Flat ~2 min walk down E Ruskin St to the Ruskin beach pavilion, plus Gulf views from the covered rooftop tower! Live Uber Eats check: 1 dedicated Indian restaurant delivers to Seaside — Holi Indian Kitchen Miramar Beach (4.7★ Google / 4.5★ UE, $0.49 long-range fee, lunch & dinner 4:30–8:45 PM CT; full vegetarian Subzi & biryani menu) plus 71 veg results.',
    note:'Polished 3,224 ft² Seaside home at $16,112.70 all-in with a rare private covered ground-floor pool ($65/day heat), Gulf-view rooftop tower porch overlooking Seaside and the water, Seaside amenity/beach access included, 5 cruiser bikes, and 23 Town Center dining stops within 5 minutes.',
    catch:'No walkable Indian inside Seaside (1 delivering Indian kitchen — Holi Miramar Beach ~17 mi west during lunch/dinner hours), only 3 King bedrooms sit in the main house (Couple #4 takes the detached Carriage House Queen; Adult #9 takes a 3rd-floor daybed), spiral staircase in the 3rd-floor tower, strict 2-car parking limit, 2 min off sand, and nonrefundable.',
    beds:'Four closed bedrooms plus a 3rd-floor lounge: main house has 3 King en-suites on the 2nd floor + 4 plush daybeds on the 3rd floor; detached Carriage House has 1 Queen en-suite + 2nd-floor living/kitchen. Adult #9 sleeps on a 3rd-floor daybed.',
    table:'Indoor oval dining table (~8 seats) + 4 kitchen island stools, plus covered Gulf-view rooftop tower lounge.',
    baby:'Private indoor/covered ground-floor pool and spiral staircase in the 3rd-floor tower both require strict toddler gating/supervision; no elevator.',
    work:'3,224 ft² with 3 main-house King suites, 3rd-floor tower lounge, and separate Carriage House living area.',
    travel:'ECP ~45 min or VPS ~50 min drive. ~10¼ hours from Miami. Late-Dec Panhandle highs ~64°F.',
    risk:'Vrbo checkout preview verified Dec 13, 2026 ET ($14,504.20 + $1,608.50 tax = $16,112.70, nonrefundable). Not submitted. Confirm 2-vehicle parking limit, pool door locks, and Adult #9 daybed comfort.',
    scores:[7.8,8.5,7.2,8.5,9.0,6.2,7.8],hero:[20,0,10],compare:[20,1,17,19,0],
    links:[['Vrbo 4504082','https://www.vrbo.com/4504082?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Seaside guide','https://www.visitsouthwalton.com/neighborhoods/seaside/']]
  },
  {
    id:'seven-isles-8br',folder:'seven-isles-8br',name:'Seven Isles 8BR Waterfront Mansion',town:'Seven Isles · Las Olas · Fort Lauderdale',region:'Atlantic Coast · South Florida',tag:'Waterfront · 7,100 ft² · Elevator',units:1,
    rooms:'8 bedrooms · 9 baths',price:18896.50,kind:'Vrbo checkout',date:'Dec 26 – Jan 1',review:'4.95/5 · 41 Airbnb rev (9.8/10 Vrbo)',photoCredit:'Airbnb',
    warning:'Waterfront (10 min to beach) · Saves $1,309 on Vrbo',
    sand:'Waterfront · 10 min beach',coffee:'Las Olas Blvd cafés (~10–12 min)',meal:'Bombay DARBAR & Las Olas dining',
    walk:'Marked drone aerial confirms a 7,100 ft² waterfront estate on a gated Seven Isles yacht canal just 773 m (~10 min walk) west of Fort Lauderdale Beach and a ~10–12 min stroll out the finger-island bridge to Las Olas Blvd dining (0 stops inside 800 m because of the peninsula street geometry). Live Uber Eats check: 23 open Indian restaurants (led by Bombay DARBAR on Las Olas, The Indian Harbor, Moksha & Bombay Cafe) + 295 veg results.',
    note:'Standout Fort Lauderdale waterfront wow-factor at $18,896.50 all-in on Vrbo (saving $1,309.03 over Airbnb’s $20,205.53 — and $7,307 less than The Broadwalk House!): 7,100 ft², 8 bedrooms/9 baths, private elevator, heated saltwater pool with shaded sun shelf, 360° rooftop terrace, 100-ft deep-water dock, 14-seat dining room, waterfront gym, game area, 5-car parking and 4.95★ across 41 reviews.',
    catch:'Waterfront canal rather than direct sand (~10 min walk to Fort Lauderdale Beach; gated finger island means a ~10–12 min walk out to Las Olas Blvd cafés); Vrbo rate is nonrefundable (Airbnb costs +$1,309 for 24h free cancel + partial refund before Dec 19); unfenced waterfront pool & dock.',
    beds:'Eight bedrooms sleeping 16+: four 2nd-floor suites (3 with waterway balconies) + three 1st-floor waterfront suites + 8th bedroom; includes 4 Kings, double-Queen room and additional Queen rooms so every couple and Adult #9 get private suites with rooms to spare.',
    table:'Indoor dining table seating 14, sunny glass breakfast room by the pool, plus canal-side outdoor dining deck and rooftop terrace.',
    baby:'Private elevator serves the home (huge win for stroller and grandparents!) and 3 ground-floor suites avoid stairs — but confirm pool/waterfront door alarms since the backyard pool and 100-ft canal seawall have no gate.',
    work:'7,100 ft², 8 bedrooms, dedicated waterfront glass gym and multiple lounges give abundant call privacy.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~35–40 min. Warm ~77°F late-Dec South Florida highs.',
    risk:'Live Vrbo checkout verified Dec 13, 2026 ET ($16,875.00 + $2,021.50 tax = $18,896.50, nonrefundable); Airbnb twin 50624136 verified at $20,205.53 (24h free cancel + partial refund Dec 19). Not submitted. Confirm pool heating inclusion and seawall child safety.',
    scores:[8.4,10.0,9.2,10.0,9.8,8.5,9.5],hero:[0,3,20],compare:[0,20,23,8,3],
    links:[['Vrbo 4069383 ($18,897 all-in)','https://www.vrbo.com/4069383?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1'],['Airbnb 50624136 ($20,206 · 4.95★ · 41 rev)','https://www.airbnb.com/rooms/50624136?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01']]
  },
  {
    id:'saltaire-key',folder:'saltaire-key',name:'SaltAire Key · 4-Suite Waterfront',town:'Coral Ridge · Fort Lauderdale',region:'Atlantic Coast · South Florida',tag:'Waterfront · 4 suites · 7 nights',units:1,
    rooms:'6 bedrooms across 4 suites · 6 baths',price:19504.83,kind:'Vrbo checkout · 7 nights',date:'Dec 26 – Jan 2',review:'5.0/5 · 28 Airbnb rev (7.4/10 Vrbo)',photoCredit:'Airbnb',
    warning:'7 nights · 4-suite compound · 8 min drive to beach',
    sand:'Waterfront · 8m drive to beach',coffee:'Coral Ridge cafés (drive)',meal:'Las Olas / Federal Hwy (drive)',
    walk:'Secluded Coral Ridge canal cul-de-sac (~3 km / 8-min drive to Fort Lauderdale Beach; 0 OSM dining stops inside 800 m). Live Fort Lauderdale Uber Eats zone delivers from 23 open Indian restaurants (Bombay DARBAR, The Indian Harbor, Moksha, Bombay Cafe) + 295 veg results.',
    note:'User-flagged 5.0★/28-review waterfront compound at $19,504.83 all-in on Vrbo for 7 nights Sat–Sat ($2,786/nt; saves $568.26 vs Airbnb’s $20,073.09): wide yacht canal frontage, curved heated pool, al-fresco dining for 8, built-in office, 10-car driveway and beach gear included.',
    catch:'NOT one single open house — layout splits 6 bedrooms across 4 separate suites (Suite One 3BR + Suites Two, Three and Four 1BR each with mini kitchens) around the private pool yard; secluded residential canal with 0 walkable restaurants or beach (~8 min drive); owner’s boat may be docked with side-entrance access; Vrbo 7.4/10 vs Airbnb 5.0★.',
    beds:'Six bedrooms and 6 baths across 4 suites booked exclusively as one whole compound: Suite 1 (3BR) + Suites 2, 3 and 4 (1BR each with living/kitchenette). Every couple and Adult #9 get private rooms and baths.',
    table:'Al fresco poolside waterfront dining table for 8, covered outdoor waterfront patio dining, plus separate dining nooks inside each suite (note: no single huge indoor dining hall for 10).',
    baby:'Flat courtyard around an unfenced heated pool and direct canal seawall — confirm pool/canal safety barriers and check whether splitting across 4 exterior suite doors works with baby monitors.',
    work:'Dedicated built-in home office desk plus four separate suite living spaces for quiet calls.',
    travel:'Fort Lauderdale (FLL) ~18 min drive; Miami (MIA) ~42 min. Warm ~77°F late-Dec highs.',
    risk:'Live Vrbo checkout verified Dec 13, 2026 ET ($17,511.48 + $1,993.35 tax = $19,504.83 for 7 nts, nonrefundable); Airbnb twin 47710123 verified at $20,073.09 (24h free cancel + partial refund Dec 19). Not submitted. Verify why Vrbo rating is 7.4 vs Airbnb 5.0 and confirm boat-dock privacy.',
    scores:[6.2,8.8,7.8,9.2,9.2,7.2,8.8],hero:[3,0,9],compare:[0,9,5,16,3],
    links:[['Vrbo 3156541 ($19,505 · 7 nts)','https://www.vrbo.com/3156541?chkin=2026-12-26&chkout=2027-01-02&adults=9&children=1_1'],['Airbnb 47710123 ($20,073 · 5.0★ · 28 rev)','https://www.airbnb.com/rooms/47710123?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02']]
  },
  {
    id:'hollywood-north-lake-7br',folder:'hollywood-north-lake-7br',name:'Hollywood North Lake 7BR Waterfront',town:'Hollywood Lakes · North Lake',region:'Atlantic Coast · South Florida',tag:'Waterfront · 7–10m beach walk',units:1,
    rooms:'7 bedrooms · 5½ baths',price:24744.97,kind:'Airbnb checkout',date:'Dec 26 – Jan 1',review:'4.82/5 · 108 Airbnb rev (9.4/10 Vrbo)',photoCredit:'Airbnb',
    warning:'$1,000–$2,000 deposit · Saves $1,824 on Airbnb',
    sand:'Waterfront · 7–10 min beach',coffee:'Hollywood Broadwalk cafés (~7–10 min)',meal:'Broadwalk & Hollywood dining',
    walk:'Marked drone aerial places this waterfront house right on Hollywood’s North Lake with the Hollywood Beach Broadwalk and Atlantic sand just 473 m straight east (~7–10 min walk across the bridge; 0 OSM dining stops inside 800 m because of the bridge approach). Live Hollywood Uber Eats delivers from 20 open Indian restaurants + 73 veg results.',
    note:'Rare true waterfront + beach-walkable South Florida house under $25k ($24,744.97 all-in on Airbnb, saving $1,823.93 over Vrbo’s $26,568.90!): 7 real bedrooms (5 Kings + two 2-Queen rooms!), fenced heated pool, private boat dock on North Lake, 12-seat indoor dining table, pool table, 4.82★ across 108 reviews and 15 min FLL / 35 min MIA.',
    catch:'Requires $1,000–$2,000 refundable holiday security deposit ($1,000 on checkout; house rules cite $1,500 + $500 holiday deposit); 7–10 min bridge walk to Broadwalk/sand; one review noted sleek modern vibe with missing shower shelves/towel hooks; pool heat carries an added fee.',
    beds:'Seven real bedrooms sleeping 14 under one roof: 5 private King bedrooms (four en-suite, incl. water-view primary with soaking tub) plus 2 pool-access bedrooms with 2 Queen beds each.',
    table:'Indoor dining table seating 12 plus 3 kitchen counter stools and a covered outdoor poolside dining lounge.',
    baby:'BACKYARD POOL IS FENCED (rare toddler safety bonus in South Florida!) and a past family review praised the open floorplan and baby walker — still confirm dock/seawall safety and stair gates.',
    work:'Seven closed bedrooms across two floors give easy quiet call space; 4-vehicle driveway parking.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~35 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb checkout verified Dec 13, 2026 ET ($21,898.20 + $2,846.77 tax = $24,744.97, 24h free cancel + $1,000 deposit); Vrbo twin 2256764 verified at $26,568.90 (+$1,000 deposit). Not submitted. Clarify exact holiday deposit ($1,000 vs $2,000) and pool heating fee.',
    scores:[8.6,9.5,9.0,10.0,9.0,8.2,9.5],hero:[2,0,19],compare:[2,19,21,32,0],
    links:[['Airbnb 48733369 ($24,745 · 108 rev)','https://www.airbnb.com/rooms/48733369?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Vrbo 2256764 ($26,569 · 9.4/10)','https://www.vrbo.com/2256764?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1']]
  },
  {
    id:'luna-seven-isles',folder:'luna-seven-isles',name:'Luna Fort Lauderdale · Seven Isles',town:'Seven Isles · Las Olas · Fort Lauderdale',region:'Atlantic Coast · South Florida',tag:'Waterfront · 3 OSM walks · 8m beach',units:1,
    rooms:'5 bedrooms · 5 baths',price:21731.03,kind:'Airbnb request preview',date:'Dec 26 – Jan 1',review:'4.5/5 · 6 Airbnb reviews',photoCredit:'Airbnb',
    warning:'BR2–4 twin-XL convertibles · Request to book',
    sand:'Waterfront · 8 min beach',coffee:'Bariloche Gourmet & Beach House',meal:'Las Olas Beach dining (3 stops)',
    walk:'Closest Seven Isles waterfront home to Fort Lauderdale Beach (626 m / ~8 min walk) and the ONLY FLL waterfront home with mapped OSM food stops inside 800 m (3 stops: Bariloche Gourmet, Beach House Las Olas, Mancora Ceviche Bar). Live Uber Eats: 23 open Indian restaurants (Bombay DARBAR on Las Olas, The Indian Harbor, Moksha) + 295 veg results.',
    note:'Gated Seven Isles Intracoastal residence at $21,731.03 all-in (24h free cancel + partial refund before Dec 19): wide yacht canal dockage, heated pool & hot tub, outdoor kitchen & patio, billiards/Xbox game room, two-story grand living room, 3 walkable restaurants and an 8-min stroll to Fort Lauderdale Beach.',
    catch:'Only BR1 has a native King bed (BR2, BR3 & BR4 use twin-XL pairs joined with King adaptors; BR5 has 2 double bunk beds); lower review count/score (4.5★ across 6 reviews, one citing a curt booking agent and last-minute landscaping); Request to book; unfenced pool/canal.',
    beds:'Five bedrooms and 5 baths: BR1 King, BR2–BR4 two XL Twins each (host converts to Kings with bridge adaptors on request), BR5 two Double Bunk Beds.',
    table:'Indoor dining table, spacious granite chef’s kitchen island, plus covered waterfront patio dining and outdoor kitchen.',
    baby:'Unfenced waterfront pool, hot tub and deep-water Intracoastal dock require constant toddler vigilance; two-story layout without elevator.',
    work:'Multiple living lounges, game room and 5 bedrooms separate calls cleanly.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~35–40 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb Request to book checkout verified Dec 13, 2026 ET ($19,231.00 + $2,500.03 tax = $21,731.03, 24h free cancel + partial refund Dec 19). Not submitted. Confirm King adaptor setup and host communication before requesting.',
    scores:[8.4,8.8,9.4,8.8,7.8,7.2,9.5],hero:[0,1,4],compare:[1,4,34,15,0],
    links:[['Airbnb 826618785075634791 ($21,731)','https://www.airbnb.com/rooms/826618785075634791?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01']]
  },
  {
    id:'all-glass-las-olas',folder:'all-glass-las-olas',name:'All-Glass Las Olas Waterfront',town:'Seven Isles · Las Olas · Fort Lauderdale',region:'Atlantic Coast · South Florida',tag:'Waterfront · Free cancel Dec 25',units:1,
    rooms:'5–6 en-suite bedrooms · 6–6½ baths',price:20745.67,kind:'Airbnb request preview',date:'Dec 26 – Jan 1',review:'0 listing reviews (host 3–10 other rev)',photoCredit:'Airbnb',
    warning:'Free cancel until Dec 25 · 0 listing reviews · Request',
    sand:'Waterfront · 12 min beach',coffee:'Las Olas Blvd cafés (~12 min)',meal:'Bombay DARBAR & Las Olas dining',
    walk:'Modern all-glass waterfront villa on a Seven Isles / Las Olas canal ~887 m (~12 min walk) from Fort Lauderdale Beach and a short stroll/2-min Uber to Las Olas Blvd dining (0 OSM stops inside 800 m due to island geometry). Live Uber Eats: 23 open Indian restaurants (Bombay DARBAR, The Indian Harbor, Moksha) + 295 veg results.',
    note:'Architectural all-glass indoor-outdoor waterfront showcase with RARE **Free Cancellation until Dec 25** (zero risk while finalizing plans!): $20,745.67 all-in for 6 nights (5BR/6BA listing 1263884833572462317) OR $22,033.87 all-in for 7 nights (6BR/6.5BA listing 1729634358343037172 — only +$1,288 for an extra night & bedroom!), waterfront pool + hot tub + canal dock.',
    catch:'Zero listing-specific reviews yet on either duplicate Airbnb listing (host has only 3–10 reviews on other properties); Request to book requires host approval; exact bed sizes per room are not itemized in the listing text; unfenced glass-edge pool and waterfront dock.',
    beds:'Offered as 5BR/6BA (6 beds, 6 nts) or 6BR/6.5BA (9 beds, 7 nts) — every bedroom has its own en-suite bath, and photos show spacious King and double-Queen suites (confirm exact bed map in writing before requesting).',
    table:'Indoor marble dining hall, kitchen island seating, plus glass-walled poolside outdoor dining table right off the living room.',
    baby:'All-glass walls opening straight onto an unfenced waterfront pool, hot tub and canal seawall require strict toddler supervision; confirm door locks and stair layout.',
    work:'Multiple open living/bar spaces and 5–6 en-suite bedrooms.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~35–40 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb Request to book checkouts verified Dec 13, 2026 ET: 6 nts = $20,745.67 (listing 1263884833572462317) and 7 nts = $22,033.87 (listing 1729634358343037172), both with Free Cancellation before Dec 25, 2026. Not submitted. Verify zero-review history and exact bed list.',
    scores:[8.2,9.2,9.2,9.2,7.2,7.0,9.5],hero:[3,0,5],compare:[5,0,2,4,3],
    links:[['Airbnb 6 nts ($20,746 · Free cancel Dec 25)','https://www.airbnb.com/rooms/1263884833572462317?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Airbnb 7 nts ($22,034 · Free cancel Dec 25)','https://www.airbnb.com/rooms/1729634358343037172?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02']]
  },
  {
    id:'mango-key',folder:'mango-key',name:'Mango Key · Harbor Beach (No Canal)',town:'Harbor Beach · Fort Lauderdale',region:'Atlantic Coast · South Florida',tag:'No canal · Same host as Hendrick Key',units:1,
    rooms:'5 bedrooms · 4½ baths',price:16530.00,primaryChannel:'Latitude Key Direct',kind:'Latitude Key direct quote',date:'Dec 26 – Jan 2',review:'4.2/5 · 5 Airbnb rev (4 are 5★; Oct ’26 pool heater issue)',photoCredit:'Latitude Key',
    warning:'No canal · Saves $1,065 direct · Verify pool heater',
    sand:'No canal · 10 min beach',coffee:'Harbor Beach & 17th St cafés',meal:'Sea Level (9m) & Las Olas dining',
    walk:'Harbor Beach cul-de-sac ~10 min walk (or 1-min golf cart) to Fort Lauderdale Beach & oceanfront dining at Sea Level (713 m mapped on OSM) plus 15th St Fisheries nearby; 5-min ride to Las Olas Blvd. Live Uber Eats delivers from 23 open Indian restaurants (Bombay DARBAR, The Indian Harbor, Moksha) + 295 veg results.',
    note:'Same luxury operator (Latitude Key) that everyone loved on Hendrick Key, but ONE single two-story house with ZERO canal or open lake edge and $7,794 cheaper ($16,530 all-in direct for 7 nights Dec 26–Jan 2, saving $1,065 over Airbnb’s $17,595!). Huge hedge-enclosed fenced yard, oversized heated pool + hot tub, covered indoor-outdoor dining porch, 10-seat indoor table, beach gear and optional street-legal golf cart ($1,050/wk).',
    catch:'4.2★ Airbnb rating across 5 reviews: 4 are 5★ (including last week), while 1 Oct 2026 review gave 1★ after a broken pool/hot-tub heater and refund dispute with Latitude Key—get working pool/spa heat confirmed in writing before payment; unfenced swimming pool inside the fenced yard (ask about removable mesh fence); 7-night NYE minimum.',
    beds:'Five real bedrooms under one roof sleeping up to 10 adults + 4 kids: 4 private King/Queen suites (primary includes gym equipment; upstairs suite has private balcony) plus BR5 with TWO Queen beds—zero bunks or sofa beds.',
    table:'10-seat indoor dining table plus an 8-seat covered wood-deck outdoor dining porch and covered sofa lounge opening directly through sliding glass walls.',
    baby:'ZERO open canal or lake edge! Completely hedge-enclosed fenced backyard with turf lawn and Pack ’n Play crib; swimming pool itself is unfenced inside the yard, so confirm door locks or a rental mesh baby pool fence.',
    work:'Gigabit Wi-Fi, 5 private bedrooms and three separate indoor/outdoor lounges make calls easy; 6-car driveway.',
    travel:'Fort Lauderdale (FLL) ~12 min drive; Miami (MIA) ~35 min. Warm ~77°F late-Dec highs.',
    risk:'Live Latitude Key direct quote verified Dec 13, 2026 ET ($14,200 + $495 cleaning + $1,835 tax = $16,530.00 for 7 nts; Airbnb 1750016533523353056 verified at $17,595.12). Confirm pool & hot-tub heater status and written cancellation policy before paying.',
    scores:[8.6,9.5,9.0,9.6,9.2,8.4,9.5],hero:[0,2,1],compare:[0,1,2,3,5],
    links:[['Latitude Key Direct ($16,530 · 7 nts)','https://latitudekey.com/rentals/MangoKey/?checkin=2026-12-26&checkout=2027-01-02&guests=10'],['Airbnb 1750016533523353056 ($17,595 · 4.2★)','https://www.airbnb.com/rooms/1750016533523353056?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02']]
  },
  {
    id:'victoria-park-luxe',folder:'victoria-park-luxe',name:'Victoria Park Luxe New Build (No Canal)',town:'Victoria Park · Las Olas · Fort Lauderdale',region:'Atlantic Coast · South Florida',tag:'No canal · 0.28 mi from Hendrick Key',units:1,
    rooms:'5 en-suite bedrooms · 5½ baths',price:22174.36,kind:'Airbnb checkout',date:'Dec 26 – Jan 1',review:'4.86/5 · 22 Airbnb Luxe reviews',photoCredit:'Airbnb',
    warning:'No canal · 6 nts under $25k · Floating stairs',
    sand:'No canal · 15m Las Olas walk',coffee:'Las Olas Blvd cafés (~14 min)',meal:'Bombay DARBAR & Las Olas (0.83 mi)',
    walk:'Located in leafy Victoria Park just 0.28 miles from Hendrick Key and ~0.83 mi (~14–15 min walk) north of Las Olas Blvd dining (Bombay DARBAR, Luigi’s, Press & Grind) and ~1.47 mi to Fort Lauderdale Beach (0 OSM food stops inside 800 m because of residential zoning). Live Uber Eats: 23 open Indian restaurants + 295 veg results.',
    note:'Closest zero-canal alternative to Hendrick Key by location AND design: Airbnb Luxe modern architectural new build with 20-ft retractable glass walls opening onto a completely walled/hedged courtyard heated pool, covered wood-ceiling loggia, turf lawn, 10-seat glass dining table, wine wall and 5 en-suite bedrooms (4.86★ across 22 reviews) at $22,174.36 all-in for 6 nights.',
    catch:'Unfenced narrow courtyard pool directly outside the glass sliders plus an interior floating open-riser staircase (ask host about mesh pool fence & stair gates); 7 nights Dec 26–Jan 2 is $25,342.09 ($342 over limit); pool heat fee extra.',
    beds:'Five en-suite bedrooms (5.5 baths): BR1 King, BR2 King, BR3 step-free downstairs King + Double, BR4 Queen, BR5 Queen—every couple and adult 9 gets an en-suite bedroom.',
    table:'10-seat glass dining table beside the floor-to-ceiling wine wall and retractable courtyard doors, plus 4 kitchen island stools and a covered outdoor lounge.',
    baby:'ZERO open canal or lake! Solid black privacy fence + tall hedges fully enclose the yard, with crib, Pack ’n Play and step-free ground-floor BR3; verify mesh pool fence for the narrow courtyard pool and supervision around the open-riser stairs.',
    work:'Five private en-suite bedrooms, bright chef’s kitchen and separate courtyard loggia give plenty of work zones.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~38 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb Luxe checkout verified Dec 13, 2026 ET ($19,623.33 + $2,551.03 tax = $22,174.36 for 6 nts; 7 nts $25,342.09). 24h free cancel + partial refund before Dec 19. Confirm pool heating fee and baby pool barrier option.',
    scores:[7.8,9.6,9.2,9.8,7.6,7.6,9.5],hero:[3,0,8],compare:[3,12,9,1,6],
    links:[['Airbnb Luxe 6 nts ($22,174 · 4.86★)','https://www.airbnb.com/rooms/1365234866847540566?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Airbnb Luxe 7 nts ($25,342)','https://www.airbnb.com/rooms/1365234866847540566?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02']]
  },
  {
    id:'rio-vista-5king',folder:'rio-vista-5king',name:'AvantStay 5-King Designer Mansion (No Canal)',town:'Tarpon River · Las Olas · Fort Lauderdale',region:'Atlantic Coast · South Florida',tag:'No canal · 4,676 ft² · 5 King BRs',units:1,
    rooms:'5 King bedrooms · 5 baths',price:17742.68,kind:'Airbnb checkout',date:'Dec 26 – Jan 1',review:'New AvantStay listing · 0 reviews yet',photoCredit:'Airbnb',
    warning:'No canal · 0 reviews yet · ~3 mi to beach',
    sand:'No canal · 1.1 mi Las Olas',coffee:'Wells Coffee & Tarpon River (~12m)',meal:'Pummarola, Bodega & Las Olas',
    walk:'Residential Tarpon River / Rio Vista street with Downtown Fort Lauderdale skyline views, ~1.11 mi to Las Olas Blvd dining (Wells Coffee, Pummarola Pizza, Bodega Taqueria sit ~11–14 min on foot across the river; 0 OSM stops inside 800 m) and ~3 mi drive to Fort Lauderdale Beach. Live Uber Eats: 23 open Indian restaurants + 295 veg results.',
    note:'Massive 4,676 ft² brand-new designer mansion at $17,742.68 all-in for 6 nights where EVERY SINGLE ONE of the 5 bedrooms has a King bed and full bath! Tall horizontal cedar privacy fence encloses a resort 28×14 ft heated pool, spillover spa, covered summer kitchen and outdoor dining—ZERO canal or lake anywhere near the property.',
    catch:'Brand-new AvantStay listing with 0 listing reviews yet; ~3 mi drive to the beach; unfenced swimming pool inside the cedar-fenced yard plus interior open-riser floating stairs; non-refundable after 24 hours.',
    beds:'Five bedrooms = FIVE KING BEDS and five full bathrooms (4,676 ft²): all four couples and adult 9 get their own private King suite.',
    table:'10-seat solid-wood indoor dining table under 20-ft ceilings, oversized marble kitchen island, plus covered outdoor dining table and summer kitchen.',
    baby:'ZERO open canal or lake! Fully enclosed by tall horizontal cedar fencing; confirm rental mesh pool safety fence for the 28×14 ft heated pool and stair safety around the floating staircase.',
    work:'4,676 ft² with two separate living lounges and five private King bedrooms makes remote work effortless.',
    travel:'Fort Lauderdale (FLL) ~10 min drive; Miami (MIA) ~35 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb checkout verified Dec 13, 2026 ET ($19,182.33 - $3,480.84 discount + $2,041.19 tax = $17,742.68; 24h free cancel, non-refundable after). Verify AvantStay check-in details and pool heat inclusion.',
    scores:[6.8,9.8,9.0,10.0,8.8,7.4,9.5],hero:[0,4,2],compare:[4,2,13,3,1],
    links:[['Airbnb 1832958744263890387 ($17,743 · 5 Kings)','https://www.airbnb.com/rooms/1832958744263890387?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01']]
  },
  {
    id:'hollywood-modern-6br',folder:'hollywood-modern-6br',name:'Hollywood Lakes Single-Story 6BR Villa (No Canal)',town:'Hollywood Lakes · Hollywood',region:'Atlantic Coast · South Florida',tag:'No canal · Single-story · 4 Kings',units:1,
    rooms:'6 bedrooms · 4 baths',price:14905.15,kind:'Airbnb request preview',date:'Dec 26 – Jan 1',review:'Superhost · New listing (0 rev yet)',photoCredit:'Airbnb',
    warning:'No canal · Single-story · 0 reviews · Request',
    sand:'No canal · 1.2 mi Broadwalk',coffee:'Hollywood Lakes / Broadwalk (~5m ride)',meal:'Hollywood Blvd & Broadwalk',
    walk:'Leafy Hollywood Lakes residential street ~1.22 mi (~5-min drive) to Hollywood Beach Broadwalk and ~25–30 min to Miami (0 OSM stops inside 800 m). Live Uber Eats: 20 open Indian restaurants (Sajna, Bombay DARBAR, The Indian Harbor) + 73 veg results.',
    note:'Rare SINGLE-STORY (zero stairs for the baby!) brand-new black-and-white designer 6BR villa at $14,905.15 all-in for 6 nights: 4 Kings + 2 Queens, 10-seat indoor dining table, chef’s kitchen, heated pool at NO EXTRA CHARGE and covered outdoor bar in a fully fenced private backyard—ZERO canal or lake!',
    catch:'New listing (0 reviews yet, though hosted by a Superhost); Request to book requires host approval; ~5-min ride to the beach; unfenced swimming pool inside the fenced yard (confirm mesh pool fence & door locks).',
    beds:'Six single-story bedrooms and 4 baths (incl. dedicated pool bath): 4 private King bedrooms + 2 Queen bedrooms—everyone gets a real private bedroom with zero stairs.',
    table:'10-seat indoor dining table right off the open white-and-oak kitchen, waterfall island stools, plus covered poolside outdoor bar and lounge.',
    baby:'HUGE TODDLER BONUS: SINGLE-STORY (zero stairs!) and ZERO open canal or lake! Fully black-fenced private backyard with turf lawn; confirm pool safety fence/door alarms since pool opens from the patio.',
    work:'Six closed bedrooms and an expansive open great room make remote work easy.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~25–30 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb Request to book checkout verified Dec 13, 2026 ET ($16,413.00 - $3,222.60 discount + $1,714.75 tax = $14,905.15; 24h free cancel + partial refund Dec 19). Verify Superhost track record and pool door locks.',
    scores:[7.4,9.6,8.8,9.8,9.6,8.2,9.5],hero:[0,3,5],compare:[0,5,8,4,3],
    links:[['Airbnb 1830719002870741896 ($14,905 · 1-story)','https://www.airbnb.com/rooms/1830719002870741896?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01']]
  },
  {
    id:'hollywood-beach-villa',folder:'hollywood-beach-villa',name:'Hollywood Beach Villa · 0.53 mi to Broadwalk (No Canal)',town:'Hollywood Lakes · Near Broadwalk',region:'Atlantic Coast · South Florida',tag:'No canal · 7 nts · 0.53 mi Broadwalk',units:1,
    rooms:'5 bedrooms · 4 baths',price:11423.17,primaryChannel:'Airbnb',kind:'Airbnb request preview',date:'Dec 26 – Jan 2',review:'4.78/5 · 80 rev (twin 4.75/5 · 122 rev)',photoCredit:'Airbnb',
    warning:'No canal · 7 nts · Saves $1,014 vs twin',
    sand:'No canal · 10m walk Broadwalk',coffee:'Broadwalk cafés (~10 min walk)',meal:'Margaritaville & Broadwalk (0.53 mi)',
    walk:'Closest zero-canal budget pool villa to Hollywood Beach Broadwalk—just 0.53 mi (~10–12 min walk across the Hollywood Blvd bridge) to Margaritaville, Taco Beach Shack, Bonny & Read’s and 23 Broadwalk cafés (0 OSM stops inside 800 m by road due to the bridge approach). Live Uber Eats: 20 open Indian restaurants + 73 veg results.',
    note:'Standout South Florida value at $11,423.17 all-in for a FULL 7 NIGHTS (Dec 26–Jan 2)—saving $1,013.61 over its identical duplicate listing 10223108 ($12,436.78, 202 combined reviews at ~4.76★!). Solid white-fenced private backyard with heated pool, outdoor dining, double-height living room, pool table and 5BR/4BA (3 Kings + 2 Queens + 2 Doubles)—ZERO canal or lake.',
    catch:'Request to book; non-refundable after 24 hours; two-story layout with red wooden staircase; unfenced swimming pool inside the fenced backyard; aesthetic is bright older Florida style rather than ultra-modern.',
    beds:'Five bedrooms and 4 baths (plus an extra enclosed bonus room): 3 King bedrooms + BR3 with 2 Queens + BR5 with 2 Doubles—plenty of room for 4 couples + adult 9.',
    table:'8–10 seat indoor dining table plus poolside outdoor dining table and kitchen island.',
    baby:'ZERO open canal or lake! Solid tall white privacy fence surrounds the pool yard, and Pack ’n Play crib is provided; verify pool safety fence/door locks and staircase gate.',
    work:'Five bedrooms, two-story separation and game room offer easy quiet call areas.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~25–30 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb Request to book checkout verified Dec 13, 2026 ET ($10,109.00 + $1,314.17 tax = $11,423.17 for 7 nts; duplicate listing 10223108 verified at $12,436.78). Confirm exact address and pool heating terms.',
    scores:[8.2,8.6,9.0,9.4,9.8,8.2,9.5],hero:[12,1,2],compare:[12,1,2,3,15],
    links:[['Airbnb 38956322 ($11,423 · 7 nts · 80 rev)','https://www.airbnb.com/rooms/38956322?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02'],['Airbnb Twin 10223108 ($12,437 · 122 rev)','https://www.airbnb.com/rooms/10223108?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-02']]
  },
  {
    id:'hollywood-lakes-8br',folder:'hollywood-lakes-8br',name:'Hollywood Lakes 8BR Resort Estate (No Canal)',town:'Hollywood Lakes · Near Broadwalk',region:'Atlantic Coast · South Florida',tag:'No canal · 4.95★ (113 rev) · 8BR',units:1,
    rooms:'8 bedrooms · 6 baths',price:25422.74,kind:'Airbnb request preview',date:'Dec 26 – Jan 1',review:'4.95/5 · 113 Airbnb reviews (Guest Favorite)',photoCredit:'Airbnb',
    warning:'No canal · $423 over $25k · Request',
    sand:'No canal · 0.66 mi Broadwalk',coffee:'Broadwalk cafés (~12 min walk)',meal:'Hollywood Broadwalk & Blvd',
    walk:'Quiet Hollywood Lakes pocket just 0.66 mi (~12–14 min walk over the bridge or 3-min Uber) to Hollywood Beach Broadwalk, Margaritaville and Taco Beach Shack (0 OSM stops inside 800 m by road). Live Uber Eats: 20 open Indian restaurants + 73 veg results.',
    note:'Highest-rated large zero-canal estate in South Florida: 4.95★ Guest Favorite across 113 reviews! Massive 8BR/6BA home with a huge solid-walled private backyard enclosing a curved heated pool, turf mini-golf putting green, giant chess set, 10+ seat indoor dining hall and full crib + high chair + Pack ’n Play—ZERO canal or lake.',
    catch:'$422.74 over the $25,000 limit ($25,422.74 all-in for 6 nights); Request to book; unfenced curved pool inside the walled backyard; interior is bright modern-coastal rather than architectural-minimalist.',
    beds:'Eight bedrooms and 6 baths (3 Kings + 5 Queens + 2 Twins across 7–8 sleeping rooms): huge surplus of private rooms so every couple, adult 9 and baby get dedicated rooms.',
    table:'10+ seat indoor dining table beside the open white chef’s kitchen and bar stools, plus poolside outdoor dining and lounge seating.',
    baby:'ZERO open canal or lake! Aerial confirms a tall continuous solid white privacy wall enclosing the entire yard, plus crib, high chair and Pack ’n Play; confirm removable pool safety fence and door locks.',
    work:'Eight closed bedrooms and multiple living lounges make work calls completely isolated.',
    travel:'Fort Lauderdale (FLL) ~15 min drive; Miami (MIA) ~25–30 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb Request to book checkout verified Dec 13, 2026 ET ($22,498.00 + $2,924.74 tax = $25,422.74, $422.74 over target; 24h free cancel + partial refund Dec 19).',
    scores:[8.0,9.4,9.0,10.0,6.6,9.2,9.5],hero:[0,4,1],compare:[0,1,4,3,13],
    links:[['Airbnb 45735323 ($25,423 · 4.95★ · 113 rev)','https://www.airbnb.com/rooms/45735323?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01']]
  },
  {
    id:'lbts-pickleball-6br',folder:'lbts-pickleball-6br',name:'Lauderdale-by-the-Sea 6BR Pool & Pickleball (No Canal)',town:'Lauderdale-by-the-Sea · Coral Ridge',region:'Atlantic Coast · South Florida',tag:'No canal · 10 walks · Pickleball',units:1,
    rooms:'6 bedrooms · 4 baths',price:16578.23,kind:'Airbnb checkout',date:'Dec 26 – Jan 1',review:'New listing · 0 reviews yet',photoCredit:'Airbnb',
    warning:'No canal · $1k–$2.5k deposit · 0 rev',
    sand:'No canal · 1.15 mi LBTS beach',coffee:'Starbucks & Commercial Blvd (10 stops)',meal:'Commercial Blvd & LBTS village',
    walk:'Only Fort Lauderdale zero-canal home with 10 mapped OSM food stops inside 800 m (Starbucks 633 m, Pollo Tropical 658 m, Commercial Blvd spots) and 1.15 mi (~4-min drive) to Lauderdale-by-the-Sea’s walkable beach village and pier. Live Uber Eats: 23 open Indian restaurants + 295 veg results.',
    note:'Spacious 4,000 ft² renovated 6BR/4BA family compound at $16,578.23 all-in for 6 nights with ZERO canal or lake: covered patio overlooking a private heated pool, kids’ playground swing set, private pickleball court, fire pit, game room and crib + high chair + Pack ’n Play.',
    catch:'Zero listing reviews yet; host policy lists layered refundable security deposits ($1,000 standard + $500 holiday + $1,000 last-minute = up to $2,500) plus a small pool heat fee; ~5 mi north of Las Olas and slightly older exterior.',
    beds:'Six bedrooms (9 beds) and 4 bathrooms across 4,000 ft²—confirm exact King/Queen count per room in writing before booking.',
    table:'Indoor dining room, kitchen bar seating, plus large covered poolside patio with outdoor grill and fire pit.',
    baby:'ZERO open canal or lake! Enclosed private backyard with kids’ playground set, crib, high chair and Pack ’n Play; confirm pool safety fence around the unfenced pool.',
    work:'4,000 ft² with 6 bedrooms and game room provides ample quiet call space.',
    travel:'Fort Lauderdale (FLL) ~22 min drive; Miami (MIA) ~45 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb checkout verified Dec 13, 2026 ET ($14,671.00 + $1,907.23 tax = $16,578.23; 24h free cancel + partial refund Dec 19). Clarify exact combined security deposit ($1k–$2.5k) and exact bed sizes.',
    scores:[7.2,8.8,8.8,9.2,8.8,7.0,9.0],hero:[0,3,4],compare:[0,3,4,1,5],
    links:[['Airbnb 1777104702339400593 ($16,578 · 4,000 ft²)','https://www.airbnb.com/rooms/1777104702339400593?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01']]
  },
  {
    id:'hollywood-playground-5br',folder:'hollywood-playground-5br',name:'Hollywood Lakes 5BR Pool & Playground (No Canal)',town:'Hollywood Lakes North · Hollywood',region:'Atlantic Coast · South Florida',tag:'No canal · $7.3k · 1-story + Playground',units:1,
    rooms:'5 bedrooms · 3 baths',price:7334.83,kind:'Airbnb checkout',date:'Dec 26 – Jan 1',review:'4.69/5 · 104 Airbnb reviews',photoCredit:'Airbnb',
    warning:'No canal · $1k–$1.5k deposit · Pool heat fee',
    sand:'No canal · 1.27 mi Broadwalk',coffee:'Hollywood Blvd / Broadwalk (~5m ride)',meal:'Hollywood Broadwalk & Blvd',
    walk:'Quiet residential Hollywood Lakes North street ~1.27 mi (~5-min drive) to Hollywood Beach Broadwalk and ~25–30 min to Miami (0 OSM stops inside 800 m). Live Uber Eats: 20 open Indian restaurants + 73 veg results.',
    note:'Lowest-priced verified single-story 5BR pool home near Miami & Hollywood Beach at just $7,334.83 all-in for 6 nights (4.69★ across 104 reviews!): solid white-fenced private backyard with heated pool + dedicated kids’ playground, glass doors opening to the pool deck, modern black kitchen and ZERO canal or lake!',
    catch:'Layered refundable security deposit ($500 standard + $500 holiday + $500 last-minute = up to $1,500) plus a small pool heat fee; 3 baths shared across 5 bedrooms; BR2 has a Double + Twin rather than a Queen/King; 5-min drive to beach.',
    beds:'Five single-story bedrooms and 3 baths: 2 King bedrooms + BR3 with 2 Queens + BR1 Queen + BR2 Double & Twin—all four couples get Kings/Queens and adult 9 gets BR2.',
    table:'8–10 seat indoor dining table in the open living/dining room plus modern kitchen and poolside patio.',
    baby:'ZERO open canal or lake AND SINGLE-STORY (zero stairs!) with solid white perimeter fence, toddler playground, Pack ’n Play, crib and high chair; confirm pool safety barrier/door alarms.',
    work:'Five closed bedrooms across one floor; smaller total footprint than luxury estates.',
    travel:'Fort Lauderdale (FLL) ~12 min drive; Miami (MIA) ~25–30 min. Warm ~77°F late-Dec highs.',
    risk:'Live Airbnb checkout verified Dec 13, 2026 ET ($6,491.00 + $843.83 tax = $7,334.83; 24h free cancel + partial refund Dec 19; cross-listed Vrbo 3883624). Confirm total deposit and pool heating cost.',
    scores:[7.0,8.2,8.8,8.6,10.0,8.2,9.5],hero:[0,1,5],compare:[1,5,4,3,2],
    links:[['Airbnb 51688868 ($7,335 · 104 rev)','https://www.airbnb.com/rooms/51688868?adults=9&infants=1&check_in=2026-12-26&check_out=2027-01-01'],['Vrbo 3883624','https://www.vrbo.com/3883624?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1']]
  }
)
