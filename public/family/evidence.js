// Beach access evidence is separate from a numerical walk estimate.
export const approaches = {
  'double-jack':{photo:0,second:28,label:'Marked aerial',note:'The manager’s pin places the home on the beach side of 30A with no road to cross. The second view shows the table under the covered balcony.'},
  'whale-rested':{photo:15,second:13,label:'Beach stairs',note:'Vrbo shows the sand below the stairs and a covered dining table beside the living room. No marked aerial.'},
  stargazer:{photo:1,second:5,label:'Marked aerial',note:'The green arrow identifies Stargazer in the row on the sand. The second view shows the outdoor table above the Gulf.'},
  'little-house':{photo:4,second:9,label:'Beachfront row',note:'The row is visible from the sand. The unit is unmarked. The slider beside the sofa opens to the dining balcony.'},
  'rendon-house':{photo:0,second:31,label:'Patio to beach',note:'The patio, lawn and private beach steps are visible together. The area aerial has no marker.'},
  'flagler-patio':{photo:8,second:27,label:'Lawn and dunes',note:'The unmarked aerial shows a low patio, grass and the beach beyond. Cars appear on the sand.'},
  'ocean-vistas-502':{photo:23,second:2,label:'Building view',note:'The pool deck fronts the beach. This view does not identify unit 502. See the second angle for the balcony.'},
  bw6:{photo:0,label:'Behind the beachfront row',note:'About 118 m via North Surf Road. Cross the residential lane and the Broadwalk.'},
  'villa-del-sol':{photo:2,label:'Behind Sandbar parking lot',note:'Two houses back, directly behind The Sandbar Restaurant’s busy parking lot (front balcony overlooks the lot, not the dunes). Flat ~1-minute walk to the sand.'},
  'surfside-house':{photo:34,second:17,label:'Marked aerial',note:'The white pin marks Surf Side behind the shops along the Broadwalk. The one-minute walk is a Vrbo estimate.'},
  bungalow:{photo:10,label:'Beach approach',note:'This shows the approach to Crescent Beach. The exact route from the duplex needs confirmation.'},
  'southern-exposure':{photo:13,label:'Neighborhood only',note:'The house is unmarked. The host says two houses back. Vrbo estimates 0.2 km to Siesta Key Beach. Verify the public entrance.'},
  'summer-house':{label:'Route uncertain',note:'No photo establishes the walk. Estimates range from 2 to 12 minutes. The chart uses 12.'},
  'happy-ours':{photo:41,label:'Dune crossing',note:'The house and private beach path are visible together. The crossing has steps.'},
  lyfe4111:{photo:0,label:'Building view',note:'Both apartments are in this beachfront tower, on different floors.'},
  roami250:{photo:1,label:'Neighborhood only',note:'About a block back. The approach crosses Ocean Drive.'},
  sole_pair:{photo:3,label:'Resort view',note:'The resort has direct beach access. This is a view of the grounds.'},
  alexander:{photo:3,label:'Resort view',note:'The apartments share access to the beach through the resort.'}
}
export const budget=25000
export const usd=n=>'$'+Math.round(n).toLocaleString('en-US')
export const checked=q=>{
  const day=q?.rechecked_local_date||q?.checked_local_date
  if(!day)return 'Check date unknown'
  return 'Checked '+new Date(day+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'America/New_York'})
}
export const overage=n=>n>budget?usd(Math.max(1,n-budget))+' over $25k':''
export const source=s=>[s.evidence?.channel||s.kind,checked(s.evidence)].join(' · ')
export const warning=s=>[overage(s.price),s.restriction,s.evidence?.checkout==='2026-12-31'?'No New Year’s Eve':'',s.warning].filter(Boolean).join(' · ')
export const label=s=>[source(s),warning(s)].filter(Boolean).join(' · ')
export function pricing(s,market){
  const quotes=market.quotes.filter(q=>q.id===s.id)
  const pair=market.pair_estimates.find(q=>q.id===s.id)
  const vrbo=market.vrbo_pairs.find(q=>q.id===s.id)
  const primary=quotes.find(q=>q.usd_total===s.price&&(!s.primaryChannel||q.channel===s.primaryChannel))
  const evidence=primary||(vrbo?{...vrbo,channel:'Vrbo'}:pair?{...pair,channel:'Booking.com'}:s.priorQuote)
  const nights=evidence?.nights||((Date.parse(evidence?.checkout)-Date.parse(evidence?.checkin))/86400000)||null
  return {quotes,pair,vrbo,evidence,nights,taxIncluded:primary?.usd_tax!=null}
}
