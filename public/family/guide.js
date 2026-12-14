import {locationLine,neighborhoodNote} from './neighborhoods.js?v=family5'
import {dining,delivery} from './food-check.js?v=family5'
import {pricing,source,checked,warning,overage,approaches} from './evidence.js?v=family5'
import {shortlist,filters,highlights,listed,pending,topPick,placement,together} from './shortlist.js?v=family5'
import {showMap} from './explore.js?v=family5'
import {welcome,ballot,invitation} from './welcome.js?v=family5'
import {MAX_VOTES,getActiveVoter,toggleVote,stayVoteStripHtml,voterStatusBarHtml,syncVotesFromHash,openVoterDialog,shareVoteUrl,formatMemberVoteMessage,onVotesChange,showVoteToast} from './votes.js?v=family5'
import {mapRow,openLocator,metricHints,registerFoodHints} from './locator.js?v=deliv1'
import {overview,showRankings,dimensions} from './rankings.js?v=family5'
import {deliveryChipHtml,deliveryChipInfo,deliveryPlain,deliveryShort,deliveryTier,foodHoverHtml,deliverySectionHtml,deliveryCompareHtml} from './delivery.js?v=family5'
import {poolChipHtml,poolInfo} from './pools.js?v=family5'
import {stays, axes, weights} from './stays.js?v=family5'
import {research} from './research.js?v=family5'

import {stayId,stayIds} from './identity.js'
import {waterfrontHomes,waterfrontCard} from './waterfront.js?v=family5'
const hendrick=waterfrontHomes.find(home=>home.folder==='hendrick-canal')
const page = document.querySelector('#page')
const dialog = document.querySelector('#gallery')
const get = id => stays.find(x => x.id === id)
const dollars = (n, precise=false) => n.toLocaleString('en-US',{style:'currency', currency:'USD',maximumFractionDigits:precise?2:0,minimumFractionDigits:precise?2:0})
const escape = s => String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const link = (url,text) => `<a href="${escape(url)}" target="_blank" rel="noreferrer">${escape(text)} ↗</a>`
const join = list => list.join('')
const fit = s => Math.round(s.scores.reduce((n,v,i)=>n + v * weights[i],0) / 10)
const file = async u => {const r=await fetch(u); if(!r.ok)throw new Error(u); return r.json()}
let site,quotes,walks,photos,coverage,screened,uberDelivery
let segment='picks', current, activeSet, activePic, touch, fromButton, rendering=false
let comparing = shortlist(stays,'picks').map(s=>s.id).slice(0,3)
if(comparing.length<2)comparing=shortlist(stays).slice(0,2).map(s=>s.id)
const canCompare=s=>listed(s,'compare')
const isPair=s=>placement(s)?.view==='pairs'
const homeHref=s=>isPair(s)?'#stays/pairs/'+s.id:'#stay/'+s.id
const categories = {'Beach and location':'Beach & area','Living and kitchen':'Living','Pool and outdoor':'Outdoors','Dining and amenities':'Meals'}
async function start(){
  ;[site,quotes,walks,photos,coverage,screened,uberDelivery]=await Promise.all(['../data/site_data.json','data/quotes.json?v=family5','data/walks.json?v=picks5','data/photos.json?v=picks5','data/coverage.json','data/screened-photos.json?v=cove1','data/delivery.json?v=picks5'].map(file))
  for(const s of stays){
    s.pics = s.folder ? photos[s.folder].map(p=>{
      const path = 'photos/'+s.folder+'/'+String(p.id).padStart(2,'0')
      return {...p,src:path+'.webp',thumb:path+'_t.webp'}
    }) : site.options.find(o=>o.id===s.id).photos.map((p,id)=>({...p,id,cat:categories[p.cat]||p.cat,src:'../'+p.src,thumb:'../'+p.thumb}))
    if(s.includeOriginal){
      const original=site.options.find(o=>o.id===s.id).photos
      const start=Math.max(...s.pics.map(p=>p.id))+1
      s.pics.push(...original.map((p,i)=>({...p,id:start+i,cat:categories[p.cat]||p.cat,src:'../'+p.src,thumb:'../'+p.thumb})))
    }
    s.local=walks[s.id]
    s.delivery=uberDelivery.stays?.[s.id]||null
    Object.assign(s,pricing(s,quotes))
  }
  registerFoodHints(stays.map(s=>[s.id,foodHoverHtml(s,s.delivery,!!dimensions[s.id]?.foodUnknown,dimensions[s.id]?.foodNote||'')]))
  try{
    const stored=JSON.parse(localStorage.getItem('beach-comparison-v1'))
    if(Array.isArray(stored)){
      const unique=stayIds(stored).filter(id=>canCompare(get(id)))
      if(unique.length===1)unique.push(shortlist(stays,'picks').find(s=>s.id!==unique[0]).id)
      if(unique.length>=2&&unique.length<=3)comparing=unique
    }
  }catch{}
  onVotesChange(()=>{if(site&&!rendering)render(true)})
  window.addEventListener('hashchange',()=>render())
  render()
}
const pic=(s,i)=>s.pics.find(p=>p.id===i)
const shortCap=p=>{
  const raw=(p.cap||'').replace(/\s+image\s+\d+$/i,'').replace(/\.$/,'').trim()
  if(raw.length<=30&&!/^a\s+/i.test(raw))return raw||p.cat||'Photo'
  const t=raw.toLowerCase()
  if(t.includes('aerial')||t.includes('drone'))return t.includes('second')?'2nd-row aerial':'Beachfront aerial'
  if(t.includes('boardwalk')||t.includes('walkover'))return 'Boardwalk to sand'
  if(t.includes('stair')&&t.includes('beach'))return 'Beach stairs'
  if(t.includes('koi')||t.includes('pond'))return 'Front koi pond'
  if(t.includes('hot tub')||t.includes('jacuzzi'))return t.includes('pool')?'Pool & hot tub':'Hot tub & patio'
  if(t.includes('pool'))return 'Pool & deck'
  if(t.includes('porch')||t.includes('patio')||t.includes('balcony')||t.includes('deck')||t.includes('covered outdoor'))return t.includes('beach')||t.includes('ocean')||t.includes('gulf')?'Oceanfront porch':'Porch & deck'
  if(t.includes('floor plan'))return 'Floor plan'
  if(t.includes('kitchen')&&t.includes('dining'))return 'Kitchen & dining'
  if(t.includes('dining'))return t.includes('ocean')||t.includes('beach')?'Ocean-view dining':'Dining area'
  if(t.includes('kitchen'))return t.includes('ocean')||t.includes('beach')?'Ocean-view kitchen':'Kitchen'
  if(t.includes('living'))return t.includes('ocean')||t.includes('beach')?'Ocean-view living':'Living room'
  if(t.includes('bunk'))return 'Bunk room'
  if(t.includes('bedroom')||t.includes('large bed'))return t.includes('ocean')||t.includes('beach')?'Ocean-view bedroom':'Bedroom'
  if(t.includes('bathroom')||t.includes('shower')||t.includes('tub'))return 'Bathroom'
  if(t.includes('beachfront')||t.includes('beach'))return 'Beach & exterior'
  return raw.slice(0,28)+'…'
}
const photosButton=(s,i,cls='',badge='',eager=false)=>{
  const p=pic(s,i)
  return p?`<button class="photo ${cls}" data-show="${s.id}" data-index="${i}" aria-label="${escape(s.name+' · '+p.cap)}"><img ${eager?'':'loading="lazy"'} src="${cls.includes('mini')?p.thumb:p.src}" alt="${escape(p.cap)}"><i class="ph-cap">${escape(shortCap(p))}</i>${badge?`<span>${badge}</span>`:''}</button>`:`<div class="missing">No beach photo supplied</div>`
}
function chips(s){
  const list=[], d=dimensions[s.id]||{}, app=approaches[s.id]||{}, dd=delivery[s.id], ub=uberDelivery?.stays?.[s.id]
  const meta=((s.catch||'')+' '+(s.risk||'')+' '+(s.warning||'')+' '+(app.label||'')+' '+(app.note||'')).toLowerCase()
  const bedsTxt=((s.beds||'')+' '+(s.baby||'')+' '+(s.note||'')).toLowerCase()
  const add=(cls,text)=>list.push(`<span class="chip ${cls}">${escape(text)}</span>`)
  if(meta.includes('parking lot'))add('bad','🏖️ Behind parking lot')
  else if(meta.includes('second-row')||meta.includes('2nd row'))add('bad','🏖️ 2nd row (off sand)')
  else if(d.beach===0&&!meta.includes('one house off')&&!meta.includes('across'))add('good','🏖️ Direct on sand')
  else if(d.beach!=null&&d.beach<=2)add('warn','🏖️ '+d.beach+' min to sand')
  else add('warn','🏖️ '+(s.sand||'Beach access'))
  const walkN=s.local?.food?.length||0
  if(d.foodUnknown&&!walkN)add('warn',d.walkChip||'🚶 Walk unconfirmed')
  else if(walkN>=5)add('good',`🚶 ${walkN} walkable spots`)
  else if(walkN>=1)add('warn',`🚶 ${walkN} walkable ${walkN===1?'spot':'spots'}`)
  else add('bad','🚶 0 walkable spots')
  const indianChip=deliveryChipHtml(s,ub,dd,true)
  if(indianChip)list.push(indianChip)
  const poolChip=poolChipHtml(s)
  if(poolChip)list.push(poolChip)
  const rev=s.review||''
  const m10=rev.match(/(\d+(?:\.\d+)?)\s*\/\s*10/), m5=rev.match(/(\d+(?:\.\d+)?)\s*\/\s*5/), mCnt=rev.match(/(\d+)\s+(?:vrbo|airbnb|review)/i)
  const score10=m10?+m10[1]:m5?+m5[1]*2:null, revCnt=mCnt?+mCnt[1]:0
  const dangerRev=/falling down|holes in flooring|30-day|koi pond|2023 or earlier|don’t believe|4\/10/.test(meta)
  if(s.id==='bw6')add('good','⭐ 4.71/5 Airbnb (56) · 9.2/10 Vrbo (24)')
  else if(dangerRev)add('bad','🚨 Review / safety flag')
  else if(score10!=null&&score10>=9.4&&revCnt>=10)add('good',`⭐ ${m10?m10[1]+'/10':m5[1]+'/5'} (${revCnt})`)
  else if(score10!=null&&score10<8.5)add('bad',`⭐ ${m10?m10[1]+'/10':m5[1]+'/5'} (${revCnt||'low'})`)
  else if(score10!=null)add('warn',`⭐ ${m10?m10[1]+'/10':m5[1]+'/5'}${revCnt?' ('+revCnt+')':''}`)
  else if(/0\s+review|no\s+review|new\s+listing/i.test(rev+' '+meta))add('warn','⭐ 0 reviews yet')
  else if(/review count unverified/i.test(rev))add('warn','⭐ Review count unverified')
  if(d.space>=2500&&s.units===1)add('good',`🏠 ${d.estimated?'~':''}${d.space.toLocaleString('en-US')} ft²`)
  else if(d.space&&d.space<2000)add('warn',`🏠 Compact ${d.space.toLocaleString('en-US')} ft²`)
  if(/elevator/.test(bedsTxt)&&!/no elevator|without elevator|elevator.*extra|extra fee.*elevator/.test(bedsTxt+' '+meta))add('good','🛗 Elevator')
  if(/spiral stair/.test(bedsTxt+' '+meta))add('bad','⚠️ Spiral stairs')
  if(/2-car|two-car/.test(bedsTxt+' '+meta))add('warn','🚗 2-car cap')
  if(s.railing)add('warn',`🛟 Terrace rail ${s.railing}/10 · family rating`)
  if(s.price>25000)add('bad','💸 Over $25k')
  else if(s.evidence?.channel==='Vrbo'&&/non-?refundable/i.test(s.evidence?.refund||'')&&s.quotes?.some(q=>q.channel==='Airbnb'))add('warn','🔒 Vrbo · nonrefundable')
  else if(s.evidence?.channel!=='Airbnb'&&/non-?refundable/i.test(s.evidence?.cancellation||'')&&s.quotes?.some(q=>q.channel==='Airbnb'))add('warn','⚠️ Non-ref direct · 24h on Airbnb')
  else if(s.evidence?.channel==='Airbnb')add('good','✅ 24h free cancel')
  else if(s.evidence?.channel==='SkyRun')add('warn','⚠️ Confirm SkyRun refund terms')
  else if(s.taxIncluded&&s.price<=10000)add('good','💰 Under $10k')
  if(/nonrefundable/i.test(meta)&&!s.quotes?.some(q=>q.channel==='Airbnb'))add('warn','🔒 Nonrefundable')
  else if(/request to book/i.test(meta))add('warn','📩 Request to book')
  return `<div class="chips" aria-label="Key tradeoffs">${join(list)}</div>`
}
function uberDining(s){
  return deliverySectionHtml(s)
}
const title=s=>`<span class="kicker">${s.town}${topPick(s)?' · ★ Top pick':''}</span><h2><a href="${homeHref(s)}">${s.name}</a></h2>`
const price=s=>`<div class="price"><strong>${s.status==='Unavailable'?'Unavailable':(s.taxIncluded?'':'~')+dollars(s.price)}</strong>
  <small>${s.evidence?.url?link(s.evidence.url,s.evidence.channel):escape(s.evidence?.channel||s.kind)} · ${checked(s.evidence)}</small>
  <small>${s.taxIncluded?'Includes tax':s.kind}${s.nights?' · '+s.nights+' nights':''}</small>
  ${warning(s)?`<small class="warn">${warning(s)}</small>`:''}</div>`
const orientation=s=>{
  const info=approaches[s.id]
  if(!info)return ''
  const image=info.photo
  return `<div class="access-note"><b>${info.label}</b> ${info.note}
    ${image!=null?`<button class="text" data-show="${s.id}" data-index="${image}">See photo ↗</button>`:`<button class="text" data-locate="${s.id}">See map ↗</button>`}
    ${info.second!=null?`<button class="text" data-show="${s.id}" data-index="${info.second}">Second angle ↗</button>`:''}</div>`
}
const score=s=>`<span class="score" title="Weighted family fit out of 100">${fit(s)}<small> fit</small></span>`
function facts(s){
  return `<div class="facts"><span>${s.joined?'Two joined':s.units===1?'One home':'Two units'}</span><span>${s.rooms}</span><span>${s.date}</span></div>`
}
const metrics=s=>{
  const d=s.delivery
  const deliv=d?` <i class="deliv-inline ${deliveryTier(d)}">${deliveryShort(d)}</i>`:s.foodCheck?`<i class="deliv-inline">${s.foodCheck.indianMiles.length} Indian · DoorDash</i>`:''
  const walkLabel=dimensions[s.id]?.walkShort||(dimensions[s.id]?.foodUnknown?'Walk unconfirmed':`${s.local.food.length} ${s.id==='alexander'?'on site':'walk'}`)
  return `<div class="metrics"><div><small>Beach</small><strong>${s.sand}</strong></div><div><small>Coffee</small><strong>${s.coffee}</strong></div><button type="button" class="metric-food" data-food-hint="${s.id}" data-hint="${escape(deliveryPlain(d)||dimensions[s.id]?.foodNote||'')}" aria-label="${escape('Walk and delivery · '+walkLabel+(d?' · '+deliveryPlain(d):''))}"><small>Walk &amp; delivery*</small><strong><span>${walkLabel}</span>${deliv}</strong></button></div>`
}
function mosaic(s,more=false){
  const order=[...new Set([...s.hero,...s.compare.filter(n=>n!=null),...s.pics.map(p=>p.id)])].slice(0,more?5:3)
  const lead=(n,i)=>!more&&!i?`<a class="photo lead" href="${homeHref(s)}" aria-label="Explore ${escape(s.name)}"><img src="${pic(s,n).src}" alt="${escape(pic(s,n).cap)}"><i class="ph-cap">${escape(shortCap(pic(s,n)))}</i></a>`:photosButton(s,n,i?'mini':'lead',i===order.length-1?'▦ &nbsp;'+s.pics.length+' photos':'',true)
  return `<div class="mosaic ${more?'large':''}">${join(order.map(lead))}
    <span class="ribbon">${s.status||s.restriction||(isPair(s)?'Separate units':approaches[s.id]?.label||s.tag)}</span></div>`
}
function cardNotes(s){
  const notes={
    'mango-key':['The ten-seat dining room opens onto a covered table for eight. The yard has a heated pool and spa, with no canal behind it.',
      'The $16,530 direct rate is nonrefundable. Airbnb is $17,595.12. Ask for written confirmation that the heater works after an October complaint.'],
    'middle-river-estate':['Six king suites, a table for ten and a home office. The wide river view comes with glass panels along the seawall. Seven nights cost $17,742.',
      'No property reviews. Check the far end of the rail, pool barrier, alarms and exact block. The walk to the Galleria varies from 9 to 19 minutes.']
  }[s.id]
  if(!notes)return `<p>${s.note}</p><p class="caution">${s.catch}</p>`
  return `<p>${notes[0]}</p><p class="caution">${notes[1]}</p>
    <details class="card-extras"><summary>Full review and booking details</summary><p>${s.note}</p><p>${s.catch}</p></details>`
}
function card(s){
  return `<article class="card" id="card-${s.id}" tabindex="-1">${mosaic(s)}
    <div class="inner"><div class="split"><div>${title(s)}</div>${price(s)}</div>${facts(s)}
    ${chips(s)}${orientation(s)}${metrics(s)}${neighborhoodNote(s)}${overview(stays,s.id)}${cardNotes(s)}</div>
    ${listed(s,'vote')?stayVoteStripHtml(s.id):''}
    <div class="actions">${score(s)}<button class="text" data-pair="${s.id}">Compare</button><a class="primary" href="${homeHref(s)}">Explore stay <span>→</span></a></div></article>`
}
function researchLink(s){
  const base=get(s.compareWith)
  if(pending(s)){
    const d=dimensions[s.id]
    const size=d.space?(d.estimated?'~':'')+d.space.toLocaleString('en-US')+' ft²':'Interior size unknown'
    const strip=[...new Set([...s.hero,...s.compare.filter(n=>n!=null),...s.pics.map(p=>p.id)])].slice(0,6)
    return `<article class="research-stay draft">
      <div class="research-strip">${join(strip.map((n,i)=>photosButton(s,n,'mini',i===strip.length-1?'▦ '+s.pics.length+' photos':'',false)))}</div>
      <div class="research-body"><span class="kicker">${s.town} · ${approaches[s.id].label} · ${s.date}</span>
      <div class="split"><h3><a href="#stay/${s.id}">${s.name}</a></h3><b>${dollars(s.price,true)}</b></div>
      ${chips(s)}
      <small>${source(s)} · ${s.nights} nights · ${s.taxIncluded?'includes tax':'tax unverified'} · ${s.units===1?'One home':'Two joined villas'} · ${s.rooms} · ${size} · ${d.walkShort||(d.foodUnknown?'Food walk unconfirmed':s.local.food.length+' food stops within 10 min')}</small>
      ${delivery[s.id]?`<p><b>Food fit ${s.scores[2]}/10</b> · ${delivery[s.id].indian.length} Indian kitchens with vegetarian mains at the map pin. Confirm the exact address.</p>`:''}
      <p>${s.note}</p><p class="caution"><b>Tradeoff</b> · ${s.catch}</p>
      <div class="links"><a href="#stay/${s.id}">Full detail, beds &amp; map →</a>${link(s.evidence.url,'Check '+s.evidence.channel)}</div></div></article>`
  }
  return `<article class="research-stay">
    <a href="#stay/${s.id}"><img src="${pic(s,s.hero[0]).src}" alt="${escape(pic(s,s.hero[0]).cap)}"></a>
    <div><span class="kicker">${s.town} · ${s.sand} · ${s.restriction||s.status||'Candidate'}</span>
      <div class="split"><h3><a href="#stay/${s.id}">${s.name}</a></h3><b>${dollars(s.price,true)}</b></div>
      <small>${source(s)} · ${s.date} · ${s.rooms} · ${s.local.food.length} food stops within a 10-minute walk${s.delivery?` · ${s.delivery.indian_total} Indian delivery`:''}${poolInfo(s)?` · ${poolInfo(s).short}`:''}</small>
      <p>${s.catch}</p>
      <div class="links"><a href="#stay/${s.id}">Explore ${s.pics.length} photos →</a><a href="#compare/${base.id},${s.id}">Compare with ${base.name} →</a></div>
    </div></article>`
}
const footnote='* Walk counts sample named places within ~800 m from approximate pins. Delivery counts reflect live Uber Eats & DoorDash checks (Dec 13 ET) — hover or tap any Indian delivery chip or Walk & delivery box to see exact restaurants. Miami times are rough drives from the area.'
// Short, matched fields for the five family favorites. Prices, dates, chips and votes come from the full records.
const atAGlance={
  bw6:['Hollywood Beach','35 min','2 min to sand','Coffee, live music and 16 spots on foot.','Priciest stay. Six nights cost $26,203+.'],
  'villa-del-sol':['Anna Maria','4½ hr','1 min to sand','Lowest total. Nine food stops nearby.','A long trip to Miami for NYE.'],
  'mango-key':['Harbor Beach','43 min','11 min to sand','A covered porch, no canal and eight stops on foot.','Direct is nonrefundable. Check pool heat.'],
  'middle-river-estate':['Fort Lauderdale','47 min','4 min drive to sand','Six kings and a glass rail along the river.','Dining is 9–19 min on foot. Check the rail ends.'],
  'surfside-cove':['Surfside','28 min','18 min to sand','Bayfront dining and the shortest Miami drive.','Dining is 26–28 min on foot. Open pool steps.']
}
function quickBadges(s,compact=false){
  const ind=deliveryChipInfo(s.delivery,delivery[s.id]),pool=poolInfo(s)
  return `<em class="peek-chips">
    ${ind?`<em class="peek-chip ${ind.cls}" title="${escape(ind.tip)}">${compact?'🍛 '+ind.count+' Indian':escape(ind.label)}</em>`:''}
    ${pool?`<em class="peek-chip ${pool.cls}" title="${escape(pool.note)}">${compact?'🏊 '+escape(pool.short):escape(pool.label)}</em>`:''}
    ${listed(s,'vote')?stayVoteStripHtml(s.id,{compact:true}):''}</em>`
}
function topTile(s){
  const [town,drive,beach,why,trade]=atAGlance[s.id]
  const n=placement(s).priority
  return `<a class="favorite" href="${homeHref(s)}">
    <div class="favorite-photo"><img src="${pic(s,s.hero[0]).thumb}" alt=""><b>${n}</b></div>
    <div class="favorite-info">
      <small>${town} · ${s.rooms.split(' ')[0]} BR</small><h3>${s.name}</h3>
      <div class="favorite-rate"><strong>${dollars(s.price,!!s.restriction)}</strong> · ${s.nights} nights</div>
      <small>${s.date}</small>
      <div class="favorite-distance">🚗 ${drive} to Miami<br>🏖️ ${beach}</div>
      <p>${why}</p><p class="trade">${trade}</p>
      ${quickBadges(s,true)}
      <small class="checked-on">${source(s).replace('Latitude Key Direct','Direct')}</small>
    </div></a>`
}
function quickPick(s){
  const [,,trade]=highlights[s.id]||[s.tag,s.note,s.catch]
  return `<a class="peek" href="${homeHref(s)}">
    <img src="${pic(s,s.hero[0]).thumb}" alt="">
    <span><small>${topPick(s)?'★ Top pick · ':''}${s.town} · ${s.joined?'Joined duplex':s.rooms.split(' ')[0]+' BR'}</small>
      <strong>${s.name}</strong>
      <b>${dollars(s.price)} · ${s.nights} nights <i>· ${s.sand}</i></b>
      ${quickBadges(s)}
      <small>${s.date} · ${source(s)}</small><small class="nearby-line">${locationLine(s)}</small><small class="trade">${warning(s)||trade}</small></span></a>`
}
// Hendrick is a two-suite reference for the second tier only. It never enters the single-home ballot.
function canalWarning(){
  return `<div class="canal-warning"><strong>⚠️ Hendrick Key · Open canal edge</strong>
    <p>No continuous railing is visible between the outdoor table and the canal. The pool is on the other side of the table. Verify barriers on both routes from both suites before considering it with a baby.</p></div>`
}
function hendrickPage(){
  page.innerHTML=`<div class="line"><a href="#stays/second">← Second tier</a></div>
    <h1>Hendrick Key</h1>${canalWarning()}
    <section class="coast-review waterfront"><div class="coast-list single-reference">${waterfrontCard(hendrick,screened)}</div></section>`
}
function secondTier(){
  return `<section class="second-intro">
    <a class="canal-link" href="#stay/hendrick-key">
      <img src="photos/hendrick-canal/00.webp" alt="Dining table beside the canal and pool">
      <div>${canalWarning()}<p><b>${dollars(hendrick.total,true)} · 7 nights</b> · Dec 26 – Jan 2 · Airbnb · Checked Dec 13</p>
      <p>🚗 ~44 min to Miami · 🚶 17–18 min to dinner · 🍛 2 Indian options · 🏊 Heated pool</p>
      <small>Two suites with separate entrances · One booking · Outside the whole-home ballot</small>
      <b>See Hendrick Key and all ${screened.filter(p=>p.folder===hendrick.folder).length} photos →</b></div>
    </a><h2>Farther from Miami</h2>
    <p>These five are near Gulf beaches and about ten hours from Miami by car. Pick one if the family is happy to spend New Year’s Eve locally.</p>
  </section>`
}
function home(){
  const list=shortlist(stays,segment), pairs=shortlist(stays,'pairs')
  const total=shortlist(stays).length
  const main=segment==='all', split=segment==='pairs', picks=segment==='picks'
  const summary={
    all:`${shortlist(stays,'house').length} whole homes and ${list.filter(s=>s.joined).length} connected duplex. Choose a photo to see the stay.`,
    picks:'Group totals include tax. Compare the dates first. Drives to downtown Miami assume light traffic.',
    second:'Five Gulf Coast favorites plus Hendrick Key, where the canal railing is the concern.',
    new:'Properties with a saved Vrbo checkout for all ten guests. The card shows the selected quote across booking sites.',
    near:'Holiday traffic can push the drive to Miami past an hour.',
    gulf:'Allow extra time for the drive to Miami from the Gulf Coast.',
    house:'One home with space for everyone. Check the sleeping plan for adult nine.',
    beach:'Direct beach access from the property. Check for steps, dunes and elevator access.',
    pairs:'Separate units split the family. Confirm both bookings, capacity, placement, taxes and fees before relying on an estimate.'
  }
  page.innerHTML=`<section class="intro stay-head"><div><div class="kicker">Dec 26 – Jan 1 &nbsp;·&nbsp; ±1 day &nbsp; / &nbsp; 9 adults + 1 infant</div><h1>${filters[segment][0]}</h1>
    <p class="${split?'caution':''}">${summary[segment]}</p></div>
    ${split?'<a class="primary" href="#stays/all">Stay together →</a>':`<a href="#map" class="primary">Map all ${total} stays ↗</a>`}</section>
    <div class="filters stay-filters" aria-label="Filter stays">${join(Object.entries(filters).map(([key,[label]])=>`<button data-filter="${key}" aria-pressed="${segment===key}">${label} <b>${shortlist(stays,key).length+Number(key==='second')}</b></button>`))}</div>
    ${split?'':voterStatusBarHtml()}
    ${segment==='second'?secondTier():''}
    ${main||picks?`${picks?`<div class="favorite-grid">${join(list.map(topTile))}</div>`:`<div class="pick-grid">${join(list.map(quickPick))}</div>`}
    <div class="picks-more">${picks?'<a href="#stays/second">Second tier · Hendrick Key and five Gulf Coast homes →</a>':''}<a href="#stays/pairs">${pairs.length} separate-unit alternatives →</a><a href="#rankings/bw6/original">Original ${site.options.length} options ↗</a></div>
    <div class="line"><h2>Inside the ${list.length} ${picks?'top picks':'stays'}</h2><a href="#rankings/${list[0]?.id||''}/${picks?'picks':'all'}">Rank these stays →</a></div>`:''}
    <div class="cards${picks?' top-cards':''}">${join(list.map(card))}</div>
    ${picks?'<a class="second-shortcut" href="#stays/second">Second tier · Hendrick Key and five Gulf Coast homes →</a>':''}
    <p class="fine">${footnote}</p>
    <div class="picks-more"><a href="#research">See the search and pricing evidence →</a><a href="#rankings/bw6/original">Rank the original ${site.options.length} options →</a></div>
    ${split?`<section class="reference"><div><div class="kicker">The original favorite</div><h2>What happened to the W?</h2><p>602 and 709 both block Dec 27–29. All five windows overlap those dates. Ten Vrbo searches around the W yielded no confirmed pair. Lyfe and The Alexander offer direct beach access, with two kitchens per pair.</p><button data-pair="w" class="text">Compare W, Lyfe &amp; The Alexander →</button></div>${photosButton(get('w'),1,'','W · 709 balcony')}</section>`:''}`
}
function tile(s){
  return `<a class="tile" href="#stay/${s.id}"><img loading="lazy" src="${pic(s,s.hero[0]).thumb}" alt=""><div class="kicker">${s.town} · ${s.joined?'Two joined':s.units===1?'One home':'Two units'}</div><h3>${s.name}</h3><b>${s.status||(pending(s)?'Awaiting approval':'')||((s.units===2&&!s.joined?'~':'')+dollars(s.price))} · ${s.sand}</b><small>${s.status?s.catch:s.date+' · '+s.kind}</small></a>`
}
function ratings(s){
  return `<section class="ratings"><div class="line"><h3>Family fit</h3>${score(s)}</div>${join(axes.map((axis,i)=>`<div class="meter"><label>${axis}</label><span><i style="width:${s.scores[i]*10}%"></i></span><b>${s.scores[i]}</b></div>`))}<p class="fine">Editorial scores out of 10. ${s.review}. <a href="#research">See weights</a></p></section>`
}
function costs(s){
  return `<section class="prices"${pending(s)?' id="page-costs"':''}><h3>Dates &amp; group totals</h3>${join(s.quotes.map(q=>`<div class="quote"><div class="split"><b>Dec ${+q.checkin.slice(-2)} – ${q.checkout.endsWith('31')?'Dec 31':'Jan '+Number(q.checkout.slice(-2))}</b><b>${dollars(q.usd_total,true)}</b></div>
    <small>${link(q.url,q.channel)} · ${checked(q)} ET · ${q.nights} nights · ${q.usd_tax!=null?dollars(q.usd_tax,true)+' tax included':'Tax unverified'}</small>
    ${overage(q.usd_total)||q.checkout==='2026-12-31'?`<small class="warn">${[overage(q.usd_total),q.checkout==='2026-12-31'?'No New Year’s Eve':''].filter(Boolean).join(' · ')}</small>`:''}
    ${(pending(s)||s.region)&&q.stage?`<small>${escape(q.stage)} ${escape(q.deposit||'')}</small>`:''}
    ${q.refund?`<small>${escape(q.refund)}</small>`:''}
    ${q.channel==='SkyRun'?`<small>${dollars(q.usd_rent)} rent + ${dollars(q.usd_reservation_fees+q.usd_processing_fee+q.usd_linen_fee,true)} fees. Refund terms unresolved.</small>`:''}</div>`))}
    ${s.vrbo?`<div class="quote"><div class="split"><b>Vrbo · ${checked(s.vrbo)} · two bookings</b><b>${dollars(s.vrbo.sum)}</b></div>
      ${join(s.vrbo.units.map(v=>`<small>${link(v.url,v.layout)} · ${dollars(v.rate)}</small>`))}
      <small>${s.vrbo.stage}</small></div>`:''}
    ${s.pair?`<div class="quote">${link(s.pair.source,'Booking.com')} · ${checked(s.pair)} · <b>${dollars(s.pair.sum,true)}</b><br> ${s.pair.unit_rates.map(n=>dollars(n,true)).join(' + ')}<small>${s.pair.stage}</small></div>`:''}
    ${!s.pair&&!s.quotes.length?`<p>${s.kind} · ${source(s)} · ${dollars(s.price,true)} · ${s.date}</p>`:''}
    ${s.extraQuote?`<div class="quote"><b>${link(s.extraQuote.url,s.extraQuote.channel)} · ${dollars(s.extraQuote.usd_total)} shown</b><small>${checked(s.extraQuote)} · ${s.extraQuote.note}</small><small class="warn">${overage(s.extraQuote.usd_total)}</small></div>`:''}
    <p>${s.risk}</p>
    ${s.travel?`<p>${s.travel}</p>`:''}
    ${s.quotes.some(q=>q.channel==='Airbnb')?'<small>Airbnb quotes only · Airbnb showed full payment now and a 24-hour full-refund window. Recheck the deadline.</small>':''}
    <div class="links">${join(s.links.map(([name,url])=>link(url,name)))}</div></section>`
}
function area(s){
  const list=s.local.food
  if(dimensions[s.id]?.foodUnknown)return `<section class="area"><div class="kicker">${dimensions[s.id]?.foodLabel?'On foot · walking estimates':dimensions[s.id]?.walkVerified?'On foot · verified':'On foot · unknown'}</div><h2>Where can we walk?</h2><p>${s.walk}</p><button class="map-jump" data-locate="${s.id}">Map · neighborhood pin ↗</button></section>`
  const preferred=list.findIndex(p=>p.name.toLowerCase().includes(s.coffee.split(' ')[0].toLowerCase().replace('’',"'")))
  const ids=[...new Set([preferred,...list.map((_,i)=>i)])].filter(n=>n>=0)
  return `<section class="area"><div class="kicker">On foot</div><h2>Where can we walk?</h2><p>${s.walk}</p>
    <div class="walkbox"><div id="map"></div>
      <div><div class="split"><b>${list.length} places mapped</b><small>~10 min or less</small></div><div class="venues">${join(ids.map(i=>`<button data-walk="${i}"><span>${escape(list[i].name)}</span><small>${list[i].m?list[i].m+' m · ~'+Math.ceil(list[i].m/80)+' min':'On site'}</small></button>`))}</div></div>
    </div><p class="fine">Approximate walking routes at 80 m/min. Dotted lines connect map pins to the street network. Entrances, crossings and holiday hours can differ. Counts are a sample. © ${link('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')} · ODbL. ${s.region?'Origins are approximate Vrbo pins. Miramar Beach and Daytona Beach Shores also use business addresses from the linked websites.':'Hollywood also uses café pins from the original planner. The Alexander shows on-site venues from the hotel only.'}</p></section>`
}
function route(i){
  const {food,roads,coast,origin}=current.local, item=food[i]
  if(!item)return
  document.querySelectorAll('[data-walk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.walk===i))
  const ptItem=item.point||item.at;if(!ptItem)return;const [x,y]=ptItem
  const width=Math.max(610,Math.abs(x)*1.6,Math.abs(y)*2.1)
  const u=width/580, pt=a=>a.map(n=>n.join(',')).join(' ')
  const end=item.path[item.path.length-1]
  const pin=(a,b,s,color)=>`<g transform="translate(${a} ${b}) scale(${u})"><circle r="15" fill="${color}" stroke="white" stroke-width="3"/><text fill="white" y="5" text-anchor="middle" font-size="15" font-weight="bold">${s}</text></g>`
  const bounds=[x/2-width*.5,y/2-width*.32,width,width*.64].join(' ')
  const path=a=>a.map(p=>'M'+pt(p)).join(' ')
  const url='https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+origin.join(',')+'&destination='+encodeURIComponent(item.name+', '+current.town+', FL')
  document.querySelector('#map').innerHTML=`<svg viewBox="${bounds}" role="img" aria-label="Street sketch from home to ${escape(item.name)}">
  <path d="${path(roads)}" fill="none" stroke="white" stroke-width="${6*u}"/>
  <path d="${path(coast)}" fill="none" stroke="#6bb3b6" stroke-width="${6*u}"/>
  ${join(food.map(p=>{const q=p.point||p.at;return q?`<circle cx="${q[0]}" cy="${q[1]}" r="${4*u}" fill="#c78548"/>`:''}))}
  <g fill="none" stroke="#07655e" stroke-width="${5*u}" stroke-linejoin="round"><polyline points="${pt(item.path)}"/><path d="M0,0 L${item.path[0]} M${end} L${ptItem}" stroke-dasharray="${6*u},${5*u}"/></g>${pin(0,0,'H','#143d49')}${item.m?pin(x,y,'●','#ab532d'):''}</svg>
  <div><b>H &nbsp; Home → ${escape(item.name)}</b>${link(url,'Directions')}</div>`
}
function waterAccess(s){
  if(!s.waterAccess)return ''
  return `<section class="paper water-access"><p class="kicker">Family rating · dining terrace railing ${s.railing}/10</p><h3>Where does the railing end?</h3>
    <div>${join(s.waterAccess.map(([id,caption])=>`<figure>${photosButton(s,id)}<figcaption>${escape(caption)}</figcaption></figure>`))}</div>
    <p>${escape(s.catch)}</p></section>`
}
function detail(s){
  current=s
  const alternatives=shortlist(stays).filter(a=>a.compareWith===s.id)
  const home=listed(s)&&get(s.compareWith)
  const split=isPair(s)||s.id==='w'
  const back=split?'#stays/pairs':!listed(s)?'#research':topPick(s)?'#stays':placement(s)?.secondTier?'#stays/second':'#stays/all'
  page.innerHTML=`<div class="line"><a href="${back}">← ${split?'Two units':listed(s)?'Stays':'Research'}</a>${listed(s,'map')?`<a href="#map/${s.id}">On the map ↗</a>`:`<button class="map-jump" data-locate="${s.id}">Map ↗</button>`}${home?`<a class="text" href="#compare/${home.id},${s.id}">Compare with ${home.name} →</a>`:pending(s)?'<a href="#page-costs" data-anchor="page-costs">Quote ↓</a>':`<button class="text" data-pair="${s.id}">Compare stays →</button>`}</div>
    ${split?'<p class="short-stay">Separate units · The family would be split across different doors.</p>':''}
    ${pending(s)?'<p class="short-stay research-only">Research only · Awaiting approval for Stays.</p>':''}
    <div class="split heading"><div>${title(s)}${facts(s)}</div>${price(s)}</div>
    ${!listed(s,'vote')?'':`<div class="detail-vote-wrap">${stayVoteStripHtml(s.id)}<a class="detail-vote-all" href="#vote/${s.id}">See all family votes &amp; Myra’s corner →</a></div>`}
    ${s.banner||home?`<p class="short-stay">${s.banner||s.catch}</p>`:''}
    ${mosaic(s,true)}${chips(s)}${orientation(s)}${waterAccess(s)}${overview(stays,s.id,true)}
    <div class="details"><div><h2>${home?s.sand:s.status||s.sand}</h2><p class="standfirst">${s.note}</p>
      ${neighborhoodNote(s)}
      ${s.banner||home||s.waterAccess?'':`<p class="caution">${s.catch}</p>`}
      <div class="life">${join([['Sleeping',s.beds,s.compare[3]],['Meals together',s.table,s.compare[2]],['With the baby',s.baby,s.compare[4]],['Working remotely',s.work,s.compare[1]]].map(([label,note,n])=>`<div>${photosButton(s,n,'mini')}<div><h3>${label}</h3><p>${note}</p></div></div>`))}</div>
    </div><aside>${costs(s)}${ratings(s)}</aside></div>
    ${join(alternatives.map(researchLink))}${area(s)}${dining(s,link)}${uberDining(s)}
    <section class="allpics"><div class="line"><h2>All ${s.pics.length} photos</h2><small>${s.photoCredit||(s.folder==='villa'?'SkyRun':(s.vrbo||s.quotes.some(q=>q.channel==='Vrbo'))?'Vrbo':s.folder?'Airbnb':'Original planner')} · Listing photos</small></div>
    <div class="filters">${join(['All',...new Set(s.pics.map(p=>p.cat))].map(c=>`<button data-category="${escape(c)}" aria-pressed="${c==='All'}">${escape(c)}</button>`))}</div>
    <div id="album"></div></section>`
  if(pending(s))page.querySelector('[data-anchor="page-costs"]').onclick=ev=>{
    ev.preventDefault()
    document.getElementById('page-costs').scrollIntoView()
  }
  const firstWalk=page.querySelector('[data-walk]')
  if(firstWalk)route(+firstWalk.dataset.walk)
  else if(!dimensions[s.id]?.foodUnknown)page.querySelector('#map').innerHTML='<p class="fine">Food walks have not yet been mapped.</p>'
  album('All')
}
function album(cat){
  activeSet=current.pics.filter(p=>cat==='All'||p.cat===cat)
  document.querySelector('#album').innerHTML=join(activeSet.map(p=>photosButton(current,p.id,'mini')))
  document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.category===cat))
}
function save(){
  if(!comparing.every(id=>canCompare(get(id))))return
  try{localStorage.setItem('beach-comparison-v1',JSON.stringify(comparing))}catch{}
}
const splitComparison=()=>comparing.some(id=>isPair(get(id))||id==='w')
const compareHref=()=> (splitComparison()?'#stays/pairs/compare/':'#compare/')+comparing.join(',')
function optionsForComparison(){
  const list=splitComparison()?shortlist(stays,'pairs'):shortlist(stays,'all','compare')
  return [...new Set([...list,...comparing.map(get)])]
}
function compare(){
  const group=comparing.map(get)
  const rows=[['Beach & area','walk'],['Shared space','work'],['Eating together','table'],['Sleeping','beds'],['Outdoors','baby']]
  const row=(head,fn)=>`<div class="rowtitle">${head}</div><div class="columns">${join(group.map(s=>`<div>${fn(s)}</div>`))}</div>`
  page.innerHTML=`${splitComparison()?'<p class="caution"><a href="#stays/pairs">← Two units</a> · Separate apartments may be on different floors. Check both bookings.</p>':''}<section class="intro"><div><div class="kicker">Side by side</div><h1>Picture the week</h1><p>Choose two or three stays. Tap any photo to see the full gallery.${group.length===3?'<span class="swipe-tip"> Swipe across to see the third stay.</span>':''}</p></div>
    <button class="text" id="count">${group.length===3?'Compare two':'Add a third'} →</button></section>
    <div class="comparison" style="--n:${group.length}"><div class="columns selectors">${join(group.map((s,i)=>`<select aria-label="Stay ${i+1}" data-choose="${i}">${join(optionsForComparison().map(v=>`<option value="${v.id}" ${v.id===s.id?'selected':''}>${v.name}${v.status||v.restriction?' · '+(v.status||v.restriction):''}</option>`))}</select>`))}</div>
    <div class="columns comparephotos">${join(group.map(s=>`<a class="photo" href="${homeHref(s)}"><img src="${pic(s,s.hero[0]).src}" alt="${escape(s.name)}"><i class="ph-cap">${escape(s.name)} ↗</i></a>`))}</div>
    ${row('The essentials',s=>`${price(s)}<p>${s.date} · ${s.town}</p><b>${s.rooms} · ${s.joined?'adjoining units':s.units===1?'one home':'two units'}</b>${chips(s)}<p>${s.catch}</p>`)}
    ${splitComparison()?'':row('Family votes',s=>listed(s,'vote')?stayVoteStripHtml(s.id):'<small>Not on family ballot</small>')}
    ${row('On foot & by car · Miami times are estimates before holiday traffic',neighborhoodNote)}
    ${row('Five measures · Price ranks use the same number of nights · T = tied',s=>overview(stays,s.id)||'<p>Reference only · '+s.status+'</p>')}
    ${join(rows.map(([name,key],i)=>row(name,s=>`${photosButton(s,s.compare[i])}<p>${s[key]}</p>`)))}
    ${row('Walk &amp; order in',s=>`<b>${s.coffee} · ${s.meal}</b><p>${dimensions[s.id]?.walkShort||(dimensions[s.id]?.foodUnknown?'Ten-minute walk unconfirmed':s.local.food.length+' places in the ten-minute sample')}</p>${deliveryCompareHtml(s)}`)}
    ${row('Seven priorities',s=>ratings(s))}
    ${row('Before deciding',s=>`<p>${s.risk}</p><a class="text" href="${homeHref(s)}">Explore stay →</a>`)}</div><p class="fine">${footnote}</p>`
}
function openGallery(button){
  fromButton=button
  const s=button.dataset.screen?{
    name:screened.find(v=>v.folder===button.dataset.screen)?.name||{'hendrick-canal':'Hendrick Key',surf:'Surf Side Beach House',coastal:'Coastal Sunset',delray:'Highland Beach Estate','surf-song':'Surf Song'}[button.dataset.screen],
    pics:screened.filter(v=>v.folder===button.dataset.screen).map(p=>{
      const base='photos/'+p.folder+'/'+String(p.id).padStart(2,'0')
      return {...p,src:base+'.webp',thumb:base+'_t.webp'}
    })
  }:get(button.dataset.show)
  const set=button.closest('#album')?activeSet:s.pics
  let i=set.findIndex(p=>p.id===+button.dataset.index)
  dialog.innerHTML=`<div class="gallerybar"><b>${s.name}</b><span id="counter"></span><button aria-label="Close" data-close>×</button></div>
   <div class="slide"><button aria-label="Previous photo" data-shift="-1">‹</button><img alt=""><button aria-label="Next photo" data-shift="1">›</button></div>
   <p id="caption"></p><div class="film">${join(set.map((p,j)=>`<button aria-label="Photo ${j+1}" data-jump="${j}"><img src="${p.thumb}" alt=""></button>`))}</div>`
  activePic=(step=0,jump=null)=>{
    i=jump??((i+step+set.length)%set.length)
    const p=set[i], img=dialog.querySelector('.slide img')
    img.src=p.src
    img.alt=p.cap
    dialog.querySelector('#caption').textContent=p.cap
    dialog.querySelector('#counter').textContent=(i+1)+' / '+set.length
    dialog.querySelectorAll('[data-jump]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.jump===i))
    const thumb=dialog.querySelector('[aria-pressed=true]')
    thumb.parentNode.scrollLeft=thumb.offsetLeft-thumb.parentNode.offsetWidth/2+32
  }
  dialog.showModal()
  document.body.style.overflow='hidden'
  activePic()
}
dialog.onclose=()=>{document.body.style.overflow='';fromButton?.focus({preventScroll:true})}
dialog.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();activePic(e.key==='ArrowRight'?1:-1)}
}
dialog.ontouchstart=e=>{touch=e.target.closest('.slide')?e.touches[0].clientX:null}
dialog.ontouchend=e=>{if(touch!=null&&Math.abs(touch-e.changedTouches[0].clientX)>45)activePic(touch>e.changedTouches[0].clientX?1:-1)}
function switchPair(id){
  const pool=isPair(get(id))||id==='w'?shortlist(stays,'pairs'):shortlist(stays,'all','compare')
  const preferred=get(id).compareIds||[]
  const ids=pool.map(s=>s.id)
  comparing=[...new Set([id,...preferred.filter(x=>ids.includes(x)),...ids])].slice(0,3)
  save()
  location.hash=compareHref()
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.locate)openLocator(mapRow(get(d.locate)))
  else if('openVoter' in d)openVoterDialog({preferredMemberId:d.openVoter||''})
  else if(d.toggleVote){
    const stay=get(d.toggleVote)
    const doToggle=()=>{
      const res=toggleVote(d.toggleVote)
      if(res.ok){
        const who=res.member.isKid?'Myra':res.member.short
        showVoteToast(res.voted
          ?`${res.member.emoji} Added ${who}’s vote for ${stay?.name||'stay'} (${res.picks.length}/${MAX_VOTES})`
          :`Removed ${who}’s vote for ${stay?.name||'stay'} (${res.picks.length}/${MAX_VOTES})`)
      }else if(res.reason==='max'){
        const who=res.member.isKid?'Myra has':`${res.member.short} has`
        showVoteToast(`${who} used all ${MAX_VOTES} votes — tap a picked stay to remove one first.`,true)
      }
    }
    if(!getActiveVoter()){
      openVoterDialog({reasonText:stay?`Sign in to vote for ${stay.name}.`:'Sign in to vote.',onSignedIn:doToggle})
    }else doToggle()
  }else if('shareVotes' in d){
    const active=getActiveVoter()
    const homes=shortlist(stays,'all','vote')
    const text=active?formatMemberVoteMessage(active.id,homes):`See everyone’s Florida beach house votes & add yours:\n${shareVoteUrl('#vote')}`
    if(navigator.clipboard?.writeText){
      navigator.clipboard.writeText(text).then(
        ()=>showVoteToast('Copied vote link & summary! Paste it in the family chat to sync everyone’s votes.'),
        ()=>{location.hash='#vote';showVoteToast('Open the Vote tab to copy your shareable link.')}
      )
    }else location.hash='#vote'
  }else if(d.show||d.screen) openGallery(b)
  else if(d.shift)activePic(+d.shift)
  else if(d.jump!=null)activePic(0,+d.jump)
  else if('close' in d)dialog.close()
  else if(d.walk!=null)route(+d.walk)
  else if(d.scroll){const target=document.getElementById(d.scroll);target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
  else if(d.filter){segment=d.filter;history.replaceState(null,'','#stays/'+segment);home(); const selected=page.querySelector('[data-filter][aria-pressed=true]');selected.parentElement.scrollLeft=selected.offsetLeft-80}
  else if(d.pair)switchPair(d.pair)
  else if(d.category)album(d.category)
  else if(b.id==='count'){
    if(comparing.length===3) comparing.pop()
    else {const next=optionsForComparison().find(s=>!comparing.includes(s.id));if(next)comparing.push(next.id)}
    save();history.replaceState(null,'',compareHref());compare()
  }
})
page.addEventListener('change',e=>{
  const i=e.target.dataset.choose
  if(i==null)return
  const j=comparing.indexOf(e.target.value)
  if(j>=0) comparing[j]=comparing[i]
  comparing[i]=e.target.value
  save();history.replaceState(null,'',compareHref());compare()
})
function render(preserveScroll=false){
  rendering=true
  try{
    if(dialog.open)dialog.close()
    const synced=syncVotesFromHash(location.hash)
    if(synced.changed){
      showVoteToast(`Merged family votes (${synced.updatedVoters.length} ${synced.updatedVoters.length===1?'person':'people'} updated) ✨`)
    }
    invitation(location.hash)
    let [section,id,scope,group]=location.hash.slice(1).split('?')[0].split('/')
    if(['stay','map','rankings','vote','compare'].includes(section)&&id&&scope!=='original'){
      const canonical=stayIds(id.split(',')).join(',')
      if(id!==canonical){
        const prefix='#'+section+'/'
        history.replaceState(null,'',prefix+canonical+location.hash.slice(prefix.length+id.length))
        id=canonical
      }
    }
    // Old mixed comparisons and individual bookmarks stay readable inside Two units.
    if(section==='stays'&&id==='pairs'&&scope){
      if(scope==='compare'){section='compare';id=group}
      else {section='stay';id=scope}
    }
    if(['stay','map','rankings','vote'].includes(section)&&isPair(get(id))&&scope!=='original'&&!listed(get(id),section==='stay'?'stays':section)){
      section='stay'
      history.replaceState(null,'',homeHref(get(id)))
    }
    if(section==='stay'&&get(id)?.units>1&&pending(get(id)))section='research'
    if(section==='stays')segment=Object.hasOwn(filters,id)?id:'picks'
    if(section==='compare'){
      if(id){
        const ids=[...new Set(id.split(',').filter(x=>get(x)&&!pending(get(x))))]
        if(ids.length===1&&canCompare(get(ids[0]))){
          ids.push(shortlist(stays,'picks').find(s=>s.id!==ids[0]).id)
          history.replaceState(null,'','#compare/'+ids.join(','))
        }
        if(ids.length===2||ids.length===3){comparing=ids;save()}
      }else if(!comparing.every(x=>canCompare(get(x))))comparing=shortlist(stays,'picks').map(s=>s.id).slice(0,3)
      if(splitComparison())history.replaceState(null,'',compareHref())
    }
    const view=section==='stay'&&get(id)&&pending(get(id))?'detail':section==='compare'&&splitComparison()?'stays':!section?'home':['home','map','vote','compare','research','rankings'].includes(section)?section:'stays'
    document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(view==='detail'?'research':view)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
    const special=section==='stay'&&id==='hendrick-key'
    document.title=section==='stay'?(special?hendrick.name:get(id)?.name||'Beach week · Florida 2026'):'Beach week · Florida 2026'
    if(special)hendrickPage()
    else if(view==='home')welcome(page,stays)
    else if(view==='map')showMap(page,stays,id)
    else if(view==='vote')ballot(page,stays,id)
    else if(view==='rankings')showRankings(page,stays,site,id,scope)
    else if(section==='compare')compare()
    else if(view==='research')research({site,coverage,screened,uberDelivery,stays,axes,weights,page,escape,join,link,fit,tile,dollars,researchLink})
    else if(section==='stay'&&get(id))detail(get(id))
    else home()
    if(preserveScroll!==true)window.scrollTo(0,0)
  }finally{
    rendering=false
  }
}
metricHints()
// Returning to an older tab should offer the latest guide without discarding a ballot.
let checkedAt=Date.now()
document.addEventListener('visibilitychange',async()=>{
  if(document.hidden||Date.now()-checkedAt<60000||document.querySelector('.update-guide'))return
  checkedAt=Date.now()
  try{
    const res=await fetch('./index.html',{cache:'no-store'})
    if(!res.ok)return
    const next=new DOMParser().parseFromString(await res.text(),'text/html').querySelector('script[type=module]')?.getAttribute('src')
    if(!next||next===document.querySelector('script[type=module]').getAttribute('src'))return
    const refresh=document.createElement('button')
    refresh.className='primary update-guide'
    refresh.textContent='New guide available · Refresh'
    refresh.onclick=()=>location.reload()
    document.body.append(refresh)
  }catch{} // Keep the current page usable if offline.
})
start().catch(err=>{console.error(err);page.innerHTML='<p>The guide could not load. Refresh or visit the <a href="../">original planner</a>.</p>'})
