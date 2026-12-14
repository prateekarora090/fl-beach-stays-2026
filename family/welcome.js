import {stayName} from './identity.js'
import {source,warning,label} from './evidence.js?v=family5'
import {shortlist,highlights,topPick} from './shortlist.js?v=family5'
import {deliveryChipHtml} from './delivery.js?v=family5'
import {poolChipHtml} from './pools.js?v=family5'
import {ROSTER,MAX_VOTES,getActiveVoter,getAllVotes,getVoterPicks,getStayVoters,clearVoterPicks,tallyByStay,voterPillsHtml,voterStatusBarHtml,myraArtwork,shareVoteUrl,formatMemberVoteMessage,importVotesFromText,showVoteToast} from './votes.js?v=family5'
// Family landing page, optional invitation fragment, and per-person family voting.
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
        <div class="hello-actions"><a class="primary" href="#stays/picks">See ${shortlist(stays,'picks').length} top picks <span>→</span></a><a href="#stays/all">Browse all ${homes.length}</a><a href="#map">View map</a></div>
      </div>
      <div class="feature-frame"><div id="featured" aria-live="polite"></div>
        <div class="feature-nav"><button type="button" aria-label="Previous featured stay" data-step="-1">←</button>
        <div>${features.map(([id],i)=>`<button aria-label="Preview ${esc(stays.find(s=>s.id===id).name)}" data-feature="${i}"></button>`).join('')}</div>
        <button type="button" aria-label="Next featured stay" data-step="1">→</button></div>
      </div>
    </section>
    <div class="trip-stats"><span><b>9 adults</b> + 1 little explorer</span><span><b>5–7 nights</b> over New Year’s</span><span><b>~$25k</b> for everyone</span><span><b>${homes.length} stays</b> across two coasts</span></div>
    <section class="tour">
      <div class="kicker">A quick tour</div><h2>Where would you like to start?</h2>
      <div class="tour-tabs">${tabs.map(([href,name,line])=>`<a href="#${href}"><div>${icons(href)}<span>↗</span></div><h3>${name}</h3><p>${line}</p></a>`).join('')}</div>
    </section>
    <section class="tiny-vote">${myraArtwork}<div><h2>5 votes each — including Myra! ✨</h2>
      <p>Sign in with your name (password: <code>iam&lt;name&gt;</code>) to pick up to ${MAX_VOTES} favorite beach houses, and help ${invite.baby?baby:'Myra'} cast her tiny-traveler picks too.</p></div><div class="tiny-vote-btns"><a href="#vote" class="primary">Cast your votes →</a><button type="button" class="myra-btn" data-open-voter="myra">🌸 Help Myra vote</button></div>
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
    const voters=getStayVoters(id)
    const voteChip=voters.length?`<span class="chip vote-chip">❤️ ${voters.length} ${voters.length===1?'vote':'votes'}${voters.some(m=>m.isKid)?' · 🌸':''}</span>`:''
    page.querySelector('#featured').innerHTML=`<a class="featured-image" href="#stay/${id}"><img src="${pic.src}" fetchpriority="high" alt="${esc(pic.cap)}">
      <span class="postmark">${topPick(s)?'★ Top pick · ':''}${tag}</span><span class="feature-town">${esc(s.town)} · ${s.sand}</span></a>
      <div class="feature-title"><h2><a href="#stay/${id}">${s.name} ↗</a></h2><strong>${usd(s.price)}</strong></div>
      <small class="quote-source">${source(s)} · ${s.date}</small>
      <div class="chips" aria-label="Delivery, pool and votes">${deliveryChipHtml(s,s.delivery,null,true)}${poolChipHtml(s)}${voteChip}</div>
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
    const home=homes.find(h=>h.name===stayName(m[2]))
    const name=clean(m[1]).toLowerCase()
    if(name&&home)latest.set(name,home.id)
  }
  return homes.map(h=>({name:h.name,n:[...latest.values()].filter(id=>id===h.id).length})).filter(h=>h.n).sort((a,b)=>b.n-a.n)
}
export function ballot(page,stays,preferred){
  const homes=shortlist(stays,'all','vote')
  const active=getActiveVoter()
  const allVotes=getAllVotes()
  const activePicks=active?getVoterPicks(active.id):[]
  const myraPicks=getVoterPicks('myra')
  const myraHomes=myraPicks.map(id=>homes.find(h=>h.id===id)).filter(Boolean)
  const board=tallyByStay(homes)
  const ranked=board.filter(r=>r.count>0)
  const maxCount=Math.max(1,...ranked.map(r=>r.count))
  const totalVotesCast=ranked.reduce((n,r)=>n+r.count,0)
  const votersDone=ROSTER.filter(m=>(allVotes[m.id]?.picks?.length||0)>0).length
  const shareable=typeof navigator!=='undefined'&&typeof navigator.share==='function'
  const previewText=active?formatMemberVoteMessage(active.id,homes):''
  const boardUrl=shareVoteUrl('#vote')

  page.innerHTML=`<section class="vote-screen">
    <div class="vote-intro">
      <div class="kicker">The family vote · up to ${MAX_VOTES} picks each</div>
      <h1>Which stays feel like us?</h1>
      <p>Pick your name and enter your family password (<code>iam&lt;name&gt;</code>) to vote for up to ${MAX_VOTES} favorite beach houses. Every person’s votes show live across Stays, Detail, Compare, and right here.</p>
    </div>

    ${voterStatusBarHtml()}

    <section class="myra-corner" aria-label="Myra’s Tiny Traveler Corner">
      <div class="myra-deco" aria-hidden="true">${myraArtwork}</div>
      <div class="myra-body">
        <span class="myra-kicker">🌸 Tiny Traveler VIP · Age 1 ✨</span>
        <h2>Myra’s Beach House Corner</h2>
        <p>Our littlest traveler gets <strong>${MAX_VOTES} tiny-star votes</strong> too! Someone can help Myra pick her favorite spots for soft sand, easy naps, and splash time.</p>
        <div class="myra-checks" aria-label="Myra’s checklist">
          <span>🏖️ Soft sand</span><span>🍼 Easy naps</span><span>🏊 Splash time</span><span>🚶 Stroller walks</span><span>🧁 Snack breaks</span>
        </div>
        <div class="myra-picks-row">
          ${myraHomes.length
            ? `<span class="myra-picks-label">Myra’s picks (${myraHomes.length}/${MAX_VOTES}):</span>${myraHomes.map(h=>`<a class="myra-star-pill" href="#stay/${h.id}">⭐ ${esc(h.name)}</a>`).join('')}`
            : `<span class="myra-picks-empty">✨ No tiny stars picked yet — help Myra cast her first beach house vote!</span>`}
        </div>
      </div>
      <div class="myra-cta">
        ${active?.isKid
          ? `<span class="myra-live-pill">🌸 Voting for Myra (${myraPicks.length}/${MAX_VOTES})</span><button type="button" class="myra-btn subtle" data-open-voter>Switch to grown-up</button>`
          : `<button type="button" class="myra-btn" data-open-voter="myra">🌸 Help Myra Vote ✨</button>`}
      </div>
    </section>

    <div class="vote-board">
      <section class="vb-card">
        <div class="vb-head">
          <h2>🏆 Votes by property</h2>
          <small>${totalVotesCast?`${totalVotesCast} total ${totalVotesCast===1?'vote':'votes'} · ${votersDone}/${ROSTER.length} family members`:'Waiting for first vote'}</small>
        </div>
        ${ranked.length?`<div class="vb-bars">${ranked.map(r=>`<div class="vb-row">
          <div class="vb-row-top">
            <a href="#stay/${r.stay.id}">${esc(r.stay.name)}</a>
            <b>❤️ ${r.count}</b>
          </div>
          <div class="vb-track"><i style="width:${Math.round(100*r.count/maxCount)}%"></i></div>
          <div class="vb-voters">${voterPillsHtml(r.voters)}</div>
        </div>`).join('')}</div>`:`<p class="vb-empty-msg">No votes cast yet. Click <b>Identify yourself</b> or tap any stay below to cast the first vote!</p>`}
      </section>

      <section class="vb-card">
        <div class="vb-head">
          <h2>👨‍👩‍👧‍👦 Family roster</h2>
          <small>${votersDone} of ${ROSTER.length} voted · tap a name to sign in</small>
        </div>
        <div class="roster-grid">
          ${ROSTER.map(m=>{
            const cnt=(allVotes[m.id]?.picks||[]).length
            const isCur=active?.id===m.id
            return `<button type="button" class="roster-chip${m.isKid?' kid':''}${cnt?' voted':''}${isCur?' current':''}" data-open-voter="${m.id}">
              <span class="rc-emoji" aria-hidden="true">${m.emoji}</span>
              <span class="rc-meta"><b>${esc(m.name)}</b><small>${esc(m.role)}</small></span>
              <span class="rc-count">${cnt?`✓ ${cnt}/${MAX_VOTES}`:'0'}</span>
            </button>`
          }).join('')}
        </div>
      </section>
    </div>

    <div class="vote-columns">
      <div class="vote-choices">
        <div class="vc-section-head">
          <h2>All ${homes.length} main stays</h2>
          <small>${active?`Tap ❤️ to toggle ${active.isKid?'Myra’s':'your'} picks (${activePicks.length}/${MAX_VOTES} used)`:'Use ❤️ Vote to sign in'}</small>
        </div>
        ${homes.map(s=>{
          const voters=getStayVoters(s.id)
          const mine=active&&voters.some(m=>m.id===active.id)
          const atCap=active&&!mine&&activePicks.length>=MAX_VOTES
          const isPref=preferred===s.id
          const btnLabel=mine?(active.isKid?'🌸 Myra ✓':'✓ Picked'):active?(active.isKid?'🌸 Pick':'❤️ Pick'):'❤️ Vote'
          return `<article class="vote-card${mine?' is-picked':''}${isPref?' is-preferred':''}${active?.isKid?' kid-mode':''}">
            <a class="vc-thumb" href="#stay/${s.id}">
              <img src="${img(s).thumb}" alt="${esc(s.name)}">
              ${topPick(s)?'<span class="vc-top">★ Top pick</span>':''}
            </a>
            <div class="vc-info">
              <div class="vc-title">
                <h3><a href="#stay/${s.id}">${esc(s.name)}</a></h3>
                <strong>${s.quotes.length?'':'~'}${usd(s.price)}</strong>
              </div>
              <small class="vc-sub">${esc(s.town)} · ${esc(s.date)} · ${s.units===1?'One home':s.joined?'Two joined':'Two units'}</small>
              <small class="vc-warn">${esc(label(s))}</small>
              <div class="chips vc-chips">${deliveryChipHtml(s,s.delivery,null,true)}${poolChipHtml(s)}</div>
              <div class="vc-votes">
                <b class="vc-vcount">${voters.length?`❤️ ${voters.length}`:'🗳️ 0'}</b>
                <span class="vc-vpills">${voterPillsHtml(voters,'No votes yet')}</span>
              </div>
            </div>
            <button type="button" class="vc-btn${mine?' active':''}${atCap?' at-cap':''}" data-toggle-vote="${s.id}" aria-pressed="${Boolean(mine)}">${btnLabel}</button>
          </article>`
        }).join('')}
      </div>

      <aside class="vote-panel${active?.isKid?' kid-panel':''}">
        ${active?`
          <div class="vp-head">
            <span class="vp-avatar" aria-hidden="true">${active.emoji}</span>
            <div>
              <h2>${active.isKid?'Myra’s Ballot ✨':esc(active.name)+'’s Ballot'}</h2>
              <small>${activePicks.length} of ${MAX_VOTES} votes used · ${MAX_VOTES-activePicks.length} left</small>
            </div>
          </div>
          <div class="vp-meter" aria-hidden="true"><i style="width:${Math.round(100*activePicks.length/MAX_VOTES)}%"></i></div>
          ${activePicks.length?`<ol class="vp-list">${activePicks.map(id=>{
            const h=homes.find(x=>x.id===id)
            return h?`<li><a href="#stay/${h.id}">${esc(h.name)}</a><button type="button" class="vp-rm" data-toggle-vote="${h.id}" aria-label="Remove ${esc(h.name)}">×</button></li>`:''
          }).join('')}</ol>`:`<p class="vp-empty">Tap ❤️ Pick on up to ${MAX_VOTES} stays on the left to build ${active.isKid?'Myra’s':'your'} ballot.</p>`}
          <div class="vp-share-box">
            <strong>Share with the family chat</strong>
            <p>Your votes save automatically on this phone/browser. Send this link in the family chat so everyone’s votes merge together!</p>
            <div class="vote-actions">
              <button type="button" id="copy-vote-link" class="primary">Copy vote link &amp; summary</button>
              ${shareable?'<button type="button" id="native-share-vote" class="vb-btn">Share…</button>':''}
            </div>
            <div class="vp-sub-actions">
              <button type="button" class="text" data-open-voter>Switch person</button>
              <button type="button" class="text danger" id="clear-my-votes" ${activePicks.length?'':'disabled'}>Clear ${active.isKid?'Myra’s':'my'} picks</button>
            </div>
          </div>
          <p id="vote-status" role="status">Signed in as ${esc(active.name)}. Votes stay saved on this device.</p>
        `:`
          <h2>Your family ballot</h2>
          <p class="vp-empty">Sign in with your name and password (<code>iam&lt;name&gt;</code>, like <code>iamprateek</code>, <code>iamshreya</code>, <code>iamut</code>, <code>iamvb</code>, or <code>iammyra</code>) to vote for up to ${MAX_VOTES} stays.</p>
          <div class="vote-actions">
            <button type="button" class="primary" data-open-voter>Identify yourself →</button>
            <button type="button" class="myra-btn" data-open-voter="myra">🌸 Help Myra vote</button>
          </div>
          ${totalVotesCast?`<div class="vp-share-box">
            <strong>Share current votes</strong>
            <p>${votersDone} family ${votersDone===1?'member has':'members have'} voted on this device.</p>
            <button type="button" id="copy-board-link" class="vb-btn primary-lite">Copy live scoreboard link ↗</button>
          </div>`:''}
          <p id="vote-status" role="status">Every person gets up to ${MAX_VOTES} votes.</p>
        `}
        <div class="vp-nav-links">
          <a href="#stays/all">← Browse all ${homes.length} stays</a>
          <a href="#stays/picks">${shortlist(stays,'picks').length} top picks →</a>
        </div>
      </aside>
    </div>

    <details class="vote-count">
      <summary>Combine votes from family chat</summary>
      <p>If someone shared a vote link or copied their picks in WhatsApp / iMessage, paste it below to merge their votes into this scoreboard (newer votes per person win automatically).</p>
      <textarea id="import-votes-text" rows="4" aria-label="Paste family vote links or chat messages" placeholder="Paste vote links (?votes=...) or lines like:&#10;🌊 Prateek → The Broadwalk House&#10;🌸 Myra → Villa Del Sol"></textarea>
      <div class="vote-actions" style="margin-top:10px">
        <button type="button" id="merge-chat-votes" class="primary">Merge pasted votes</button>
      </div>
      <div role="status" id="tally"></div>
    </details>
  </section>`

  const $=sel=>page.querySelector?.(sel)
  const status=$('#vote-status')

  const copyBtn=$('#copy-vote-link')
  if(copyBtn) copyBtn.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(previewText)
      if(status) status.textContent='Copied! Paste in the family chat so everyone’s votes merge.'
      showVoteToast('Copied vote link & summary! Paste it in the family chat ✨')
    }catch{
      if(status) status.textContent='Shareable link: '+boardUrl
      showVoteToast('Could not auto-copy — copy the link below.',true)
    }
  }

  const copyBoardBtn=$('#copy-board-link')
  if(copyBoardBtn) copyBoardBtn.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(`See everyone’s beach house votes & add yours:\n${boardUrl}`)
      showVoteToast('Copied live scoreboard link! Paste it in the family chat ✨')
    }catch{
      showVoteToast('Copy failed — try again.',true)
    }
  }

  const nativeBtn=$('#native-share-vote')
  if(nativeBtn) nativeBtn.onclick=async()=>{
    try{
      await navigator.share({title:'Florida Beach Week Votes',text:previewText,url:boardUrl})
      if(status) status.textContent='Shared!'
    }catch{
      if(status) status.textContent='Share canceled — you can use Copy instead.'
    }
  }

  const clearBtn=$('#clear-my-votes')
  if(clearBtn&&active) clearBtn.onclick=()=>{
    clearVoterPicks(active.id)
    showVoteToast(`Cleared ${active.isKid?'Myra’s':active.short+'’s'} picks.`)
  }

  const mergeBtn=$('#merge-chat-votes')
  const importArea=$('#import-votes-text')
  const tallyEl=$('#tally')
  if(mergeBtn&&importArea) mergeBtn.onclick=()=>{
    const res=importVotesFromText(importArea.value,homes)
    if(res.imported){
      showVoteToast(`Merged votes from ${res.imported} family ${res.imported===1?'member':'members'}! ✨`)
      importArea.value=''
    }else if(tallyEl){
      tallyEl.textContent='No matching vote links or stay names found. Make sure the message includes a ?votes= link or "Name → Stay Name" lines.'
    }
  }
}
