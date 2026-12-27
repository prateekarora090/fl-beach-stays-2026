// All dates are in Fort Lauderdale. The clock changes wording only, never stock.
// Keep deadlines separate from the ride or delivery time they relate to.
export const scheduleET = {
  jetRefund:'2026-12-26T13:40:00-05:00',
  jetDeparture:'2026-12-27T13:40:00-05:00',
  jetArrival:'2026-12-27T13:10:00-05:00',
  pickup:'2026-12-26T16:00:00-05:00',
  ezDelivery:'2026-12-26T17:00:00-05:00',
  evening:'2026-12-26T18:00:00-05:00',
  trial:'2026-12-26T16:15:00-05:00',
  lastDelivery:'2026-12-26T20:00:00-05:00',
  secondScooter:'2026-12-27T08:00:00-05:00',
  sundayTrial:'2026-12-27T09:00:00-05:00',
  mobilityStart:'2026-12-27T11:00:00-05:00',
  mobilityEnd:'2026-12-27T12:00:00-05:00',
  pickupEnd:'2026-12-31T17:00:00-05:00',
  weekendEnd:'2026-12-28T00:00:00-05:00',
  weekdayRide:'2026-12-29T10:00:00-05:00',
  tripEnd:'2027-01-02T10:00:00-05:00'
}

export function decisionTime(at=Date.now()){
  const before=key=>at<Date.parse(scheduleET[key])
  const minutes=Math.ceil((Date.parse(scheduleET.jetRefund)-at)/60000)
  const upcoming=before('jetRefund')
  const timeLeft=minutes>180?'Refund deadline':minutes>1?minutes+' min left':'Under 1 min left'
  const jet=before('jetDeparture')
  const day=before('weekendEnd')
  const closed=!before('tripEnd')
  const alert=upcoming?
    [timeLeft,'Jet ski refund cutoff · Sat Dec 26, 1:40 pm ET','Sun Dec 27, 1:40–2:40 pm · $322.50 for two skis + $600 refundable security. Booking may continue after the cutoff.','Ride & costs','#pick-jet']:
    before('jetArrival')?
    ['Refund window closed','Sunday jet skis · no voluntary refund','Dec 27, 1:40–2:40 pm · $322.50 for two skis + $600 security. Operator weather cancellations qualify for refund or credit.','Ride & costs','#pick-jet']:
    jet?
    ['Arrival buffer passed','Sunday jet skis · 1:40 pm ET','The planned 1:10 pm check-in has passed. Contact the operator before traveling.','Dock details','#pick-jet']:
    before('weekdayRide')?
    ['Weekend quotes','The Sunday jet ski departure has passed','Compare the Dec 29 options. Check weather and stock again before traveling.','Other rides','#water']:
    !closed?
    ['Trip guide','Weekend quotes are historical','Use the route map and check new rental dates directly.','All prices','#prices']:
    ['Trip archive','Dec 26, 2026 – Jan 2, 2027','Offers, schedules and conditions describe this trip.','Research','#guide']
  return {alert,upcoming,jet,day,closed,
    status:{
      mobility:before('mobilityStart')?'Paid · Sun 11 am–noon ET':before('mobilityEnd')?'Delivery window · check arrival':before('pickupEnd')?'Verify receipt · Thu 4–5 pm pickup':'Past window · verify return',
      seated:before('pickupEnd')?'Both times unconfirmed':'Dec 27–31 · verify return',
      jet:jet?'Passport + boating rules · $600 hold':'Dec 27 ride passed · past quote',
      pedal:before('evening')?'Sat close 6 pm · stock unknown':'Listed rate · recheck stock',
      assist:before('trial')?'Shop trial · verify model & stock':'Shop rate · verify model & stock',
      kick:before('pickup')?'Sat 4 pm pickup · example photo':'Sat pickup passed · example photo',
      beach:'Bike lane painted · sidewalk raised'
    },
    elapsed:{
      secondScooter:!before('secondScooter'),ezDelivery:!before('ezDelivery'),refund:!upcoming,mobility:!before('lastDelivery'),pickup:!before('pickup'),jet:!jet,trial:!before('trial'),
      sundayTrial:!before('sundayTrial'),evening:!before('evening'),weekend:!day
    }
  }
}

export function initDecisionTime(doc){
  const alert=doc.querySelector('[data-clock]')
  if(!alert)return
  const selector=doc.querySelector('#mode-finder')
  if(selector){
    const selectMode=()=>doc.querySelectorAll('[data-mode-guide]').forEach(node=>{
      node.hidden=node.dataset.modeGuide!==selector.value
    })
    selector.addEventListener('change',selectMode)
    window.addEventListener('pageshow',selectMode)
    selectMode()
  }
  const show=()=>{
    const state=decisionTime()
    alert.dataset.urgent=String(state.upcoming)
    const [tag,title,info,action,href]=state.alert
    const set=(selector,text)=>{
      const node=alert.querySelector(selector)
      if(node.textContent!==text)node.textContent=text
    }
    set('small',tag)
    set('strong',title)
    set('span',info)
    set('a',action)
    alert.querySelector('a').setAttribute('href',href)
    doc.querySelectorAll('[data-status]').forEach(node=>{
      const text=state.status[node.dataset.status]
      if(node.textContent!==text)node.textContent=text
    })
    doc.querySelectorAll('[data-until]').forEach(node=>node.hidden=state.elapsed[node.dataset.until])
    doc.querySelectorAll('[data-after]').forEach(node=>node.hidden=!state.elapsed[node.dataset.after])
  }
  show()
  // Re-evaluate when an open phone tab returns from the background.
  doc.addEventListener('visibilitychange',show)
  window.addEventListener('pageshow',show)
  window.setInterval(show,15000)
}
