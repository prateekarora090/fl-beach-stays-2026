// Per-person family voting store for Mango Key Commute & Water Options
// (up to 7 picks per family member since a trip combines multiple transport modes).
// Reuses the owner-approved 10-person family roster & iam<name> self-ID from /family/votes.js,
// stored under separate localStorage keys so it never collides with house votes.

const STORE_KEY = 'beach-commute-votes-v1'
const ACTIVE_KEY = 'beach-commute-voter-v1'
export const MAX_VOTES = 7

export const ROSTER = [
  { id: 'prateek', name: 'Prateek', short: 'Prateek', role: 'Trip organizer', emoji: '🌊', hint: 'iamprateek', passwords: ['iamprateek'] },
  { id: 'shreya', name: 'Shreya', short: 'Shreya', role: 'Wife', emoji: '☀️', hint: 'iamshreya', passwords: ['iamshreya'] },
  { id: 'ut', name: 'UT (Utkarsh)', short: 'UT', role: 'Brother-in-law', emoji: '🏄', hint: 'iamut or iamutkarsh', passwords: ['iamut', 'iamutkarsh'] },
  { id: 'vb', name: 'VB (Vaishali)', short: 'VB', role: 'Sister-in-law', emoji: '🌴', hint: 'iamvb or iamvaishali', passwords: ['iamvb', 'iamvaishali'] },
  { id: 'myra', name: 'Myra', short: 'Myra', role: 'Chief Sandcastle Inspector · 1 yo', emoji: '🌸', isKid: true, hint: 'iammyra', passwords: ['iammyra'] },
  { id: 'pankaj', name: 'Pankaj', short: 'Pankaj', role: 'Dad', emoji: '⛱️', hint: 'iampankaj', passwords: ['iampankaj'] },
  { id: 'seema', name: 'Seema', short: 'Seema', role: 'Mom', emoji: '🌺', hint: 'iamseema', passwords: ['iamseema'] },
  { id: 'simran', name: 'Simran', short: 'Simran', role: 'Sister', emoji: '🐚', hint: 'iamsimran', passwords: ['iamsimran'] },
  { id: 'sp-singh', name: 'SP Singh', short: 'SP Singh', role: 'Father-in-law', emoji: '⛵', hint: 'iamspsingh or iamsp', passwords: ['iamspsingh', 'iamsp'] },
  { id: 'tanuja-singh', name: 'Tanuja Singh', short: 'Tanuja', role: 'Mother-in-law', emoji: '🌼', hint: 'iamtanujasingh or iamtanuja', passwords: ['iamtanujasingh', 'iamtanuja'] }
]

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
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

function sanitizeState(raw, validIds = null) {
  const out = {}
  if (!raw || typeof raw !== 'object') return out
  for (const m of ROSTER) {
    const entry = raw[m.id]
    if (!entry) continue
    const uniq = []
    for (const x of (Array.isArray(entry.picks) ? entry.picks : [])) {
      if (typeof x !== 'string' || !x) continue
      if (validIds && !validIds.has(x)) continue
      if (!uniq.includes(x)) uniq.push(x)
      if (uniq.length >= MAX_VOTES) break
    }
    const ts = Number.isFinite(entry.ts) ? Math.floor(entry.ts) : 0
    if (uniq.length || ts > 0) out[m.id] = { picks: uniq, ts }
  }
  return out
}

export function getAllVotes(validIds = null) {
  const saved = storageGet(STORE_KEY)
  if (saved) {
    try { memVotes = sanitizeState(JSON.parse(saved), validIds) } catch {}
  }
  return sanitizeState(memVotes, validIds)
}

function saveVotes(next, validIds = null) {
  memVotes = sanitizeState(next, validIds)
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

export function getOptionVoters(optionId) {
  const all = getAllVotes()
  return ROSTER.filter(m => (all[m.id]?.picks || []).includes(optionId))
}

export function toggleVote(optionId, memberId = getActiveVoter()?.id) {
  const m = memberById(memberId)
  if (!m) return { ok: false, reason: 'auth', picks: [], remaining: MAX_VOTES }
  const all = getAllVotes()
  const cur = [...(all[m.id]?.picks || [])]
  const idx = cur.indexOf(optionId)
  let voted
  if (idx >= 0) {
    cur.splice(idx, 1)
    voted = false
  } else {
    if (cur.length >= MAX_VOTES) {
      return { ok: false, reason: 'max', voted: false, picks: cur, remaining: 0, member: m }
    }
    cur.push(optionId)
    voted = true
  }
  all[m.id] = { picks: cur, ts: Math.floor(Date.now() / 1000) }
  saveVotes(all)
  return { ok: true, voted, picks: cur, remaining: MAX_VOTES - cur.length, member: m }
}

export function clearVoterPicks(memberId = getActiveVoter()?.id) {
  const m = memberById(memberId)
  if (!m) return false
  const all = getAllVotes()
  all[m.id] = { picks: [], ts: Math.floor(Date.now() / 1000) }
  saveVotes(all)
  return true
}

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

export function decodeVoteState(token, validIds = null) {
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
      const picks = (idsStr || '').split(',').filter(Boolean).slice(0, MAX_VOTES)
      const ts = Number(tsStr) || 1
      out[member.id] = { picks, ts }
    }
    return sanitizeState(out, validIds)
  } catch {
    return {}
  }
}

export function mergeVoteStates(incoming, validIds = null) {
  const cur = getAllVotes(validIds)
  let changed = false
  const updatedVoters = []
  for (const [id, entry] of Object.entries(sanitizeState(incoming, validIds))) {
    const prev = cur[id]
    if (!prev || entry.ts > prev.ts) {
      if (!prev || prev.picks.join(',') !== entry.picks.join(',') || entry.ts !== prev.ts) {
        cur[id] = entry
        changed = true
        updatedVoters.push(id)
      }
    }
  }
  if (changed) saveVotes(cur, validIds)
  return { changed, updatedVoters, state: cur }
}

export function syncVotesFromLocation(validIds = null) {
  const hash = globalThis.location?.hash || ''
  const search = globalThis.location?.search || ''
  let token = ''
  const qIndex = hash.indexOf('?')
  if (qIndex >= 0) {
    const params = new URLSearchParams(hash.slice(qIndex + 1))
    token = params.get('votes') || ''
    if (token) {
      const res = mergeVoteStates(decodeVoteState(token, validIds), validIds)
      params.delete('votes')
      const cleanHash = hash.slice(0, qIndex) + (params.toString() ? '?' + params.toString() : '')
      try { globalThis.history?.replaceState?.(null, '', cleanHash) } catch {}
      return res
    }
  }
  if (search) {
    const sparams = new URLSearchParams(search)
    token = sparams.get('votes') || ''
    if (token) {
      const res = mergeVoteStates(decodeVoteState(token, validIds), validIds)
      sparams.delete('votes')
      const cleanUrl = (globalThis.location?.pathname || '') + (sparams.toString() ? '?' + sparams.toString() : '') + (hash || '')
      try { globalThis.history?.replaceState?.(null, '', cleanUrl) } catch {}
      return res
    }
  }
  return { changed: false, updatedVoters: [] }
}

export function shareVoteUrl(anchor = '#vote') {
  const token = encodeVoteState()
  const base = globalThis.location?.href
    ? globalThis.location.href.split('#')[0].split('?')[0]
    : 'https://prateekarora090.github.io/fl-beach-stays-2026/commute/'
  return base + (token ? '?votes=' + token : '') + anchor
}

export function formatMemberVoteMessage(memberId, options) {
  const m = memberById(memberId)
  if (!m) return ''
  const picks = getVoterPicks(m.id).map(id => options.find(o => o.id === id)?.name).filter(Boolean)
  const url = shareVoteUrl('#vote')
  if (!picks.length) return `Check out our Mango Key Fort Lauderdale commute & water options and vote (up to ${MAX_VOTES} picks): ${url}`
  const header = m.isKid
    ? `🌸 ${m.name}’s Mango Key commute picks (${picks.length}/${MAX_VOTES} tiny stars ✨):`
    : `${m.emoji} ${m.name}’s Mango Key commute picks (${picks.length}/${MAX_VOTES}):`
  return `${header}\n${picks.map(n => `${m.emoji} ${m.short} → ${n}`).join('\n')}\n\nSee all 42 photos & add your votes:\n${url}`
}

export function importVotesFromText(text, options) {
  const src = String(text || '')
  const validIds = new Set(options.map(o => o.id))
  let mergedCount = 0
  const touched = new Set()
  for (const match of src.matchAll(/[?&]votes=([A-Za-z0-9_-]+)/g)) {
    const decoded = decodeVoteState(match[1], validIds)
    const res = mergeVoteStates(decoded, validIds)
    for (const id of res.updatedVoters) touched.add(id)
    if (res.changed) mergedCount++
  }
  const perMember = new Map()
  for (const line of src.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:[\p{Extended_Pictographic}\uFE0F]+\s*)?([^→:\n]+?)\s*→\s*(.+?)\s*$/u)
    if (!m) continue
    const member = findMemberByName(m[1])
    if (!member) continue
    const names = m[2].split(/[,;·]/).map(s => s.trim()).filter(Boolean)
    for (const optText of names) {
      const opt = options.find(o => norm(o.name) === norm(optText) || norm(o.id) === norm(optText))
      if (!opt) continue
      if (!perMember.has(member.id)) perMember.set(member.id, new Set())
      const set = perMember.get(member.id)
      if (set.size < MAX_VOTES) set.add(opt.id)
    }
  }
  if (perMember.size) {
    const cur = getAllVotes(validIds)
    const now = Math.floor(Date.now() / 1000)
    for (const [id, set] of perMember.entries()) {
      const picks = [...set].slice(0, MAX_VOTES)
      cur[id] = { picks, ts: Math.max((cur[id]?.ts || 0) + 1, now) }
      touched.add(id)
      mergedCount++
    }
    saveVotes(cur, validIds)
  }
  return { imported: touched.size, voters: [...touched], mergedCount }
}

export function tallyByOption(options) {
  const all = getAllVotes()
  return options
    .map(opt => {
      const voters = ROSTER.filter(m => (all[m.id]?.picks || []).includes(opt.id))
      return { option: opt, voters, count: voters.length }
    })
    .sort((a, b) => b.count - a.count || a.option.name.localeCompare(b.option.name))
}

export function voterPillsHtml(voters, emptyText = 'No votes yet') {
  if (!voters.length) return `<span class="v-empty">${esc(emptyText)}</span>`
  return voters
    .map(m => `<span class="v-pill${m.isKid ? ' kid' : ''}" title="${esc(m.name + ' · ' + m.role)}">${m.emoji} ${esc(m.short)}</span>`)
    .join('')
}
