import { $, $$, esc, icon, chip, hero, photoStrip, photoButton, lanes, cardGroups, fold, sourceList, wirePhotos, header, footer } from '../ui.js?v=a2'
import { HERO, PLANS, EVENTS, ROWS, MIAMI_DAY, HOME_WAYS, TABLES, COVERAGE, CHECKED } from '../data/nye.js?v=a2'

const WHO = { all: 'Everyone', home: 'Parents + baby', five: 'The five' }
const STATUS = { sale: ['On sale', 'good'], few: ['Few left', 'warn'], sold: ['Sold out', 'bad'], free: ['Free, no ticket', 'good'], walkin: ['Walk in', 'good'], unknown: ['Not shown online', ''], closed: ['Closed that night', 'bad'] }
const statusChip = (s, label) => { const [t, k] = STATUS[s] || STATUS.unknown; return chip(label || t, k, s === 'free' || s === 'walkin' ? 'check' : 'ticket') }
const attrs = e => `data-kind="${esc(e.kind)}" data-where="${esc(e.where)}" data-early="${e.early ? 1 : 0}" data-late="${e.late ? 1 : 0}" data-free="${e.free ? 1 : 0}"`

function planBlock(p) {
  const kpis = p.kpis.map(k => `<div class="kpi"><span>${esc(k.label)}</span><b>${k.value}</b>${k.sub ? `<small>${k.sub}</small>` : ''}</div>`).join('')
  const steps = p.steps.map(s => `<div class="step ${s.cls || ''}"><div class="t">${esc(s.t)}${s.t2 ? `<small>${esc(s.t2)}</small>` : ''}</div><div class="c">
      <span class="who2 ${esc(s.who)}">${WHO[s.who]}</span>
      <div class="${s.photo ? 'row' : ''}">${s.photo ? photoButton(s.photo) : ''}<div><h4>${s.title}</h4><p>${s.line}</p>${s.chips?.length ? `<div class="chips">${s.chips.map(c => c.status ? statusChip(c.status, c.text) : chip(c.text, c.kind || '', c.ic || '')).join('')}</div>` : ''}${s.link ? `<p style="margin-top:6px"><a href="${esc(s.link.url)}" target="_blank" rel="noopener">${esc(s.link.label)} ↗</a></p>` : ''}</div></div>
    </div></div>`).join('')
  return `<article class="plan" id="plan-${esc(p.id)}">
    <div class="plan-head"><img loading="lazy" src="${esc(p.photo.src)}" alt="${esc(p.photo.alt)}"><div class="in"><span class="letter">${esc(p.letter)}</span><h3>${esc(p.title)}</h3><p>${p.line}</p></div></div>
    <div class="plan-body">
      <div class="kpis">${kpis}</div>
      ${lanes(p.lanes)}
      ${p.note ? `<div class="note ${p.note.kind || ''}">${p.note.html}</div>` : ''}
      <div class="steps">${steps}</div>
      ${p.sources?.length ? `<details class="more"><summary>Sources and read times</summary>${sourceList(p.sources)}</details>` : ''}
    </div>
  </article>`
}

function eventCard(e) {
  const badges = [statusChip(e.status, e.statusLabel), e.baby ? chip('Baby allowed early', 'good', 'baby') : ''].join('')
  const facts = [['clock', e.time], ['pin', e.place], e.age ? ['id', e.age] : null, e.veg ? ['leaf', e.veg] : null, e.home ? ['moon', e.home] : null, e.access ? ['wheel', e.access] : null]
    .filter(f => f && f[1]).map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')
  return `<article class="card" id="ev-${esc(e.id)}" ${attrs(e)}>
    ${photoStrip(e.photos, { badges })}
    <div class="body">
      <div><h3>${esc(e.name)}</h3><p class="op">${esc(e.kindLabel || '')}</p></div>
      <div class="price"><b>${esc(e.price)}</b><span>${e.priceNote || ''}</span></div>
      <ul class="facts"><li>${icon('clock')}<span>${e.time || ''}</span></li><li>${icon('pin')}<span>${e.place || ''}</span></li></ul>
      <div class="gc">${e.good ? `<p><b>Good:</b> ${e.good}</p>` : ''}${e.catch ? `<p class="catch"><b>Catch:</b> ${e.catch}</p>` : ''}</div>
      <div class="cta">${e.book ? `<a class="btn" href="${esc(e.book)}" target="_blank" rel="noopener">${esc(e.bookLabel || 'Open the page')} ↗</a>` : ''}<span class="read">${esc(e.read || '')}</span></div>
      <details class="more facts-fold"><summary>Ages, vegetarian food, getting home</summary><ul class="facts">${facts}</ul>${e.sources?.length ? sourceList(e.sources) : ''}</details>
    </div></article>`
}
const miniRow = r => `<tr ${attrs(r)}><td class="k"><b>${esc(r.name)}</b><br><span class="read">${esc(r.kindLabel || '')}</span><span class="m">${r.price && r.price !== 'not shown' ? `<b>${esc(r.price)}</b> · ` : ''}${esc(r.place || '')}</span></td><td class="k">${statusChip(r.status, r.statusLabel)}</td><td><b class="p">${esc(r.price || '')}</b><br><span class="read">${esc(r.priceNote || '')}</span></td><td>${esc(r.time || '')}</td><td>${esc(r.place || '')}${r.veg ? `<br><span class="read">Vegetarian: ${esc(r.veg)}</span>` : ''}</td><td class="k">${r.book ? `<a href="${esc(r.book)}" target="_blank" rel="noopener">Open ↗</a>` : ''}</td></tr>`

function render() {
  const answers = PLANS.map(p => `<a class="answer" href="#plan-${esc(p.id)}">
      <div class="ph"><img src="${esc(p.photo.src)}" alt="${esc(p.photo.alt)}"><span class="tag">Plan ${esc(p.letter)} · ${esc(p.tag)}</span></div>
      <div class="body"><h3>${esc(p.short)}</h3><div class="big">${esc(p.big)}<small>${p.small}</small></div><p>${p.card}</p><span class="go">See the night, hour by hour →</span></div></a>`).join('')
  const filters = [['all', 'Everything'], ['early', 'Early, with parents + baby'], ['late', 'Midnight for the five'], ['free', 'Free'], ['fll', 'Fort Lauderdale'], ['mia', 'Miami'], ['dinner', 'Dinner'], ['party', 'Party'], ['cruise', 'On the water'], ['public', 'Public countdown'], ['show', 'Show'], ['family', 'For kids']]
    .map(([id, label], i) => `<button type="button" data-f="${id}" aria-pressed="${i === 0}">${label}</button>`).join('')
  const withPhoto = EVENTS.filter(e => e.photos?.length), noPhoto = EVENTS.filter(e => !e.photos?.length)
  const walk = e => e.where === 'fll' && /\bmin walk\b/.test(e.place || '')
  const groups = [
    { title: 'A walk from the house', items: withPhoto.filter(walk) },
    { title: 'Fort Lauderdale, a short ride', items: withPhoto.filter(e => e.where === 'fll' && !walk(e)) },
    { title: 'Miami and Miami Beach', items: withPhoto.filter(e => e.where === 'mia') },
  ]
  const day = MIAMI_DAY.items.map(a => `<div class="tile">${photoStrip(a.photos, { badges: statusChip(a.status, a.status === 'closed' ? 'Closed Dec 31' : '') })}<div class="body"><h3>${esc(a.name)}</h3><p>${a.line}</p><ul class="facts">${a.facts.map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}</ul>${a.url ? `<p><a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.urlLabel || 'Open')} ↗</a></p>` : ''}</div></div>`).join('')
  const ways = HOME_WAYS.rows.map(r => `<tr><td><b>${esc(r.from)}</b><br><span class="read">${esc(r.sub || '')}</span></td>${r.cells.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')
  const near = TABLES.rows.filter(r => r.mi <= TABLES.near), far = TABLES.rows.filter(r => r.mi > TABLES.near)
  const tRow = r => `<tr><td class="k"><b>${esc(r.name)}</b><span class="m">${r.mi.toFixed(1)} mi · ${esc(r.cuisine)} · ${esc(r.area)} · <b>${esc(r.times)}</b>${r.special ? ' · ' + esc(r.special) : ''}</span></td><td>${r.mi.toFixed(1)} mi</td><td>${esc(r.cuisine)}<br><span class="read">${esc(r.area)}</span></td><td><b>${esc(r.times)}</b></td><td>${esc(r.special || '')}</td><td class="k"><a href="${esc(r.url)}" target="_blank" rel="noopener">Open ↗</a></td></tr>`
  const tTable = rows => `<div class="cmp stack tight"><table><thead><tr><th>Restaurant</th><th>From the house</th><th>Cuisine and area</th><th>Times for ten</th><th>Dec 31 note</th><th></th></tr></thead><tbody>${rows.map(tRow).join('')}</tbody></table></div>`
  const table = (id, title, n, rows) => `<div class="grp" id="${id}"><h3>${title} <span class="cnt">${n}</span></h3><div class="cmp wide stack"><table><thead><tr><th>What</th><th>Status</th><th>Price</th><th>When</th><th>Where</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>`

  $('#app').innerHTML = `${header('nye')}
  ${hero(HERO, CHECKED)}
  <div class="wrap"><div class="answers four">${answers}</div></div>
  <nav class="pillnav" aria-label="On this page"><div class="wrap">${PLANS.map(p => `<a href="#plan-${esc(p.id)}">${esc(p.letter)} · ${esc(p.short)}</a>`).join('')}<a href="#home">Getting home</a><a href="#miami">Miami by day</a><a href="#events">All ${EVENTS.length + ROWS.length} options</a><a href="#tables">Dinner for ten</a><a href="#checked">What was checked</a></div></nav>

  <section class="block" id="plans"><div class="wrap"><h2>${esc(HERO.plansTitle)}</h2><p class="kicker">${HERO.plansLine}</p>${PLANS.map(planBlock).join('')}</div></section>

  <section class="block" id="home"><div class="wrap"><h2>${esc(HOME_WAYS.title)}</h2><p class="kicker">${HOME_WAYS.line}</p>
    <div class="cmp"><table><thead><tr><th>Coming from</th>${HOME_WAYS.heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${ways}</tbody></table></div>
    ${HOME_WAYS.notes?.length ? `<div class="rules">${HOME_WAYS.notes.map(n => `<div class="rule"><p style="margin-top:0;color:var(--ink)">${n}</p></div>`).join('')}</div>` : ''}</div></section>

  <section class="block" id="miami"><div class="wrap"><h2>${esc(MIAMI_DAY.title)}</h2><p class="kicker">${MIAMI_DAY.line}</p><p class="swipehint">Swipe sideways for all ${MIAMI_DAY.items.length} →</p><div class="tiles swipe">${day}</div></div></section>

  <section class="block" id="events"><div class="wrap"><h2>Every option found, ${EVENTS.length + ROWS.length} in all</h2><p class="kicker">${HERO.eventsLine}</p>
    <div class="filters" role="group" aria-label="Filter events">${filters}<span class="count" id="count"></span></div>
    <div id="grid">${cardGroups(groups, eventCard)}</div>
    ${table('nophoto', 'More that fit the night, listed without a photo', noPhoto.length, noPhoto.map(miniRow).join(''))}
    ${table('rows', 'Farther away, sold out, or not a clear fit', ROWS.length, ROWS.map(miniRow).join(''))}
  </div></section>

  <section class="block" id="tables"><div class="wrap"><h2>${esc(TABLES.title)}</h2><p class="kicker">${TABLES.line}</p>
    <div class="grp"><h3>Within ${TABLES.near} miles of the house <span class="cnt">${near.length}</span></h3>${tTable(near)}</div>
    ${far.length ? `<details class="fold" style="margin-top:16px"><summary>${far.length} more, ${far[0].mi.toFixed(1)} to ${far[far.length - 1].mi.toFixed(1)} miles from the house</summary><div class="in">${tTable(far)}</div></details>` : ''}
  </div></section>

  <section class="block" id="checked"><div class="wrap"><h2>What was checked</h2>
    ${fold('Searched: ' + esc(COVERAGE.searchedLine), `<ul>${COVERAGE.searched.map(s => `<li>${s}</li>`).join('')}</ul>`)}
    ${fold('Not covered: ' + esc(COVERAGE.notLine), `<ul>${COVERAGE.not.map(s => `<li>${s}</li>`).join('')}</ul>`)}
  </div></section>
  ${footer('nye', CHECKED)}`

  wirePhotos()
  const items = [...$$('#grid .card'), ...$$('#nophoto tbody tr'), ...$$('#rows tbody tr')]
  const apply = f => {
    let n = 0
    items.forEach(c => {
      const d = c.dataset
      const ok = f === 'all' || d.kind === f || d.where === f || (f === 'early' && d.early === '1') || (f === 'late' && d.late === '1') || (f === 'free' && d.free === '1')
      c.hidden = !ok; if (ok) n++
    })
    $$('#events .grp').forEach(g => { g.hidden = !$$('.card:not([hidden]), tbody tr:not([hidden])', g).length })
    $$('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)))
    $('#count').textContent = `${n} of ${items.length} shown`
  }
  $('.filters').addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (b) apply(b.dataset.f) })
  apply('all')
}
render()
