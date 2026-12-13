import {placements,splitExceptions} from './approvals.js?v=tide1'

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
  all:['Stay together',()=>true],
  picks:['Top picks',topPick],
  pairs:['Two units',s=>!together(s)],
  near:['Near Miami',s=>!s.drive],
  gulf:['Gulf Coast',s=>!!s.drive],
  house:['One home',s=>s.units===1],
  beach:['Direct beach',s=>s.sand==='Direct beach'],
  new:['Vrbo checkout',s=>s.quotes?.some(q=>q.channel==='Vrbo'&&q.usd_total!=null)]
}
export function shortlist(stays,group='all',surface='stays'){
  const byId=new Map(stays.map(s=>[s.id,s]))
  return placements.map(p=>byId.get(p.id)).filter(s=>s&&!archived(s)&&
    (group==='pairs'?placement(s).view==='pairs':listed(s,surface))&&filters[group][1](s))
}
export const highlights={
  bw6:['Room for everyone','Six bedrooms and two lounges, with the Broadwalk just down the lane.','$1,203 over target'],
  'villa-del-sol':['A Gulf Coast escape','Four king rooms and an elevator, two houses back from the Gulf.','4½ hours to Miami'],
  'surfside-house':['By the Broadwalk','Stay near the Broadwalk for less if two couples can share a bedroom.','Dec 27 arrival · sofa bed'],
  'southern-exposure':['Walk to the Village','A bed for every adult and a five-minute walk to restaurants in Siesta Key Village.','Dec 27 arrival · verify room six'],
  'summer-house':['Six private baths','Six bedrooms with private bathrooms and space to spread out on one floor.','Beach walk estimates vary'],
  bungalow:['Two sides, one booking','A connecting door, two lounges and a shared yard near Crescent Beach.','7 nights · nonrefundable'],
  'happy-ours':['A porch on the Gulf','A private path over the dunes leads to the water. Two bedrooms have bunks.','5 nights · leaves Dec 31']
}
