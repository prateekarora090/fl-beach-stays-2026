import { $, esc, hero, lanes, wirePhotos, header, footer } from './ui.js?v=d1'
import { HERO, CARDS, WEEK, FACTS, CHECKED } from './data/hub.js?v=d1'

const cards = CARDS.map(c => `<a class="answer" href="${esc(c.href)}">
    <div class="ph"><img src="${esc(c.photo.src)}" alt="${esc(c.photo.alt)}"><span class="tag">${esc(c.tag)}</span></div>
    <div class="body"><h3>${esc(c.title)}</h3><div class="big">${esc(c.big)}<small>${c.small}</small></div><p>${c.line}</p><span class="go">${esc(c.go)} →</span></div>
  </a>`).join('')

$('#app').innerHTML = `${header('hub')}
${hero(HERO, CHECKED)}
<div class="wrap"><div class="answers">${cards}</div></div>
<section class="block"><div class="wrap"><h2>${esc(WEEK.title)}</h2><p class="kicker">${WEEK.line}</p>${lanes(WEEK.lanes)}
  ${WEEK.notes?.length ? `<div class="note" style="margin-top:14px">${WEEK.notes.join(' ')}</div>` : ''}</div></section>
<section class="block"><div class="wrap"><h2>${esc(FACTS.title)}</h2><div class="rules">${FACTS.items.map(f => `<div class="rule"><h3>${esc(f.q)}</h3><p>${f.a}</p></div>`).join('')}</div></div></section>
${footer('hub', CHECKED)}`
wirePhotos()
