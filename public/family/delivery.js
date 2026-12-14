// Live delivery helpers (Uber Eats & DoorDash Indian & vegetarian coverage)
// shared across Stays cards, Research comparison, Rankings tooltips, Stay detail, Compare and Map.
import {delivery as doorDash,menus} from './food-check.js?v=family5'
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const shortDate = day => day ? new Date(day + 'T12:00:00Z').toLocaleDateString('en-US', {month:'short', day:'numeric', timeZone:'America/New_York'}) : ''
const fmtDate = day => day ? 'Checked ' + shortDate(day) : 'Check date unknown'

export function deliveryTier(d) {
  if (!d) return 'mid'
  if (d.indian_total <= 2) return 'low'
  if (d.indian_total < 4) return 'mid'
  return 'high'
}

export function deliveryChipInfo(ub, dd) {
  if (ub) {
    const n = ub.indian_total ?? ub.indian_open ?? 0
    const cls = n >= 4 ? 'good' : n === 3 ? 'warn' : 'bad'
    const openNote = ub.indian_open === 0 && ub.indian_later > 0
      ? 'all open for dinner / schedule ahead'
      : ub.indian_later > 0
        ? `${ub.indian_open} open at check, ${ub.indian_later} dinner/later`
        : `${ub.indian_open} open at check`
    const names = (ub.indian || []).slice(0, 4).map(r => r.name).join(', ')
    const tip = `${ub.platform || 'Uber Eats'} (${fmtDate(ub.checked_local_date)}): ${n} Indian deliver (${openNote})${names ? ' — ' + names : ''}.`
    return {
      count: n,
      cls,
      label: `🍛 ${n} Indian delivery`,
      short: `${n} Indian`,
      tip,
      platform: ub.platform || 'Uber Eats'
    }
  }
  if (dd) {
    const n = dd.indian.length
    const cls = n >= 3 ? 'good' : n >= 1 ? 'warn' : 'bad'
    return {
      count: n,
      cls,
      label: `🍛 ${n} Indian (DoorDash)`,
      short: `${n} Indian DD`,
      tip: `DoorDash sample (Dec 13): ${n} Indian kitchens with vegetarian dishes delivered to the map pin.`,
      platform: 'DoorDash'
    }
  }
  return null
}

export function deliveryChipHtml(s, ub, dd, interactive = false) {
  const info = deliveryChipInfo(ub, dd || doorDash[s?.id])
  if (!info) return ''
  if (interactive && (ub || doorDash[s?.id]) && s?.id) {
    return `<button type="button" class="chip ${info.cls} chip-btn" data-food-hint="${esc(s.id)}" data-hint="${esc(deliveryPlain(ub)||info.tip)}" title="${esc(info.tip)}">${esc(info.label)}</button>`
  }
  return `<span class="chip ${info.cls}" title="${esc(info.tip)}">${esc(info.label)}</span>`
}

export function deliveryShort(d) {
  if (!d) return ''
  return `${d.indian_total} Indian`
}

export function deliveryPlain(d) {
  if (!d) return ''
  const topInd = (d.indian || []).slice(0, 4).map(r => r.name).join(', ')
  const topVeg = (d.veg || []).slice(0, 4).map(r => r.name).join(', ')
  const moreInd = d.indian_total > (d.indian?.length ? Math.min(4, d.indian.length) : 0) ? '…' : ''
  return `${d.platform} (${fmtDate(d.checked_local_date)}): ${d.indian_total} Indian deliver (${topInd}${moreInd}). Veg & order-in (${d.breadth}): ${topVeg}.`
}

function spotMeta(r) {
  const alreadyVeg = /veg/i.test((r.note || '') + ' ' + (r.cuisine || ''))
  return [r.pureVeg && !alreadyVeg ? '100% veg' : '', r.note || '', r.cuisine || '', r.rating || '', r.eta || ''].filter(Boolean).join(' · ')
}

function pickPreview(list = [], limit = 6) {
  if (list.length <= limit) return list
  const vegPicks = list.filter(r => r.pureVeg).slice(0, 2)
  const chosen = [...list.slice(0, limit - vegPicks.length)]
  for (const v of vegPicks) if (!chosen.includes(v)) chosen.push(v)
  for (const r of list) if (chosen.length < limit && !chosen.includes(r)) chosen.push(r)
  return chosen.slice(0, limit)
}

function statusPillText(d) {
  if (d.indian_open === 0 && d.indian_later > 0) return `${d.indian_total} deliver · opens for dinner`
  if (d.indian_later > 0) return `${d.indian_total} deliver · ${d.indian_open} open`
  return `${d.indian_total} deliver`
}

export function foodHoverHtml(s, d, foodUnknown = false, foodNote = '') {
  const walk = s.local?.food || []
  const walkSample = walk.slice(0, 4).map(p => p.name).join(', ')
  const walkLine = foodUnknown
    ? `<p>${esc(foodNote || 'No named stops verified within a 10-minute walk.')}</p>`
    : `<p><b>${walk.length} ${s.id === 'alexander' ? 'on site' : 'mapped'}:</b> ${esc(walkSample)}${walk.length > 4 ? ` + ${walk.length - 4} more` : ''}</p>`
  if (!d && doorDash[s.id]) {
    const sample=doorDash[s.id]
    const names=items=>items.map(([id,mi])=>esc(menus[id][0])+' ('+mi+' mi)').join(' · ')
    return `<div class="hint-head"><b>DoorDash · Dec 13</b></div><div class="hint-sec">${walkLine}
      <p><b>Indian</b> · ${names(sample.indian)}</p><p><b>More vegetarian options</b> · ${names(sample.other)}</p>
      <small>Approximate map pin. Check exact delivery address and holiday hours.</small></div>`
  }
  if (!d) {
    return `<div class="hint-head"><b>Food on foot</b></div><div class="hint-sec">${walkLine}</div>`
  }
  const tier = deliveryTier(d)
  const indShown = pickPreview(d.indian || [], 6)
  const indMore = Math.max(0, d.indian_total - indShown.length)
  const vegShown = pickPreview(d.veg || [], 6)
  const vegBadge = d.veg_results != null ? `${d.veg_results} veg results` : d.breadth
  return `<div class="hint-head">
      <b>Walk &amp; order in · ${esc(s.name)}</b>
      <span>${esc(d.platform)} · ${fmtDate(d.checked_local_date)}</span>
    </div>
    <div class="hint-sec">
      <div class="hint-label">On foot (~10 min)</div>
      ${walkLine}
    </div>
    <div class="hint-sec">
      <div class="hint-label">Indian delivery <i class="hint-pill ${tier}">${statusPillText(d)}</i></div>
      ${indShown.length
        ? `<ul class="hint-list">${indShown.map(r => `<li><b>${esc(r.name)}</b><em>${esc(spotMeta(r))}</em></li>`).join('')}</ul>`
        : '<p>None confirmed for delivery.</p>'}
      ${indMore > 0 ? `<div class="hint-more">+ ${indMore} more Indian restaurants deliver on ${esc(d.platform)}</div>` : ''}
      ${d.indian_total <= 3 && d.caveat ? `<div class="hint-warn">${esc(d.caveat)}</div>` : ''}
    </div>
    <div class="hint-sec">
      <div class="hint-label">Vegetarian &amp; order-in <i class="hint-pill ${tier}">${esc(vegBadge)}</i></div>
      <ul class="hint-list">${vegShown.map(r => `<li><b>${esc(r.name)}</b><em>${esc(spotMeta(r))}</em></li>`).join('')}</ul>
    </div>
    <div class="hint-foot">Tested at ${esc(d.test_address)} · Open stay for full list</div>`
}

export function deliverySectionHtml(s) {
  const d = s.delivery
  if (!d) return ''
  const tier = deliveryTier(d)
  const moreInd = Math.max(0, d.indian_total - (d.indian?.length || 0))
  const vegHeader = d.veg_results != null
    ? `${d.veg_results} vegetarian results`
    : (d.veg_breadth_note || d.breadth)
  const subHead = d.indian_open === 0 && d.indian_later > 0
    ? `${d.indian_later} dinner / schedule-ahead`
    : `${d.indian_open} open at check · ${d.indian_later} opens later`
  return `<section class="delivery-box" id="delivery-options">
    <div class="delivery-top">
      <div>
        <div class="kicker">Order in · ${esc(d.platform)} · ${fmtDate(d.checked_local_date)} ET</div>
        <h3>What delivers to ${esc(s.name)}?</h3>
        <p>${esc(d.summary)}</p>
      </div>
      <div class="delivery-badges">
        <span class="deliv-badge ${tier}"><b>${d.indian_total}</b> Indian deliver</span>
        <span class="deliv-badge ${tier}">${esc(d.breadth)}</span>
      </div>
    </div>
    <div class="delivery-grid">
      <div class="delivery-col">
        <div class="split"><h4>Indian restaurants</h4><small>${subHead}</small></div>
        <ul>${(d.indian || []).map(r => `<li>
          <span><b>${esc(r.name)}</b>${r.pureVeg ? ' <i class="veg-tag">100% veg</i>' : ''}${r.note && !r.pureVeg ? ` <i class="note-tag">${esc(r.note)}</i>` : ''}${r.area ? `<small>${esc(r.area)}</small>` : ''}</span>
          <small>${esc([r.rating, r.eta].filter(Boolean).join(' · '))}</small>
        </li>`).join('')}</ul>
        ${moreInd > 0 ? `<p class="fine">Showing ${d.indian.length} fastest &amp; pure-veg highlights out of ${d.indian_total} live Indian listings delivering on ${esc(d.platform)}.</p>` : ''}
      </div>
      <div class="delivery-col">
        <div class="split"><h4>Vegetarian &amp; veg-friendly</h4><small>${esc(vegHeader)}</small></div>
        <ul>${(d.veg || []).map(r => `<li>
          <span><b>${esc(r.name)}</b>${r.pureVeg ? ' <i class="veg-tag">Veg / Vegan</i>' : ''}<small>${esc(r.cuisine || '')}</small></span>
          <small>${esc([r.rating, r.eta].filter(Boolean).join(' · '))}</small>
        </li>`).join('')}</ul>
      </div>
    </div>
    ${d.caveat ? `<p class="caution">${esc(d.caveat)}</p>` : ''}
    <p class="fine">Live guest-mode ${esc(d.platform)} delivery check on ${shortDate(d.checked_local_date) || 'unknown date'} ET using ${esc(d.test_address)}.${d.address_note ? ' ' + esc(d.address_note) : ''} Excludes pickup-only and unavailable listings. Holiday hours, fees and courier ETAs can change.</p>
  </section>`
}

export function deliveryCompareHtml(s) {
  const d = s.delivery
  const dd=doorDash[s.id]
  if(!d&&dd)return `<div class="compare-deliv"><b>DoorDash · ${dd.indian.length} Indian kitchens</b>
    <p>${dd.indian.map(([id])=>esc(menus[id][0])).join(', ')}</p>
    <small>Other vegetarian options · ${dd.other.map(([id])=>esc(menus[id][0])).join(', ')}. Check holiday service at the exact address.</small></div>`
  if (!d) return ''
  const tier = deliveryTier(d)
  const indNames = (d.indian || []).slice(0, 4).map(r => `${r.name}${r.eta ? ' (' + r.eta + ')' : ''}`).join(', ')
  const vegNames = (d.veg || []).slice(0, 4).map(r => r.name).join(', ')
  return `<div class="compare-deliv">
    <div class="deliv-line"><i class="deliv-inline ${tier}">${d.indian_total} Indian deliver</i> · <span>${esc(d.breadth)}</span></div>
    <p><small><b>Indian (${esc(d.platform)}):</b> ${esc(indNames)}${d.indian_total > 4 ? ` + ${d.indian_total - 4} more` : ''}</small></p>
    <p><small><b>Veg &amp; order-in:</b> ${esc(vegNames)}</small></p>
  </div>`
}
