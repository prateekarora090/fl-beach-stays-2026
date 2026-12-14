// Vrbo 3003845 and Airbnb 655730077588511829 share one house and one ballot slot.
export const stayId=id=>id==='hollywood-broadwalk-pool'?'bw6':id
const legacyNames=new Map([
  ['Hollywood Broadwalk Pool Villa','The Broadwalk House'],
  ['Mango Key · Harbor Beach (No Canal)','Mango Key'],
  ['Middle River Estate · Glass-Railed Waterfront','Middle River Estate']
])
export const stayName=name=>legacyNames.get(name)||name
export const stayIds=ids=>[...new Set(ids.map(stayId))]
