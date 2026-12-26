import { modes, statuses, kinds, guideTarget, loadRows, filterRows } from './registry.js?v=mobility5'
import { card, comparison } from './render.js?v=mobility5'

const el = id => document.getElementById(id)
const fields = ['mode', 'q', 'status', 'kind', 'depth', 'review']
const initial = new URLSearchParams(location.search)
const appendChoices = (id, choices) => {
  for (const [key, label] of Object.entries(choices)) el(id).add(new Option(label,key))
}

// Editorial examples only. Filters always search every record.
const examples = ['cj-sport-week','carvelle-st-week','big-cat-hour','sobe-kick','jetskifl-sun','doctor-sun']

function start(rows) {
  const records = new Map(rows.map(row => [row.id,row]))
  const selected = new Set((initial.get('compare') || '').split(',').filter(id => records.has(id)).slice(0,3))
  let single = initial.get('offer')
  if (!records.has(single)) single=null
  let comparing = selected.size >= 2 && !single
  let expanded = initial.get('list')==='all'
  appendChoices('mode', Object.fromEntries(Object.entries(modes).map(([id,name]) =>
    [id, `${name} (${rows.filter(r => r.modes.includes(id)).length})`])))
  appendChoices('kind', kinds)
  appendChoices('status', statuses)
  for (const key of fields) el(key).value = initial.get(key) || ''

  el('search-panel').open=!comparing && !single && (expanded || fields.some(key=>el(key).value))
  function updateURL() {
    const query = new URLSearchParams()
    for (const key of fields) if (el(key).value) query.set(key, el(key).value)
    if (single) query.set('offer', single)
    if (expanded && !single && !comparing && !query.size) query.set('list','all')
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
        if (selected.size < 2 && comparing) {comparing=false;expanded=true;el('search-panel').open=true}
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
    const curated = !Object.values(filters).some(Boolean) && !expanded && !single && !comparing
    el('show-more').hidden=!curated
    el('show-more').textContent='Show all '+rows.length+' records'
    document.body.classList.toggle('specific',!!single||comparing)
    el('results').classList.toggle('single',!!single)
    const result = curated ? examples.map(id=>records.get(id)).filter(Boolean) : comparing ? [...selected].map(id => records.get(id)) :
      single ? [records.get(single)].filter(Boolean) : filterRows(rows, filters)
    if(filters.mode && !comparing && !single) {
      // Preserve the registry order after the dated shortlist.
      const priority=[...examples,'cj-mobility','cj-sport-pair','cj-elite-pair','cj-sport-split','cj-elite-split','cj-go-chair','blue-moon-sun','ezebike-day','ezebike-trial','carvelle-st','big-cat-pair','cloud-manual','cloud-seated']
      const rank=r=>priority.includes(r.id)?priority.indexOf(r.id):priority.length
      result.sort((a,b)=>rank(a)-rank(b))
    }
    const count = new Set(result.map(r => r.vendor)).size
    el('count').textContent = `${result.length} of ${rows.length} records · ${count} ${count === 1 ? 'provider or access point' : 'providers or access points'}`
    if(curated) el('count').textContent='Six examples · '+rows.length+' searchable records'
    const mode = filters.mode
    el('modeLink').innerHTML = single ? ` · <a href="?mode=${result[0].modes[0]}">Similar offers</a> · <a href="../#${guideTarget(result[0].modes[0])}">Mode guide</a> · <a href="?list=all">All offers</a>` :
      mode && !comparing ? ` · <a href="../#${guideTarget(mode)}">Related guide</a>` : ''
    el('results').classList.toggle('compare', comparing)
    el('results').innerHTML = !result.length ? '<p>No matches. Clear a filter or reset to see the starting examples.</p>' :
      comparing ? comparison(result) : result.map(r => card(r,selected)).join('')
    el('hint').hidden = comparing || !!single
    if (single && result.length) el('results').querySelector('details.terms').open = true
    showSelection()
    updateURL()
  }
  el('show-more').onclick=()=>{expanded=true;render();el('count').scrollIntoView({block:'center'})}
  el('filters').onsubmit = e => e.preventDefault()
  el('filters').oninput = () => { single = null; comparing = false; render() }
  el('filters').onreset = e => {
    e.preventDefault()
    selected.clear()
    expanded=false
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
    if(!comparing)expanded=true
    el('search-panel').open=!comparing
    render()
    el('selection').scrollIntoView({block:'start'})
  }
  render()
}

loadRows().then(start).catch(error => {
  el('count').textContent = 'Could not load the complete registry. Reload or open the source data below.'
  console.error(error)
})
