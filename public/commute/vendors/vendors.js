import { modes, statuses, kinds, related, loadRows, filterRows } from './registry.js'
import { card, comparison } from './render.js'

const el = id => document.getElementById(id)
const fields = ['mode', 'q', 'status', 'kind', 'depth', 'review']
const initial = new URLSearchParams(location.search)
const appendChoices = (id, choices) => {
  for (const [key, label] of Object.entries(choices)) el(id).add(new Option(label,key))
}

function start(rows) {
  const records = new Map(rows.map(row => [row.id,row]))
  const selected = new Set((initial.get('compare') || '').split(',').filter(id => records.has(id)).slice(0,3))
  let single = initial.get('offer')
  let comparing = selected.size >= 2 && !single
  appendChoices('mode', Object.fromEntries(Object.entries(modes).map(([id,name]) =>
    [id, `${name} (${rows.filter(r => r.modes.includes(id)).length})`])))
  appendChoices('kind', kinds)
  appendChoices('status', statuses)
  for (const key of fields) el(key).value = initial.get(key) || ''

  function updateURL() {
    const query = new URLSearchParams()
    for (const key of fields) if (el(key).value) query.set(key, el(key).value)
    if (single) query.set('offer', single)
    if (comparing) query.set('compare', [...selected].join(','))
    history.replaceState(null, '', location.pathname + (query.size ? '?' + query : ''))
  }
  function showSelection() {
    const button = el('compare')
    button.textContent = comparing ? 'Back to offers' : `Compare (${selected.size}/3)`
    button.disabled = selected.size < 2
    const panel = el('selection')
    panel.hidden = !selected.size
    panel.replaceChildren()
    for (const id of selected) {
      const r = records.get(id)
      const remove = document.createElement('button')
      remove.type = 'button'
      remove.textContent = `${r.vendor} · ${r.product} ×`
      remove.setAttribute('aria-label', `Remove ${r.vendor} ${r.product} from comparison`)
      remove.onclick = () => {
        selected.delete(id)
        if (selected.size < 2) comparing = false
        render()
      }
      panel.append(remove)
    }
    for (const input of document.querySelectorAll('[data-pick]')) {
      input.disabled = !input.checked && selected.size >= 3
    }
  }
  function render() {
    const filters = Object.fromEntries(fields.map(k => [k,el(k).value]))
    const result = comparing ? [...selected].map(id => records.get(id)) :
      single ? [records.get(single)].filter(Boolean) : filterRows(rows, filters)
    const count = new Set(result.map(r => r.vendor)).size
    el('count').textContent = `${result.length} of ${rows.length} records · ${count} ${count === 1 ? 'provider or access point' : 'providers or access points'}`
    const mode = filters.mode
    el('modeLink').innerHTML = single ? ' · <a href="./">All offers</a>' :
      mode && !comparing ? ` · <a href="../#opt-${related[mode] || mode}">Related guide</a>` : ''
    el('results').classList.toggle('compare', comparing)
    el('results').innerHTML = !result.length ? '<p>No matching records. Reset filters to see all offers.</p>' :
      comparing ? comparison(result) : result.map(r => card(r,selected)).join('')
    el('hint').hidden = comparing
    if (single && result.length) el('results').querySelector('details').open = true
    showSelection()
    updateURL()
  }
  el('filters').onsubmit = e => e.preventDefault()
  el('filters').oninput = () => { single = null; comparing = false; render() }
  el('filters').onreset = e => {
    e.preventDefault()
    selected.clear()
    single = null
    comparing = false
    for (const key of fields) el(key).value = ''
    render()
  }
  el('results').onchange = event => {
    const id = event.target.dataset.pick
    if (!id || !records.has(id)) return
    if (event.target.checked) selected.add(id)
    else selected.delete(id)
    showSelection()
  }
  el('compare').onclick = () => {
    single = null
    comparing = !comparing
    render()
    el('selection').scrollIntoView({block:'start'})
  }
  render()
}

loadRows().then(start).catch(error => {
  el('count').textContent = 'Could not load the complete registry. Reload or open the source data below.'
  console.error(error)
})
