import { $, esc, icon, chip, LAZY, photoStrip, photoSet, fold, secFold, wireFolds, wirePhotos, header, footer } from '../ui.js?v=c1'
import { TOP, ACTS, NIGHTS, DINNER, ROUTES, ALL, COVERAGE, CHECKED } from '../data/nye.js?v=c1'

// The three groups a night splits into, named the way the family would say them.
const WHO = { all: 'Everyone', home: 'Our parents and the baby', out: 'The five who stay out' }
const STATUS = { sale: ['On sale', 'good'], few: ['Few left', 'warn'], sold: ['Sold out', 'bad'], free: ['Free, no ticket', 'good'], walkin: ['No booking needed', 'good'], ask: ['By phone or email only', ''], unknown: ['Not on sale online', ''], closed: ['Closed that night', 'bad'] }
const statusChip = (s, label) => { const [t, k] = STATUS[s] || STATUS.unknown; return chip(label || t, k, s === 'free' || s === 'walkin' ? 'check' : 'ticket') }
const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>` : ''
const byId = Object.fromEntries(ACTS.map(a => [a.id, a]))
const dollars = p => String(p).replace(/\$(\d+)\.(\d\d)/, (m, d, c) => '$' + Math.round(+(d + '.' + c)))

// The lineup: every act as a name and a price, grouped by what kind of night it is. A tap goes to its card.
const lineup = items => `<div class="lineup">${TOP.actKinds.map(([k, label]) => { const xs = items.filter(a => a.group === k); return xs.length ? `<div class="lk"><span class="lbl">${esc(label)}</span>${xs.map(a => `<a class="lu ${esc(a.status)}" href="#act-${esc(a.id)}"><b>${esc(a.short || a.headline)}</b><span>${esc(dollars(a.price))}</span></a>`).join('')}</div>` : '' }).join('')}</div>`

// One act: a real party, show or countdown with the performers named.
function actCard(a) {
  const facts = [['clock', a.hours], ['pin', a.reach], ['moon', a.home]].filter(f => f[1]).map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')
  return `<article class="act" id="act-${esc(a.id)}">
    ${photoStrip(a.photos, { badges: statusChip(a.status, a.statusLabel) })}
    <div class="body">
      <p class="kind">${esc(a.kind)}</p>
      <h3>${esc(a.headline)}</h3>
      <p class="venue">${esc(a.venue)}</p>
      <div class="price"><b>${esc(a.price)}</b><span>${a.priceNote || ''}</span></div>
      ${a.what ? `<p class="what">${a.what}</p>` : ''}
      <ul class="facts">${facts}</ul>
      ${a.catch ? `<p class="catch"><b>Catch:</b> ${a.catch}</p>` : ''}
      ${a.url ? `<p class="go">${link(a.url, a.urlLabel || 'Tickets')}</p>` : ''}
    </div></article>`
}

// A small pointer to an act, used inside a night.
function actPick(id) {
  const a = byId[id]; if (!a) return ''
  const p = a.photos?.[0]
  return `<a class="pick" href="#act-${esc(a.id)}">${p ? `<img ${LAZY} src="${esc(p.src)}" alt="${esc(p.alt)}">` : '<span class="noimg"></span>'}<span><b>${esc(a.headline)}</b><small>${esc(a.venue)}</small><small class="p">${esc(a.price)}</small></span></a>`
}

// One night. Always visible: a photo, what it is, and four times that decide it. Opens into the whole evening,
// step by step, grouped by who is there: everyone, then the parents and the baby going home, then the five who stay out.
// A step that needs a ticket or a table carries what was on offer when checked, as a link.
const NIGHT_FACTS = [['leave', 'Leave the house'], ['car', 'Baby in a car'], ['parents', 'Our parents and the baby home'], ['five', 'The five home']]
function nightBlock(n) {
  const withPhoto = n.story.filter(m => m.photo)
  const shot = photoSet([n.cover, ...withPhoto.map(m => ({ ...m.photo, cap: `${m.t} · ${m.title}` }))])
  const parts = []
  for (const m of n.story) { const g = parts.at(-1); if (g && g.who === m.who) g.rows.push(m); else parts.push({ who: m.who, rows: [m] }) }
  const booked = b => b ? `<a class="bk ${esc(b.status)}" href="${esc(b.url)}" target="_blank" rel="noopener">${icon(b.status === 'ask' ? 'alert' : 'check')}<span>${esc(b.label)} ↗</span></a>` : ''
  const row = m => `<div class="r"><span class="t">${esc(m.t)}</span><span class="txt"><b>${esc(m.title)}</b><span>${m.line}</span>${booked(m.book)}</span></div>`
  const timeline = parts.map(g => `<div class="ph ${esc(g.who)}"><p class="who">${WHO[g.who]}</p>${g.rows.map(row).join('')}</div>`).join('')
  const film = `<div class="film">${withPhoto.map((m, i) => shot(i + 1, `<span><b>${esc(m.t)}</b>${esc(m.title)}</span>`)).join('')}</div>`
  const mid = n.midnight ? `<div class="mid"><h4>${esc(n.midnight.title)}</h4>${n.midnight.note ? `<p>${n.midnight.note}</p>` : ''}<div class="picks">${n.midnight.ids.map(actPick).join('')}</div></div>` : ''
  return `<article class="eve" id="night-${esc(n.id)}">
    <div class="cover">${shot(0)}<span class="n">${esc(n.n)}</span></div>
    <div class="in">
      <header><h3>${esc(n.title)}</h3><p class="pitch">${n.pitch}</p></header>
      <dl class="nf">${NIGHT_FACTS.map(([k, label]) => `<div><dt>${label}</dt><dd>${esc(n.row[k])}</dd></div>`).join('')}</dl>
      <div class="gc"><p><b>Cost:</b> ${n.cost}</p><p class="catch"><b>Catch:</b> ${n.catch}</p></div>
      <details class="hours"><summary><span class="closed">See this night hour by hour</span><span class="opened">Hide the hour by hour</span></summary>
        ${film}
        <div class="tl">${timeline}</div>
        ${mid}
        ${n.more?.length ? `<div class="mid know"><h4>Good to know</h4><ul>${n.more.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
      </details>
    </div>
  </article>`
}

function restaurant(r) {
  const facts = [['clock', r.times], ['cash', r.menu], ['leaf', r.veg], ['baby', r.baby]].filter(f => f[1]).map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')
  return `<article class="tile eat">${photoStrip(r.photos, { badges: statusChip(r.status, r.statusLabel) })}<div class="body">
      <h3>${esc(r.name)}</h3><p class="op">${esc(r.cuisine)} · ${esc(r.where)}</p>
      <ul class="facts">${facts}</ul>
      ${r.catch ? `<p class="catch"><b>Catch:</b> ${r.catch}</p>` : ''}
      <p class="go">${link(r.url, r.urlLabel || 'See the table times')}</p></div></article>`
}
const eatRow = r => `<tr><td class="k"><b>${esc(r.name)}</b><span class="m">${esc(r.cuisine)} · ${esc(r.where)} · <b>${esc(r.times)}</b>${r.note ? ' · ' + esc(r.note) : ''}</span></td><td>${esc(r.cuisine)}</td><td>${esc(r.where)}</td><td><b>${esc(r.times)}</b></td><td>${esc(r.note || '')}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const eatTable = rows => `<label class="flt"><span>Filter this list</span><input type="search" placeholder="Name, food or area" autocomplete="off"></label><div class="cmp stack tight"><table><thead><tr><th>Restaurant</th><th>Food</th><th>Where</th><th>Times for ten</th><th>That night</th><th></th></tr></thead><tbody>${rows.map(eatRow).join('')}</tbody></table></div>`
const allRow = r => `<tr><td class="k"><b>${esc(r.name)}</b>${r.who ? `<br><span class="read">${esc(r.who)}</span>` : ''}<span class="m">${r.price ? `<b>${esc(r.price)}</b> · ` : ''}${esc(r.where || '')}${r.time ? ' · ' + esc(r.time) : ''}</span></td><td class="k">${statusChip(r.status, r.statusLabel)}</td><td><b class="p">${esc(r.price || '')}</b></td><td>${esc(r.time || '')}</td><td>${esc(r.where || '')}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const vsTable = (heads, rows) => `<div class="vs"><table><thead><tr><th></th>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th>${esc(r.label)}</th>${r.cells.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

function render() {
  const actRows = TOP.actGroups.map(g => {
    const items = ACTS.filter(a => g.cities.includes(a.city))
    return `<div class="grp cards"><h3>${esc(g.title)} <span class="cnt">${items.length}</span></h3>${g.line ? `<p class="grpline">${g.line}</p>` : ''}${lineup(items)}<div class="acts swipe">${items.map(actCard).join('')}</div></div>`
  }).join('')
  const dinnerCols = DINNER.cols.map(c => `<div class="grp cards"><h3>${esc(c.title)} <span class="cnt">${c.items.length}</span></h3>${c.line ? `<p class="grpline">${c.line}</p>` : ''}<div class="tiles swipe">${c.items.map(restaurant).join('')}</div>${c.rows?.length ? fold(esc(c.rowsTitle), eatTable(c.rows)) : ''}</div>`).join('')
  const ways = ROUTES.ways.map(w => `<article class="way">${photoStrip(w.photos, { badges: w.badge ? chip(w.badge.text, w.badge.kind || '', w.badge.ic || '') : '' })}<div class="body"><h3>${esc(w.name)}</h3><div class="price"><b>${esc(w.big)}</b><span>${w.bigSub}</span></div><table class="mini"><tbody>${w.rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</tbody></table>${w.catch ? `<p class="catch"><b>Catch:</b> ${w.catch}</p>` : ''}${w.url ? `<p>${link(w.url, w.urlLabel || 'Open')}</p>` : ''}</div></article>`).join('')
  const allGroups = ALL.groups.map(g => fold(`<span>${esc(g.title)} <span class="cnt">${g.items.length}</span></span>`, `${g.line ? `<p>${g.line}</p>` : ''}<div class="cmp wide stack"><table><thead><tr><th>What</th><th>Tickets</th><th>Price</th><th>When</th><th>Where</th><th></th></tr></thead><tbody>${g.items.map(allRow).join('')}</tbody></table></div>`)).join('')

  $('#app').innerHTML = `${header('nye')}
  <div class="hero"><img src="${esc(TOP.photo.src)}" alt="${esc(TOP.photo.alt)}"><div class="wrap"><p class="eyebrow">${esc(TOP.eyebrow)}</p><h1>${esc(TOP.title)}</h1><p class="frame">${TOP.frame}</p><ul class="hero-points">${TOP.points.map(p => `<li>${p}</li>`).join('')}</ul><p class="stamp">${esc(CHECKED)}</p></div>${TOP.photo.credit ? `<span class="credit">Photo: ${esc(TOP.photo.credit)}</span>` : ''}</div>
  <nav class="pillnav" aria-label="On this page"><div class="wrap"><a href="#playing">Playing</a><a href="#nights">Nights</a><a href="#dinner">Dinner</a><a href="#miami">To Miami</a><a href="#all">Full list</a></div></nav>

  <section class="block" id="playing"><div class="wrap"><h2>${esc(TOP.playingTitle)}</h2><p class="kicker">${TOP.playingLine}</p>${actRows}</div></section>

  <section class="block" id="nights"><div class="wrap"><h2>${esc(TOP.nightsTitle)}</h2><p class="kicker">${TOP.nightsLine}</p>
    <div class="eves">${NIGHTS.map(nightBlock).join('')}</div></div></section>

  <section class="block" id="dinner"><div class="wrap"><h2>${esc(DINNER.title)}</h2><p class="kicker">${DINNER.line}</p>${vsTable(DINNER.cols.map(c => esc(c.name)), DINNER.compare)}<p class="kicker">${DINNER.cardRule}</p>${dinnerCols}</div></section>

  <section class="block" id="miami"><div class="wrap"><h2>${esc(ROUTES.title)}</h2><p class="kicker">${ROUTES.line}</p><p class="swipehint">Swipe sideways to compare →</p><div class="ways swipe">${ways}</div>${ROUTES.notes?.length ? fold(esc(ROUTES.notesTitle), `<ul>${ROUTES.notes.map(x => `<li>${x}</li>`).join('')}</ul>`) : ''}</div></section>

  ${secFold('all', ALL.title, ALL.sub, `<p class="kicker">${ALL.line}</p>${allGroups}`)}

  <section class="block" id="checked"><div class="wrap">
    ${fold('What was checked: ' + esc(COVERAGE.searchedLine), `<ul>${COVERAGE.searched.map(s => `<li>${s}</li>`).join('')}</ul>`)}
    ${fold('What was not checked: ' + esc(COVERAGE.notLine), `<ul>${COVERAGE.not.map(s => `<li>${s}</li>`).join('')}</ul>`)}
  </div></section>
  ${footer('nye', CHECKED)}`

  wirePhotos()
  wireFolds()
  // Typing in a list's filter box hides the rows that do not match.
  document.addEventListener('input', e => {
    const box = e.target.closest('.flt input'); if (!box) return
    const q = box.value.trim().toLowerCase()
    for (const tr of box.closest('label').nextElementSibling.querySelectorAll('tbody tr')) tr.hidden = !!q && !tr.textContent.toLowerCase().includes(q)
  })
  // A link to an act that sits in a sideways row: bring the row into view, then the card.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#act-"]'); if (!a) return
    const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return
    e.preventDefault()
    t.closest('.acts')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => { t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1600) }, 450)
  })
}
render()
