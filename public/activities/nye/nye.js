import { $, $$, esc, icon, chip, LAZY, photoStrip, photoSet, lanes, fold, secFold, wireFolds, wirePhotos, header, footer } from '../ui.js?v=d5'
import { PLAN, BRUNCH, FLL, TOP, ACTS, NIGHTS, DINNER, ROUTES, ALL, COVERAGE, CHECKED } from '../data/nye.js?v=d5'

// The three groups an evening splits into, named the way the family would say them.
const WHO = { all: 'Everyone', home: 'Our parents and the baby', out: 'The five who stay out' }
const STATUS = { sale: ['On sale', 'good'], few: ['Few left', 'warn'], sold: ['Sold out', 'bad'], free: ['Free, no ticket', 'good'], walkin: ['No booking needed', 'good'], ask: ['By phone or email only', ''], unknown: ['Not on sale online', ''], closed: ['Closed that night', 'bad'] }
const statusChip = (s, label) => { const [t, k] = STATUS[s] || STATUS.unknown; return chip(label || t, k, s === 'free' || s === 'walkin' ? 'check' : 'ticket') }
const CITY = { fll: ['Fort Lauderdale', 'fll'], mia: ['Miami', 'mia'] }
const cityChip = c => CITY[c] ? `<span class="city ${CITY[c][1]}">${CITY[c][0]}</span>` : ''
const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>` : ''
const byId = Object.fromEntries(ACTS.map(a => [a.id, a]))
const dollars = p => String(p).replace(/\$(\d+)\.(\d\d)/, (m, d, c) => '$' + Math.round(+(d + '.' + c)))
const miniTable = rows => `<table class="mini"><tbody>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</tbody></table>`
const factList = facts => `<ul class="facts">${facts.filter(f => f && f[1]).map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}</ul>`

// ---------- Watr: the restaurant the day is built around ----------
function watrBlock(w) {
  const opt = o => `<div class="wopt ${esc(o.status || '')}">
      <p class="lbl">${esc(o.label)}</p><p class="when">${esc(o.time)}</p>
      <div class="price"><b>${esc(o.price)}</b><span>${o.priceNote || ''}</span></div>
      <p class="st">${statusChip(o.status, o.statusLabel)}</p>
      ${o.rows?.length ? miniTable(o.rows) : ''}
      ${o.catch ? `<p class="catch"><b>Catch:</b> ${o.catch}</p>` : ''}
      ${o.url ? `<p class="go">${link(o.url, o.urlLabel || 'See the times')}</p>` : ''}</div>`
  return `<section class="block" id="watr"><div class="wrap"><h2>${esc(w.title)}</h2><p class="kicker">${w.line}</p>
    <div class="watr">
      <div class="shots">${photoStrip(w.photos, { badges: cityChip('mia') })}</div>
      <div class="wbody"><h3>${esc(w.name)}</h3><p class="venue">${esc(w.where)}</p>${factList(w.facts)}${w.url ? `<p class="go">${link(w.url, w.urlLabel || 'The restaurant’s page')}</p>` : ''}</div>
    </div>
    <h3 class="sub">${esc(w.optionsTitle)}</h3>
    <div class="wopts">${w.options.map(opt).join('')}</div>
    ${w.veg?.length ? fold(esc(w.vegTitle), `<ul class="cols">${w.veg.map(v => `<li>${v}</li>`).join('')}</ul>`) : ''}
    ${w.said?.length ? fold(esc(w.saidTitle), `<ul>${w.said.map(v => `<li>${v}</li>`).join('')}</ul>`) : ''}
  </div></section>`
}

// ---------- The day, hour by hour: one tab per way of doing it ----------
function dayPanel(d, i) {
  const booked = b => b ? `<a class="bk ${esc(b.status)}" href="${esc(b.url)}" target="_blank" rel="noopener">${icon(b.status === 'ask' ? 'alert' : 'check')}<span>${esc(b.label)} ↗</span></a>` : ''
  const row = m => `<div class="r"><span class="t">${esc(m.t)}</span><span class="txt"><b>${esc(m.title)}</b><span>${m.line}</span>${booked(m.book)}</span></div>`
  return `<div class="daypanel" id="day-${esc(d.id)}" role="tabpanel"${i ? ' hidden' : ''}>
      <h3>${esc(d.title)}</h3><p class="pitch">${d.pitch}</p>
      <dl class="nf">${d.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${lanes(d.lanes)}
      <div class="gc"><p><b>Cost:</b> ${d.cost}</p><p class="catch"><b>Catch:</b> ${d.catch}</p></div>
      <details class="hours"><summary><span class="closed">See it step by step</span><span class="opened">Hide the steps</span></summary>
        <div class="tl"><div class="ph all">${d.steps.map(row).join('')}</div></div>
      </details>
    </div>`
}

// ---------- Ways to reach Watr: one card per way, then every other boat on one line ----------
function wayCard(w) {
  return `<article class="way" id="way-${esc(w.id)}">${photoStrip(w.photos || [], { badges: w.badge ? chip(w.badge.text, w.badge.kind || '', w.badge.ic || '') : '' })}<div class="body">
      <h3>${esc(w.name)}</h3>${w.sub ? `<p class="op">${esc(w.sub)}</p>` : ''}
      <div class="price"><b>${esc(w.big)}</b><span>${w.bigSub || ''}</span></div>
      ${miniTable(w.rows)}
      ${w.catch ? `<p class="catch"><b>Catch:</b> ${w.catch}</p>` : ''}
      ${w.url ? `<p class="go">${link(w.url, w.urlLabel || 'Open')}</p>` : ''}</div></article>`
}
const wayRow = r => `<tr><td class="k"><b>${esc(r.name)}</b>${r.boat ? `<br><span class="read">${esc(r.boat)}</span>` : ''}<span class="m"><b>${esc(r.allin || r.price || '')}</b> · ${esc(r.dock || '')}${r.says ? ' · ' + esc(r.says) : ''}</span></td><td><b class="p">${esc(r.allin || '')}</b><br><span class="read">${esc(r.price || '')}</span></td><td>${esc(r.dock || '')}</td><td>${statusChip(r.status, r.statusLabel)}</td><td>${esc(r.says || '')}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const WAY_HEADS = ['Boat', 'Price for ten with a tip', 'Leaves from', 'Dec 31', 'What the listing says about Miami', '']
// Long lists are drawn only when their fold is first opened, so the page stays light on a phone.
const LATER = []
const wayTable = (rows, heads = WAY_HEADS) => `<label class="flt"><span>Filter this list</span><input type="search" placeholder="Boat, dock or price" autocomplete="off"></label><div class="cmp wide stack"><table data-lazy="${LATER.push(rows) - 1}"><thead><tr>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody></tbody></table></div><p class="read">A “+” after a price means the captain or the fuel is extra and not counted.</p>`
const fillLazy = root => { for (const t of root.querySelectorAll('table[data-lazy]')) { if (t.closest('details') && !t.closest('details').open) continue; t.tBodies[0].innerHTML = LATER[+t.dataset.lazy].map(wayRow).join(''); t.removeAttribute('data-lazy') } }

// ---------- Fort Lauderdale at night: every option, with how far it is from the house ----------
const minsChip = m => m || m === 0 ? `<span class="mins${m <= 20 ? ' near' : m <= 30 ? ' mid' : ' far'}">${icon('car')}${m} min</span>` : ''
const nightAttrs = x => `data-mins="${x.mins ?? ''}" data-baby="${x.baby ? 1 : 0}" data-seated="${x.seated ? 1 : 0}" data-late="${x.late ? 1 : 0}" data-free="${x.status === 'free' || x.status === 'walkin' ? 1 : 0}"`
function nightCard(a) {
  const facts = [['clock', a.hours], ['pin', a.reach], ['id', a.entry], ['baby', a.ages], ['leaf', a.veg]]
  return `<article class="act" id="fl-${esc(a.id)}" ${nightAttrs(a)}>
    ${photoStrip(a.photos || [], { badges: statusChip(a.status, a.statusLabel) + minsChip(a.mins) })}
    <div class="body">
      <p class="kind">${esc(a.kind)}</p>
      <h3>${esc(a.name)}</h3>
      <p class="venue">${esc(a.venue)}</p>
      <div class="price"><b>${esc(a.price)}</b><span>${a.priceNote || ''}</span></div>
      ${a.what ? `<p class="what">${a.what}</p>` : ''}
      ${factList(facts)}
      ${a.catch ? `<p class="catch"><b>Catch:</b> ${a.catch}</p>` : ''}
      ${a.url ? `<p class="go">${link(a.url, a.urlLabel || 'Tickets')}</p>` : ''}
    </div></article>`
}
const nightRow = r => `<tr ${nightAttrs(r)}><td class="k"><b>${esc(r.name)}</b>${r.who ? `<br><span class="read">${esc(r.who)}</span>` : ''}<span class="m">${r.price ? `<b>${esc(r.price)}</b> · ` : ''}${r.mins || r.mins === 0 ? r.mins + ' min · ' : ''}${esc(r.where || '')}${r.time ? ' · ' + esc(r.time) : ''}</span></td><td class="k">${statusChip(r.status, r.statusLabel)}</td><td><b class="p">${esc(r.price || '')}</b></td><td>${r.mins || r.mins === 0 ? `<b>${r.mins} min</b>` : ''}</td><td>${esc(r.time || '')}${r.entry ? `<br><span class="read">${esc(r.entry)}</span>` : ''}</td><td>${esc(r.where || '')}${r.ages ? `<br><span class="read">${esc(r.ages)}</span>` : ''}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const nightTable = rows => `<div class="cmp wide stack"><table><thead><tr><th>What</th><th>Tickets</th><th>Price</th><th>From the house</th><th>When, and the door rule</th><th>Where</th><th></th></tr></thead><tbody>${rows.map(nightRow).join('')}</tbody></table></div>`
const lineupFl = g => `<div class="lineup"><div class="lk">${g.items.map(a => `<a class="lu ${esc(a.status)}" href="#fl-${esc(a.id)}"><b>${esc(a.short || a.name)}</b><span>${esc(dollars(a.price))}${a.mins || a.mins === 0 ? ' · ' + a.mins + ' min' : ''}</span></a>`).join('')}</div></div>`

// ---------- The earlier Miami evenings (kept from the first version of this page) ----------
const lineup = items => `<div class="lineup">${TOP.actKinds.map(([k, label]) => { const xs = items.filter(a => a.group === k); return xs.length ? `<div class="lk"><span class="lbl">${esc(label)}</span>${xs.map(a => `<a class="lu ${esc(a.status)}" href="#act-${esc(a.id)}"><b>${esc(a.short || a.headline)}</b><span>${esc(dollars(a.price))}</span></a>`).join('')}</div>` : '' }).join('')}</div>`
function actCard(a) {
  const facts = [['clock', a.hours], ['pin', a.reach], ['moon', a.home]]
  return `<article class="act" id="act-${esc(a.id)}">
    ${photoStrip(a.photos, { badges: statusChip(a.status, a.statusLabel) })}
    <div class="body">
      <p class="kind">${esc(a.kind)}</p>
      <h3>${esc(a.headline)}</h3>
      <p class="venue">${esc(a.venue)}</p>
      <div class="price"><b>${esc(a.price)}</b><span>${a.priceNote || ''}</span></div>
      ${a.what ? `<p class="what">${a.what}</p>` : ''}
      ${factList(facts)}
      ${a.catch ? `<p class="catch"><b>Catch:</b> ${a.catch}</p>` : ''}
      ${a.url ? `<p class="go">${link(a.url, a.urlLabel || 'Tickets')}</p>` : ''}
    </div></article>`
}
function actPick(id) {
  const a = byId[id]; if (!a) return ''
  const p = a.photos?.[0]
  return `<a class="pick" href="#act-${esc(a.id)}">${p ? `<img ${LAZY} src="${esc(p.src)}" alt="${esc(p.alt)}">` : '<span class="noimg"></span>'}<span><b>${esc(a.headline)}</b><small>${esc(a.venue)}</small><small class="p">${esc(a.price)}</small></span></a>`
}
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
    <div class="cover">${shot(0)}<span class="n">${esc(n.n)}</span>${cityChip(n.city)}</div>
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
  const facts = [['clock', r.times], ['cash', r.menu], ['leaf', r.veg], ['baby', r.baby]]
  return `<article class="tile eat"${r.early === undefined ? '' : ` data-early="${r.early ? 1 : 0}" data-day="${r.day ? 1 : 0}"`}>${photoStrip(r.photos, { badges: statusChip(r.status, r.statusLabel) })}<div class="body">
      <h3>${esc(r.name)}</h3><p class="op">${esc(r.cuisine)} · ${esc(r.where)}</p>
      ${factList(facts)}
      ${r.catch ? `<p class="catch"><b>Catch:</b> ${r.catch}</p>` : ''}
      <p class="go">${link(r.url, r.urlLabel || 'See the table times')}</p></div></article>`
}
const eatRow = r => `<tr><td class="k"><b>${esc(r.name)}</b><span class="m">${esc(r.cuisine)} · ${esc(r.where)} · <b>${esc(r.times)}</b>${r.note ? ' · ' + esc(r.note) : ''}</span></td><td>${esc(r.cuisine)}</td><td>${esc(r.where)}</td><td><b>${esc(r.times)}</b></td><td>${esc(r.note || '')}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const eatTable = rows => `<label class="flt"><span>Filter this list</span><input type="search" placeholder="Name, food or area" autocomplete="off"></label><div class="cmp stack tight"><table><thead><tr><th>Restaurant</th><th>Food</th><th>Where</th><th>Times for ten</th><th>That night</th><th></th></tr></thead><tbody>${rows.map(eatRow).join('')}</tbody></table></div>`
const allRow = r => `<tr><td class="k"><b>${esc(r.name)}</b>${r.who ? `<br><span class="read">${esc(r.who)}</span>` : ''}<span class="m">${r.price ? `<b>${esc(r.price)}</b> · ` : ''}${esc(r.where || '')}${r.time ? ' · ' + esc(r.time) : ''}</span></td><td class="k">${statusChip(r.status, r.statusLabel)}</td><td><b class="p">${esc(r.price || '')}</b></td><td>${esc(r.time || '')}</td><td>${esc(r.where || '')}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const dinnerCol = c => `<div class="grp cards"><h3>${esc(c.title)} <span class="cnt">${c.items.length}</span></h3>${c.line ? `<p class="grpline">${c.line}</p>` : ''}<div class="tiles swipe">${c.items.map(restaurant).join('')}</div>${c.rows?.length ? fold(esc(c.rowsTitle), eatTable(c.rows)) : ''}</div>`

// ---------- Thursday by day: brunch in South Beach, built around the 5:00 pm dinner in Fort Lauderdale ----------
const brunchRow = r => `<tr${r.early === undefined ? '' : ` data-early="${r.early ? 1 : 0}" data-day="${r.day ? 1 : 0}"`}><td class="k"><b>${esc(r.name)}</b><span class="m">${esc(r.cuisine)} · ${esc(r.where)} · <b>${esc(r.times)}</b>${r.note ? ' · ' + esc(r.note) : ''}</span></td><td>${esc(r.cuisine)}</td><td>${esc(r.where)}</td><td><b>${esc(r.times)}</b></td><td>${esc(r.note || '')}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const brunchTable = rows => `<div class="cmp stack tight"><table><thead><tr><th>Restaurant</th><th>Food</th><th>Where</th><th>Ten at</th><th>Vegetarian dishes named</th><th></th></tr></thead><tbody>${rows.map(brunchRow).join('')}</tbody></table></div>`
function brunchBlock(B) {
  const group = g => `<div class="grp cards" id="tables-${esc(g.id)}"><h3>${esc(g.title)} <span class="cnt">${g.items.length + g.rows.length}</span></h3><p class="grpline">${g.line}</p>${g.items.length ? `<div class="tiles swipe">${g.items.map(restaurant).join('')}</div>` : ''}${g.rows.length ? fold(esc(g.rowsTitle), brunchTable(g.rows)) : ''}</div>`
  const step = s => `<div class="r"><span class="t">${esc(s[0])}</span><span class="txt"><b>${esc(s[1])}</b><span>${s[2]}</span></span></div>`
  const train = t => `<tr class="${esc(t[4])}"><td><b>${esc(t[1])}</b></td><td>${esc(t[2])}</td><td>${esc(t[3])}</td></tr>`
  const trainSet = (dir, cap) => `<p class="traincap">${esc(cap)}</p><div class="cmp tight"><table class="traintbl"><tbody>${B.trains.filter(t => t[0] === dir).map(train).join('')}</tbody></table></div>`
  const nearCard = x => `<article class="tile eat near">${photoStrip(x.photos || [])}<div class="body"><h3>${esc(x.name)}</h3><p class="op">${esc(x.where)}</p>${factList(x.facts || [])}${x.url ? `<p class="go">${link(x.url, x.urlLabel || 'Open')}</p>` : ''}</div></article>`
  return `<section class="block" id="brunch"><div class="wrap"><h2>${esc(B.title)}</h2><p class="kicker">${B.line}</p>
    ${lanes(B.lane)}
    <div class="brunchday">
      <div class="tl"><div class="ph all">${B.steps.map(step).join('')}</div></div>
      <div class="trains"><h3 class="sub nohint">${esc(B.trainsTitle)}</h3>${trainSet('To Miami', 'To Miami, 38 minutes')}${trainSet('Back', 'Back to Fort Lauderdale, 33 minutes')}<p class="read"><b>Highlighted:</b> the last train back that makes a 5:00 dinner. ${B.trainsLine} ${link(B.trainsUrl, 'Brightline')}</p></div>
    </div>
    <ul class="daynotes">${B.notes.map(x => `<li>${x}</li>`).join('')}</ul>
  </div></section>
  ${B.near.length ? `<section class="block" id="near"><div class="wrap"><h2>${esc(B.nearTitle)}</h2><p class="kicker">${B.nearLine}</p><div class="tiles swipe">${B.near.map(nearCard).join('')}</div>${B.nearMore?.length ? `<h3 class="sub nohint">Also read</h3><ul class="plainlist tight">${B.nearMore.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div></section>` : ''}
  <section class="block" id="tables"><div class="wrap"><h2>${esc(B.tablesTitle)}</h2><p class="kicker">${B.tablesLine}</p>
    <div class="filters" role="group" aria-label="Filter the brunch tables">${B.filters.map(([id, label], i) => `<button type="button" data-f="${esc(id)}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('')}</div>
    ${B.groups.map(group).join('')}
    <p class="read vegnote">${B.vegNote}</p>
    <div class="grp cards" id="tables-watr"><h3>${esc(B.watrTitle)}</h3><div class="tiles one">${restaurant(B.watr)}</div></div>
    ${B.elsewhere.length ? fold(`<span>${esc(B.elsewhereTitle)}</span>`, `<p>${B.elsewhereLine}</p>${brunchTable(B.elsewhere)}`) : ''}
  </div></section>`
}

function render() {
  const P = PLAN
  // --- the day ---
  const tabs = P.dayPlans.map((d, i) => `<button type="button" role="tab" data-day="${esc(d.id)}" aria-selected="${i === 0}"><b>${esc(d.tab)}</b><span>${esc(d.tabSub)}</span></button>`).join('')
  // --- ways to Watr ---
  const ways = P.ways.groups.map(g => {
    const tables = (g.tables || []).filter(t => t.rows.length)
    const n = g.items.length + tables.reduce((s, t) => s + t.rows.length, 0)
    const inner = `${g.line ? `<p class="grpline">${g.line}</p>` : ''}${g.items.length ? `<div class="ways swipe">${g.items.map(wayCard).join('')}</div>` : ''}${tables.map(t => fold(esc(t.title), wayTable(t.rows, t.heads))).join('')}`
    return g.fold
      ? `<details class="fold grpfold" id="ways-${esc(g.id)}"><summary><span>${esc(g.title)} <span class="cnt">${n} ${esc(g.unit || 'boats')}</span></span></summary><div class="in"><div class="grp cards">${inner}</div></div></details>`
      : `<div class="grp cards" id="ways-${esc(g.id)}"><h3>${esc(g.title)} <span class="cnt">${n} ${esc(g.unit || 'boats')}</span></h3>${inner}</div>`
  }).join('')
  // --- Fort Lauderdale night ---
  const rowsOf = g => g.tables.reduce((n, t) => n + t.rows.length, 0)
  const nItems = FLL.groups.reduce((n, g) => n + g.items.length + rowsOf(g), 0)
  const flFilters = FLL.filters.map(([id, label], i) => `<button type="button" data-f="${esc(id)}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('')
  const flGroups = FLL.groups.map(g => {
    const n = g.items.length + rowsOf(g)
    const inner = `${g.line ? `<p class="grpline">${g.line}</p>` : ''}${g.items.length ? lineupFl(g) + `<div class="acts swipe">${g.items.map(nightCard).join('')}</div>` : ''}${g.tables.filter(t => t.rows.length).map(t => fold(`<span>${esc(t.title)} <span class="cnt rowcnt">${t.rows.length}</span></span>`, nightTable(t.rows))).join('')}`
    return g.fold
      ? `<details class="fold grpfold" id="night-${esc(g.id)}"><summary><span>${esc(g.title)} <span class="cnt"><span class="grpcnt">${n}</span> options</span></span></summary><div class="in"><div class="grp cards">${inner}</div></div></details>`
      : `<div class="grp cards" id="night-${esc(g.id)}"><h3>${esc(g.title)} <span class="cnt"><span class="grpcnt">${n}</span> options</span></h3>${inner}</div>`
  }).join('')
  const flNights = NIGHTS.filter(n => n.city === 'fll')
  const flDinner = DINNER.cols.find(c => c.id === 'fll')
  // --- Miami at night ---
  const miaActs = ACTS.filter(a => a.city === 'mia')
  const miaNights = NIGHTS.filter(n => n.city === 'mia')
  const miaDinner = DINNER.cols.find(c => c.id === 'mia')
  const miaRoutes = ROUTES.ways.map(w => `<article class="way">${photoStrip(w.photos, { badges: w.badge ? chip(w.badge.text, w.badge.kind || '', w.badge.ic || '') : '' })}<div class="body"><h3>${esc(w.name)}</h3><div class="price"><b>${esc(w.big)}</b><span>${w.bigSub}</span></div>${miniTable(w.rows)}${w.catch ? `<p class="catch"><b>Catch:</b> ${w.catch}</p>` : ''}${w.url ? `<p>${link(w.url, w.urlLabel || 'Open')}</p>` : ''}</div></article>`).join('')
  const allGroups = ALL.groups.map(g => fold(`<span>${esc(g.title)} <span class="cnt">${g.items.length}</span></span>`, `${g.line ? `<p>${g.line}</p>` : ''}<div class="cmp wide stack"><table><thead><tr><th>What</th><th>Tickets</th><th>Price</th><th>When</th><th>Where</th><th></th></tr></thead><tbody>${g.items.map(allRow).join('')}</tbody></table></div>`)).join('')

  $('#app').innerHTML = `${header('nye')}
  <div class="hero"><img src="${esc(P.photo.src)}" alt="${esc(P.photo.alt)}"><div class="wrap"><p class="eyebrow">${esc(P.eyebrow)}</p><h1>${esc(P.title)}</h1><p class="frame">${P.frame}</p><ul class="hero-points">${P.points.map(p => `<li>${p}</li>`).join('')}</ul>${P.tonightLink ? `<p class="herolink"><a class="btn" href="${esc(P.tonightLink.href)}">${esc(P.tonightLink.label)} →</a></p>` : ''}<p class="stamp">${esc(CHECKED)}</p></div>${P.photo.credit ? `<span class="credit">Photo: ${esc(P.photo.credit)}</span>` : ''}</div>
  <nav class="pillnav" aria-label="On this page"><div class="wrap"><a href="#brunch">The day</a>${BRUNCH.near.length ? '<a href="#near">Nearby</a>' : ''}<a href="#tables">Brunch tables</a><a href="#night">Fort Lauderdale night</a><a href="#earlier">Earlier plans</a><a href="#miami">Miami night</a></div></nav>

  <p class="partbar mia"><span class="wrap"><b>Part 1 · Miami, for brunch</b> the morning train, a table for ten in South Beach, and the 2:45 train back</span></p>
  ${brunchBlock(BRUNCH)}

  <p class="partbar fll"><span class="wrap"><b>Part 2 · Fort Lauderdale, after dinner</b> fireworks, shows for our parents, and the party</span></p>
  <section class="block" id="night"><div class="wrap"><h2>${esc(FLL.title)}</h2><p class="kicker">${FLL.line}</p>
    ${FLL.after?.length ? `<ul class="waynotes open">${FLL.after.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${FLL.baby?.length ? `<h3 class="sub nohint">${esc(FLL.babyTitle)}</h3><ul class="plainlist tight">${FLL.baby.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${FLL.clock ? `<h3 class="sub nohint">${esc(FLL.clockTitle)}</h3><p class="grpline" style="margin:2px 0 0">${FLL.clockLine}</p>${lanes(FLL.clock)}` : ''}
    ${FLL.said?.length ? fold(esc(FLL.saidTitle), `<ul class="waynotes">${FLL.said.map(x => `<li>${x}</li>`).join('')}</ul>`) : ''}
    ${flDinner ? fold(`<span>${esc(FLL.dinnerTitle)} <span class="cnt">${flDinner.items.length + flDinner.rows.length} tables</span></span>`, `<p>${FLL.dinnerLine}</p><div class="tiles swipe">${flDinner.items.map(restaurant).join('')}</div>${eatTable(flDinner.rows)}`) : ''}
    <div class="filters" role="group" aria-label="Filter the Fort Lauderdale options">${flFilters}<span class="count" id="flcount"></span></div>
    ${flGroups}
    ${flNights.length ? fold(`<span>${esc(FLL.nightsTitle)} <span class="cnt">${flNights.length} evenings</span></span>`, `<p>${FLL.nightsLine}</p><div class="eves">${flNights.map(nightBlock).join('')}</div>`) : ''}
  </div></section>

  <p class="partbar mia"><span class="wrap"><b>Kept from Monday</b> the plans this one replaced</span></p>
  ${secFold('earlier', P.earlierTitle, P.earlierSub, `
  ${watrBlock(P.watr)}

  <section class="block" id="day"><div class="wrap"><h2>${esc(P.daysTitle)}</h2><p class="kicker">${P.daysLine}</p>
    ${P.dayNotes?.length ? `<ul class="daynotes">${P.dayNotes.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    <div class="tabs" role="tablist" aria-label="Ways to do the day">${tabs}</div>
    ${P.dayPlans.map(dayPanel).join('')}
    <p class="skip"><a class="btn ghost" href="#night">Go to the Fort Lauderdale night →</a></p>
  </div></section>

  <section class="block" id="ways"><div class="wrap"><h2>${esc(P.ways.title)}</h2><p class="kicker">${P.ways.line}</p>
    ${P.ways.compare ? `<div class="vs${P.ways.compare.heads.length > 3 ? ' many' : ''}"><table><thead><tr><th></th>${P.ways.compare.heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${P.ways.compare.rows.map(r => `<tr><th>${esc(r.label)}</th>${r.cells.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    ${P.ways.compare && P.ways.compare.heads.length > 3 ? `<div class="vsstack">${P.ways.compare.heads.map((h, i) => `<div class="vscard"><h4>${h}</h4><dl>${P.ways.compare.rows.map(r => `<dt>${esc(r.label)}</dt><dd>${r.cells[i]}</dd>`).join('')}</dl></div>`).join('')}</div>` : ''}
    ${P.ways.callouts?.length ? `<ul class="waynotes open">${P.ways.callouts.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${P.ways.notes?.length ? fold(esc(P.ways.notesTitle), `<ul class="waynotes">${P.ways.notes.map(x => `<li>${x}</li>`).join('')}</ul>`) : ''}
    ${P.ways.said?.length ? fold(esc(P.ways.saidTitle), `<ul class="waynotes">${P.ways.said.map(x => `<li>${x}</li>`).join('')}</ul>`) : ''}
    ${ways}
    ${P.ways.trains ? fold(esc(P.ways.trains.title), `<ul class="waynotes">${P.ways.trains.lines.map(x => `<li>${x}</li>`).join('')}</ul>`) : ''}
  </div></section>
  `)}

  <p class="partbar mia"><span class="wrap"><b>Part 3 · Miami at night</b> kept from Sunday, in case the night stays there</span></p>
  ${secFold('miami', TOP.miamiTitle, TOP.miamiSub, `<p class="kicker">${TOP.miamiLine}</p>
    <div class="grp cards"><h3>${esc(TOP.playingTitle)} <span class="cnt">${miaActs.length}</span></h3><p class="grpline">${TOP.playingLine}</p>${lineup(miaActs)}<div class="acts swipe">${miaActs.map(actCard).join('')}</div></div>
    <div class="grp cards"><h3>${esc(TOP.nightsTitle)} <span class="cnt">${miaNights.length}</span></h3><p class="grpline">${TOP.nightsLine}</p><div class="eves">${miaNights.map(nightBlock).join('')}</div></div>
    ${miaDinner ? dinnerCol(miaDinner) : ''}
    <p class="grpline">How to get there and back: see <a href="#ways">Every way to get ten of us to Watr</a> under Earlier plans. For a midnight in Miami, a 1:00 am train home was on sale when read on Sunday.</p>
    <div class="grp cards"><h3>${esc(ALL.title)} <span class="cnt">${ALL.groups.reduce((n, g) => n + g.items.length, 0)}</span></h3><p class="grpline">${ALL.line}</p>${allGroups}</div>`)}

  <section class="block" id="checked"><div class="wrap">
    ${fold('What was checked: ' + esc(COVERAGE.searchedLine), `<ul>${COVERAGE.searched.map(s => `<li>${s}</li>`).join('')}</ul>`)}
    ${fold('What was not checked: ' + esc(COVERAGE.notLine), `<ul>${COVERAGE.not.map(s => `<li>${s}</li>`).join('')}</ul>`)}
  </div></section>
  ${footer('nye', CHECKED)}`

  wirePhotos()
  wireFolds()
  wireTabs()
  wireBrunchFilters()
  wireNightFilters(nItems)
  document.addEventListener('toggle', e => { if (e.target.open) fillLazy(e.target) }, true)
  // Typing in a list's filter box hides the rows that do not match.
  document.addEventListener('input', e => {
    const box = e.target.closest('.flt input'); if (!box) return
    const q = box.value.trim().toLowerCase()
    for (const tr of box.closest('label').nextElementSibling.querySelectorAll('tbody tr')) tr.hidden = !!q && !tr.textContent.toLowerCase().includes(q)
  })
  // A link to a card that sits in a sideways row: bring the row into view, then the card.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#act-"], a[href^="#fl-"], a[href^="#way-"]'); if (!a) return
    const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return
    e.preventDefault()
    const sec = t.closest('details.fold.sec'); if (sec) sec.open = true
    const grp = t.closest('details.grpfold'); if (grp) grp.open = true
    if (t.hidden) $('#night .filters button[data-f="all"]')?.click()
    ;(t.closest('.acts') || t.closest('.ways') || t).scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => { t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1600) }, 450)
  })
}

// Brunch tables: show only the places with a table before noon, or only those that also post a breakfast or brunch menu.
function wireBrunchFilters() {
  const bar = $('#tables .filters'); if (!bar) return
  const apply = f => {
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)))
    for (const el of $$('#tables [data-early]')) el.hidden = (f !== 'all' && el.dataset.early !== '1') || (f === 'brunch' && el.dataset.day !== '1')
    for (const g of $$('#tables .grp[id^="tables-"]')) {
      if (g.id === 'tables-watr') continue
      const cards = [...g.querySelectorAll('.tile[data-early]')].filter(x => !x.hidden).length
      const fold = g.querySelector('details.fold')
      const rows = fold ? [...fold.querySelectorAll('tr[data-early]')].filter(x => !x.hidden).length : 0
      if (fold) fold.hidden = !rows
      const strip = g.querySelector('.tiles'); if (strip) strip.hidden = !cards
      g.hidden = !(cards + rows)
      const c = g.querySelector('h3 .cnt'); if (c) c.textContent = cards + rows
    }
    for (const d of $$('#tables .wrap > details.fold')) d.hidden = ![...d.querySelectorAll('tr[data-early]')].some(x => !x.hidden)
  }
  bar.addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (b) apply(b.dataset.f) })
}

function wireTabs() {
  const tabs = $$('#day .tabs button')
  const show = id => {
    tabs.forEach(b => b.setAttribute('aria-selected', String(b.dataset.day === id)))
    $$('#day .daypanel').forEach(p => { p.hidden = p.id !== 'day-' + id })
  }
  $('#day .tabs')?.addEventListener('click', e => { const b = e.target.closest('button[data-day]'); if (b) show(b.dataset.day) })
  // A link such as #day-boat opens that tab.
  const fromHash = () => { const m = location.hash.match(/^#day-(.+)$/); if (m && $('#day-' + m[1])) { show(m[1]); $('#day').scrollIntoView() } }
  window.addEventListener('hashchange', fromHash); fromHash()
}

function wireNightFilters(total) {
  const bar = $('#night .filters'); if (!bar) return
  const items = [...$$('#night .grp .act'), ...$$('#night .grp tbody tr[data-mins]')]
  const apply = f => {
    let n = 0
    items.forEach(el => {
      const d = el.dataset, m = d.mins === '' ? null : +d.mins
      const ok = f === 'all' || (f === 'baby' && d.baby === '1') || (f === 'seated' && d.seated === '1') || (f === 'late' && d.late === '1') || (f === 'free' && d.free === '1') || (/^\d+$/.test(f) && m !== null && m <= +f)
      el.hidden = !ok; if (ok) n++
    })
    $$('#night .grp').forEach(g => {
      const cards = $$('.act:not([hidden])', g).length
      let rows = 0
      const sw = $('.acts', g); if (sw) sw.hidden = !cards
      const lu = $('.lineup', g); if (lu) lu.hidden = f !== 'all'
      $$('details.fold', g).forEach(fd => { const k = $$('tbody tr[data-mins]:not([hidden])', fd).length; rows += k; fd.hidden = !k; const c = $('.rowcnt', fd); if (c) c.textContent = String(k) })
      g.hidden = !cards && !rows
      const wrap = g.closest('details.grpfold') || g
      wrap.hidden = g.hidden
      const c = $('.grpcnt', wrap); if (c) c.textContent = String(cards + rows)
    })
    $$('button', bar).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)))
    $('#flcount').textContent = f === 'all' ? `${total} options` : `${n} of ${total} match`
  }
  bar.addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (b) apply(b.dataset.f) })
  apply('all')
}
render()
