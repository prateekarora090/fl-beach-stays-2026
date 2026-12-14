import {placements,splitExceptions} from './approvals.js?v=family5'

export const placement=s=>placements.find(p=>p.id===s?.id)
export const together=s=>s.units===1||!!(s.units===2&&s.joined&&placement(s)?.connected)
export const archived=s=>!!s.status
export const pending=s=>!archived(s)&&!placement(s)
export const listed=(s,surface='stays')=>{
  if(!s||archived(s))return false
  const entry=placement(s)
  if(!entry)return false
  if(together(s))return entry.view==='homes'
  return splitExceptions.some(x=>x.id===s.id&&x.surface===surface&&x.approved)
}
export const topPick=s=>!!(listed(s)&&placement(s).topPick)
export const filters={
  picks:['Top picks',topPick],
  second:['Second tier',s=>!!placement(s)?.secondTier],
  all:['Stay together',()=>true],
  pairs:['Two units',s=>!together(s)],
  near:['Near Miami',s=>!s.drive],
  gulf:['Gulf Coast',s=>!!s.drive],
  house:['One home',s=>s.units===1],
  beach:['Direct beach',s=>s.sand==='Direct beach'],
  new:['Vrbo checkout',s=>s.quotes?.some(q=>q.channel==='Vrbo'&&q.usd_total!=null)]
}
export function shortlist(stays,group='all',surface='stays'){
  const byId=new Map(stays.map(s=>[s.id,s]))
  return [...placements].sort((a,b)=>(a.priority??Infinity)-(b.priority??Infinity)).map(p=>byId.get(p.id)).filter(s=>s&&!archived(s)&&
    (group==='pairs'?placement(s).view==='pairs':listed(s,surface))&&filters[group][1](s))
}
export const highlights={
  "gritz-carlton":["Porches above the Gulf","The first-floor lounge opens onto a covered porch. The upstairs table overlooks the pool and dune, with people visible on the beach below. Five food stops are within about eight minutes, including coffee and breakfast.","Nonrefundable · deposit or $59 waiver"],
  "five-oclock":["Private walkover","A covered balcony off the great room has a 16-seat table. Five king rooms let everyone retire behind a door.","Third-floor dining · food walk unknown"],
  "esmeralda":["Patio behind a dune","Slide the living room open to a low beach terrace with chairs and a grill. A dune partly screens the sand. There is a café and restaurant at one address about five minutes away.","Confirm A/C repairs and bedrooms"],
  "dunes-205":["Shared beach access","Watch beachgoers from a low balcony. The four double rooms suit the couples, with a fifth room for adult nine.","Adult nine needs a lower bunk"],
  "sea-winds-9":["Deck over the sand","The small table looks directly down on umbrellas on the beach. Coffee and casual food are about four to five minutes away.","Two couples may need to share"],
  'double-jack':['Covered dining balcony','Private beach and a regular bed for adult nine.','Café walk about 16 min'],
  bw6:['Best for beach life','Six bedrooms, two lounges and a heated pool. The sand and the Broadwalk cafés are about two minutes away.','Dec 27–Jan 1 only · six nights from $26,203'],
  'villa-del-sol':['A Gulf Coast escape','Four king rooms and an elevator, two houses back from the Gulf.','4½ hours to Miami'],
  'surfside-house':['By the Broadwalk','Stay near the Broadwalk for less if two couples can share a bedroom.','Dec 27 arrival · sofa bed'],
  'southern-exposure':['Walk to the Village','A bed for every adult and a five-minute walk to restaurants in Siesta Key Village.','Dec 27 arrival · verify room six'],
  'summer-house':['Six private baths','Six bedrooms with private bathrooms and space to spread out on one floor.','Beach walk estimates vary'],
  bungalow:['Two sides, one booking','A connecting door, two lounges and a shared yard near Crescent Beach.','7 nights · nonrefundable'],
  'happy-ours':['A porch on the Gulf','A private path over the dunes leads to the water. Two bedrooms have bunks.','5 nights · leaves Dec 31'],
  'feeling-good-seaside':['Walkable Seaside village','All eight en-suite bedrooms sit inside the main house on Seaside Avenue, three minutes from private beach access and within five minutes of 23 cafés, restaurants and Airstream food trucks.','Nonrefundable · pool pass $280/day · 1 Indian delivery (Holi)'],
  'selah-seaside':['Pool and Gulf tower in Seaside','Two minutes from Seaside’s beach pavilion and steps from 23 Town Center stops, with a private covered ground-floor pool and a Gulf-view rooftop tower porch.','3 main BR + carriage house · 2 cars max · 1 Indian delivery'],
  'toast-to-the-coast':['Direct sand & oceanfront pool','5,239 ft² direct Gulf-front estate bordering Rosemary Beach with a private boardwalk onto sand, covered beach-view porch swing, private oceanfront pool and five King en-suites plus bunk room.','0 Vrbo reviews · confirm elevator access · nonrefundable'],
  'winston-at-rosemary':['Pool compound by Rosemary Square','Walled private compound with six King suites (four in main house + two in carriage house), private pool, putting green and ten walkable Rosemary Beach cafés and restaurants.','2–5 min to sand · 2 BR in carriage house · nonrefundable'],
  'surfside-cove':['Dinner above the bay','A quiet house with glass doors opening onto a bayfront terrace. Four Indian kitchens appeared on DoorDash.','Cafés 26–28 min on foot · terrace openings need gates'],
  'mango-key':['Harbor Beach indoor-outdoor resort','Same luxury host as Hendrick Key on a landlocked Harbor Beach lot (zero canal), with wall-to-wall sliders to a covered dining porch, heated pool + hot tub, 4 Kings + 2 Queens, Pack ’n Play & high chair, 8 mapped Pier Sixty-Six & Marriott spots within 9–10 min and 23 Indian Uber Eats options.','Direct $16,530 (non-ref) vs Airbnb $17,595 (AirCover) · confirm pool heat'],
  'middle-river-estate':['Glass-railed Middle River estate','Six private King suites, 7.5 baths, formal 10-seat marble dining room, dark-wood executive office, putting green, basketball hoop and clear-glass seawall panels + iron side fence along Middle River ($15,312 6n / $17,742 7n USD; ~9–19 min walk or 3m drive to Galleria & 23 Indian UE).','0 Vrbo reviews · confirm exact cross-streets, right glass end, CO/smoke & pool barrier']
}
