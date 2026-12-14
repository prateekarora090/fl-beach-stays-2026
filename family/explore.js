import {delivery} from './food-check.js?v=family5'
import {locationLine} from './neighborhoods.js?v=family5'
import {label} from './evidence.js?v=family5'
import {locator,mapRow} from './locator.js?v=deliv1'
import {shortlist,together} from './shortlist.js?v=family5'
import {poolInfo} from './pools.js?v=family5'

// Separate overlapping map labels at state scale. Leader lines end on the
// unmodified stay coordinates. Recompute screen offsets after pan or zoom.
export function spread(points,width,height){
  const placed=[]
  for(const {x,y} of points){
    let best=Infinity,slot={x,y}
    for(let ring=0;ring<=5;ring++){
      const radius=ring*36
      if(radius>best)break
      for(let i=0;i<Math.max(1,ring*6);i++){
        const a=i*Math.PI/(3*(ring||1))
        const px=x+radius*Math.cos(a),py=y+radius*Math.sin(a)
        const outside=px<19||py<19||px>width-19||py>height-40||px>width-55&&py<100
        const overlap=placed.some(p=>Math.hypot(px-p.x,py-p.y)<35)
        const cost=radius+(outside?300:0)+(overlap?600:0)
        if(cost<best){best=cost;slot={x:px,y:py}}
      }
    }
    placed.push(slot)
  }
  return placed
}

export function showMap(page,stays,id){
  const list=shortlist(stays,'all','map')
  const coords=list.map(s=>[s.local.origin[1],s.local.origin[0]])
  const photo=s=>s.pics.find(p=>p.id===s.hero[0]).thumb
  const price=s=>(together(s)?'$':'~$')+Math.round(s.price).toLocaleString('en-US')
  const layout=s=>s.joined?'Joined duplex':together(s)?'One home':'Two units'
  let selected=list.find(s=>s.id===id)||list[0]
  page.innerHTML=`<section class="map-intro"><h1>One trip, two coasts</h1>
    <p>Pick a number or a stay to see the neighborhood.</p></section>
    <section class="atlas">
      <div class="map-pane"><div class="location" id="stay-map"></div><div id="map-note" aria-live="polite"></div></div>
      <div class="map-list" aria-label="Shortlisted stays">${list.map((s,i)=>`
        ${i===0||together(s)!==together(list[i-1])?`<h3>${together(s)?'Stay together':'Two-unit alternatives'}</h3>`:''}
        <button type="button" data-place="${s.id}">
          <span>${i+1}</span><img src="${photo(s)}" alt=""><div><strong>${s.name}</strong>
          <small>${s.town} · ${s.sand}</small><small>${price(s)} · ${layout(s)}</small><small>${label(s)}</small></div>
        </button>`).join('')}</div>
    </section>
    <p class="fine">Pins and drives to Miami are approximate. Allow extra time in holiday traffic. Food counts cover mapped stops within an estimated 10-minute walk. Price dates refer to saved quotes for the group.</p>`
  const el=page.querySelector('#stay-map'),listEl=page.querySelector('.map-list')
  const places=[...listEl.querySelectorAll('button')]
  const note=page.querySelector('#map-note')
  function change(mode){
    const s=selected
    history.replaceState(null,'',mode==='all'?'#map':'#map/'+s.id+(mode==='region'?'/region':''))
    const pool=poolInfo(s)
    note.innerHTML=`<div><a href="#stay/${s.id}">${s.name} →</a><b>${price(s)}</b></div>
      <p>${s.town} · ${s.rooms.split(' · ')[0]} · ${s.sand} · ${s.local.food.length?s.local.food.length+' food stops nearby':s.foodCheck?'no stops mapped in 10 min':'food walk unconfirmed'}${s.delivery?` · 🍛 ${s.delivery.indian_total} Indian delivery`:delivery[s.id]?` · 🍛 ${delivery[s.id].indian.length} Indian (DoorDash)`:''}${pool?` · ${pool.label}`:''}</p>
      <small class="nearby-line">${locationLine(s)}</small><small>${s.date} · ${label(s)}</small>`
    for(const b of places)b.setAttribute('aria-pressed',b.dataset.place===s.id)
    for(const b of el.querySelectorAll('.atlas-pin'))b.setAttribute('aria-pressed',b.dataset.stay===s.id)
  }
  function choose(i,fromList){
    selected=list[i]
    map.show(mapRow(selected),'local')
    change('local')
    if(!fromList)reveal(i)
    if(fromList&&el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'})
  }
  function reveal(i){
    const b=places[i]
    if(b.offsetTop+b.offsetHeight>listEl.scrollTop+listEl.clientHeight||b.offsetTop<listEl.scrollTop)
      listEl.scrollTop=b.offsetTop-36
  }
  function mount(gl){
    const layer=document.createElement('div')
    layer.className='atlas-pins'
    layer.innerHTML=list.map((s,i)=>`<i></i><button class="atlas-pin" data-stay="${s.id}" aria-pressed="${selected===s}" aria-label="${i+1}. ${s.name}" title="${s.name} · ${price(s)} · ${label(s)}">${i+1}</button>`).join('')
    el.querySelector('.loc-canvas').append(layer)
    const pins=Array.from(layer.querySelectorAll('button'))
    pins.forEach((b,i)=>b.onclick=()=>choose(i,false))
    function draw(){
      if(el.dataset.view!=='all')return
      const points=coords.map(c=>gl.project(c)), slots=spread(points,layer.clientWidth,layer.clientHeight)
      pins.forEach((pin,i)=>{
        const p=points[i],dx=slots[i].x-p.x,dy=slots[i].y-p.y
        pin.style.transform=`translate(${slots[i].x-16}px,${slots[i].y-16}px)`
        const stem=pin.previousElementSibling
        stem.style.width=Math.hypot(dx,dy)+'px'
        stem.style.transform=`translate(${p.x}px,${p.y}px) rotate(${Math.atan2(dy,dx)}rad)`
      })
    }
    gl.on('move',draw)
    gl.on('resize',draw)
    draw()
  }
  function fit(gl){
    const bounds=coords.reduce((b,pt)=>b.extend(pt),new window.maplibregl.LngLatBounds())
    gl.fitBounds(bounds,{padding:{top:50,right:73,bottom:86,left:60},duration:0})
  }
  const map=locator(el,false,{mount,fit,change})
  places.forEach((b,i)=>b.onclick=()=>choose(i,true))
  const mode=selected.id!==id?'all':location.hash.endsWith('/region')?'region':'local'
  map.show(mapRow(selected),mode)
  change(mode)
  reveal(list.indexOf(selected))
}
