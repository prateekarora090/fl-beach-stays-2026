import { offerPhoto, modes, statuses, kinds, money, checkedAt, priceLabel, evidenceCount } from './registry.js?v=sunday7'

const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]))

function cost(p) {
  return `<strong class="amount">${esc(priceLabel(p))}</strong>
    <span class="basis">${esc(p?.unit ?? 'No comparable price yet')}</span>
    ${p?.hold != null ? `<b class="hold">${p.hold ? `+ ${money(p.hold)} refundable security` : 'No deposit listed by provider'}</b>` : ''}`
}
function evidence(row) {
  const {price, checks} = row
  const count = evidenceCount(row)
  return `<details>
    <summary>Evidence &amp; price details · ${count ? count + ' dated check' + (count === 1 ? '' : 's') : 'undated'}</summary>
    ${price?.parts ? `<dl class="parts">${Object.entries(price.parts).map(([name,amount]) =>
      `<div><dt>${esc(name)}</dt><dd>${money(amount)}</dd></div>`).join('')}</dl>` : ''}
    ${checks.map(c => `<div class="check"><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${kinds[c.kind]} · ${esc(new URL(c.url).hostname.replace(/^www\./,''))} ↗</a>
      <small>${checkedAt(c.checkedAt)}${c.review==='challenger'?' · Found by independent reviewer':c.review==='repeat'?' · Rechecked':''}</small><p>${esc(c.note)}</p></div>`).join('')}
    </details>`
}
function badge(row) {
  return `<span class="badge ${row.status}">${esc(statuses[row.status])}</span>`
}
function modeLinks(row) {
  return row.modes.map(m => `<a href="?mode=${m}">${esc(modes[m])}</a>`).join(' · ')
}
function card(row, selected) {
  const first = row.checks[0]
  const showNext = ['booked','pending','partial','bounced'].includes(row.status)
  return `<article id="offer-${row.id}">
    <div class="card-head">${badge(row)}<label class="pick"><input type="checkbox" data-pick="${row.id}" ${selected.has(row.id) ? 'checked' : selected.size >= 3 ? 'disabled' : ''} aria-label="Compare ${esc(row.vendor)} ${esc(row.product)}">Compare</label></div>
    <h2>${esc(row.vendor)}</h2><p class="product">${esc(row.product)}</p>
    <div class="mode">${modeLinks(row)}</div>
    ${offerPhoto(row.id)}
    <div class="price">${cost(row.price)}</div>
    <p class="limit">${esc(row.con)}</p>
    ${showNext ? `<p>${esc(row.next)}</p>` : ''}
    <details class="terms"><summary>Benefits and open questions</summary>
    <div class="stamp">Primary · ${kinds[first.kind]} · ${checkedAt(first.checkedAt)}</div>
    ${row.checks.some(c=>c.review==='repeat')?'<small>Independent recheck · see scope below</small>':row.checks.some(c=>c.review==='challenger')?'<small>Independent reviewer’s alternative</small>':''}
    <dl class="trade">
      <dt>Benefit</dt><dd>${esc(row.pro)}</dd>
      ${showNext ? '' : `<dt>Next check</dt><dd>${esc(row.next)}</dd>`}
    </dl></details>
    ${evidence(row)}
    <a class="record" href="?offer=${row.id}">Link to this offer ↗</a>
  </article>`
}
function comparison(rows) {
  const lines = [
    ...(rows.some(r=>offerPhoto(r.id))?[['Photo', r=>offerPhoto(r.id)||'No matched photo']]:[]),
    ['Mode', modeLinks],
    ['Scope and cost', r => cost(r.price)],
    ['Status', badge],
    ['Basis', r => `${kinds[r.checks[0].kind]} · ${checkedAt(r.checks[0].checkedAt)}`],
    ['Benefit', r => esc(r.pro)],
    ['Constraint', r => esc(r.con)],
    ['Next check', r => esc(r.next)],
    ['Sources', evidence]
  ]
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Offer comparison">
    <table><caption>Check quantities, dates and extras before comparing totals. Scroll sideways for more offers.</caption>
    <thead><tr><th scope="col">Offer</th>${rows.map(r => `<th scope="col"><a href="?offer=${r.id}">${esc(r.vendor)}</a><br>${esc(r.product)}</th>`).join('')}</tr></thead>
    <tbody>${lines.map(([title,render]) => `<tr><th scope="row">${title}</th>${rows.map(r => `<td>${render(r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
export { card, comparison }
