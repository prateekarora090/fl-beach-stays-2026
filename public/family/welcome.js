import {source,warning,label} from './evidence.js?v=coast1'
import {shortlist,highlights,topPick} from './shortlist.js?v=picks2'
import {deliveryChipHtml} from './delivery.js?v=deliv1'
import {poolChipHtml} from './pools.js?v=deliv1'
// Family-only personalization can travel in the fragment of an invitation.
// No names or ballots are committed, sent to an API, or added to outbound URLs.
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const usd=n=>'$'+Math.round(n).toLocaleString('en-US')
const img=(s,i=s.hero[0])=>s.pics.find(p=>p.id===i)||s.pics[0]
const clean=s=>String(s||'').replace(/[^\p{L}\p{M} .'-]/gu,'').trim().slice(0,26)
let invite={crew:[],baby:''}
export function invitation(hash){
  if(!hash.startsWith('#home?'))return
  const q=new URLSearchParams(hash.slice(6))
  invite={crew:[...new Set((q.get('crew')||'').split(',').map(clean).filter(Boolean))].slice(0,10),baby:clean(q.get('baby'))}
}
const flower=`<svg class="floaty" aria-hidden="true" viewBox="0 0 70 70">${[0,72,144,216,288].map(a=>`<g transform="rotate(${a} 35 35)"><ellipse cx="35" cy="18" rx="14" ry="16" fill="#eb7884"/><circle cx="35" cy="14" r="5" fill="#ffb9a5"/></g>`).join('')}<circle cx="35" cy="35" r="12" fill="#ffe89e"/><g fill="#143d49"><circle cx="31" cy="33" r="1.65"/><circle cx="39" cy="33" r="1.65"/></g><path d="M31 38Q35 42 39 38" stroke="#143d49" stroke-linecap="round" stroke-width="1.6" fill="none"/></svg>`
const pictogram={
 map:'M2 6L10 3L17 6L25 3V21L17 24L10 21L2 24ZM10 3V21M17 6V24',
 stays:'M3 12L13 3L23 12M6 10V22H20V10M11 22V15H15V22',
 rankings:'M3 6H23M3 13H23M3 20H23M9 6L19 13L13 20M9 4V8M19 11V15M13 18V22',
 compare:'M3 5H11V21H3ZM15 5H23V21H15Z',
 research:'M18 18L24 24M20 11A9 9 0 1 1 2 11A9 9 0 1 1 20 11Z'
}
const icons=key=>`<svg viewBox="0 0 27 27" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${pictogram[key]}"/></svg>`
export function welcome(page,stays){
  const homes=shortlist(stays,'all','home')
  const photos=homes.reduce((n,s)=>n+s.pics.length,0)
  const features=homes.map(s=>[s.id,...(highlights[s.id]||[s.tag,s.note,s.catch])])
  const tabs=[
    ['stays','Stays',`Browse ${photos} photos. Check who sleeps where and what’s within walking distance.`],
    ['map','Map','Explore both coasts. Choose a home to see its beach and nearby places to eat.'],
    ['rankings','Rankings','Trace a stay across five measures. Tap a dot to pin it and follow the map.'],
    ['compare','Compare','Put two or three places side by side, from the beach path to the bedrooms.'],
    ['research','Research','See the dates, quotes and search results behind the shortlist.']
  ]
  const baby=esc(invite.baby||'our littlest traveler')
  page.innerHTML=`<div class="welcome">
    <section class="postcard">
      <div class="greeting">
        <div class="kicker">Florida &nbsp; / &nbsp; Dec 26, 2026 – Jan 1, 2027</div>
        <h1>Beach week,<br><i>together.</i></h1>
        <p>Welcome, family! Let’s find a place where we can walk to coffee, wander down to the sand and all come home for dinner.</p>
        <div class="hello-actions"><a class="primary" href="#stays/picks">See ${shortlist(stays,'picks').length} top picks <span>→</span></a><a href="#stays">Browse all ${homes.length}</a><a href="#map">View map</a></div>
      </div>
      <div class="feature-frame"><div id="featured" aria-live="polite"></div>
        <div class="feature-nav"><button type="button" aria-label="Previous featured stay" data-step="-1">←</button>
        <div>${features.map(([id],i)=>`<button aria-label="Preview ${esc(stays.find(s=>s.id===id).name)}" data-feature="${i}"></button>`).join('')}</div>
        <button type="button" aria-label="Next featured stay" data-step="1">→</button></div>
      </div>
    </section>
    <div class="trip-stats"><span><b>9 adults</b> + 1 little explorer</span><span><b>6 nights</b> with a day of flexibility</span><span><b>~$25k</b> for everyone</span><span><b>${homes.length} stays</b> across two coasts</span></div>
    <section class="tour">
      <div class="kicker">A quick tour</div><h2>Where would you like to start?</h2>
      <div class="tour-tabs">${tabs.map(([href,name,line])=>`<a href="#${href}"><div>${icons(href)}<span>↗</span></div><h3>${name}</h3><p>${line}</p></a>`).join('')}</div>
    </section>
    <section class="tiny-vote">${flower}<div><h2>One vote for each of us.</h2>
      <p>Which stay gets your vote? Someone can help ${baby} cast a tiny vote, too.</p></div><a href="#vote" class="primary">Pick a favorite →</a>
    </section>
    <section class="search-story">
      <div><div class="kicker">Behind the shortlist</div><h2>Along the Atlantic</h2>
      <p>We checked four coastal areas on Vrbo, from Fort Lauderdale to Miami Beach. Switch dates to see how many priced listings appeared for all ten of us.</p>
      <p>Our picks also include other booking sites and stays on the Gulf Coast.</p><a href="#research">See the full search →</a></div>
      <div id="search-chart"><a href="#research">Browse all search records →</a></div>
    </section>
  </div>`
  let index=0
  function feature(next){
    index=(next+features.length)%features.length
    const [id,tag,line,trade]=features[index]
    const s=homes.find(x=>x.id===id)
    const pic=img(s)
    page.querySelector('#featured').innerHTML=`<a class="featured-image" href="#stay/${id}"><img src="${pic.src}" fetchpriority="high" alt="${esc(pic.cap)}">
      <span class="postmark">${topPick(s)?'★ Top pick · ':''}${tag}</span><span class="feature-town">${esc(s.town)} · ${s.sand}</span></a>
      <div class="feature-title"><h2><a href="#stay/${id}">${s.name} ↗</a></h2><strong>${usd(s.price)}</strong></div>
      <small class="quote-source">${source(s)} · ${s.date}</small>
      <div class="chips" aria-label="Delivery and pool">${deliveryChipHtml(s,s.delivery,null,true)}${poolChipHtml(s)}</div>
      <p>${line}</p><small>${warning(s)||trade}</small>`
    page.querySelectorAll('[data-feature]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.feature)===index))
  }
  for(const btn of page.querySelectorAll('[data-step]'))btn.onclick=()=>feature(index+Number(btn.dataset.step))
  for(const btn of page.querySelectorAll('[data-feature]'))btn.onclick=()=>feature(+btn.dataset.feature)
  feature(0)
  drawSearch(page.querySelector('#search-chart'))
}
async function drawSearch(el){
  try{
    const response=await fetch('data/shoreline.json')
    if(!response.ok)return
    const groups=(await response.json()).areas.filter(g=>g.core)
    if(!el.isConnected)return
    const dates=['Dec 25–31','Dec 25 – Jan 1','Dec 26 – Jan 1','Dec 26 – Jan 2','Dec 27 – Jan 2']
    const cap=Math.max(...groups.flatMap(g=>g.days.map(d=>d.priced)))
    el.innerHTML=`<div class="search-window"><strong></strong><select aria-label="Dates for coastal search">${dates.map((label,i)=>`<option value="${i}" ${i===2?'selected':''}>${label}</option>`).join('')}</select></div>
    <div class="bar-rows" aria-live="polite">${groups.map(g=>`<div><span>${esc(g.name)}</span><i><u></u></i><b></b></div>`).join('')}</div>
    <small>Listings can appear in more than one area. Counts include hotel packages and inland stays.</small>`
    const select=el.querySelector('select')
    function refresh(){
      const index=Number(select.value)
      let n=0
      el.querySelectorAll('.bar-rows>div').forEach((row,i)=>{
        const count=groups[i].days[index].priced
        row.querySelector('u').style.width=100*count/cap+'%'
        row.querySelector('b').textContent=count
        n+=count
      })
      el.querySelector('strong').textContent=n+' map pins'
    }
    select.onchange=refresh
    refresh()
  }catch{/* The research link remains usable without the summary. */}
}
export function countVotes(text,homes){
  const latest=new Map()
  for(const line of text.split(/\r?\n/)){
    const m=line.match(/[🌊🌸]\s*([^→]+?)\s*→\s*(.+?)\s*$/u)
    if(!m)continue
    const home=homes.find(h=>h.name===m[2])
    const name=clean(m[1]).toLowerCase()
    if(name&&home)latest.set(name,home.id)
  }
  return homes.map(h=>({name:h.name,n:[...latest.values()].filter(id=>id===h.id).length})).filter(h=>h.n).sort((a,b)=>b.n-a.n)
}
export function ballot(page,stays,preferred){
  const homes=shortlist(stays,'all','vote')
  const baby=esc(invite.baby||'the little one')
  const options=homes.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')
  const shareable=typeof navigator.share==='function'
  page.innerHTML=`<section class="vote-screen">
    <div class="vote-intro"><div class="kicker">The family vote</div><h1>Which one feels like us?</h1>
    <p>Choose your favorite, then share your vote in the family chat. The site doesn’t collect votes.</p></div>
    <div class="vote-columns">
      <div class="vote-choices">${homes.map(s=>`<button class="vote-choice" data-choice="${s.id}" type="button" aria-pressed="false"><img src="${img(s).thumb}" alt=""><span><b>${s.name}</b><small>${s.town} · ${s.date}</small><small>${s.units===1?'One home':s.joined?'Two joined':'Two units'} · ${s.quotes.length?'':'~'}${usd(s.price)}</small><small>${label(s)}</small></span><em aria-hidden="true"></em></button>`).join('')}</div>
      <aside class="vote-panel"><h2>Your ballot</h2><label for="voter">Your first name</label>
      ${invite.crew.length?`<select id="voter"><option value="">Choose your name</option>${invite.crew.map(n=>`<option>${esc(n)}</option>`).join('')}</select>`:'<input id="voter" maxlength="26" autocomplete="off" placeholder="First name or initials">'}
      <label for="choice">Your favorite</label><select id="choice"><option value="">Choose a stay</option>${options}</select>
      <details class="tiny-help"><summary>${flower} Add a pick for ${baby}</summary><p>One grown-up can help with this one. Think short walks and easy naps.</p>
        <label for="tiny">Tiny traveler’s choice</label><select id="tiny"><option value="">Skip this vote</option>${options}</select></details>
      <pre class="vote-preview"></pre>
      <div class="vote-actions"><button id="copy-vote" class="primary">Copy vote</button>${shareable?'<button id="send-vote" class="text">Share…</button>':''}</div>
      <p id="vote-status" role="status">Your vote stays here until you share it.</p><a href="#stays/picks">Back to the top picks →</a></aside>
    </div>
    <details class="vote-count"><summary>Tally replies from the family chat</summary><p>Paste the copied vote lines here in order. Only the latest choice for each name counts. This tally stays on this device and clears when you leave the page.</p>
    <textarea rows="4" aria-label="Family vote lines" placeholder="Paste votes here"></textarea><div role="status" id="tally"></div></details>
  </section>`
  const $=id=>page.querySelector(id)
  const voter=$('#voter'),pick=$('#choice'),tiny=$('#tiny'),preview=$('.vote-preview'),status=$('#vote-status')
  const get=id=>homes.find(h=>h.id===id)
  function update(){
    const name=clean(voter.value),home=get(pick.value),child=get(tiny.value)
    for(const b of page.querySelectorAll('[data-choice]'))b.setAttribute('aria-pressed',b.dataset.choice===pick.value)
    const msg=home?`🌊 ${name||'Your name'} → ${home.name}`+(child?'\n🌸 '+(invite.baby||'Little one')+' → '+child.name:''):''
    preview.textContent=msg
    preview.hidden=!msg
    for(const b of page.querySelectorAll('.vote-actions button'))b.disabled=!name||!home
    status.textContent=!name?'Add your name to share a vote.':!home?'Choose one of the stays.':'Your vote stays here until you share it.'
  }
  if(get(preferred))pick.value=preferred
  $('.tiny-help').ontoggle=()=>{
    if(!$('.tiny-help').open&&tiny.value){tiny.value='';update()}
  }
  for(const b of page.querySelectorAll('[data-choice]'))b.onclick=()=>{
    pick.value=b.dataset.choice
    update()
    if(innerWidth<=800)$('.vote-panel').scrollIntoView({block:'start'})
  }
  for(const input of [voter,pick,tiny])input.oninput=update
  $('#copy-vote').onclick=async()=>{
    try{await navigator.clipboard.writeText(preview.textContent);status.textContent='Copied! Paste your vote in the family chat.'}
    catch{status.textContent='Select the vote above and copy it to the family chat.'}
  }
  if(shareable)$('#send-vote').onclick=async()=>{
    try{await navigator.share({text:preview.textContent});status.textContent='Share menu closed.'}
    catch{status.textContent='Your vote is still here. You can copy it instead.'}
  }
  const tally=$('.vote-count textarea')
  tally.oninput=()=>{
    const scores=countVotes(tally.value,stays)
    $('#tally').innerHTML=scores.map(h=>`<div><b>${h.name}</b><span>${h.n} ${h.n===1?'vote':'votes'}</span></div>`).join('')||'No matching votes yet.'
  }
  update()
}
