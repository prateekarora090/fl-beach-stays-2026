import { modes, related } from './vendors/registry.js'
import { OPTIONS, ALL_PHOTOS } from './data/commute-data.js'
import { answers } from './answers.js'

import {
  ROSTER,
  MAX_VOTES,
  getAllVotes,
  getActiveVoter,
  setActiveVoter,
  clearActiveVoter,
  getVoterPicks,
  getOptionVoters,
  toggleVote,
  clearVoterPicks,
  verifyPassword,
  onVotesChange,
  syncVotesFromLocation,
  shareVoteUrl,
  formatMemberVoteMessage,
  importVotesFromText,
  tallyByOption,
  voterPillsHtml
} from './votes.js'

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

const FILTERS = [
  { id: 'all', label: 'All Options' },
  { id: 'no-license', label: 'Walk or ride as a passenger' },
  { id: 'older-adults', label: '♿ Older Adults / Sidewalk' },
  { id: 'multi-person', label: '👨‍👩‍👧‍👦 Multi-Person (2–13 Pax)' },
  { id: 'water', label: '🚤 Water, Boats & Jet Skis' },
  { id: 'free-transit', label: '🚌 Free & Public Transit' },
  { id: 'licensed', label: '🚗 Licensed Driver / Chauffeur' }
]

let activeFilter = 'all'
let searchQuery = ''
let lbItems = ALL_PHOTOS
let lbIndex = 0
let pendingVoteOptionId = null

function optionMatches(opt) {
  if (activeFilter === 'no-license' ? !carFree.has(opt.id) : activeFilter !== 'all' && !opt.categories.includes(activeFilter)) return false
  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    const hay = [
      modes[opt.id], notes[opt.id], ...opt.photos.map(photoCaption),
      ...opt.vendorSuggestions.map(v => v.name)
    ].join(' ').toLowerCase()
    return hay.includes(q)
  }
  return true
}

function renderPhotosGrid(photos, optionName) {
  if (!photos || !photos.length) return ''
  const cls = photos.length === 1 ? 'photo-grid single' : photos.length === 2 ? 'photo-grid pair' : 'photo-grid'
  return `
    <div class="opt-gallery">
      <div class="${cls}">
        ${photos.map((p, idx) => `
          <button type="button" class="photo-tile" data-lb-src="${esc(p.src)}" data-lb-title="${esc(optionName)}" data-lb-cap="${esc(photoCaption(p))}" aria-label="Zoom photo: ${esc(photoCaption(p))}">
            <span class="photo-tile-img">
              <img src="${esc(p.src)}" alt="${esc(photoCaption(p))}" loading="lazy">
              <span class="photo-tile-num">${idx + 1} / ${photos.length}</span>
            </span>
            <span class="photo-tile-cap">${esc(photoCaption(p))}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `
}

// Keep the original photos, individual mode links and voting IDs. The longer
// research and superseded estimates stay in the repository, outside the trip advice.
const notes = {
  'walking-mango-key': 'Use Holiday Drive for sand or the park farther north for facilities. The Surf Club entrance is private.',
  'laudergo-transit': 'Route 40 crosses the bridge to Harbor Shops. Beach Link is free at designated stops. Circuit pickup at the house is unconfirmed.',
  'water-taxi-f5': 'Walk to F5 at Pier 66 for Marina Village, Las Olas or GalleryONE. Allow for waiting and boarding.',
  'uber-baby-delivery': 'Use a cab or rideshare for heavier loads. A ride category alone cannot guarantee an appropriate child seat.',
  'kick-scooter': 'WOW requires a car license. Greetwell uses the same supplier. No suitable local pair is confirmed.',
  'seated-scooter': 'A seat alone does not establish the vehicle class or who may rent it. An eligible local model has not been established.',
  'stepthrough-ebike': 'Useful for longer trips with confident adult riders. The beach approach includes street riding or dismounts. Compare pedal bikes too.',
  'moped-ebike': 'Working pedals, motor power and class matter. An electric moped can have different licensing requirements.',
  'cargo-ebike': 'No specific rental with an appropriate child seat and weight limits has been verified. Prefer walking with the stroller.',
  'electric-trike': 'Availability, width and the turning space needed on the return are unresolved. Three wheels do not provide traffic separation.',
  'surrey-3rider': 'Treat this as an outing within a rental area. Road access from the house has not been established.',
  'ada-mobility-scooter': 'For paved travel, match the device to the rider and route. A beach wheelchair is a separate service at Sebastian Street.',
  'standard-jetski': 'GalleryONE showed timed rentals on the Intracoastal. Marriott showed no availability. See the jet-ski answer above for totals.',
  'seadoo-switch': 'This is a boat. Capacity and operator requirements depend on the actual model and the rental agreement.',
  'self-drive-pontoon': 'Confirm capacity including the child, the allowed route and boating credentials. A captained charter is another option.',
  'jet-car': 'A recreational watercraft. Riding limits and eligibility depend on the operator.',
  'golf-cart-6seat': 'A street-legal low-speed vehicle requires a licensed driver. Six seats split the group. The Prime agreement excludes state roads.',
  'blue-moke-4seat': 'Requires a qualified driver. Check vehicle class and route restrictions. Four seats limit its value for this group.',
  'minivan-7seat': 'Seven seats leave three people needing other transport. Compare a larger self-drive van if there is a qualified driver.',
  'vip-sprinter-13seat': 'A chauffeured alternative for all ten. Luggage room, a suitable rear-facing seat and total waiting costs remain open.',
  'ecoboats-captained': 'A captained outing avoids needing a family operator. Verify route and child policies for a particular boat.',
  'brightline-waymo': 'For a regional trip, include the ride to the station and the connection at the other end.'
}
const carFree = new Set(['walking-mango-key','laudergo-transit','water-taxi-f5','uber-baby-delivery','vip-sprinter-13seat','ecoboats-captained','brightline-waymo'])
const photoCaption = p => {
  if (p.src.includes('/map_')) return 'Archived illustration · routes and availability have changed'
  const title = ALL_PHOTOS.find(item => item.src === p.src)?.title || 'Example'
  return title.replace(/^Tier \d+ · /, '').replace(' (2-Seater!)', '').replace('≤20 mph ', '')
    .replace('Beach-Launch Ocean Jet Skis', 'Illustration only · no local beach launch verified')
    .replace('Luxury 3-Seater & Sunset Curfew', 'Touring jet ski')
}
function renderOptionCard(opt) {
  const voter = getActiveVoter()
  const voted = !!voter && getVoterPicks(voter.id).includes(opt.id)
  const voters = getOptionVoters(opt.id)
  const extra = Object.keys(related).filter(id => related[id] === opt.id)
  const links = [opt.id,...extra].map(id => `<a href="vendors/?mode=${id}">${id === opt.id ? 'Compare offers' : esc(modes[id])} ↗</a>`).join(' ')
  return `
    <article class="opt-card" id="opt-${opt.id}" data-opt-id="${opt.id}">
      <details>
        <summary>${esc(modes[opt.id])}</summary>
        <p>${esc(notes[opt.id])}</p>
        <div class="hero-actions">
          ${links}
          <button type="button" class="vote-btn${voted ? ' voted' : ''}" data-vote-opt="${opt.id}" aria-pressed="${voted}">
            <span>${voted ? '★ Voted' : '☆ Vote for this'}</span> <span>(${voters.length})</span>
          </button>
          <div class="opt-voters" data-voters-for="${opt.id}">${voterPillsHtml(voters, '')}</div>
        </div>
        ${renderPhotosGrid(opt.photos, opt.name)}
      </details>
    </article>`
}

function renderVoteBoardHtml() {
  const voter = getActiveVoter()
  const allVotes = getAllVotes()
  const tally = tallyByOption(OPTIONS)
  const totalVoters = ROSTER.filter(m => (allVotes[m.id]?.picks || []).length > 0).length

  return `
    <div class="vote-board">
      <div class="opt-head" style="padding:0;border:none;">
        <div>
          <span class="kicker">Family Poll · Same 10-Person Roster as House Guide</span>
          <h3 style="margin-bottom:6px;">Vote for Your Favorite Mango Key Commute &amp; Water Options</h3>
          <p class="opt-tagline">Each family member can pick up to <strong>${MAX_VOTES} options</strong> (since we’ll combine modes across the week). Sign in with your <code>iam&lt;name&gt;</code> phrase, tap ☆ Vote on any option above or below, then copy your share link into family chat so everyone’s votes merge automatically.</p>
        </div>
        <div class="vote-tools">
          ${voter
            ? `<span class="pill good">Signed in as ${voter.emoji} ${esc(voter.name)} (${getVoterPicks(voter.id).length}/${MAX_VOTES} picks)</span>
               <button type="button" class="btn-secondary" id="btn-switch-voter">Switch person</button>
               <button type="button" class="btn-secondary" id="btn-clear-my-votes">Clear my picks</button>`
            : `<button type="button" class="btn-primary" id="btn-signin-voter">Sign in to vote (iam&lt;name&gt;)</button>`
          }
        </div>
      </div>

      <div>
        <p style="font-size:13.5px;color:var(--sub);margin-bottom:10px;"><strong>Click your name to sign in</strong> (${totalVoters} of ${ROSTER.length} family members have voted on this device):</p>
        <div class="roster-grid">
          ${ROSTER.map(m => {
            const count = (allVotes[m.id]?.picks || []).length
            const isActive = voter?.id === m.id
            return `
              <button type="button" class="roster-btn${isActive ? ' active' : ''}" data-roster-pick="${esc(m.id)}">
                <strong>${m.emoji} ${esc(m.name)}</strong>
                <small>${esc(m.role)}</small>
                <small style="color:var(--teal-dark);font-weight:700;">${count} / ${MAX_VOTES} picks</small>
              </button>
            `
          }).join('')}
        </div>
      </div>

      <div class="vote-tools">
        <button type="button" class="btn-primary" id="btn-copy-vote-msg">Copy my vote summary + link for family chat</button>
        <button type="button" class="btn-secondary" id="btn-copy-vote-url">Copy shareable ?votes= URL</button>
        <span id="vote-copy-status" style="font-size:13.5px;color:var(--good-fg);font-weight:650;"></span>
      </div>

      <div class="table-wrap" style="margin:0;">
        <table>
          <thead>
            <tr>
              <th>Commute / Water Option</th>
              <th>Votes</th>
              <th>Who Voted</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${tally.map(({ option, voters, count }) => {
              const myVoted = voter && getVoterPicks(voter.id).includes(option.id)
              return `
                <tr>
                  <td><a href="#opt-${esc(option.id)}">${esc(modes[option.id])}</a></td>
                  <td><strong>${count}</strong></td>
                  <td>${voterPillsHtml(voters, 'No votes yet')}</td>
                  <td>
                    <button type="button" class="vote-btn${myVoted ? ' voted' : ''}" style="padding:5px 11px;font-size:13px;" data-vote-opt="${esc(option.id)}">
                      ${myVoted ? '★ Voted' : '☆ Vote'}
                    </button>
                  </td>
                </tr>
              `
            }).join('')}
          </tbody>
        </table>
      </div>

      <div class="import-box">
        <label for="vote-import-text" style="font-weight:700;font-size:14px;">Merge Votes From Family Chat (Paste any <code>?votes=</code> link or chat summary lines)</label>
        <textarea id="vote-import-text" placeholder="Paste WhatsApp/iMessage links or lines like: 🌊 Prateek → Sea-Doo Switch (13-ft Compact & 21-ft Cruise/Sport)"></textarea>
        <div class="vote-tools">
          <button type="button" class="btn-secondary" id="btn-import-votes">Merge pasted votes</button>
          <span id="vote-import-status" style="font-size:13.5px;color:var(--teal-dark);font-weight:650;"></span>
        </div>
      </div>
    </div>
  `
}

function renderApp() {
  const app = document.getElementById('app')
  const visibleCount = OPTIONS.filter(optionMatches).length
  const voter = getActiveVoter()

  app.innerHTML = `
    ${answers}
    <div class="more">
      <details id="options">
        <summary>Explore all transport options</summary>
        <section class="filter-dock" aria-label="Filter commute options">
      <div class="filter-row">
        ${FILTERS.map(f => `
          <button type="button" class="filter-chip" data-filter="${esc(f.id)}" aria-pressed="${activeFilter === f.id ? 'true' : 'false'}">${esc(f.label)}</button>
        `).join('')}
      </div>
      <div class="search-row">
        <input type="search" id="search-input" class="search-input" value="${esc(searchQuery)}" aria-label="Search transport options" placeholder="Search by activity or vendor">
        <div class="voter-status-bar">
          <span id="visible-count">Showing <strong>${visibleCount}</strong> of ${OPTIONS.length} options</span>
          <button type="button" id="btn-reset-filter" class="btn-secondary" style="padding:5px 10px;font-size:12.5px;display:${activeFilter !== 'all' || searchQuery ? 'inline-flex' : 'none'};">Reset filters</button>
          <span>·</span>
          ${voter
            ? `<span>Voting as <strong>${voter.emoji} ${esc(voter.short)}</strong> (${getVoterPicks(voter.id).length}/${MAX_VOTES})</span>`
            : `<button type="button" class="text-btn" id="btn-bar-signin" style="color:var(--teal);font-weight:700;">Sign in to vote ↗</button>`
          }
        </div>
      </div>
    </section>
        <div class="options-stack">
          ${[...OPTIONS].sort((a,b) => Number(carFree.has(b.id))-Number(carFree.has(a.id))).map(renderOptionCard).join('')}
        </div>
        <details id="objective-ledger">
          <summary>Earlier sketches and dock photos</summary>
          <p>These sketches predate the route and launch checks. Use the <a href="../commute-map/">current map</a> and <a href="vendors/?mode=dock">dock research</a> for decisions.</p>
          ${renderPhotosGrid(ALL_PHOTOS.filter(photo => !OPTIONS.some(o=>o.photos.some(p=>p.src===photo.src))), 'Archive')}
          <button type="button" class="btn-secondary" id="btn-open-all-photos">Browse all photos</button>
        </details>
      </details>
      <details id="vote">
        <summary>Family vote</summary>
        <div id="vote-mount">${renderVoteBoardHtml()}</div>
      </details>
    </div>
  `
  bindEvents()
  showLinkedSection()
}

// Existing vote, option and topic bookmarks work even when research is folded.
function showLinkedSection() {
  const fragment = location.hash.slice(1)
  if (!fragment) return
  const alias = { laws:'land-nolicense', scenarios:'transit-rides', 'water-group':'opt-seadoo-switch', 'licensed-fleet':'opt-golf-cart-6seat' }
  const id = Object.hasOwn(alias,fragment) ? alias[fragment] : fragment
  const target = document.getElementById(id)
  if(!target) return
  if(id.startsWith('opt-')) {
    if(!optionMatches(OPTIONS.find(o=>o.id===target.dataset.optId))) {
      activeFilter='all'
      searchQuery=''
      document.getElementById('search-input').value=''
      applyFiltersToDom()
    }
    target.querySelector('details').open=true
  }
  for(let parent=target;parent;parent=parent.parentElement) {
    if(parent.tagName==='DETAILS') parent.open=true
  }
  target.scrollIntoView({block:'start',behavior:'instant'})
}
window.addEventListener('hashchange',showLinkedSection)

function openLightbox(items, startIndex = 0) {
  lbItems = items && items.length ? items : ALL_PHOTOS
  lbIndex = ((startIndex % lbItems.length) + lbItems.length) % lbItems.length
  const dlg = document.getElementById('lightbox')
  renderLightboxFrame()
  if (!dlg.open) dlg.showModal()
}

function renderLightboxFrame() {
  const dlg = document.getElementById('lightbox')
  const item = lbItems[lbIndex]
  dlg.innerHTML = `
    <div class="lb-shell">
      <div class="lb-top">
        <div>
          <small>${esc(item.group || 'Mango Key Commute Guide')} · ${lbIndex + 1} / ${lbItems.length}</small>
          <div style="font-weight:700;font-size:16px;margin-top:2px;">${esc(photoCaption(item))}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <a class="lb-raw" href="${esc(item.src)}" target="_blank" rel="noopener">Open Full Resolution ↗</a>
          <button type="button" class="lb-close" id="lb-close-btn">✕ Close</button>
        </div>
      </div>
      <div class="lb-stage">
        ${lbItems.length > 1 ? `<button type="button" class="lb-nav prev" id="lb-prev-btn" aria-label="Previous photo">‹</button>` : ''}
        <img src="${esc(item.src)}" alt="${esc(photoCaption(item))}">
        ${lbItems.length > 1 ? `<button type="button" class="lb-nav next" id="lb-next-btn" aria-label="Next photo">›</button>` : ''}
      </div>
      <div class="lb-foot">
        <p>Reference image only. Check the specific rental and its limits in the vendor list.</p>
      </div>
    </div>
  `
  dlg.querySelector('#lb-close-btn')?.addEventListener('click', () => dlg.close())
  dlg.querySelector('#lb-prev-btn')?.addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length
    renderLightboxFrame()
  })
  dlg.querySelector('#lb-next-btn')?.addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % lbItems.length
    renderLightboxFrame()
  })
}

function openVoterDialog(preselectedMemberId = null) {
  const dlg = document.getElementById('voter-dialog')
  const selected = preselectedMemberId || getActiveVoter()?.id || ROSTER[0].id
  const member = ROSTER.find(m => m.id === selected) || ROSTER[0]

  dlg.innerHTML = `
    <form class="vd-form" id="voter-form">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <h3 style="font-size:23px;">Sign In to Vote</h3>
        <button type="button" id="vd-cancel" style="font-size:18px;color:var(--sub);">✕</button>
      </div>
      <p style="font-size:14px;color:var(--sub);">Same family self-identification phrase as the House Guide (<code>iam&lt;name&gt;</code>).</p>
      <div>
        <label for="vd-member" style="display:block;font-size:13px;font-weight:700;margin-bottom:4px;">Who are you?</label>
        <select id="vd-member" style="width:100%;padding:10px;border:1px solid #c5cfcc;border-radius:9px;background:#fff;">
          ${ROSTER.map(m => `<option value="${esc(m.id)}"${m.id === member.id ? ' selected' : ''}>${m.emoji} ${esc(m.name)} (${esc(m.role)})</option>`).join('')}
        </select>
      </div>
      <div>
        <label for="vd-pass" style="display:block;font-size:13px;font-weight:700;margin-bottom:4px;">Passphrase (hint: <code id="vd-hint">${esc(member.hint)}</code>)</label>
        <input id="vd-pass" type="text" autocomplete="off" placeholder="${esc(member.hint)}" required>
      </div>
      <div class="vd-err" id="vd-err"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button type="button" class="btn-secondary" id="vd-close-btn">Cancel</button>
        <button type="submit" class="btn-primary">Confirm Identity</button>
      </div>
    </form>
  `

  const sel = dlg.querySelector('#vd-member')
  const hint = dlg.querySelector('#vd-hint')
  const pass = dlg.querySelector('#vd-pass')
  const err = dlg.querySelector('#vd-err')

  sel.addEventListener('change', () => {
    const m = ROSTER.find(x => x.id === sel.value)
    if (m) {
      hint.textContent = m.hint
      pass.placeholder = m.hint
      err.textContent = ''
    }
  })
  dlg.querySelector('#vd-cancel').addEventListener('click', () => { pendingVoteOptionId = null; dlg.close() })
  dlg.querySelector('#vd-close-btn').addEventListener('click', () => { pendingVoteOptionId = null; dlg.close() })

  dlg.querySelector('#voter-form').addEventListener('submit', e => {
    e.preventDefault()
    if (!verifyPassword(sel.value, pass.value)) {
      const m = ROSTER.find(x => x.id === sel.value)
      err.textContent = `Try "${m?.hint || 'iam<name>'}" (case-insensitive, spaces ignored).`
      return
    }
    setActiveVoter(sel.value)
    const pending = pendingVoteOptionId
    pendingVoteOptionId = null
    dlg.close()
    if (pending) toggleVote(pending, sel.value)
    refreshVoteUi()
  })

  if (!dlg.open) dlg.showModal()
  pass.focus()
}

function applyFiltersToDom() {
  let visible = 0
  for (const opt of OPTIONS) {
    const card = document.querySelector(`[data-opt-id="${opt.id}"]`)
    if (!card) continue
    const show = optionMatches(opt)
    card.classList.toggle('hidden-by-filter', !show)
    if (show) visible++
  }
  const el = document.getElementById('visible-count')
  if (el) el.innerHTML = `Showing <strong>${visible}</strong> of ${OPTIONS.length} options`
  const resetBtn = document.getElementById('btn-reset-filter')
  if (resetBtn) resetBtn.style.display = activeFilter !== 'all' || searchQuery ? 'inline-flex' : 'none'
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.dataset.filter === activeFilter ? 'true' : 'false')
  })
}

function refreshVoteUi() {
  const voter = getActiveVoter()
  const myPicks = voter ? getVoterPicks(voter.id) : []
  for (const opt of OPTIONS) {
    const voters = getOptionVoters(opt.id)
    const voted = myPicks.includes(opt.id)
    document.querySelectorAll(`[data-vote-opt="${opt.id}"]`).forEach(btn => {
      btn.classList.toggle('voted', voted)
      btn.setAttribute('aria-pressed', voted ? 'true' : 'false')
      const spans = btn.querySelectorAll('span')
      if (spans.length === 2) {
        spans[0].textContent = voted ? '★ Voted' : '☆ Vote for this'
        spans[1].textContent = `(${voters.length})`
      } else {
        btn.textContent = voted ? '★ Voted' : '☆ Vote'
      }
    })
    const holder = document.querySelector(`[data-voters-for="${opt.id}"]`)
    if (holder) holder.innerHTML = voterPillsHtml(voters, '')
  }
  const mount = document.getElementById('vote-mount')
  if (mount) {
    mount.innerHTML = renderVoteBoardHtml()
    bindVoteBoardEvents()
  }
}

function handleVoteClick(optionId) {
  const voter = getActiveVoter()
  if (!voter) {
    pendingVoteOptionId = optionId
    openVoterDialog()
    return
  }
  const res = toggleVote(optionId, voter.id)
  if (!res.ok && res.reason === 'max') {
    alert(`You've already used all ${MAX_VOTES} votes (${voter.name}). Unvote an option first to swap picks!`)
    return
  }
  refreshVoteUi()
}

function bindVoteBoardEvents() {
  document.getElementById('btn-signin-voter')?.addEventListener('click', () => openVoterDialog())
  document.getElementById('btn-switch-voter')?.addEventListener('click', () => openVoterDialog())
  document.getElementById('btn-clear-my-votes')?.addEventListener('click', () => {
    const v = getActiveVoter()
    if (v && confirm(`Clear all commute votes for ${v.name}?`)) {
      clearVoterPicks(v.id)
      refreshVoteUi()
    }
  })
  document.querySelectorAll('[data-roster-pick]').forEach(btn => {
    btn.addEventListener('click', () => openVoterDialog(btn.dataset.rosterPick))
  })
  document.querySelectorAll('#vote-mount [data-vote-opt]').forEach(btn => {
    btn.addEventListener('click', () => handleVoteClick(btn.dataset.voteOpt))
  })
  document.getElementById('btn-copy-vote-msg')?.addEventListener('click', async () => {
    const v = getActiveVoter()
    const text = v ? formatMemberVoteMessage(v.id, OPTIONS) : `See all 42 Mango Key Fort Lauderdale commute photos & add your votes: ${shareVoteUrl('#vote')}`
    try { await navigator.clipboard.writeText(text) } catch {}
    const st = document.getElementById('vote-copy-status')
    if (st) st.textContent = 'Copied vote summary + link!'
  })
  document.getElementById('btn-copy-vote-url')?.addEventListener('click', async () => {
    const url = shareVoteUrl('#vote')
    try { await navigator.clipboard.writeText(url) } catch {}
    const st = document.getElementById('vote-copy-status')
    if (st) st.textContent = 'Copied shareable ?votes= URL!'
  })
  document.getElementById('btn-import-votes')?.addEventListener('click', () => {
    const ta = document.getElementById('vote-import-text')
    const st = document.getElementById('vote-import-status')
    const res = importVotesFromText(ta?.value || '', OPTIONS)
    if (res.imported > 0) {
      if (ta) ta.value = ''
      refreshVoteUi()
      const newSt = document.getElementById('vote-import-status')
      if (newSt) newSt.textContent = `Merged votes for ${res.imported} family member(s)!`
    } else if (st) {
      st.textContent = 'No new ?votes= links or recognized vote lines found.'
    }
  })
}

function bindEvents() {
  document.getElementById('btn-open-all-photos')?.addEventListener('click', () => openLightbox(ALL_PHOTOS, 0))
  document.getElementById('btn-bar-signin')?.addEventListener('click', () => openVoterDialog())
  document.getElementById('btn-reset-filter')?.addEventListener('click', () => {
    activeFilter = 'all'
    searchQuery = ''
    const inp = document.getElementById('search-input')
    if (inp) inp.value = ''
    applyFiltersToDom()
  })

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter
      applyFiltersToDom()
    })
  })

  document.getElementById('search-input')?.addEventListener('input', e => {
    searchQuery = e.target.value.trim()
    applyFiltersToDom()
  })

  document.querySelectorAll('.opt-card [data-vote-opt]').forEach(btn => {
    btn.addEventListener('click', () => handleVoteClick(btn.dataset.voteOpt))
  })

  document.querySelectorAll('[data-lb-src]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.lbSrc
      const idx = ALL_PHOTOS.findIndex(p => p.src === src)
      if (idx >= 0) {
        openLightbox(ALL_PHOTOS, idx)
      } else {
        openLightbox([{ src, title: el.dataset.lbTitle || '', caption: el.dataset.lbCap || '' }], 0)
      }
    })
  })

  bindVoteBoardEvents()
}

// Keyboard navigation for lightbox
window.addEventListener('keydown', e => {
  const dlg = document.getElementById('lightbox')
  if (!dlg?.open) return
  if (e.key === 'ArrowRight') {
    lbIndex = (lbIndex + 1) % lbItems.length
    renderLightboxFrame()
  } else if (e.key === 'ArrowLeft') {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length
    renderLightboxFrame()
  }
})

// Boot
syncVotesFromLocation(new Set(OPTIONS.map(o => o.id)))
onVotesChange(() => {
  const status = document.querySelector('.voter-status-bar')
  if (status) {
    const voter = getActiveVoter()
    const visible = OPTIONS.filter(optionMatches).length
    const reset = document.getElementById('btn-reset-filter')
    status.innerHTML = `
      <span id="visible-count">Showing <strong>${visible}</strong> of ${OPTIONS.length} options</span>
      <span>·</span>
      ${voter
        ? `<span>Voting as <strong>${voter.emoji} ${esc(voter.short)}</strong> (${getVoterPicks(voter.id).length}/${MAX_VOTES})</span>`
        : `<button type="button" class="text-btn" id="btn-bar-signin" style="color:var(--teal);font-weight:700;">Sign in to vote ↗</button>`
      }
    `
    if (reset) status.append(reset)
    document.getElementById('btn-bar-signin')?.addEventListener('click', () => openVoterDialog())
  }
})
renderApp()
