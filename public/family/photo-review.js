import {delivery,menus,foodScore} from './food-check.js?v=porch1'
import {dimensions} from './rankings.js?v=coast1'

// Same scene order across homes. Each number refers to the credited photo ID.
export const scenes=['Outside','Beach access','Living room','Beds','Dining']
export const reviews=[
  {id:'burnt-bottom',shots:[6,1,3,12,14],tag:'Best indoor–outdoor flow',
    take:'The kitchen opens onto a covered counter beside the pool. The private boardwalk starts right there. For nine, plan to split between the counter and indoor table.',
    beds:'Four couples get separate rooms. Adult nine gets a lower queen in a fifth room. Airbnb’s bed icons and captions disagree.',
    caveat:'The counter has high seats. Check pool gates and the view over the dune from a chair. Check pool heat charges.',
    stops:[0,1],refund:'24-hour refund window'},
  {id:'perfect-view',shots:[31,28,20,38,19],tag:'Separate room across carport',
    take:'The covered table faces the pier. This looks closest to watching the beach come alive over breakfast. The table fits a few, with picnic seating farther along the deck.',
    beds:'One booking, two doors. A couple sleeps across the carport. Adult nine shares a room with a couple.',
    caveat:'Consider only if the detached room works. Check Front Beach Road crossings with a stroller and the dune path.',
    stops:[0,6,12],separate:true},
  {id:'azure-201',shots:[25,33,0,13,3],tag:'Most nearby Indian kitchens',
    take:'Glass doors lead from the lounge to a second-floor balcony. Two Indian kitchens are within three miles. Getting to the sand means going downstairs through the resort.',
    beds:'Three kings and two full beds. Adult nine would share the fourth room with a couple. Eight seats at the indoor table, plus stools.',
    caveat:'A smaller balcony above the dune. Check the lift, balcony lock and crossing on Santa Rosa Boulevard.',
    stops:[0,2,3]},
  {id:'reel-lucky',shots:[12,4,16,38,5],tag:'Four private king rooms',
    take:'Eat just outside the living room on the second floor. It’s a small table with a clear Gulf view. Go down one level for the pool and private boardwalk.',
    beds:'Four kings for the couples. Adult nine can take a lower queen in a separate room. One more bedroom is free.',
    caveat:'Just one food stop mapped. The lift stops at the living floor. Check gates, door alarms and the last beach steps.',
    stops:[0]},
  {id:'pugsys-paradise',shots:[0,8,10,32,27],tag:'Check the child policy first',
    take:'Wide glass doors face a raised deck with a small table. The manager says zero steps to the beach. The photos show railings and a dune path, so the final stretch needs checking.',
    beds:'Three king rooms and one room with stacked queens. Adult nine shares. Verify bunk sizes and weight limits.',
    caveat:'Hold off until the host confirms that the 25+ wording allows a toddler. Check the deck gate. Host acceptance is required.',
    stops:[0,1]},
  {id:'french-kiss',shots:[0,18,4,25,30],tag:'Ten at one indoor table',
    take:'The main lounge opens to the pool and Gulf view. Outdoor dining is downstairs under the deck. Moving dinner outside means taking the stairs.',
    beds:'Three kings and a queen give couples separate bedrooms. Adult nine can take the lower king in a fifth room.',
    caveat:'The pool is directly outside the living room. Verify door alarms, barriers and stair gates before booking.',
    stops:[0,1]}
]
const refs=[
  {id:'gritz-carlton',shots:[41,55,31,26,34],text:'A long covered table faces the Gulf above the dune. Four couples have separate rooms and adult nine has a real bed in room five. Private stairs lead to the sand. The table is elevated, so you see beachgoers from above. Five food stops include Pizza by the Sea (388 m) and Amor Cafe (438 m). Check the 30A crossing and pool barriers. Nonrefundable, with a $1,500 refundable deposit or $59 coverage.'},
  {id:'villa-del-sol',shots:[41,2,1,21,57],text:'Nine food stops include The Sandbar (84 m) and Ginny’s & Jane E’s Cafe (274 m). Four rooms have kings. The fifth room has a lower queen bunk. The Sandbar parking lot separates the house from the sand. It’s a short walk, but you lose the direct porch view. Verify occupancy and refund terms.'}
]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const price=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
const walkCount=s=>s.local.food.length
const label=(s,entry)=>entry.separate?'Detached fourth bedroom':s.id==='azure-201'?'One condo':'One house'

function strip(s,entry){
  return `<div class="porch-photos">${entry.shots.map((id,i)=>{
    const shot=s.pics.find(p=>p.id===id)
    return `<button type="button" data-show="${s.id}" data-index="${id}" data-scene="${i}" aria-label="${esc(s.name+' · '+scenes[i]+' · '+shot.cap)}">
      <img src="${esc(shot.thumb)}" alt="${esc(shot.cap)}" loading="${i===0?'eager':'lazy'}" decoding="async">
      <span>${scenes[i]}</span></button>`
  }).join('')}</div>`
}

function mealLines(s){
  const {indian,other}=delivery[s.id]
  const choices=indian.map(([store,d])=>esc(menus[store][0])+' ('+d+' mi)').join(' · ')
  const veg=other.map(([store])=>menus[store]).filter(([name])=>!['Oishi Thai','Fire Thai Fusion'].includes(name))
  return `<div class="porch-food">
    <p><strong>Indian delivery near the pin</strong> ${choices}. Options include ${esc(menus[indian[0][0]][1])}.</p>
    <p><strong>Also vegetarian</strong> ${esc(veg.slice(0,2).map(([name,dish])=>name+' — '+dish.split(',')[0]).join(' · '))}.</p>
  </div>`
}

export function photoReview(stays){
  const get=id=>stays.find(s=>s.id===id)
  // Match the two reference homes with their closest challengers on small screens.
  const quick=[refs[0],reviews[0],refs[1],...reviews.slice(1)]
  const card=r=>{
    const s=get(r.id),d=dimensions[s.id]
    const area=d.space?'~'+d.space.toLocaleString('en-US')+' ft²':'Area unknown'
    const score=foodScore(s)
    const places=r.stops.map(i=>s.local.food[i]).map(f=>esc(f.name)+' ('+f.m+' m)')
    const more=walkCount(s)-places.length
    return `<article class="porch-card" id="review-${s.id}">
      <div class="porch-title"><div class="kicker">${r.tag}</div>
        <div><h2>${esc(s.name)}</h2><strong>${price(s.price)}</strong></div>
        <small>${esc(s.town)} · ${esc(s.evidence.channel)}</small></div>
      ${strip(s,r)}
      <div class="porch-copy">
        <p class="porch-facts">${label(s,r)} · ${area}<br>${esc(s.rooms)}</p>
        <p>${esc(r.take)}</p>
        <p><strong>Sleeping</strong> ${esc(r.beds)}</p>
        <div class="porch-walk"><strong>${walkCount(s)} food stop${walkCount(s)===1?'':'s'} in 10 min</strong><b>Food ${score.total}/10</b></div>
        <p>${places.join(' · ')}${more?' and '+more+' other stops':''}.</p>
        ${mealLines(s)}
        <div class="porch-warn"><b>${r.refund||'Nonrefundable'}</b> ${esc(r.caveat)}</div>
        <small>${esc(s.review)} · Photos from ${esc(s.photoCredit||s.evidence.channel)}</small>
      </div>
    </article>`
  }
  return `<section class="porch-review" aria-labelledby="porch-heading">
    <div class="porch-head">
      <div class="kicker">Research · Dec 26 – Jan 1 · 9 adults + 1 infant · Six nights with tax · $25,000 limit</div>
      <h1 id="porch-heading">Six new stays, two favorites</h1>
      <p><strong>Gritz Carlton still has the best table for nine.</strong> You can eat together facing the Gulf and walk to five food stops. <strong>Burnt Bottom</strong> saves ${price(get('gritz-carlton').price-get('burnt-bottom').price)} and opens straight onto the pool deck, but drops to two walkable stops.</p>
    </div>
    <div class="porch-controls" role="group" aria-label="Show the same view for all homes">
      <b>Compare photos</b>
      ${scenes.map((title,i)=>`<button type="button" data-focus-scene="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}
    </div>
    <div class="porch-overview" role="group" aria-label="Quick comparison with rounded prices and ten-minute food counts">
      ${quick.map(r=>{
        const s=get(r.id),count=walkCount(s)
        const tag=r.separate?'Detached room':s.id==='pugsys-paradise'?'Check child policy':''
        return `<div class="porch-tile" data-home="${s.id}">
          <b>${esc(s.name)}</b>
          <span>${Math.round(s.price).toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})} · ${count} food stop${count===1?'':'s'}</span>${tag?'<small>'+tag+'</small>':''}
        </div>`
      }).join('')}
    </div>
    <div class="porch-grid">${reviews.map(card).join('')}</div>
    <p class="porch-disclosure">Checked Dec 13, 2026. Walking estimates cover 800 m and include cafés and snacks. Food scores allow five points for walking and five for delivery. DoorDash listed these kitchens at approximate map pins. Holiday delivery to the door, neighborhood safety, crossings and December crowds are unconfirmed. Ask about egg, stock and fish sauce for strict vegetarian meals.</p>
    <h2>How they compare with the two benchmarks</h2>
    <div class="porch-grid porch-refs">${refs.map(r=>{
      const s=get(r.id)
      return `<article class="porch-card"><div class="porch-title"><div><h3>${esc(s.name)}</h3><strong>${price(s.price)}</strong></div><small>${esc(s.town)} · ${esc(s.evidence.channel)} photos</small></div>
        ${strip(s,r)}<div class="porch-copy"><p>${esc(s.rooms)} · ${dimensions[s.id].space.toLocaleString('en-US')} ft²</p><p>${esc(r.text)}</p></div></article>`
    }).join('')}</div>
    <p class="porch-disclosure">These two are existing picks. Indian delivery at these two is still under review. The six new quotes are for comparison. No action is needed.</p>
  </section>`
}
export function wireReview(root){
  const grids=root.querySelectorAll('.porch-grid')
  const controls=root.querySelectorAll('[data-focus-scene]')
  // Reuse the same five credited shots and gallery actions as the detailed cards.
  function updateTiles(scene){
    for(const tile of root.querySelectorAll('.porch-tile')){
      const source=root.querySelector(`.porch-photos [data-show="${tile.dataset.home}"][data-scene="${scene}"]`)
      const photo=source.cloneNode(true)
      photo.removeAttribute('data-scene')
      photo.className=''
      photo.querySelector('span').remove()
      photo.querySelector('img').loading='eager'
      const prior=tile.querySelector('button')
      if(prior)prior.replaceWith(photo)
      else tile.prepend(photo)
    }
  }
  updateTiles(0)
  for(const b of controls)b.onclick=()=>{
    for(const control of controls)control.setAttribute('aria-pressed',String(b===control))
    for(const shot of root.querySelectorAll('[data-scene]')){
      shot.classList.toggle('porch-focus',shot.dataset.scene===b.dataset.focusScene)
    }
    for(const grid of grids)grid.classList.add('porch-reordered')
    updateTiles(b.dataset.focusScene)
  }
}
