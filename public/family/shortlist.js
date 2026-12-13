// The shortlist is the same inventory as Rankings. Reference stays carry a status.
export const together=s=>s.units===1||!!s.joined
export const filters={
  picks:['Top picks',together],
  all:['All stays',()=>true],
  pairs:['Two units',s=>!together(s)],
  near:['Near Miami',s=>!s.drive],
  gulf:['Gulf Coast',s=>!!s.drive],
  house:['One home',s=>s.units===1],
  beach:['Direct beach',s=>s.sand==='Direct beach'],
  new:['New on Vrbo',s=>['surfside-house','bungalow'].includes(s.id)]
}
export function shortlist(stays,group='all'){
  return stays.filter(s=>!s.status&&filters[group][1](s))
}
export const highlights={
  bw6:['Room for everyone','Six bedrooms and two lounges, with the Broadwalk just down the lane.','$1,203 over target'],
  'villa-del-sol':['A Gulf Coast escape','Four king rooms and an elevator, two houses back from the Gulf.','4½ hours to Miami'],
  'surfside-house':['Lowest total','Stay near the Broadwalk for less if two couples can share a bedroom.','Dec 27 arrival · sofa bed'],
  'southern-exposure':['Walk to the Village','A bed for every adult and a five-minute walk to restaurants in Siesta Key Village.','Dec 27 arrival · verify room six'],
  'summer-house':['Most privacy','Six bedrooms with private bathrooms and space to spread out on one floor.','Beach walk estimates vary'],
  bungalow:['Two sides, one booking','A connecting door, two lounges and a shared yard near Crescent Beach.','7 nights · nonrefundable']
}
