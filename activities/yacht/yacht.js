import { $, $$, esc, icon, chip, hero, dayStrip, photoStrip, mosaic, cardGroups, fold, secFold, wireFolds, sourceList, wirePhotos, header, footer } from '../ui.js?v=c1'
import { HERO, WAYS, BOATS, ROWS, SIGHTS, LOOPS, DOCK, HOME, RULES, DINE, VILLAGE, COVERAGE, CHECKED } from '../data/yacht.js?v=c1'

const KIND = {
  captain: { label: 'Captain drives', chip: 'teal', ic: 'helm' },
  self: { label: 'You drive', chip: 'dark', ic: 'helm' },
  tickets: { label: 'Buy tickets', chip: '', ic: 'ticket' },
}
const attrs = b => `data-kind="${esc(b.kind)}" data-bahia="${b.bahia ? 1 : 0}" data-wheel="${b.wheel ? 1 : 0}" data-ten="${b.ten ? 1 : 0}"`

function boatCard(b) {
  const k = KIND[b.kind]
  const badges = [chip(k.label, k.chip, k.ic), b.bahia ? chip('From Bahia Mar', 'good', 'walk') : '', b.wheel && b.kind === 'captain' ? chip('Captain optional', 'warn', 'helm') : ''].join('')
  const facts = [['helm', b.drive], ['people', b.guests], ['pin', b.dock], ['clock', b.time], b.onboard ? ['drink', b.onboard] : null, b.access ? ['wheel', b.access] : null]
    .filter(f => f && f[1]).map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')
  return `<article class="card" id="boat-${esc(b.id)}" ${attrs(b)}>
    ${photoStrip(b.photos, { badges })}
    <div class="body">
      <div><h3>${esc(b.name)}</h3><p class="op">${esc(b.operator)}${b.boat ? ' · ' + esc(b.boat) : ''}</p></div>
      <div class="price"><b>${esc(b.price)}</b><span>${b.priceNote || ''}</span></div>
      ${dayStrip(b.days, b.daysNote)}
      <div class="gc">${b.good ? `<p><b>Good:</b> ${b.good}</p>` : ''}${b.catch ? `<p class="catch"><b>Catch:</b> ${b.catch}</p>` : ''}</div>
      <div class="cta">${b.book ? `<a class="btn" href="${esc(b.book)}" target="_blank" rel="noopener">${esc(b.bookLabel || 'Open the booking page')} ↗</a>` : ''}${b.phone ? `<a class="btn ghost" href="tel:${esc(b.phone.replace(/[^0-9+]/g, ''))}">${esc(b.phone)}</a>` : ''}<span class="read">${esc(b.read || '')}</span></div>
      <details class="more facts-fold"><summary>Who drives, where it leaves, what is on board</summary><ul class="facts">${facts}</ul>${b.more?.length ? `<ul>${b.more.map(m => `<li>${m}</li>`).join('')}</ul>` : ''}${b.sources?.length ? sourceList(b.sources) : ''}</details>
    </div>
  </article>`
}

function render() {
  const ways = WAYS.map(w => `<a class="answer" href="#boats" data-filter="${esc(w.filter)}">
      <div class="ph"><img src="${esc(w.photo.src)}" alt="${esc(w.photo.alt)}"><span class="tag">${esc(w.tag)}</span></div>
      <div class="body"><h3>${esc(w.title)}</h3><div class="big">${esc(w.big)}<small>${w.small}</small></div><p>${w.line}</p><span class="go">${esc(w.go)} →</span></div>
    </a>`).join('')
  const loopBtns = LOOPS.map((l, i) => `<button type="button" data-loop="${esc(l.id)}" aria-pressed="${i === 0}"><b>${esc(l.label)}</b><span>${esc(l.sub)}</span></button>`).join('')
  const filters = [['all', 'All'], ['captain', 'Captain drives'], ['self', 'You drive'], ['tickets', 'Buy tickets'], ['bahia', 'Leaves from Bahia Mar'], ['wheel', 'You may take the wheel'], ['ten', 'All ten on one boat']]
    .map(([id, label], i) => `<button type="button" data-f="${id}" aria-pressed="${i === 0}">${label}</button>`).join('')
  const groups = [
    { title: 'A captain drives, from Bahia Mar', items: BOATS.filter(b => b.kind === 'captain' && b.bahia) },
    { title: 'You drive', items: BOATS.filter(b => b.kind === 'self') },
    { title: 'Buy tickets', items: BOATS.filter(b => b.kind === 'tickets') },
    { title: 'A captain drives, other docks nearby', items: BOATS.filter(b => b.kind === 'captain' && !b.bahia) },
  ]
  const rules = RULES.map(r => `<div class="rule"><h3>${r.q}</h3><span class="ans">${chip(r.ans, r.kind, r.ic)}</span><details class="more"><summary>Why</summary><p>${r.a}</p>${r.src ? `<p><a href="${esc(r.src.url)}" target="_blank" rel="noopener">${esc(r.src.label)} ↗</a></p>` : ''}</details></div>`).join('')
  const vendors = VILLAGE.vendors.map(v => `<div class="tile">${v.photo ? photoStrip([v.photo]) : ''}<div class="body"><h3>${esc(v.name)}</h3><p>${v.line}</p>${v.veg ? `<ul class="facts"><li>${icon('leaf')}<span><b>Vegetarian:</b> ${esc(v.veg)}</span></li></ul>` : ''}</div></div>`).join('')
  const dine = DINE.map(d => `<div class="tile">${d.photo ? photoStrip([d.photo]) : ''}<div class="body"><h3>${esc(d.name)}</h3><p>${d.line}</p><ul class="facts">${d.minutes_by_water || d.minutes_by_water === 0 ? `<li>${icon('boat')}<span>${esc(String(d.minutes_by_water))}${/min/.test(String(d.minutes_by_water)) ? '' : ' min'} by water from Bahia Mar</span></li>` : ''}${d.dock ? `<li>${icon('anchor')}<span>${esc(d.dock)}</span></li>` : ''}<li>${icon('leaf')}<span><b>Vegetarian:</b> ${esc(d.veg || 'menu not read')}</span></li>${d.hours_note ? `<li>${icon('clock')}<span>${esc(d.hours_note)}</span></li>` : ''}</ul></div></div>`).join('')
  const who = r => r.kind === 'captain' && r.wheel ? 'Captain, or you if the owner approves' : KIND[r.kind].label
  const rows = ROWS.map(r => `<tr ${attrs(r)}><td class="k"><b>${esc(r.name)}</b><br><span class="read">${esc(r.operator || '')}${r.boat ? ' · ' + esc(r.boat) : ''}</span><span class="m"><b>${esc(r.price || '')}</b> for all ten · ${esc(who(r))} · ${esc(r.dock || '')}</span></td><td>${esc(who(r))}</td><td><b class="p">${esc(r.price || '')}</b><br><span class="read">${r.priceNote || ''}</span></td><td>${esc(r.dock || '')}<br><span class="read">${esc(r.guests || '')}</span></td><td class="daycell k">${dayStrip(r.days, '', true)}</td><td class="k">${r.book ? `<a href="${esc(r.book)}" target="_blank" rel="noopener">Open ↗</a>` : ''}</td></tr>`).join('')

  $('#app').innerHTML = `${header('yacht')}
  ${hero(HERO, CHECKED)}
  <div class="wrap"><div class="answers">${ways}</div></div>
  <nav class="pillnav" aria-label="On this page"><div class="wrap"><a href="#see">What you’ll see</a><a href="#drive">Who can drive</a><a href="#village">Marina Village</a><a href="#boats">The boats (${BOATS.length + ROWS.length})</a><a href="#dine">Tie up and eat</a><a href="#checked">What was checked</a></div></nav>

  <section class="block" id="see"><div class="wrap"><h2>${esc(HERO.seeTitle)}</h2><p class="kicker">${HERO.seeLine}</p>
    <div class="loopbtns" role="group" aria-label="Trip length">${loopBtns}</div>
    <p class="daynote" id="loopnote"></p>
    <div class="mapbox"><div class="map" id="map" role="img" aria-label="Map of the boat routes from Bahia Mar"></div><div><p class="swipehint" style="margin:0 0 8px">Swipe sideways through the stops, in order →</p><div class="mapside" id="sights"></div></div></div>
  </div></section>

  <section class="block" id="drive"><div class="wrap"><h2>Who is allowed to drive</h2><p class="kicker">${HERO.driveLine}</p><div class="rules">${rules}</div></div></section>

  ${secFold('village', VILLAGE.title, `${VILLAGE.vendors.length} food counters on the same dock as the boats, with their vegetarian dishes`, `<p class="kicker">${VILLAGE.line}</p>
    ${mosaic(VILLAGE.photos)}
    <p class="swipehint">Swipe sideways for every vendor →</p><div class="tiles swipe">${vendors}</div>
    ${VILLAGE.notes?.length ? `<div class="note" style="margin-top:16px">${VILLAGE.notes.join('<br>')}</div>` : ''}`)}

  <section class="block" id="boats"><div class="wrap"><h2>Every boat, with the days it is open</h2><p class="kicker">${HERO.boatsLine}</p>
    <div class="filters" role="group" aria-label="Filter boats">${filters}<span class="count" id="count"></span></div>
    <div id="grid">${cardGroups(groups, boatCard)}</div>
    ${secFold('rows', 'Other docks, one line each', `<span id="rowcount">${ROWS.length}</span> more boats that leave from farther away`, `<div class="cmp wide stack"><table><thead><tr><th>Boat</th><th>Who drives</th><th>For all ten</th><th>Dock and size</th><th>Mon 28 to Fri 1</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`, 'details')}
  </div></section>

  <section class="block" id="dine"><div class="wrap"><h2>Tie up and eat</h2><p class="kicker">Waterfront restaurants, with the dock rules and vegetarian dishes where they could be read.</p><p class="swipehint">Swipe sideways for all ${DINE.length} →</p><div class="tiles swipe">${dine}</div></div></section>

  <section class="block" id="checked"><div class="wrap"><h2>What was checked</h2>
    ${fold('Searched: ' + esc(COVERAGE.searchedLine), `<ul>${COVERAGE.searched.map(s => `<li>${s}</li>`).join('')}</ul>`)}
    ${fold('Not covered: ' + esc(COVERAGE.notLine), `<ul>${COVERAGE.not.map(s => `<li>${s}</li>`).join('')}</ul>`)}
  </div></section>
  ${footer('yacht', CHECKED)}`

  wirePhotos()
  wireFilters()
  wireMap()
  wireFolds()
}

function wireFilters() {
  const items = [...$$('#grid .card'), ...$$('#rows tbody tr')]
  const apply = f => {
    let n = 0
    items.forEach(c => {
      const d = c.dataset
      const ok = f === 'all' || d.kind === f || (f === 'bahia' && d.bahia === '1') || (f === 'wheel' && (d.wheel === '1' || d.kind === 'self')) || (f === 'ten' && d.ten === '1')
      c.hidden = !ok; if (ok) n++
    })
    $$('#boats .grp').forEach(g => { g.hidden = !$$('.card:not([hidden])', g).length })
    const more = $$('#rows tbody tr:not([hidden])').length
    $('#rows').hidden = !more
    $('#rowcount').textContent = String(more)
    $$('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)))
    $('#count').textContent = f === 'all' ? `${items.length} boats` : `${n} of ${items.length} match`
  }
  $('.filters').addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (b) apply(b.dataset.f) })
  $$('a.answer[data-filter]').forEach(a => a.addEventListener('click', () => apply(a.dataset.filter)))
  apply('all')
}

function wireMap() {
  const note = $('#loopnote'), list = $('#sights')
  let map = null
  const pins = {}
  let current = LOOPS[0]
  const byId = Object.fromEntries(SIGHTS.map(s => [s.id, s]))
  const sightBtn = (s, n) => `<button type="button" class="sight${n ? '' : ' off'}" data-sight="${esc(s.id)}"><img loading="lazy" src="${esc(s.photo.src)}" alt="${esc(s.photo.alt)}"><div><b>${n ? `<span class="num">${n}</span>` : ''}${esc(s.name)}</b><span>${s.line}</span></div></button>`
  const setLoop = id => {
    current = LOOPS.find(l => l.id === id) || current
    $$('.loopbtns button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.loop === current.id)))
    note.innerHTML = current.note
    const order = current.stops.filter(s => byId[s])
    const rest = SIGHTS.filter(s => !order.includes(s.id))
    list.innerHTML = order.map((sid, i) => sightBtn(byId[sid], i + 1)).join('') + (rest.length ? `<p class="daynote" style="margin:6px 2px 0">Not on this trip:</p>` + rest.map(s => sightBtn(s, 0)).join('') : '')
    Object.entries(pins).forEach(([sid, el]) => { const i = order.indexOf(sid); el.classList.toggle('off', i < 0); el.textContent = i < 0 ? '·' : String(i + 1) })
    if (map?.getLayer('loop')) {
      map.getSource('loop').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: current.path } })
      const b = current.path.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(current.path[0], current.path[0]))
      map.fitBounds(b, { padding: 48, duration: 600 })
    }
  }
  $('.loopbtns').addEventListener('click', e => { const b = e.target.closest('button[data-loop]'); if (b) setLoop(b.dataset.loop) })
  list.addEventListener('click', e => {
    const b = e.target.closest('.sight'); if (!b) return
    const s = byId[b.dataset.sight]
    $$('.sight', list).forEach(x => x.classList.toggle('on', x === b))
    if (map) map.flyTo({ center: [s.lng, s.lat], zoom: 14.5, duration: 700 })
  })
  if (!window.maplibregl) { $('#map').innerHTML = '<p style="padding:16px">The map could not load. The list beside it has every stop.</p>'; setLoop(current.id); return }
  map = new maplibregl.Map({ container: 'map', style: 'https://tiles.openfreemap.org/styles/liberty', center: [DOCK.lng, DOCK.lat], zoom: 12.6, scrollZoom: false, attributionControl: { compact: true } })
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
  const mk = (cls, text, lng, lat, title) => { const el = document.createElement('div'); el.className = 'pin ' + cls; el.textContent = text; el.title = title; new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(map); return el }
  setLoop(current.id)
  map.on('load', () => {
    map.addSource('loop', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: current.path } } })
    map.addLayer({ id: 'loop-casing', type: 'line', source: 'loop', paint: { 'line-color': '#ffffff', 'line-width': 7, 'line-opacity': .9 }, layout: { 'line-cap': 'round', 'line-join': 'round' } })
    map.addLayer({ id: 'loop', type: 'line', source: 'loop', paint: { 'line-color': '#0b4f6c', 'line-width': 4 }, layout: { 'line-cap': 'round', 'line-join': 'round' } })
    SIGHTS.forEach(s => {
      const el = mk('', '', s.lng, s.lat, s.name)
      pins[s.id] = el
      el.addEventListener('click', () => { const b = $(`.sight[data-sight="${s.id}"]`, list); $$('.sight', list).forEach(x => x.classList.toggle('on', x === b)); b?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) })
    })
    mk('home', '⌂', HOME.lng, HOME.lat, 'Mango Key, 1611 Seabreeze Blvd')
    mk('dock', '⚓', DOCK.lng, DOCK.lat, DOCK.name)
    setLoop(current.id)
  })
}

render()
