// The reader and map share the same approximate origins as the food walks.
let mapReady
function loadMap(){
  if(window.maplibregl)return Promise.resolve(window.maplibregl)
  if(!mapReady)mapReady=new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='../vendor/maplibre-gl.js'
    script.onload=()=>resolve(window.maplibregl)
    script.onerror=reject
    document.head.append(script)
  })
  return mapReady
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
export const mapRow=s=>({id:s.id,name:s.name,town:s.town,origin:s.local.origin,local:s.local,region:s.region,gulf:s.region?s.region.startsWith('Gulf'):!!s.drive})
function sketch(r){
  const path=lines=>lines.map(l=>'M'+l.map(pt=>pt.join(',')).join(' ')).join(' ')
  if(!r.local)return ''
  return `<svg viewBox="-590 -590 1180 1180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="${path(r.local.roads)}" fill="none" stroke="white" stroke-width="13"/>
    <path d="${path(r.local.coast)}" fill="none" stroke="#66b3c6" stroke-width="9"/>
    ${r.local.food.map(p=>`<circle cx="${p.point[0]}" cy="${p.point[1]}" r="11" fill="#c5783b"/>`).join('')}
    <circle r="38" stroke="white" stroke-width="9" fill="#075957"/></svg>`
}
export function locator(el,large=false,overview=null){
  let active,view='local',map,marker,extras=[],resize,dead=false
  el.innerHTML=`<div class="loc-head"><b></b><small></small><span class="loc-key">Food &amp; coffee</span></div>
    <div class="loc-view"><div class="loc-sketch"></div><div class="loc-canvas"></div></div>
    <div class="loc-tools">${overview?'<button type="button" data-mode="all">All stays</button>':''}<button type="button" data-mode="local" aria-pressed="true">Nearby</button><button type="button" data-mode="region" aria-pressed="false">Coast</button>
    ${large?'':'<button type="button" class="loc-expand" aria-label="Expand stay map">Expand ↗</button>'}</div>
    <div class="loc-tail"><small>Approximate pin</small><a target="_blank" rel="noreferrer">Google Maps ↗</a></div>`
  const canvas=el.querySelector('.loc-canvas')
  const fallback=el.querySelector('.loc-sketch')
  function draw(){
    el.dataset.view=view
    for(const b of el.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',b.dataset.mode===view)
    if(!active||!map||dead)return
    for(const m of extras)m.remove()
    extras=[]
    if(view==='all'){
      marker.remove()
      overview.fit(map)
      return
    }
    const [lat,lng]=active.origin
    const zoom=view==='local'?large?15:14:large?8.7:7.2
    map.jumpTo({center:[lng,lat],zoom})
    marker.setLngLat([lng,lat]).addTo(map)
    marker.getElement().setAttribute('aria-label',active.name)
    if(active.local&&view==='local')for(const place of active.local.food){
      const [x,y]=place.point
      const dot=document.createElement('span')
      dot.className='meal-pin'
      dot.title=place.name
      extras.push(new window.maplibregl.Marker({element:dot}).setLngLat([lng+x/(111320*Math.cos(lat*Math.PI/180)),lat-y/111132]).addTo(map))
    }
  }
  function show(r,mode=view){
    if(!r||dead||r.id===active?.id&&mode===view)return
    view=mode
    active=r
    el.dataset.location=r.id
    el.toggleAttribute('data-food',!!r.local?.food.length)
    el.querySelector('.loc-head b').textContent=r.town||r.name
    el.querySelector('.loc-head small').textContent=r.region||(r.gulf?'Gulf Coast · west Florida':'Atlantic Coast · southeast Florida')
    el.querySelector('.loc-tail a').href='https://www.google.com/maps/search/?api=1&query='+r.origin.join(',')
    canvas.setAttribute('aria-label',view==='all'?'All shortlisted stays':'Approximate location of '+r.name)
    if(!map||!canvas.classList.contains('loaded'))fallback.innerHTML=view==='all'?'<span>Locating stays on both coasts…</span>':sketch(r)
    draw()
  }
  for(const b of el.querySelectorAll('[data-mode]'))b.onclick=()=>{
    show(active,b.dataset.mode)
    if(overview)overview.change(view)
  }
  if(!large)el.querySelector('.loc-expand').onclick=()=>openLocator(active)
  loadMap().then(gl=>{
    if(dead||!el.isConnected||!active)return
    map=new gl.Map({container:canvas,style:'https://tiles.openfreemap.org/styles/positron',center:[active.origin[1],active.origin[0]],zoom:14,scrollZoom:large,attributionControl:false,dragRotate:false})
    map.addControl(new gl.AttributionControl({compact:false}),'bottom-right')
    map.addControl(new gl.NavigationControl({showCompass:false}),'top-right')
    marker=new gl.Marker({color:'#05665d',scale:.91})
    marker.getElement().style.zIndex='1'
    overview?.mount(map)
    map.once('load',()=>{
      canvas.classList.add('loaded')
      fallback.replaceChildren()
      for(const layer of map.getStyle().layers){
        if(layer.type==='fill'&&layer['source-layer']==='water')map.setPaintProperty(layer.id,'fill-color','#a3d8e3')
      }
    })
    resize=new ResizeObserver(()=>{
      map.resize()
      if(view==='all')overview.fit(map)
    })
    resize.observe(canvas)
    draw()
  }).catch(()=>{
    if(dead)return
    el.querySelector('.loc-tail small').textContent='Street sketch · © OpenStreetMap'
    el.querySelector('.loc-tools').hidden=true
    show(active,'local')
  })
  function dispose(){dead=true;resize?.disconnect();map?.remove()}
  if(!large)window.addEventListener('hashchange',dispose,{once:true})
  return {show,dispose}
}
export function openLocator(r){
  if(!r)return
  const d=document.createElement('dialog')
  d.className='loc-dialog'
  d.setAttribute('aria-label','Stay map')
  d.innerHTML=`<div><h2>${esc(r.name)}</h2><button aria-label="Close map" type="button">×</button></div><section class="location"></section>
    <p>Approximate stay location${r.local?' · Orange dots show nearby food and coffee':''}. © OpenStreetMap contributors</p>`
  document.body.append(d)
  d.showModal()
  const big=locator(d.querySelector('.location'),true)
  big.show(r)
  const close=()=>d.close()
  d.querySelector('button').onclick=close
  window.addEventListener('hashchange',close,{once:true})
  d.onclose=()=>{window.removeEventListener('hashchange',close);big.dispose();d.remove()}
}

const foodHintRegistry=new Map()
export function registerFoodHints(entries){
  foodHintRegistry.clear()
  for(const [id,html] of entries)foodHintRegistry.set(id,html)
}

// Render outside the card so its clipping and horizontal scrolling cannot hide text.
export function metricHints(){
  const hint=document.createElement('div')
  hint.className='meter-hint'
  hint.role='tooltip'
  hint.hidden=true
  document.body.append(hint)
  let anchor=null,pinned=false,openedAt=0
  function reveal(e){
    const node=e.target.closest?.('[data-food-hint],[data-hint]')
    if(!node)return
    const rich=node.dataset.foodHint&&foodHintRegistry.get(node.dataset.foodHint)
    if(!rich&&!node.dataset.hint)return
    if(anchor!==node||hint.hidden)openedAt=Date.now()
    anchor=node
    if(rich){
      hint.className='meter-hint rich'
      hint.innerHTML=rich
    }else{
      hint.className='meter-hint'
      hint.textContent=node.dataset.hint
    }
    hint.hidden=false
    const r=node.getBoundingClientRect()
    const w=hint.offsetWidth,h=hint.offsetHeight
    const x=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2))
    let y
    if(r.top>h+14)y=r.top-h-9
    else if(innerHeight-r.bottom>h+14)y=r.bottom+9
    else y=Math.max(8,Math.min(innerHeight-h-8,r.top+(r.height-h)/2))
    hint.style.left=x+'px'
    hint.style.top=y+'px'
  }
  function hide(){hint.hidden=true;anchor=null;pinned=false}
  document.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')reveal(e)})
  document.addEventListener('focusin',reveal)
  document.addEventListener('pointerout',e=>{if(e.pointerType!=='touch'&&anchor&&!anchor.contains(e.relatedTarget))hide()})
  document.addEventListener('focusout',e=>{if(!pinned)hide()})
  document.addEventListener('click',e=>{
    const node=e.target.closest?.('[data-food-hint],[data-hint]')
    if(!node){hide();return}
    if(pinned&&anchor===node&&!hint.hidden&&Date.now()-openedAt>200){hide();return}
    pinned=true
    reveal(e)
  })
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
  window.addEventListener('scroll',hide,true)
  window.addEventListener('resize',hide)
  window.addEventListener('hashchange',hide)
}
