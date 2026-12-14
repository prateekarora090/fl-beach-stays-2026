// Per-person family voting store (5 votes max per person), self-identification
// dialog with iam<name> unlock, Myra's tiny traveler badges, and timestamped
// URL-fragment + family-chat vote merging across devices.
import {stayId as canonicalId,stayIds,stayName} from './identity.js'
const STORE_KEY = 'beach-family-votes-v2'
const ACTIVE_KEY = 'beach-family-voter-v2'
export const MAX_VOTES = 5

export const ROSTER = [
  {id:'prateek', name:'Prateek', short:'Prateek', role:'Trip organizer', emoji:'🌊', hint:'iamprateek', passwords:['iamprateek']},
  {id:'shreya', name:'Shreya', short:'Shreya', role:'Wife', emoji:'☀️', hint:'iamshreya', passwords:['iamshreya']},
  {id:'ut', name:'UT (Utkarsh)', short:'UT', role:'Brother-in-law', emoji:'🏄', hint:'iamut or iamutkarsh', passwords:['iamut','iamutkarsh']},
  {id:'vb', name:'VB (Vaishali)', short:'VB', role:'Sister-in-law', emoji:'🌴', hint:'iamvb or iamvaishali', passwords:['iamvb','iamvaishali']},
  {id:'myra', name:'Myra', short:'Myra', role:'Chief Sandcastle Inspector · 1 yo', emoji:'🌸', isKid:true, hint:'iammyra', passwords:['iammyra']},
  {id:'pankaj', name:'Pankaj', short:'Pankaj', role:'Dad', emoji:'⛱️', hint:'iampankaj', passwords:['iampankaj']},
  {id:'seema', name:'Seema', short:'Seema', role:'Mom', emoji:'🌺', hint:'iamseema', passwords:['iamseema']},
  {id:'simran', name:'Simran', short:'Simran', role:'Sister', emoji:'🐚', hint:'iamsimran', passwords:['iamsimran']},
  {id:'sp-singh', name:'SP Singh', short:'SP Singh', role:'Father-in-law', emoji:'⛵', hint:'iamspsingh or iamsp', passwords:['iamspsingh','iamsp']},
  {id:'tanuja-singh', name:'Tanuja Singh', short:'Tanuja', role:'Mother-in-law', emoji:'🌼', hint:'iamtanujasingh or iamtanuja', passwords:['iamtanujasingh','iamtanuja']}
]

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const norm = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')

export const memberById = id => ROSTER.find(m => m.id === id) || null

export function findMemberByName(raw) {
  const n = norm(raw)
  if (!n) return null
  return ROSTER.find(m =>
    norm(m.id) === n ||
    norm(m.name) === n ||
    norm(m.short) === n ||
    m.passwords.some(p => p.slice(3) === n)
  ) || null
}

export function verifyPassword(memberId, rawPassword) {
  const m = memberById(memberId)
  if (!m) return false
  return m.passwords.includes(norm(rawPassword))
}

let memVotes = {}
let memActive = ''
const listeners = new Set()

function storageGet(key) {
  try { return globalThis.window?.localStorage?.getItem(key) ?? null } catch { return null }
}
function storageSet(key, value) {
  try {
    const ls = globalThis.window?.localStorage
    if (!ls) return
    if (value == null) ls.removeItem(key)
    else ls.setItem(key, value)
  } catch {}
}

function sanitizeState(raw) {
  const out = {}
  if (!raw || typeof raw !== 'object') return out
  for (const m of ROSTER) {
    const entry = raw[m.id]
    if (!entry) continue
    const picks = stayIds((Array.isArray(entry.picks) ? entry.picks : []).filter(x => typeof x === 'string' && x)).slice(0, MAX_VOTES)
    const ts = Number.isFinite(entry.ts) ? Math.floor(entry.ts) : 0
    if (picks.length || ts > 0) out[m.id] = {picks, ts}
  }
  return out
}

export function getAllVotes() {
  const saved = storageGet(STORE_KEY)
  if (saved) {
    try { memVotes = sanitizeState(JSON.parse(saved)) } catch {}
  }
  return sanitizeState(memVotes)
}

function saveVotes(next) {
  memVotes = sanitizeState(next)
  storageSet(STORE_KEY, JSON.stringify(memVotes))
  for (const fn of listeners) { try { fn() } catch {} }
}

export function onVotesChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getActiveVoter() {
  const saved = storageGet(ACTIVE_KEY)
  if (saved && memberById(saved)) memActive = saved
  return memberById(memActive)
}

export function setActiveVoter(memberId) {
  const m = memberById(memberId)
  memActive = m ? m.id : ''
  storageSet(ACTIVE_KEY, memActive || null)
  for (const fn of listeners) { try { fn() } catch {} }
  return m
}

export function clearActiveVoter() {
  return setActiveVoter('')
}

export function getVoterPicks(memberId) {
  return getAllVotes()[memberId]?.picks || []
}

export function getStayVoters(stayId) {
  stayId = canonicalId(stayId)
  const all = getAllVotes()
  return ROSTER.filter(m => (all[m.id]?.picks || []).includes(stayId))
}

export function toggleVote(stayId, memberId = getActiveVoter()?.id) {
  stayId = canonicalId(stayId)
  const m = memberById(memberId)
  if (!m) return {ok:false, reason:'auth', picks:[], remaining:MAX_VOTES}
  const all = getAllVotes()
  const cur = [...(all[m.id]?.picks || [])]
  const idx = cur.indexOf(stayId)
  let voted
  if (idx >= 0) {
    cur.splice(idx, 1)
    voted = false
  } else {
    if (cur.length >= MAX_VOTES) {
      return {ok:false, reason:'max', voted:false, picks:cur, remaining:0, member:m}
    }
    cur.push(stayId)
    voted = true
  }
  all[m.id] = {picks:cur, ts:Math.floor(Date.now() / 1000)}
  saveVotes(all)
  return {ok:true, voted, picks:cur, remaining:MAX_VOTES - cur.length, member:m}
}

export function clearVoterPicks(memberId = getActiveVoter()?.id) {
  const m = memberById(memberId)
  if (!m) return false
  const all = getAllVotes()
  all[m.id] = {picks:[], ts:Math.floor(Date.now() / 1000)}
  saveVotes(all)
  return true
}

// Compact URL-safe serialization: "<idx>:<id1>,<id2>@<ts>;..." encoded as base64url.
function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}
function fromBase64Url(token) {
  const pad = token.replaceAll('-', '+').replaceAll('_', '/') + '==='.slice((token.length + 3) % 4)
  const bin = atob(pad)
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function encodeVoteState(state = getAllVotes()) {
  const parts = []
  for (let i = 0; i < ROSTER.length; i++) {
    const entry = state[ROSTER[i].id]
    if (!entry || (!entry.picks.length && !entry.ts)) continue
    parts.push(`${i}:${entry.picks.join(',')}@${entry.ts || 0}`)
  }
  return parts.length ? toBase64Url(parts.join(';')) : ''
}

export function decodeVoteState(token) {
  if (!token || typeof token !== 'string') return {}
  try {
    const raw = fromBase64Url(token.trim())
    const out = {}
    for (const part of raw.split(';')) {
      if (!part) continue
      const colon = part.indexOf(':')
      if (colon < 0) continue
      const idx = Number(part.slice(0, colon))
      const member = ROSTER[idx]
      if (!member) continue
      const rest = part.slice(colon + 1)
      const [idsStr, tsStr] = rest.split('@')
      const picks = stayIds((idsStr || '').split(',').filter(Boolean)).slice(0, MAX_VOTES)
      const ts = Number(tsStr) || 1
      out[member.id] = {picks, ts}
    }
    return sanitizeState(out)
  } catch {
    return {}
  }
}

export function mergeVoteStates(incoming) {
  const cur = getAllVotes()
  let changed = false
  const updatedVoters = []
  for (const [id, entry] of Object.entries(sanitizeState(incoming))) {
    const prev = cur[id]
    if (!prev || entry.ts > prev.ts) {
      if (!prev || prev.picks.join(',') !== entry.picks.join(',') || entry.ts !== prev.ts) {
        cur[id] = entry
        changed = true
        updatedVoters.push(id)
      }
    }
  }
  if (changed) saveVotes(cur)
  return {changed, updatedVoters, state:cur}
}

export function syncVotesFromHash(hash = globalThis.location?.hash || '') {
  let token = ''
  const qIndex = hash.indexOf('?')
  if (qIndex >= 0) {
    const params = new URLSearchParams(hash.slice(qIndex + 1))
    token = params.get('votes') || ''
    if (token) {
      const res = mergeVoteStates(decodeVoteState(token))
      // Keep URL clean after absorbing votes so refreshing doesn't re-apply stale snapshots.
      params.delete('votes')
      const cleanHash = hash.slice(0, qIndex) + (params.toString() ? '?' + params.toString() : '')
      try { globalThis.history?.replaceState?.(null, '', cleanHash) } catch {}
      return res
    }
  }
  const search = globalThis.location?.search || ''
  if (search) {
    const sparams = new URLSearchParams(search)
    token = sparams.get('votes') || ''
    if (token) {
      const res = mergeVoteStates(decodeVoteState(token))
      sparams.delete('votes')
      const cleanUrl = (globalThis.location?.pathname || '') + (sparams.toString() ? '?' + sparams.toString() : '') + (hash || '')
      try { globalThis.history?.replaceState?.(null, '', cleanUrl) } catch {}
      return res
    }
  }
  return {changed:false, updatedVoters:[]}
}

export function shareVoteUrl(route = '#vote') {
  const token = encodeVoteState()
  const base = globalThis.location?.href ? globalThis.location.href.split('#')[0].split('?')[0] : 'https://prateekarora090.github.io/fl-beach-stays-2026/family/'
  return base + route + (token ? '?votes=' + token : '')
}

export function formatMemberVoteMessage(memberId, homes) {
  const m = memberById(memberId)
  if (!m) return ''
  const picks = getVoterPicks(m.id).map(id => homes.find(h => h.id === id)?.name).filter(Boolean)
  const url = shareVoteUrl('#vote')
  if (!picks.length) return `Check out the family beach house votes & add yours (up to 5 picks): ${url}`
  const header = m.isKid
    ? `🌸 ${m.name}’s beach house picks (${picks.length}/${MAX_VOTES} tiny stars ✨):`
    : `${m.emoji} ${m.name}’s beach house picks (${picks.length}/${MAX_VOTES}):`
  return `${header}\n${picks.map(n => `${m.emoji} ${m.short} → ${n}`).join('\n')}\n\nSee everyone’s votes & add yours:\n${url}`
}

export function importVotesFromText(text, homes) {
  const src = String(text || '')
  let mergedCount = 0
  const touched = new Set()
  // 1. Absorb any embedded ?votes=<token> links in chronological order.
  for (const match of src.matchAll(/[?&]votes=([A-Za-z0-9_-]+)/g)) {
    const decoded = decodeVoteState(match[1])
    const res = mergeVoteStates(decoded)
    for (const id of res.updatedVoters) touched.add(id)
    if (res.changed) mergedCount++
  }
  // 2. Also absorb plain chat lines like "🌊 Prateek → The Broadwalk House" or "🌸 Myra → Villa Del Sol".
  const perMember = new Map()
  for (const line of src.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:[\p{Extended_Pictographic}\uFE0F]+\s*)?([^→:\n]+?)\s*→\s*(.+?)\s*$/u)
    if (!m) continue
    const member = findMemberByName(m[1])
    if (!member) continue
    const names = m[2].split(/[,;·]/).map(s => s.trim()).filter(Boolean)
    for (const stayText of names) {
      const home = homes.find(h => norm(h.name) === norm(stayName(stayText)) || norm(h.id) === norm(canonicalId(stayText)))
      if (!home) continue
      if (!perMember.has(member.id)) perMember.set(member.id, new Set())
      const set = perMember.get(member.id)
      if (set.size < MAX_VOTES) set.add(home.id)
    }
  }
  if (perMember.size) {
    const cur = getAllVotes()
    const now = Math.floor(Date.now() / 1000)
    for (const [id, set] of perMember.entries()) {
      const picks = [...set].slice(0, MAX_VOTES)
      cur[id] = {picks, ts:Math.max((cur[id]?.ts || 0) + 1, now)}
      touched.add(id)
      mergedCount++
    }
    saveVotes(cur)
  }
  return {imported: touched.size, voters: [...touched], mergedCount}
}

export function tallyByStay(homes) {
  const all = getAllVotes()
  return homes.map(h => {
    const voters = ROSTER.filter(m => (all[m.id]?.picks || []).includes(h.id))
    return {stay:h, voters, count:voters.length}
  }).sort((a, b) => b.count - a.count || a.stay.name.localeCompare(b.stay.name))
}

export function voterPillsHtml(voters, emptyText = 'No votes yet') {
  if (!voters.length) return `<span class="v-empty">${esc(emptyText)}</span>`
  return voters.map(m =>
    `<span class="v-pill${m.isKid ? ' kid' : ''}" title="${esc(m.name + ' · ' + m.role)}">${m.emoji} ${esc(m.short)}</span>`
  ).join('')
}

export function stayVoteStripHtml(stayId, {compact = false} = {}) {
  const voters = getStayVoters(stayId)
  const active = getActiveVoter()
  const mine = active && voters.some(m => m.id === active.id)
  if (compact) {
    if (!voters.length) return ''
    const hasMyra = voters.some(m => m.isKid)
    return `<em class="peek-chip vote-peek${hasMyra ? ' has-myra' : ''}">❤️ ${voters.length} ${voters.length === 1 ? 'vote' : 'votes'}${hasMyra ? ' · 🌸' : ''}</em>`
  }
  const btnText = mine
    ? (active.isKid ? '🌸 Myra picked ✓' : `✓ Voted (${active.short})`)
    : active
      ? (active.isKid ? '🌸 Pick for Myra' : `❤️ Vote as ${active.short}`)
      : '❤️ Vote'
  return `<div class="stay-vote-strip${mine ? ' is-voted' : ''}${active?.isKid ? ' kid-mode' : ''}">
    <div class="sv-list">
      <b class="sv-count">${voters.length ? `❤️ ${voters.length} ${voters.length === 1 ? 'vote' : 'votes'}` : '🗳️ 0 votes'}</b>
      <span class="sv-pills">${voterPillsHtml(voters, 'Be the first to vote')}</span>
    </div>
    <button type="button" class="sv-btn${mine ? ' active' : ''}" data-toggle-vote="${esc(stayId)}" aria-pressed="${Boolean(mine)}">${esc(btnText)}</button>
  </div>`
}

export function voterStatusBarHtml() {
  const active = getActiveVoter()
  const all = getAllVotes()
  const totalVoters = ROSTER.filter(m => (all[m.id]?.picks?.length || 0) > 0).length
  if (active) {
    const used = getVoterPicks(active.id).length
    return `<div class="voter-banner${active.isKid ? ' kid-banner' : ''}">
      <div class="vb-who">
        <span class="vb-avatar" aria-hidden="true">${active.emoji}</span>
        <div>
          <strong>${active.isKid ? `Voting for ${esc(active.name)} ✨` : `Signed in as ${esc(active.name)}`}</strong>
          <small>${used} of ${MAX_VOTES} votes used · ${totalVoters}/${ROSTER.length} family members voted</small>
        </div>
      </div>
      <div class="vb-actions">
        <button type="button" class="vb-btn" data-open-voter>Switch person</button>
        <button type="button" class="vb-btn primary-lite" data-share-votes>Share votes link ↗</button>
      </div>
    </div>`
  }
  return `<div class="voter-banner guest-banner">
    <div class="vb-who">
      <span class="vb-avatar" aria-hidden="true">🗳️</span>
      <div>
        <strong>Family voting · up to ${MAX_VOTES} picks each</strong>
        <small>${totalVoters ? `${totalVoters} of ${ROSTER.length} family members have voted` : 'Sign in with your name (password: iam&lt;name&gt;) to vote on stays'}</small>
      </div>
    </div>
    <div class="vb-actions">
      <button type="button" class="vb-btn primary-lite" data-open-voter>Identify yourself to vote →</button>
    </div>
  </div>`
}

// Cute custom SVG for Myra's corner (smiling blossom + little sun + starfish & wave).
export const myraArtwork = `<svg class="myra-svg" viewBox="0 0 110 92" aria-hidden="true">
  <circle cx="88" cy="20" r="13" fill="#ffd966"/>
  <g stroke="#f6b93b" stroke-width="2.4" stroke-linecap="round">
    <line x1="88" y1="2" x2="88" y2="5"/><line x1="88" y1="35" x2="88" y2="38"/>
    <line x1="70" y1="20" x2="73" y2="20"/><line x1="103" y1="20" x2="106" y2="20"/>
    <line x1="75" y1="7" x2="78" y2="10"/><line x1="98" y1="30" x2="101" y2="33"/>
  </g>
  <g transform="translate(8,6)">
    ${[0,72,144,216,288].map(a => `<g transform="rotate(${a} 36 36)"><ellipse cx="36" cy="17" rx="13" ry="15" fill="#f78fb3"/><circle cx="36" cy="14" r="4.5" fill="#ffc4d6"/></g>`).join('')}
    <circle cx="36" cy="36" r="14" fill="#fff0a6"/>
    <circle cx="31" cy="34" r="1.9" fill="#3a2c39"/><circle cx="41" cy="34" r="1.9" fill="#3a2c39"/>
    <ellipse cx="27.5" cy="38" rx="2.5" ry="1.5" fill="#f8a5c2"/><ellipse cx="44.5" cy="38" rx="2.5" ry="1.5" fill="#f8a5c2"/>
    <path d="M31.5 39.5Q36 44 40.5 39.5" stroke="#3a2c39" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  </g>
  <path d="M4 82Q20 74 36 82T68 82T106 82" fill="none" stroke="#63cdda" stroke-width="4" stroke-linecap="round"/>
  <path d="M12 88Q28 82 44 88T76 88T102 88" fill="none" stroke="#a8e6cf" stroke-width="3" stroke-linecap="round"/>
  <path d="M84 61l3 6 6.5.9-4.7 4.5 1.1 6.4-5.9-3.1-5.9 3.1 1.1-6.4-4.7-4.5 6.5-.9z" fill="#ff9f68"/>
</svg>`

export function openVoterDialog({preferredMemberId = '', onSignedIn = null, reasonText = ''} = {}) {
  const dialog = document.querySelector('#voter-dialog')
  if (!dialog) return
  const active = getActiveVoter()
  const all = getAllVotes()
  let selectedId = preferredMemberId || active?.id || ''

  function draw() {
    const chosen = memberById(selectedId)
    dialog.innerHTML = `<div class="vd-shell">
      <div class="vd-head">
        <div>
          <div class="kicker">Family voting · up to ${MAX_VOTES} stays each</div>
          <h2>Who’s voting?</h2>
          ${reasonText ? `<p class="vd-sub">${esc(reasonText)}</p>` : '<p class="vd-sub">Pick your name below and enter your quick family password to unlock voting.</p>'}
        </div>
        <button type="button" class="vd-close" data-vd-close aria-label="Close">×</button>
      </div>
      <div class="vd-grid" role="radiogroup" aria-label="Select family member">
        ${ROSTER.map(m => {
          const used = (all[m.id]?.picks || []).length
          const isSel = m.id === selectedId
          return `<button type="button" class="vd-person${m.isKid ? ' kid' : ''}${isSel ? ' selected' : ''}" data-vd-member="${m.id}" aria-pressed="${isSel}">
            <span class="vd-emoji" aria-hidden="true">${m.emoji}</span>
            <span class="vd-info"><b>${esc(m.name)}</b><small>${esc(m.role)}</small></span>
            <span class="vd-badge${used ? ' done' : ''}">${used ? `${used}/${MAX_VOTES}` : '0'}</span>
          </button>`
        }).join('')}
      </div>
      ${chosen ? `<form class="vd-auth${chosen.isKid ? ' kid-auth' : ''}" id="vd-form">
        ${chosen.isKid ? `<div class="vd-myra-note">${myraArtwork}<div><strong>🌸 Helping Myra vote! ✨</strong><p>Enter Myra’s magic password to pick up to ${MAX_VOTES} beach houses for our favorite 1-year-old!</p></div></div>` : ''}
        <label for="vd-pass">Password for <b>${esc(chosen.name)}</b></label>
        <div class="vd-input-row">
          <div class="vd-pass-wrap">
            <input id="vd-pass" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="iam${esc(chosen.short.toLowerCase().replace(/\s+/g,''))}" required>
            <button type="button" class="vd-eye" id="vd-toggle-pass" aria-label="Show password">Show</button>
          </div>
          <button type="submit" class="primary">${chosen.isKid ? 'Unlock Myra 🌸' : 'Unlock & Vote →'}</button>
        </div>
        <small class="vd-hint">Password format: <code>iam&lt;yourname&gt;</code> (e.g. <code>${esc(chosen.hint)}</code> · not case-sensitive)</small>
        <p class="vd-err" id="vd-err" role="alert" hidden></p>
      </form>` : '<p class="vd-pick-prompt">👆 Tap your name above to enter your password.</p>'}
      ${active ? `<div class="vd-foot"><span>Currently signed in as <b>${active.emoji} ${esc(active.name)}</b></span><button type="button" class="text" data-vd-signout>Sign out</button></div>` : ''}
    </div>`

    dialog.querySelector('[data-vd-close]').onclick = () => dialog.close()
    const signout = dialog.querySelector('[data-vd-signout]')
    if (signout) signout.onclick = () => { clearActiveVoter(); dialog.close() }
    for (const b of dialog.querySelectorAll('[data-vd-member]')) {
      b.onclick = () => {
        selectedId = b.dataset.vdMember
        draw()
        dialog.querySelector('#vd-pass')?.focus()
      }
    }
    const form = dialog.querySelector('#vd-form')
    if (form) {
      const togglePass = dialog.querySelector('#vd-toggle-pass')
      const passInput = dialog.querySelector('#vd-pass')
      if (togglePass && passInput) {
        togglePass.onclick = () => {
          const showing = passInput.type === 'text'
          passInput.type = showing ? 'password' : 'text'
          togglePass.textContent = showing ? 'Show' : 'Hide'
          togglePass.setAttribute('aria-label', showing ? 'Show password' : 'Hide password')
          passInput.focus()
        }
      }
      form.onsubmit = ev => {
        ev.preventDefault()
        const input = dialog.querySelector('#vd-pass')
        if (verifyPassword(selectedId, input.value)) {
          const m = setActiveVoter(selectedId)
          dialog.close()
          if (onSignedIn) onSignedIn(m)
        } else {
          const err = dialog.querySelector('#vd-err')
          err.textContent = `That password didn’t match. Try ${chosen.hint} (letters only, not case-sensitive).`
          err.hidden = false
          input.select()
        }
      }
    }
  }

  dialog.onclick = e => { if (e.target === dialog) dialog.close() }
  draw()
  if (!dialog.open) dialog.showModal()
  if (selectedId) dialog.querySelector('#vd-pass')?.focus()
}

export function showVoteToast(message, isWarn = false) {
  if (typeof document === 'undefined' || !document.body) return
  let toast = document.querySelector('#vote-toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'vote-toast'
    toast.role = 'status'
    document.body.append(toast)
  }
  toast.className = 'vote-toast' + (isWarn ? ' is-warn' : '')
  toast.textContent = message
  toast.hidden = false
  clearTimeout(toast._t)
  toast._t = setTimeout(() => { toast.hidden = true }, 4200)
}
