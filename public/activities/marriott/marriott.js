import { $, esc, icon, chip, hero, dayStrip, photoStrip, photoButton, lanes, fold, sourceList, wirePhotos, header, footer } from '../ui.js?v=a2'
import { HERO, WAYS, PROOF, GETS, SPA, NIGHT, FITS, AMENITIES, DAYS2, WORK, WALK, REVIEWS, OTHERS, COVERAGE, CHECKED } from '../data/marriott.js?v=a2'

const priceTable = (head, rows) => `<table><thead><tr><th>${esc(head)}</th><th>Price</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.what}${r.note ? `<br><span class="read">${r.note}</span>` : ''}</td><td>${esc(r.price)}</td></tr>`).join('')}</tbody></table>`
const bullets = items => `<ul class="facts" style="margin-top:12px">${items.map(t => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>`
const swipeHint = '<p class="swipehint">Swipe sideways for the rest →</p>'

function render() {
  const ways = WAYS.map(w => `<a class="answer" href="${esc(w.href)}">
      <div class="ph"><img src="${esc(w.photo.src)}" alt="${esc(w.photo.alt)}"><span class="tag">${esc(w.tag)}</span></div>
      <div class="body"><h3>${esc(w.title)}</h3><div class="big">${esc(w.big)}<small>${w.small}</small></div><p>${w.line}</p><span class="go">${esc(w.go)} →</span></div></a>`).join('')
  const gets = GETS.map(g => `<div class="get ${esc(g.state)}">${icon(g.ic)}<b>${esc(g.name)}</b><span class="mark">${esc(g.mark)}</span><span>${g.line}</span></div>`).join('')
  const tiles = AMENITIES.map(a => `<div class="tile" id="am-${esc(a.id)}">${photoStrip(a.photos, { badges: a.badge ? chip(a.badge.text, a.badge.kind, a.badge.ic) : '' })}<div class="body"><h3>${esc(a.name)}</h3><p>${a.line}</p>${a.facts?.length ? `<ul class="facts">${a.facts.map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}</ul>` : ''}</div></div>`).join('')
  const fits = FITS.items.map(f => `<article class="card">${photoStrip(f.photos, { badges: chip('All ten fit', 'good', 'people') + chip('Baby welcome', 'good', 'baby') })}
      <div class="body"><div><h3>${esc(f.name)}</h3><p class="op">${esc(f.where)}</p></div>
      <div class="price"><b>${esc(f.price)}</b><span>${esc(f.priceNote)}<br>${esc(f.total)}</span></div>
      <ul class="facts">${f.lines.map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}</ul>
      ${dayStrip(f.days)}
      <div class="cta"><a class="btn" href="${esc(f.url)}" target="_blank" rel="noopener">Open on ResortPass ↗</a><span class="read">read 5:30 pm Sun</span></div></div></article>`).join('')
  const work = WORK.points.map(w => `<div class="rule"><h3>${esc(w.q)}</h3><span class="ans">${chip(w.ans, w.kind, w.ic)}</span><p>${w.a}</p></div>`).join('')
  const qa = list => list.map(r => `<div class="rule"><h3>${esc(r.q)}</h3><p>${r.a}</p></div>`).join('')
  const others = OTHERS.rows.map(o => `<tr class="${o.ten ? 'here' : ''}"><td class="k">${o.photo ? `<img class="thumb" loading="lazy" src="${esc(o.photo.src)}" alt="${esc(o.photo.alt)}">` : ''}<b>${esc(o.name)}</b><br><span class="read">${esc(o.where)}</span><span class="m"><b>${esc(o.price)}</b> an adult on Wed Dec 30${o.miss ? ' · ' + esc(o.miss) : ''}</span></td><td><b class="p">${esc(o.price)}</b><br><span class="read">${esc(o.priceNote || '')}</span></td><td class="daycell k">${Object.keys(o.days || {}).length ? dayStrip(o.days) : '<span class="read">nothing listed</span>'}</td><td>${esc(o.gets)}</td><td>${esc(o.miss || '')}</td><td class="k">${o.url ? `<a href="${esc(o.url)}" target="_blank" rel="noopener">Open ↗</a>` : ''}</td></tr>`).join('')

  $('#app').innerHTML = `${header('marriott')}
  ${hero(HERO, CHECKED)}
  <div class="wrap"><div class="answers">${ways}</div></div>
  <nav class="pillnav" aria-label="On this page"><div class="wrap"><a href="#gets">Who can use what</a><a href="#photos">The resort in photos</a><a href="#spa">The spa day</a><a href="#others">Pool days for all ten</a><a href="#day">Wednesday, hour by hour</a><a href="#work">Working from there</a><a href="#proof">How we know</a><a href="#night">One night</a><a href="#table">Every pass nearby</a><a href="#checked">What was checked</a></div></nav>

  <section class="block" id="gets"><div class="wrap"><h2>Who can use what at the Marriott</h2><p class="kicker">Grey is hotel guests only. Sand-coloured comes with a spa treatment. Green needs nothing. <a href="#proof">The Marriott’s own booking form says so</a>.</p><div class="gets">${gets}</div></div></section>

  <section class="block" id="photos"><div class="wrap"><h2>The resort in photos</h2><p class="kicker">Everything on the property, with who is let in marked on each.</p>${swipeHint}<div class="tiles swipe">${tiles}</div></div></section>

  <section class="block" id="spa"><div class="wrap"><h2>${esc(SPA.title)}</h2><p class="kicker">${SPA.line}</p>
    <div class="pricebox" style="margin-top:18px">
      <div>${dayStrip(SPA.days, SPA.daysNote)}${bullets(SPA.points)}<div class="cta" style="margin-top:14px"><a class="btn" href="${esc(SPA.book)}" target="_blank" rel="noopener">${esc(SPA.bookLabel)} ↗</a><span class="read">${esc(SPA.read)}</span></div></div>
      <div>${priceTable('Treatment', SPA.rows)}</div>
    </div></div></section>

  <section class="block" id="others"><div class="wrap"><h2>${esc(FITS.title)}</h2><p class="kicker">${FITS.line}</p>${swipeHint}<div class="grid swipe" style="margin-top:18px">${fits}</div></div></section>

  <section class="block" id="day"><div class="wrap"><h2>Wednesday, hour by hour</h2>${DAYS2.map(d => `<h3 style="font-size:21px;margin-top:20px">${esc(d.title)}</h3><p class="kicker" style="margin-top:4px">${d.line}</p>${lanes(d.lanes)}`).join('')}</div></section>

  <section class="block" id="work"><div class="wrap"><h2>${esc(WORK.title)}</h2><p class="kicker">${WORK.line}</p><div class="rules">${work}</div></div></section>

  <section class="block" id="proof"><div class="wrap"><h2>${esc(PROOF.title)}</h2>
    <div class="proof">${photoButton(PROOF.photo)}<div><p class="kicker" style="margin-top:0">${PROOF.html}</p><p style="margin-top:12px">${PROOF.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join(' &nbsp;·&nbsp; ')}</p></div></div>
  </div></section>

  <section class="block" id="night"><div class="wrap"><h2>${esc(NIGHT.title)}</h2><p class="kicker">${NIGHT.line}</p>
    <div class="pricebox" style="margin-top:18px"><div>${bullets(NIGHT.points)}</div><div>${priceTable('What it costs', NIGHT.rows)}</div></div></div></section>

  <section class="block" id="walk"><div class="wrap"><h2>${esc(WALK.title)}</h2><p class="kicker">${WALK.line}</p><div class="rules">${qa(WALK.points)}</div></div></section>

  <section class="block" id="reviews"><div class="wrap"><h2>${esc(REVIEWS.title)}</h2><p class="kicker">${REVIEWS.line}</p><div class="rules">${qa(REVIEWS.points)}</div></div></section>

  <section class="block" id="table"><div class="wrap"><h2>${esc(OTHERS.title)}</h2><p class="kicker">${OTHERS.line}</p>
    <div class="cmp wide stack"><table><thead><tr><th>Hotel</th><th>${esc(OTHERS.priceHead)}</th><th>Mon 28 to Fri 1</th><th>Pass includes</th><th>Catch</th><th></th></tr></thead><tbody>${others}</tbody></table></div></div></section>

  <section class="block" id="checked"><div class="wrap"><h2>What was checked</h2>
    ${fold('Searched: ' + esc(COVERAGE.searchedLine), `<ul>${COVERAGE.searched.map(s => `<li>${s}</li>`).join('')}</ul>`)}
    ${fold('Not covered: ' + esc(COVERAGE.notLine), `<ul>${COVERAGE.not.map(s => `<li>${s}</li>`).join('')}</ul>`)}
    ${fold('Sources and read times', sourceList(COVERAGE.sources))}
  </div></section>
  ${footer('marriott', CHECKED)}`
  wirePhotos()
}
render()
