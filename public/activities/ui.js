// Shared pieces for the activities pages: photo strips, day chips, hour lanes, lightbox.
export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

// The four days still open for plans (Monday Dec 28 has passed). Keys match the `days` maps in the data files.
export const DAYS = [
  { k: '12-29', dow: 'Tue', d: '29' },
  { k: '12-30', dow: 'Wed', d: '30' },
  { k: '12-31', dow: 'Thu', d: '31' },
  { k: '01-01', dow: 'Fri', d: '1' },
]
const DAY_WORD = { open: 'open', few: 'few left', sold: 'sold out', unknown: 'not checked', closed: 'none', na: '' }

// days: { '12-28': 'open' | 'few' | 'sold' | 'unknown' | 'closed' | ['open', '$1,150'] }
export function dayStrip(days = {}, note = '', plain = false) {
  const cells = DAYS.map(({ k, dow, d }) => {
    const v = days[k]
    const [state, label] = Array.isArray(v) ? v : [v || 'unknown', '']
    const word = (plain ? '' : label) || DAY_WORD[state] || ''
    return `<div class="day ${esc(state)}" title="${dow} ${d}: ${esc(label || word)}"><b>${dow}</b><i>${d}</i><span>${esc(word)}</span></div>`
  }).join('')
  return `<div><div class="days" role="list" aria-label="Availability Tue Dec 29 to Fri Jan 1">${cells}</div>${note ? `<p class="daynote">${note}</p>` : ''}</div>`
}

const P = {
  helm: '<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.8"/><path d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22M5 5l2.4 2.4M16.6 16.6 19 19M19 5l-2.4 2.4M7.4 16.6 5 19"/>',
  people: '<circle cx="8.5" cy="8" r="3"/><path d="M2.5 19c.6-3.4 2.9-5 6-5s5.4 1.6 6 5"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.2c2.9.1 4.7 1.6 5.4 4.3"/>',
  walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="M11 21l1.5-6-2.5-2.5L11 8l3 2.5 3 1M9 12l-3 1M12.5 15l3 2 1 4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  anchor: '<circle cx="12" cy="5" r="2.2"/><path d="M12 7.2V21M7 11h10M4 14c.5 4 3.6 7 8 7s7.5-3 8-7"/>',
  ticket: '<path d="M3 8.5V6h18v2.5a2.5 2.5 0 0 0 0 5V18H3v-4.5a2.5 2.5 0 0 0 0-5Z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/>',
  car: '<path d="M4 16v-3.5L6 7h12l2 5.5V16M4 16h16M4 16v2.5M20 16v2.5"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
  baby: '<circle cx="12" cy="9" r="5"/><path d="M9.5 9.5h.01M14.5 9.5h.01M10 11.5c1.2 1 2.8 1 4 0M7 15.5c-1 1.5-1.5 3-1.5 5h13c0-2-.5-3.5-1.5-5"/>',
  leaf: '<path d="M5 19c0-8 5-13 15-14-.5 10-5.5 15-13 15M5 19c2-5 5-8 9-10"/>',
  wifi: '<path d="M2.5 9.5a14 14 0 0 1 19 0M6 13a9 9 0 0 1 12 0M9.3 16.3a4.2 4.2 0 0 1 5.4 0"/><circle cx="12" cy="19.5" r=".9"/>',
  gym: '<path d="M3 9v6M6 6.5v11M18 6.5v11M21 9v6M6 12h12"/>',
  wave: '<path d="M2 9c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1M2 15c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1"/>',
  umbrella: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9ZM12 12v7a2 2 0 0 0 4 0"/>',
  towel: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 8h14M5 16h14"/>',
  pool: '<path d="M7 16V6a2.5 2.5 0 0 1 5 0M14 16V6a2.5 2.5 0 0 1 5 0M7 10h7M7 13.5h7M2 19c2-1.6 4-1.6 6 0s4 1.6 6 0 4-1.6 6 0"/>',
  food: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M16 3c-2 1.5-3 4-3 7h3v11"/>',
  drink: '<path d="M5 4h14l-6 8v7M9 20h8M8 8h8"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/>',
  cash: '<rect x="2.500" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.500v5M18 9.500v5"/>',
  spark: '<path d="M12 2l1.8 6.200L20 10l-6.200 1.800L12 18l-1.800-6.200L4 10l6.200-1.800ZM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8Z"/>',
  shower: '<path d="M5 21V7a4 4 0 0 1 8 0M9.500 10h7a3.500 3.500 0 0 0-7 0ZM11 13.500v1.500M13 14v2M15 13.500v1.500"/>',
  park: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M9.500 17V7h3.500a3 3 0 0 1 0 6H9.500"/>',
  spa: '<path d="M12 21c-5 0-8-3-9-7 3 0 5.500 1 7 3M12 21c5 0 8-3 9-7-3 0-5.500 1-7 3M12 21c-3-4-3-10 0-15 3 5 3 11 0 15Z"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M5 6c3 3 3 9 0 12M19 6c-3 3-3 9 0 12"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.200"/><path d="M5.500 16c.6-1.600 1.800-2.400 3.500-2.400s2.900.8 3.500 2.400M15 10h4M15 13.500h3"/>',
  alert: '<path d="M12 3 2.500 20h19ZM12 10v4.500"/><circle cx="12" cy="17.300" r=".7"/>',
  check: '<path d="m4.500 12.500 5 5 10-11"/>',
  boat: '<path d="M3 15h18l-2.500 5h-13ZM12 3v9M12 4l6 8h-6M12 6l-4 6h4"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M19.100 4.900l-1.800 1.800M6.700 17.300l-1.800 1.800"/>',
  laptop: '<rect x="4.500" y="5" width="15" height="10" rx="1.500"/><path d="M2.500 18.500h19"/>',
  wheel: '<circle cx="9.500" cy="16" r="5"/><path d="M9.500 16V6H7M9.500 11h6l2 6h2.500"/><circle cx="19" cy="18.500" r="1.200"/>',
}
export const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.spark}</svg>`
export const chip = (text, kind = '', ic = '') => `<span class="chip ${kind}">${ic ? icon(ic) : ''}${esc(text)}</span>`

// The top of every page: photo, title, the answers as short points, then one line of context.
export function hero(H, checked) {
  return `<div class="hero"><img src="${esc(H.photo.src)}" alt="${esc(H.photo.alt)}"><div class="wrap"><p class="eyebrow">${esc(H.eyebrow)}</p><h1>${esc(H.title)}</h1>${H.points?.length ? `<ul class="hero-points">${H.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}<p class="lede">${H.lede}</p><p class="stamp">${esc(checked)}</p></div>${H.photo.credit ? `<span class="credit">Photo: ${esc(H.photo.credit)}</span>` : ''}</div>`
}

// Cards in named groups. On a phone each group is one row you swipe sideways; on a wide screen it wraps.
export function cardGroups(groups, renderCard) {
  return groups.filter(g => g.items.length).map(g => `<div class="grp cards"><h3>${esc(g.title)} <span class="cnt">${g.items.length}</span></h3>${g.line ? `<p class="grpline">${esc(g.line)}</p>` : ''}<div class="grid swipe">${g.items.map(renderCard).join('')}</div></div>`).join('')
}

// Photos load as they come near the screen. Adding ?print to the address loads them all at once, for printing or a full-page capture.
export const LAZY = new URLSearchParams(location.search).has('print') ? '' : 'loading="lazy"'
// photos: [{ src, alt, credit, href }]
let GROUPS = []
export function photoStrip(photos = [], { badges = '', ratio = '' } = {}) {
  if (!photos.length) return badges ? `<div class="strip none"><div class="badge">${badges}</div></div>` : ''
  const g = GROUPS.push(photos) - 1
  const slides = photos.map((p, i) => `<button type="button" data-g="${g}" data-i="${i}" aria-label="Open photo ${i + 1} of ${photos.length}: ${esc(p.alt)}"${ratio ? ` style="aspect-ratio:${ratio}"` : ''}><img ${i ? LAZY : ''} decoding="async" src="${esc(p.src)}" alt="${esc(p.alt)}"></button>`).join('')
  const many = photos.length > 1
  return `<div class="strip"><div class="track">${slides}</div>${badges ? `<div class="badge">${badges}</div>` : ''}${many ? `<button type="button" class="nav prev" aria-label="Previous photo">‹</button><button type="button" class="nav next" aria-label="Next photo">›</button><span class="n">1 / ${photos.length}</span>` : ''}</div>`
}
export function photoButton(photo, extra = '') {
  const g = GROUPS.push([photo]) - 1
  return `<button type="button" data-g="${g}" data-i="0" aria-label="Open photo: ${esc(photo.alt)}"><img ${LAZY} decoding="async" src="${esc(photo.src)}" alt="${esc(photo.alt)}">${extra}</button>`
}
// Several photos that open as one slideshow but sit in different places on the page.
// Returns a function: shot(i, extra) renders photo i as a button.
export function photoSet(photos = []) {
  const g = GROUPS.push(photos) - 1
  return (i, extra = '') => `<button type="button" data-g="${g}" data-i="${i}" aria-label="Open photo: ${esc(photos[i].alt)}"><img ${LAZY} decoding="async" src="${esc(photos[i].src)}" alt="${esc(photos[i].alt)}">${extra}</button>`
}
export function mosaic(photos = []) {
  const g = GROUPS.push(photos) - 1
  return `<div class="mosaic">${photos.map((p, i) => `<button type="button" data-g="${g}" data-i="${i}" aria-label="Open photo: ${esc(p.alt)}"><img ${LAZY} decoding="async" src="${esc(p.src)}" alt="${esc(p.alt)}"><span class="cap">${esc(p.cap || p.alt)}</span></button>`).join('')}</div>`
}

// Hour lanes. rows: [{ who, sub, blocks: [{ from, to, kind, label }] }], hours in 24h decimals; past midnight = 24+.
export function lanes({ start, end, rows, legend = [], labels = {} }) {
  const span = end - start
  const pct = h => ((h - start) / span * 100).toFixed(3) + '%'
  const hourLabel = h => { const x = ((h % 24) + 24) % 24; return x === 0 ? 'midnight' : x === 12 ? 'noon' : (x > 12 ? x - 12 : x) + (x >= 12 ? ' pm' : ' am') }
  const step = span > 12 ? 2 : 1
  let ticks = ''
  for (let h = start; h <= end; h += step) ticks += `<span class="tick${h % 24 === 0 ? ' mid' : ''}" style="left:${pct(h)}">${hourLabel(h)}</span>`
  const body = rows.map(r => `<div class="lane"><div class="who">${esc(r.who)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</div><div class="trk" style="--hours:${span}">${r.blocks.map(b => { const share = (b.to - b.from) / span; return `<div class="blk ${esc(b.kind)}${share < 0.05 ? ' tiny' : ''}" style="left:${pct(b.from)};width:calc(${(share * 100).toFixed(3)}% - 2px)" title="${esc(b.label)}">${share < 0.05 ? '' : esc(b.label)}</div>` }).join('')}</div></div>`).join('')
  const KEY = { travel: ['#7a8b93', 'getting there'], boat: ['#0b4f6c', 'on the boat'], eat: ['#c9742f', 'food'], event: ['#096660', 'everyone together'], party: ['#7a2f8f', 'midnight party'], home: ['#3c5a78', 'home'], calm: ['#2f8f7a', 'pool / beach'], work: ['#56646b', 'work'] }
  const dashed = rows.some(r => r.blocks.some(b => b.kind === 'maybe'))
  const lg = legend.map(k => `<span><i style="background:${KEY[k][0]}"></i>${esc(labels[k] || KEY[k][1])}</span>`).join('') + (dashed ? `<span><i style="border:1.5px dashed #9aa7ab"></i>${esc(labels.maybe || 'was on sale when read')}</span>` : '')
  return `<div class="lanes"><div class="inner"><div class="lane-axis"><span></span><div class="ticks">${ticks}</div></div>${body}</div>${lg ? `<div class="legend">${lg}</div>` : ''}</div>`
}

export function fold(title, inner, open = false) {
  return `<details class="fold"${open ? ' open' : ''}><summary>${title}</summary><div class="in">${inner}</div></details>`
}
// A whole section that starts closed. The heading is the button; `sub` is the one-line takeaway under it.
export const secFold = (id, title, sub, inner, tag = 'section') => tag === 'section'
  ? `<section class="block slim" id="${id}"><div class="wrap"><details class="fold sec"><summary><span><span class="t">${esc(title)}</span>${sub ? `<span class="s">${sub}</span>` : ''}</span></summary><div class="inn">${inner}</div></details></div></section>`
  : `<details class="fold sec" id="${id}"><summary><span><span class="t">${esc(title)}</span>${sub ? `<span class="s">${sub}</span>` : ''}</span></summary><div class="inn">${inner}</div></details>`
// A link that points at a closed section opens it first. Call once per page.
export function wireFolds() {
  const open = hash => {
    if (!hash || hash.length < 2) return
    const t = document.getElementById(decodeURIComponent(hash.slice(1)))
    const d = t && (t.matches('details') ? t : t.querySelector(':scope > .wrap > details.fold.sec'))
    if (d) d.open = true
    for (let p = t && t.parentElement && t.parentElement.closest('details'); p; p = p.parentElement && p.parentElement.closest('details')) p.open = true
  }
  open(location.hash)
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) open(a.getAttribute('href')) })
}
export const sourceList = (items = []) => `<ul>${items.map(s => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>` : `<b>${esc(s.label)}</b>`}${s.note ? ` · ${esc(s.note)}` : ''}</li>`).join('')}</ul>`

// One lightbox for every photo on the page; strips also get arrows and a counter.
export function wirePhotos(root = document) {
  let dlg = $('#lightbox')
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'lightbox'; dlg.setAttribute('aria-label', 'Photo viewer'); document.body.append(dlg) }
  let g = 0, i = 0
  const show = () => {
    const p = GROUPS[g][i]
    const many = GROUPS[g].length > 1
    dlg.innerHTML = `<div class="lb"><img src="${esc(p.full || p.src)}" alt="${esc(p.alt)}"><div class="cap">${esc(p.cap || p.alt)}${p.credit ? ` · Photo: ${p.href ? `<a href="${esc(p.href)}" target="_blank" rel="noopener">${esc(p.credit)}</a>` : esc(p.credit)}` : ''}${many ? ` · ${i + 1} / ${GROUPS[g].length}` : ''}</div></div><button class="x" aria-label="Close">×</button>${many ? '<button class="p" aria-label="Previous">‹</button><button class="q" aria-label="Next">›</button>' : ''}`
  }
  const move = d => { i = (i + d + GROUPS[g].length) % GROUPS[g].length; show() }
  root.addEventListener('click', e => {
    const b = e.target.closest('button[data-g]')
    if (b) { g = +b.dataset.g; i = +b.dataset.i; show(); dlg.showModal(); return }
    const nav = e.target.closest('.strip .nav')
    if (nav) { const t = $('.track', nav.parentElement); t.scrollBy({ left: (nav.classList.contains('next') ? 1 : -1) * t.clientWidth, behavior: 'smooth' }) }
  })
  dlg.addEventListener('click', e => {
    if (e.target.closest('.x') || e.target === dlg || e.target.classList.contains('lb')) dlg.close()
    else if (e.target.closest('.p')) move(-1)
    else if (e.target.closest('.q')) move(1)
  })
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) })
  $$('.strip .track', root).forEach(t => {
    const n = $('.n', t.parentElement)
    if (n) t.addEventListener('scroll', () => { n.textContent = `${Math.round(t.scrollLeft / t.clientWidth) + 1} / ${t.children.length}` }, { passive: true })
  })
  // On a phone the lanes scroll sideways: start each one where the group splits, not at the empty afternoon.
  if (window.innerWidth < 760) $$('.lanes', root).forEach(l => {
    const second = $$('.lane', l)[1]; const first = second && $('.blk', second)
    if (first) l.scrollLeft = Math.max(0, first.offsetLeft - 40)
  })
}

export function header(current) {
  const nav = [['../', 'This week', 'hub'], ['../yacht/', 'Boat day', 'yacht'], ['../marriott/', 'Marriott day', 'marriott'], ['../nye/', 'New Year’s Eve', 'nye'], ['../tonight/', 'Tonight, close by', 'tonight']]
  const base = current === 'hub' ? { '../': './', '../yacht/': 'yacht/', '../marriott/': 'marriott/', '../nye/': 'nye/', '../tonight/': 'tonight/' } : null
  return `<header class="site-header"><div class="wrap bar">
    <a class="brand" href="${base ? './' : '../'}" aria-label="Mango Key, this week">
      <svg width="36" height="32" viewBox="0 0 45 40" fill="none" aria-hidden="true"><path d="M8 20a14 14 0 1 1 28 0z" fill="#e19b62"/><path d="M1 24q5-3 10 0t10 0 10 0 11 0M1 30q5-3 10 0t10 0 10 0 11 0" stroke="#14635f" stroke-width="2.4" stroke-linecap="round"/></svg>
      <span>Mango Key · This week</span></a>
    <nav class="main-nav" aria-label="Activities">${nav.map(([href, label, id]) => `<a href="${base ? base[href] : href}"${id === current ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  </div></header>`
}
export function footer(current, checked) {
  const up = current === 'hub' ? '../' : '../../'
  return `<footer class="site-footer wrap"><div><b>Dec 26, 2026 – Jan 2, 2027 · 1611 Seabreeze Blvd</b><p>${esc(checked)} Prices in USD. Nothing here is booked or held.</p></div>
    <div class="footer-links"><a href="${up}commute/">Getting around ↗</a><a href="${up}commute-map/">Route map ↗</a><a href="${up}family/#stay/mango-key">The house ↗</a><a href="https://github.com/prateekarora090/fl-beach-stays-2026/blob/main/research/activities.md" target="_blank" rel="noopener">How this was checked ↗</a></div></footer>`
}
