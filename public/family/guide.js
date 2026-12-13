import {shortlist,filters,highlights} from './shortlist.js?v=coast3'
import {showMap} from './explore.js?v=coast3'
import {welcome,ballot,invitation} from './welcome.js?v=coast3'
import {mapRow,openLocator,metricHints} from './locator.js?v=coast3'
import {overview,showRankings} from './rankings.js?v=magnolia1'
import {stays, axes, weights} from './stays.js?v=magnolia1'
import {research} from './research.js?v=magnolia1'

const page = document.querySelector('#page')
const dialog = document.querySelector('#gallery')
const get = id => stays.find(x => x.id === id)
const dollars = (n, precise=false) => n.toLocaleString('en-US',{style:'currency', currency:'USD',maximumFractionDigits:precise?2:0,minimumFractionDigits:precise?2:0})
const escape = s => String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const link = (url,text) => `<a href="${escape(url)}" target="_blank" rel="noreferrer">${escape(text)} ↗</a>`
const join = list => list.join('')
const fit = s => Math.round(s.scores.reduce((n,v,i)=>n + v * weights[i],0) / 10)
const file = async u => {const r=await fetch(u); if(!r.ok)throw new Error(u); return r.json()}
let site,quotes,walks,photos,coverage,screened
let segment='picks', current, activeSet, activePic, touch, fromButton
let comparing = ['bw6','villa-del-sol','alexander']
const categories = {'Beach and location':'Beach & area','Living and kitchen':'Living','Pool and outdoor':'Outdoors','Dining and amenities':'Meals'}
async function start(){
  ;[site,quotes,walks,photos,coverage,screened]=await Promise.all(['../data/site_data.json','data/quotes.json?v=magnolia1','data/walks.json?v=magnolia1','data/photos.json?v=magnolia1','data/coverage.json','data/screened-photos.json'].map(file))
  for(const s of stays){
    s.pics = s.folder ? photos[s.folder].map(p=>{
      const path = 'photos/'+s.folder+'/'+String(p.id).padStart(2,'0')
      return {...p,src:path+'.webp',thumb:path+'_t.webp'}
    }) : site.options.find(o=>o.id===s.id).photos.map((p,id)=>({...p,id,cat:categories[p.cat]||p.cat,src:'../'+p.src,thumb:'../'+p.thumb}))
    s.local=walks[s.id]
    s.quotes=quotes.quotes.filter(q=>q.id===s.id)
    const pair=quotes.pair_estimates.find(q=>q.id===s.id)
    if(pair)s.pair=pair
    const main=s.quotes.find(q=>q.checkin==='2026-12-26') || s.quotes[0]
    if(main)s.price=main.usd_total
    if(pair)s.price=pair.sum
    s.vrbo=quotes.vrbo_pairs.find(pair=>pair.id===s.id)
    if(s.vrbo){
      s.price=s.vrbo.sum+(s.vrbo.resort_fee_high||0)
    }
  }
  try{
    const stored=JSON.parse(localStorage.getItem('beach-comparison-v1'))
    if(Array.isArray(stored)&&stored.length>=2&&stored.length<=3&&stored.every(get))comparing=stored
  }catch{}
  window.addEventListener('hashchange',render)
  render()
}
const pic=(s,i)=>s.pics.find(p=>p.id===i)
const photosButton=(s,i,cls='',badge='',eager=false)=>{
  const p=pic(s,i)
  return p?`<button class="photo ${cls}" data-show="${s.id}" data-index="${i}" aria-label="${escape(s.name+' · '+p.cap)}"><img ${eager?'':'loading="lazy"'} src="${cls.includes('mini')?p.thumb:p.src}" alt="${escape(p.cap)}">${badge?`<span>${badge}</span>`:''}</button>`:`<div class="missing">No beach photo supplied</div>`
}
const title=s=>`<span class="kicker">${s.town}${s.drive?' &nbsp;·&nbsp; '+s.drive+' to Miami':''}</span><h2><a href="#stay/${s.id}">${s.name}</a></h2>`
const price=s=>`<div class="price"><strong>${s.status==='Unavailable'?'Unavailable':(s.units===2&&!s.joined?'~':'')+dollars(s.price)}</strong><small>${s.kind}</small></div>`
const score=s=>`<span class="score" title="Weighted family fit out of 100">${fit(s)}<small> fit</small></span>`
function facts(s){
  return `<div class="facts"><span>${s.joined?'Two joined':s.units===1?'One home':'Two units'}</span><span>${s.rooms}</span><span>${s.date}</span></div>`
}
const metrics=s=>`<div class="metrics"><div><small>Beach</small><strong>${s.sand}</strong></div><div><small>Coffee</small><strong>${s.coffee}</strong></div><div><small>Food within 10 min*</small><strong>${s.local.food.length} ${s.id==='alexander'?'on site':'mapped'}</strong></div></div>`
function mosaic(s,more=false){
  const order=[...new Set([...s.hero,...s.compare.filter(n=>n!=null),...s.pics.map(p=>p.id)])].slice(0,more?5:3)
  return `<div class="mosaic ${more?'large':''}">${join(order.map((n,i)=>photosButton(s,n,i?'mini':'lead',i===order.length-1?'▦ &nbsp;'+s.pics.length+' photos':'',true)))}
    <span class="ribbon">${s.status || s.tag}</span></div>`
}
function card(s){
  return `<article class="card" id="card-${s.id}" tabindex="-1">${mosaic(s)}
    <div class="inner"><div class="split"><div>${title(s)}</div>${price(s)}</div>${facts(s)}
    ${metrics(s)}${overview(stays,s.id)}<p>${s.note}</p><p class="caution">${s.catch}</p></div>
    <div class="actions">${score(s)}<button class="text" data-pair="${s.id}">Compare</button><a class="primary" href="#stay/${s.id}">Explore stay <span>→</span></a></div></article>`
}
function researchLink(s){
  const base=get(s.compareWith)
  return `<article class="research-stay">
    <a href="#stay/${s.id}"><img src="${pic(s,s.hero[0]).src}" alt="${escape(pic(s,s.hero[0]).cap)}"></a>
    <div><span class="kicker">${s.town} · ${s.sand} · ${s.status}</span>
      <div class="split"><h3><a href="#stay/${s.id}">${s.name}</a></h3><b>${dollars(s.price,true)}</b></div>
      <small>${s.date} · ${s.rooms} · ${s.local.food.length} food stops within a 10-minute walk</small>
      <p>${s.catch}</p>
      <div class="links"><a href="#stay/${s.id}">Explore ${s.pics.length} photos →</a><a href="#compare/${base.id},${s.id}">Compare with ${base.name} →</a></div>
    </div></article>`
}
const footnote='* Sample of named places reachable by an estimated 800 m walk from approximate map pins. Coverage varies by neighborhood. Open a stay to see the routes and names.'
function quickPick(s){
  const [,,trade]=highlights[s.id]||[s.tag,s.note,s.catch]
  return `<button class="peek" data-scroll="card-${s.id}" type="button">
    <img src="${pic(s,s.hero[0]).thumb}" alt="">
    <span><small>${s.town} · ${s.joined?'Joined duplex':s.rooms.split(' ')[0]+' BR'}</small>
      <strong>${s.name}</strong>
      <b>${dollars(s.price)} <i>· ${s.sand}</i></b>
      <small class="trade">${trade}</small></span></button>`
}
function home(){
  const list=shortlist(stays,segment), pairs=shortlist(stays,'pairs')
  const picks=segment==='picks',total=shortlist(stays).length
  const summary={
    picks:`${shortlist(stays,'house').length} whole homes and ${list.filter(s=>s.joined).length} connected duplex. Pick a photo for the full details.`,
    new:'Two stays priced at Vrbo checkout for all ten. Each reserves the whole property in a single booking.',
    near:'Hollywood Beach to Miami Beach. Holiday traffic can push the drive past an hour.',
    gulf:'Three houses and one connected duplex, about four hours or more from Miami.',
    beach:'Direct access to the sand. Each plan splits us between two apartments.',
    pairs:'Two apartments in one building. Check both reservations and ask how far apart the doors are.',
    all:'Whole homes and the connected duplex come first, followed by two-unit alternatives.'
  }
  page.innerHTML=`<section class="intro stay-head"><div><div class="kicker">Dec 26 – Jan 1 &nbsp;·&nbsp; ±1 day &nbsp; / &nbsp; 9 adults + 1 infant</div><h1>${picks?'Stay together':filters[segment][0]}</h1>
    <p>${summary[segment]||'A single house for the whole family. Compare the beds, the walk to coffee and the total for the group.'}</p></div>
    <a href="#map" class="primary">Map all ${total} stays ↗</a></section>
    <div class="filters stay-filters" aria-label="Filter stays">${join(Object.entries(filters).map(([key,[label]])=>`<button data-filter="${key}" aria-pressed="${segment===key}">${label} <b>${shortlist(stays,key).length}</b></button>`))}</div>
    ${picks?`<div class="pick-grid">${join(list.map(quickPick))}</div>
    <div class="picks-more"><button class="text" data-scroll="pair-options">See ${pairs.length} two-unit alternatives ↓</button><a href="#rankings/bw6/original">Original ${site.options.length} options ↗</a></div>
    <div class="line"><h2>Inside the ${list.length} top picks</h2><a href="#rankings/bw6/connected">Rank all ${list.length} →</a></div>`:''}
    <div class="cards">${join(list.map(card))}</div>
    <p class="fine">${footnote}</p>
    ${picks?`<section id="pair-options" tabindex="-1"><div class="line"><h2>Two apartments, one building</h2><a href="#stays/pairs">Compare all ${pairs.length} plans →</a></div>
    <p>Three put us directly on the beach. Roami has the most food nearby. Confirm both units and the final price together.</p>
    <div class="more">${join(pairs.map(tile))}</div></section>`:''}
    <div class="picks-more"><a href="#research">See the search and pricing evidence →</a><a href="#rankings/bw6/original">Rank the original ${site.options.length} options →</a></div>
    <section class="reference"><div><div class="kicker">The original favorite</div><h2>What happened to the W?</h2><p>602 and 709 both block Dec 27–29. All five windows overlap those dates. Ten Vrbo searches around the W yielded no confirmed pair. Lyfe and The Alexander offer direct beach access, with two kitchens per pair.</p><button data-pair="w" class="text">Compare W, Lyfe &amp; The Alexander →</button></div>${photosButton(get('w'),1,'','W · 709 balcony')}</section>`
}
function tile(s){
  return `<a class="tile" href="#stay/${s.id}"><img loading="lazy" src="${pic(s,s.hero[0]).thumb}" alt=""><div class="kicker">${s.town} · ${s.joined?'Two joined':s.units===1?'One home':'Two units'}</div><h3>${s.name}</h3><b>${s.status||((s.units===2&&!s.joined?'~':'')+dollars(s.price))} · ${s.sand}</b><small>${s.status?s.catch:s.date+' · '+s.kind}</small></a>`
}
function ratings(s){
  return `<section class="ratings"><div class="line"><h3>Family fit</h3>${score(s)}</div>${join(axes.map((axis,i)=>`<div class="meter"><label>${axis}</label><span><i style="width:${s.scores[i]*10}%"></i></span><b>${s.scores[i]}</b></div>`))}<p class="fine">Editorial scores out of 10. ${s.review}. <a href="#research">See weights</a></p></section>`
}
function costs(s){
  return `<section class="prices"><h3>Dates &amp; group totals</h3>${join(s.quotes.map(q=>`<div class="quote"><div class="split"><b>Dec ${+q.checkin.slice(-2)} – ${q.checkout.endsWith('31')?'Dec 31':'Jan '+Number(q.checkout.slice(-2))}</b><b>${dollars(q.usd_total,true)}</b></div>
    <small>${link(q.url,q.channel)} · ${dollars(q.usd_tax,true)} tax included</small>
    ${q.research_only?`<small>Checked ${escape(q.checked_local_date)} · ${escape(q.refund)}</small>`:''}
    ${q.channel==='SkyRun'?`<small>${dollars(q.usd_rent)} rent + ${dollars(q.usd_reservation_fees+q.usd_processing_fee+q.usd_linen_fee,true)} fees. Refund terms unresolved.</small>`:''}</div>`))}
    ${s.vrbo?`<div class="quote"><div class="split"><b>Vrbo · two bookings</b><b>${dollars(s.vrbo.sum)}</b></div>
      ${join(s.vrbo.units.map(v=>`<small>${link(v.url,v.layout)} · ${dollars(v.rate)}</small>`))}
      <small>${s.vrbo.stage}</small></div>`:''}
    ${s.pair?`<div class="quote">${link(s.pair.source,'Booking.com')} · <b>${dollars(s.pair.sum,true)}</b><br> ${s.pair.unit_rates.map(n=>dollars(n,true)).join(' + ')}<small>${s.pair.stage}</small></div>`:''}
    ${!s.pair&&!s.quotes.length?`<p>${s.kind} · ${dollars(s.price,true)} · ${s.date}</p>`:''}
    ${s.id==='bw6'?'<div class="quote"><b>Vrbo · $25,001 shown</b><small>Dec 26 – Jan 1. Fees included, tax unverified. Two ads appear to show this same home.</small></div>':''}
    <p>${s.risk}</p>
    ${s.quotes.some(q=>q.channel==='Airbnb')?'<small>Airbnb showed full payment now and a 24-hour full-refund window. Recheck the deadline.</small>':''}
    <div class="links">${join(s.links.map(([name,url])=>link(url,name)))}</div></section>`
}
function area(s){
  const list=s.local.food
  const preferred=list.findIndex(p=>p.name.toLowerCase().includes(s.coffee.split(' ')[0].toLowerCase().replace('’',"'")))
  const ids=[...new Set([preferred,...list.map((_,i)=>i)])].filter(n=>n>=0)
  return `<section class="area"><div class="kicker">On foot</div><h2>Where can we walk?</h2><p>${s.walk}</p>
    <div class="walkbox"><div id="map"></div>
      <div><div class="split"><b>${list.length} places mapped</b><small>~10 min or less</small></div><div class="venues">${join(ids.map(i=>`<button data-walk="${i}"><span>${escape(list[i].name)}</span><small>${list[i].m?list[i].m+' m · ~'+Math.ceil(list[i].m/80)+' min':'On site'}</small></button>`))}</div></div>
    </div><p class="fine">Approximate walking routes at 80 m/min. Dotted lines connect map pins to the street network. Entrances, crossings and holiday hours can differ. Counts are a sample. © ${link('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')} · ODbL. Hollywood also uses café pins from the original planner. The Alexander shows on-site venues from the hotel only.</p></section>`
}
function route(i){
  const {food,roads,coast,origin}=current.local, item=food[i]
  if(!item)return
  document.querySelectorAll('[data-walk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.walk===i))
  const [x,y]=item.point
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
  ${join(food.map(p=>`<circle cx="${p.point[0]}" cy="${p.point[1]}" r="${4*u}" fill="#c78548"/>`))}
  <g fill="none" stroke="#07655e" stroke-width="${5*u}" stroke-linejoin="round"><polyline points="${pt(item.path)}"/><path d="M0,0 L${item.path[0]} M${end} L${item.point}" stroke-dasharray="${6*u},${5*u}"/></g>${pin(0,0,'H','#143d49')}${item.m?pin(x,y,'●','#ab532d'):''}</svg>
  <div><b>H &nbsp; Home → ${escape(item.name)}</b>${link(url,'Directions')}</div>`
}
function detail(s){
  current=s
  const alternatives=stays.filter(a=>a.status&&a.compareWith===s.id)
  const home=get(s.compareWith)
  page.innerHTML=`<div class="line"><a href="${s.status?'#research':'#stays'}">← ${s.status?'Research':'Stays'}</a>${s.status?`<button class="map-jump" data-locate="${s.id}">Map ↗</button>`:`<a href="#map/${s.id}">On the map ↗</a>`}${home?`<a class="text" href="#compare/${home.id},${s.id}">Compare with ${home.name} →</a>`:`<button class="text" data-pair="${s.id}">Compare stays →</button>`}</div>
    <div class="split heading"><div>${title(s)}${facts(s)}</div>${price(s)}</div>
    ${s.status?'':`<div class="stay-vote"><a href="#vote/${s.id}">Vote for this stay →</a></div>`}
    ${home?`<p class="short-stay">${s.catch}</p>`:''}
    ${mosaic(s,true)}${overview(stays,s.id,true)}
    <div class="details"><div><h2>${home?s.sand:s.status||s.sand}</h2><p class="standfirst">${s.note}</p>
      ${home?'':`<p class="caution">${s.catch}</p>`}
      <div class="life">${join([['Sleeping',s.beds,s.compare[3]],['Meals together',s.table,s.compare[2]],['With the baby',s.baby,s.compare[4]],['Working remotely',s.work,s.compare[1]]].map(([label,note,n])=>`<div>${photosButton(s,n,'mini')}<div><h3>${label}</h3><p>${note}</p></div></div>`))}</div>
    </div><aside>${costs(s)}${ratings(s)}</aside></div>
    ${join(alternatives.map(researchLink))}${area(s)}
    <section class="allpics"><div class="line"><h2>All ${s.pics.length} photos</h2><small>${s.photoCredit||(s.folder==='villa'?'SkyRun':(s.vrbo||s.quotes.some(q=>q.channel==='Vrbo'))?'Vrbo':s.folder?'Airbnb':'Original planner')} · Listing photos</small></div>
    <div class="filters">${join(['All',...new Set(s.pics.map(p=>p.cat))].map(c=>`<button data-category="${escape(c)}" aria-pressed="${c==='All'}">${escape(c)}</button>`))}</div>
    <div id="album"></div></section>`
  route(+document.querySelector('[data-walk]').dataset.walk)
  album('All')
}
function album(cat){
  activeSet=current.pics.filter(p=>cat==='All'||p.cat===cat)
  document.querySelector('#album').innerHTML=join(activeSet.map(p=>photosButton(current,p.id,'mini')))
  document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.category===cat))
}
function save(){
  try{localStorage.setItem('beach-comparison-v1',JSON.stringify(comparing))}catch{}
}
function compare(){
  const group=comparing.map(get)
  const rows=[['Beach & area','walk'],['Shared space','work'],['Eating together','table'],['Sleeping','beds'],['Outdoors','baby']]
  const row=(head,fn)=>`<div class="rowtitle">${head}</div><div class="columns">${join(group.map(s=>`<div>${fn(s)}</div>`))}</div>`
  page.innerHTML=`<section class="intro"><div><div class="kicker">Side by side</div><h1>Picture the week</h1><p>Choose two or three stays. Tap any photo to see the full gallery.${group.length===3?'<span class="swipe-tip"> Swipe across to see the third stay.</span>':''}</p></div>
    <button class="text" id="count">${group.length===3?'Compare two':'Add a third'} →</button></section>
    <div class="comparison" style="--n:${group.length}"><div class="columns selectors">${join(group.map((s,i)=>`<select aria-label="Stay ${i+1}" data-choose="${i}">${join(stays.map(v=>`<option value="${v.id}" ${v.id===s.id?'selected':''}>${v.name}${v.status?' · '+v.status:''}</option>`))}</select>`))}</div>
    <div class="columns comparephotos">${join(group.map(s=>photosButton(s,s.hero[0])))}</div>
    ${row('The essentials',s=>`${price(s)}<p>${s.date} · ${s.town}${s.drive?' · '+s.drive+' to Miami':''}</p><b>${s.rooms} · ${s.joined?'adjoining units':s.units===1?'one home':'two units'}</b><p>${s.catch}</p>`)}
    ${row(group.some(s=>s.compareWith)?'Five measures · Only shortlisted stays receive a rank':'Rank among the shortlisted stays · T = tied',s=>overview(stays,s.id)||'<p>Reference only · '+s.status+'</p>')}
    ${join(rows.map(([name,key],i)=>row(name,s=>`${photosButton(s,s.compare[i])}<p>${s[key]}</p>`)))}
    ${row('Walk to food',s=>`<b>${s.coffee} · ${s.meal}</b><p>${s.local.food.length} places in the ten-minute sample</p>`)}
    ${row('Seven priorities',s=>ratings(s))}
    ${row('Before deciding',s=>`<p>${s.risk}</p><a class="text" href="#stay/${s.id}">Explore stay →</a>`)}</div><p class="fine">${footnote}</p>`
}
function openGallery(button){
  fromButton=button
  const s=button.dataset.screen?{
    name:{surf:'Surf Side Beach House',coastal:'Coastal Sunset',delray:'Highland Beach'}[button.dataset.screen],
    pics:screened.filter(v=>v.folder===button.dataset.screen).map(p=>{
      const base='photos/'+p.folder+'/0'+p.id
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
  comparing=id==='w'?['w','lyfe4111','alexander']:['surfside-house','bungalow'].includes(id)?[id,'bw6',id==='bungalow'?'surfside-house':'bungalow']:[...new Set([id,'bw6','villa-del-sol','surfside-house'])].slice(0,3)
  save()
  location.hash='compare/'+comparing.join(',')
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.locate)openLocator(mapRow(get(d.locate)))
  else if(d.show||d.screen) openGallery(b)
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
    else comparing.push(stays.find(s=>!comparing.includes(s.id)).id)
    save();history.replaceState(null,'','#compare/'+comparing.join(','));compare()
  }
})
page.addEventListener('change',e=>{
  const i=e.target.dataset.choose
  if(i==null)return
  const j=comparing.indexOf(e.target.value)
  if(j>=0) comparing[j]=comparing[i]
  comparing[i]=e.target.value
  save();history.replaceState(null,'','#compare/'+comparing.join(','));compare()
})
function render(){
  if(dialog.open)dialog.close()
  invitation(location.hash)
  const [section,id,scope]=location.hash.slice(1).split('?')[0].split('/')
  if(section==='stays')segment=Object.hasOwn(filters,id)?id:'picks'
  if(section==='compare'&&id){
    const ids=[...new Set(id.split(',').filter(get))]
    if(ids.length===2||ids.length===3){comparing=ids;save()}
  }
  const view=!section?'home':['home','map','vote','compare','research','rankings'].includes(section)?section:'stays'
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
  if(view==='home')welcome(page,stays)
  else if(view==='map')showMap(page,stays,id)
  else if(view==='vote')ballot(page,stays,id)
  else if(view==='rankings')showRankings(page,stays,site,id,scope)
  else if(view==='compare')compare()
  else if(view==='research')research({site,coverage,stays,axes,weights,page,escape,join,link,fit,tile,dollars,researchLink})
  else if(section==='stay'&&get(id))detail(get(id))
  else home()
  window.scrollTo(0,0)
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
