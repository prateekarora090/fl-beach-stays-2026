import { $, esc, icon, photoStrip, lanes, fold, secFold, wireFolds, wirePhotos, header, footer } from '../ui.js?v=d5'
import { TONIGHT, CHECKED } from '../data/tonight.js?v=d5'

// Tonight, close by: what is a short walk from the dinner table or from the house on New Year's Eve.
const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>` : ''
const factList = facts => `<ul class="facts">${(facts || []).filter(f => f && f[1]).map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}</ul>`
const minsBadge = c => `<span class="walkmin${c.by === 'car' ? ' car' : ''}"><b>${esc(c.mins)}</b><span>min ${c.by === 'car' ? 'by car' : 'on foot'}</span></span>`

function card(c) {
  return `<article class="tile eat near go" id="t-${esc(c.id)}">${photoStrip(c.photos || [], { badges: minsBadge(c) })}<div class="body">
      <p class="tag ${esc(c.tagKind || '')}">${esc(c.tag)}</p>
      <h3>${esc(c.name)}</h3><p class="op">${esc(c.where)}</p>
      <p class="what">${c.what}</p>
      ${factList(c.facts)}
      ${c.catch ? `<p class="catch"><b>Worth knowing:</b> ${c.catch}</p>` : ''}
      ${c.url ? `<p class="go">${link(c.url, c.urlLabel || 'Open')}</p>` : ''}</div></article>`
}
const ring = r => `<div class="ring"><div class="ringhead"><span class="big"><b>${esc(r.big)}</b><span>${esc(r.unit)}</span></span><div><h3>${esc(r.title)}</h3>${r.line ? `<p>${r.line}</p>` : ''}</div></div><div class="tiles swipe">${r.items.map(card).join('')}</div></div>`
const row = r => `<tr><td class="k"><b>${esc(r.name)}</b><span class="m">${[r.mins, r.tonight, r.price].filter(Boolean).map(esc).join(' · ')}${r.note ? ' · ' + esc(r.note) : ''}</span></td><td><b>${esc(r.mins)}</b></td><td>${esc(r.tonight)}</td><td><b>${esc(r.price)}</b></td><td>${esc(r.note || '')}</td><td class="k">${link(r.url, 'Open')}</td></tr>`
const rowsTable = rows => `<div class="cmp stack tight"><table><thead><tr><th>What</th><th>How far</th><th>Tonight</th><th>Price</th><th>Worth knowing</th><th></th></tr></thead><tbody>${rows.map(row).join('')}</tbody></table></div>`

const startBlock = s => `<section class="block start" id="from-${esc(s.id)}"><div class="wrap">
    <p class="startbar ${esc(s.id)}"><b>${esc(s.eyebrow)}</b> ${esc(s.eyebrowSub)}</p>
    <h2>${esc(s.title)}</h2><p class="kicker">${s.line}</p>
    ${s.map ? `<div class="map small" id="map-${esc(s.id)}" role="img" aria-label="${esc(s.map.label)}"></div><p class="read mapnote">${s.map.note}</p>` : ''}
    ${s.rings.map(ring).join('')}
    ${s.rows?.length ? fold(`<span>${esc(s.rowsTitle)} <span class="cnt">${s.rows.length}</span></span>`, rowsTable(s.rows)) : ''}
    ${(s.rowGroups || []).map(g => fold(`<span>${esc(g.title)} <span class="cnt">${g.rows.length}</span></span>`, `${g.line ? `<p class="read">${g.line}</p>` : ''}${rowsTable(g.rows)}`)).join('')}
  </div></section>`

function render() {
  const T = TONIGHT
  const quick = T.quick?.length ? `<div class="quick">${T.quick.map(q => `<div class="qcol"><p class="qh">${esc(q.title)}</p><ul>${q.items.map(([m, t, p]) => `<li><b>${esc(m)}</b><span>${esc(t)}${p ? ` <em>${esc(p)}</em>` : ''}</span></li>`).join('')}</ul></div>`).join('')}</div><p class="quicknote">${esc(T.quickNote || '')}</p>` : ''
  $('#app').innerHTML = `${header('tonight')}
  <div class="hero tonight"><img src="${esc(T.photo.src)}" alt="${esc(T.photo.alt)}"><div class="wrap"><p class="eyebrow">${esc(T.eyebrow)}</p><h1>${esc(T.title)}</h1><p class="frame">${T.frame}</p>${quick}${T.points?.length ? `<ul class="hero-points">${T.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}<p class="stamp">${esc(CHECKED)}</p></div>${T.photo.credit ? `<span class="credit">Photo: ${esc(T.photo.credit)}</span>` : ''}</div>
  <nav class="pillnav" aria-label="On this page"><div class="wrap">${T.before ? `<a href="#before">${esc(T.before.nav || 'Before 5:00')}</a>` : ''}${T.starts.map(s => `<a href="#from-${esc(s.id)}">${esc(s.nav)}</a>`).join('')}<a href="#clock">By the clock</a><a href="#home">Getting home</a><a href="#more">A bigger night</a></div></nav>

  ${T.weather ? `<section class="block slim" id="weather"><div class="wrap"><ul class="wx">${T.weather.items.map(([ic, big, small]) => `<li>${icon(ic)}<b>${esc(big)}</b><span>${small}</span></li>`).join('')}</ul></div></section>` : ''}

  ${T.before ? `<section class="block slim" id="before"><div class="wrap"><div class="beforebox"><h2>${esc(T.before.title)}</h2><p>${T.before.line}</p><ul>${T.before.items.map(x => `<li>${x}</li>`).join('')}</ul></div></div></section>` : ''}

  ${T.starts.map(startBlock).join('')}

  <section class="block" id="clock"><div class="wrap"><h2>${esc(T.clockTitle)}</h2><p class="kicker">${T.clockLine}</p>${lanes(T.clock)}</div></section>

  <section class="block" id="home"><div class="wrap"><h2>${esc(T.home.title)}</h2><p class="kicker">${T.home.line}</p>
    <div class="ways3">${T.home.ways.map(w => `<div class="way3">${icon(w.icon)}<h3>${esc(w.name)}</h3><p class="big">${esc(w.big)}</p>${factList(w.facts)}</div>`).join('')}</div>
    ${T.home.more?.length ? fold(esc(T.home.moreTitle), `<ul class="waynotes">${T.home.more.map(x => `<li>${x}</li>`).join('')}</ul>`) : ''}
    ${T.home.notes?.length ? `<ul class="daynotes">${T.home.notes.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
  </div></section>

  ${secFold('more', T.more.title, T.more.line, `${rowsTable(T.more.rows)}<p class="skip"><a class="btn ghost" href="../nye/#night">See all ${esc(T.more.count)} Fort Lauderdale options for tonight →</a></p>`)}

  <section class="block" id="checked"><div class="wrap">
    ${fold('What was checked: ' + esc(T.coverage.searchedLine), `<ul>${T.coverage.searched.map(s => `<li>${s}</li>`).join('')}</ul>`)}
    ${fold('What was not checked: ' + esc(T.coverage.notLine), `<ul>${T.coverage.not.map(s => `<li>${s}</li>`).join('')}</ul>`)}
  </div></section>
  ${footer('tonight', CHECKED)}`

  wirePhotos()
  wireFolds()
  drawMaps(T)
}

// One small map per starting point: the start, and a pin for each place that carries its minutes.
function drawMaps(T) {
  for (const s of T.starts) {
    const box = $('#map-' + s.id); if (!box || !s.map) continue
    if (!window.maplibregl) { box.innerHTML = '<p style="padding:16px">The map could not load. Every place is in the cards below.</p>'; continue }
    const map = new maplibregl.Map({ container: box, style: 'https://tiles.openfreemap.org/styles/liberty', center: s.map.center, zoom: s.map.zoom, scrollZoom: false, dragRotate: false, attributionControl: { compact: true } })
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    const mk = (cls, text, lng, lat, title, target) => {
      const el = document.createElement(target ? 'a' : 'div'); el.className = 'pin ' + cls; el.textContent = text; el.title = title
      if (target) { el.href = '#t-' + target; el.setAttribute('aria-label', title) }
      new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(map)
    }
    for (const p of s.map.pins) mk('mins' + (p.by === 'car' ? ' car' : ''), String(p.mins), p.lng, p.lat, `${p.name}: ${p.mins} minutes ${p.by === 'car' ? 'by car' : 'on foot'}`, p.id)
    mk('home start', s.map.startText, s.map.center0[0], s.map.center0[1], s.map.startTitle)
    const b = s.map.pins.reduce((bb, p) => bb.extend([p.lng, p.lat]), new maplibregl.LngLatBounds(s.map.center0, s.map.center0))
    map.fitBounds(b, { padding: { top: 46, bottom: 34, left: 34, right: 34 }, maxZoom: 15.5, duration: 0 })
  }
  // A pin is a link to its card: bring the card's row into view, then the card.
  document.addEventListener('click', e => {
    const a = e.target.closest('a.pin[href^="#t-"]'); if (!a) return
    const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return
    e.preventDefault()
    t.closest('.ring').scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => { t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1600) }, 450)
  })
}

render()
