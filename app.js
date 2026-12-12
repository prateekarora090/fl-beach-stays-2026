/* Florida Beach Stays 2026 — 100% Feature-Parity + Live Dec 12 Interactive App */
let DATA = null;
let MAP = null;
let MAP_READY = false;
let MAP_MARKERS = [];

const STATE = {
  hotelMode: 'five',
  preset: 'all',
  selectedTraceId: 'lyfe4111',
  selectedMapId: 'lyfe4111',
  mapRegion: 'all',
  showFoodPois: true,
  h2h: ['lyfe4111', 'w_rescue', 'bw6'],
  weights: { beach: 5, food: 4, together: 4, family: 4, price: 3, space: 2 },
  showAllRanked: false,
  votes: loadVotes(),
  galleryCat: {},
  lb: { stayId: null, photos: [], idx: 0 }
};

function loadVotes() {
  try { return JSON.parse(localStorage.getItem('fl_beach_votes_v2') || '{}'); }
  catch { return {}; }
}
function saveVotes() {
  try { localStorage.setItem('fl_beach_votes_v2', JSON.stringify(STATE.votes)); } catch {}
}
function imgSrc(rel) {
  if (!rel) return '';
  if (window.__EMBEDDED_THUMBS__ && window.__EMBEDDED_THUMBS__[rel]) {
    return window.__EMBEDDED_THUMBS__[rel];
  }
  return './' + rel;
}
function getQuote(o) {
  const qs = o.quotes || [];
  if (!qs.length) return null;
  if (o.type === 'hotel') {
    const exact = qs.find(q => q.key === STATE.hotelMode);
    if (exact) return exact;
  }
  return qs[0];
}
function getPrice(o) {
  if (!o.available && o.liveStatus !== 'booked') return null;
  const q = getQuote(o);
  if (!q) return null;
  return q.cmp ?? q.total ?? null;
}
function getUnits(o) {
  const q = getQuote(o);
  if (q && q.units) return q.units;
  return o.together?.units ?? null;
}
function getBeds(o) {
  const q = getQuote(o);
  return q?.bedrooms ?? o.bedCount ?? null;
}
function getSqft(o) {
  const q = getQuote(o);
  return q?.sqft ?? null;
}
function isFreeCancel(o) {
  const k = getQuote(o)?.cancel?.kind;
  return k === 'date' || k === 'refundable';
}
function cancelSortRank(o) {
  const c = getQuote(o)?.cancel;
  if (!c) return 0;
  if (c.kind === 'date' && c.date) return Number(c.date.replace(/-/g, ''));
  if (c.kind === 'refundable') return 20261215;
  if (c.kind === '24h') return 100;
  return 0;
}
function normRating(o) {
  if (!o.rating?.score) return 0;
  return o.rating.scale === 5 ? o.rating.score * 2 : o.rating.score;
}
function fmtMoney(v) {
  if (v == null || isNaN(v)) return '—';
  return '$' + Math.round(v).toLocaleString();
}
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function mdInline(s) {
  if (!s) return '';
  let out = esc(s);
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1 ↗</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/`([^`]+)`/g, '<span class="inline-tag">$1</span>');
  return out;
}
function tierColor(o) {
  if (!o.available) return '#9CA3AF';
  if (o.tier === 'new_gem') return '#177245';
  if (o.tier === 'shortlist') return '#0F6E6E';
  if (o.tier === 'finds') return '#C86D2D';
  if (o.tier === 'fallback') return '#2D6A9F';
  if (o.tier === 'other') return '#6E5296';
  return '#6F7773';
}

function calcScores(o) {
  const p = getPrice(o);
  const u = getUnits(o);
  const sq = getSqft(o);
  const f10 = o.food?.n10 ?? 0;
  const bcat = o.beach?.cat || 'drive';
  const bmins = o.beach?.walkEquiv ?? o.beach?.mins ?? 30;

  const sPrice = p == null ? 0 : Math.max(0, Math.min(100, Math.round((1 - (p - 5500) / (38500 - 5500)) * 100)));
  const sSpace = sq ? Math.min(100, Math.round((sq / 5318) * 100)) : null;
  const sTogether = u === 1 ? 100 : u === 2 ? (o.id === 'hyde' ? 80 : 72) : u === 3 ? (o.type === 'condo' ? 38 : 18) : 5;
  const sFood = Math.min(100, Math.round((Math.log1p(f10) / Math.log1p(313)) * 100));
  const sBeach = bcat === 'sand' ? 100 : bcat === 'lane' ? Math.max(84, 96 - bmins * 4) : bcat === 'drive' ? 0 : Math.max(10, 86 - bmins * 6);
  const sFamily = o.sdVibe != null
    ? Math.round(((o.sdVibe * 0.38) + ((o.wfh ?? 6) * 0.30) + ((o.baby ?? 6) * 0.32)) * 10)
    : (bcat === 'sand' ? 56 : 42) + (o.kitchen === 'full' ? 14 : o.kitchen === 'kitchenette' ? 6 : 0);

  const w = STATE.weights;
  let num = sBeach * w.beach + sFood * w.food + sTogether * w.together + sFamily * w.family + sPrice * w.price;
  let den = w.beach + w.food + w.together + w.family + w.price;
  if (sSpace != null) { num += sSpace * w.space; den += w.space; }
  const fit = (!o.available || p == null || den === 0) ? 0 : Math.round(num / den);
  return { fit, sPrice, sSpace, sTogether, sFood, sBeach, sFamily };
}

function getFiltered() {
  const q = document.getElementById('fSearch').value.trim().toLowerCase();
  const region = document.getElementById('fRegion').value;
  const type = document.getElementById('fType').value;
  const tier = document.getElementById('fTier').value;
  const maxUnits = document.getElementById('fUnits').value;
  const walk = document.getElementById('fWalk').value;
  const minFood = Number(document.getElementById('fFood').value);
  const minBeds = Number(document.getElementById('fBeds').value);
  const maxBudget = Number(document.getElementById('fBudget').value);
  const incPriced = document.getElementById('swPriced').checked;
  const fullKitchen = document.getElementById('swKitchen').checked;
  const hasPool = document.getElementById('swPool').checked;
  const freeCan = document.getElementById('swCancel').checked;
  const fromDoc = document.getElementById('swDoc')?.checked;
  const pricedOnly = document.getElementById('swPricedOnly')?.checked;
  const availOnly = document.getElementById('swAvail').checked;

  let list = DATA.options.filter(o => {
    if (!incPriced && o.tier === 'priced') return false;
    if (availOnly && !o.available) return false;
    if (fromDoc && !o.inDoc) return false;
    if (pricedOnly && getPrice(o) == null) return false;
    if (fullKitchen && o.kitchen !== 'full') return false;
    if (hasPool && (!o.pool || o.pool === 'none')) return false;
    if (freeCan && !isFreeCancel(o)) return false;
    if (region !== 'all' && o.region !== region) return false;
    if (type !== 'all' && o.type !== type) return false;
    if (tier !== 'all' && o.tier !== tier) return false;

    const p = getPrice(o);
    if (p != null && p > maxBudget) return false;

    const u = getUnits(o);
    if (maxUnits !== 'all' && (u == null || u > Number(maxUnits))) return false;

    const beds = getBeds(o) || 0;
    if (minBeds > 0 && beds < minBeds) return false;

    const f10 = o.food?.n10 ?? 0;
    if (minFood > 0 && f10 < minFood) return false;

    const bcat = o.beach?.cat;
    const bmins = o.beach?.walkEquiv ?? o.beach?.mins ?? 999;
    if (walk === 'sand' && bcat !== 'sand') return false;
    if (walk === '1' && bmins > 1) return false;
    if (walk === '3' && bmins > 3) return false;
    if (walk === '5' && bmins > 5) return false;
    if (walk === '10' && bmins > 10) return false;

    if (STATE.preset === 'new_gems' && o.tier !== 'new_gem') return false;
    if (STATE.preset === 'one_home_5m' && !(u === 1 && bmins <= 5)) return false;
    if (STATE.preset === 'w_style' && !(u != null && u <= 2 && o.kitchen === 'full' && o.available)) return false;
    if (STATE.preset === 'food_30' && f10 < 30) return false;
    if (STATE.preset === 'doc' && !o.inDoc) return false;
    if (STATE.preset === 'votes' && !STATE.votes[o.id]) return false;

    if (q) {
      const hay = [o.name, o.short, o.area, o.region, o.verdict, o.liveLabel, o.liveNote, o.visualSummary, o.food?.cafe?.n, ...(o.flags || [])].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sort = document.getElementById('fSort').value;
  const tierOrder = { new_gem: 0, shortlist: 1, finds: 2, fallback: 3, other: 4, priced: 5 };
  list.sort((a, b) => {
    if (sort === 'list') {
      const d = (tierOrder[a.tier] ?? 9) - (tierOrder[b.tier] ?? 9);
      if (d !== 0) return d;
      return calcScores(b).fit - calcScores(a).fit;
    }
    if (sort === 'fit') return calcScores(b).fit - calcScores(a).fit;
    if (sort === 'priceAsc') return (getPrice(a) ?? 999999) - (getPrice(b) ?? 999999);
    if (sort === 'priceDesc') return (getPrice(b) ?? -1) - (getPrice(a) ?? -1);
    if (sort === 'space') return (getSqft(b) ?? -1) - (getSqft(a) ?? -1);
    if (sort === 'beach') return (a.beach?.cat === 'sand' ? 0 : (a.beach?.walkEquiv ?? 999)) - (b.beach?.cat === 'sand' ? 0 : (b.beach?.walkEquiv ?? 999));
    if (sort === 'food') return (b.food?.n10 ?? 0) - (a.food?.n10 ?? 0);
    if (sort === 'together') return (getUnits(a) ?? 99) - (getUnits(b) ?? 99);
    if (sort === 'cancel') return cancelSortRank(b) - cancelSortRank(a);
    if (sort === 'rating') return normRating(b) - normRating(a);
    return 0;
  });
  return list;
}

/* SECTION 1A: 5-ROW DOT PLOT WITH FADED CONTEXT MARKS */
function renderDotPlot(items) {
  const svg = document.getElementById('dotPlotSvg');
  const shownIds = new Set(items.map(o => o.id));
  const allPriced = DATA.options.filter(o => getPrice(o) != null);
  const hiddenCount = allPriced.filter(o => !shownIds.has(o.id)).length;
  const fl = document.getElementById('fadedLegend');
  if (fl) fl.textContent = hiddenCount > 0 ? `Faded marks are hidden by your filters (${hiddenCount}).` : '';

  const W = 1120, left = 138, right = 48, pw = W - left - right;
  const rows = [
    { key: 'sPrice', label: 'Price', lo: '$38k+', hi: '$5k (cheaper)' },
    { key: 'sSpace', label: 'Space', lo: 'Small', hi: '5,318 sq ft' },
    { key: 'sTogether', label: 'Together', lo: 'Hotel rooms', hi: 'One roof' },
    { key: 'sFood', label: 'Food on foot', lo: '0 places', hi: '313 places' },
    { key: 'sBeach', label: 'Beach', lo: 'Drive', hi: 'On the sand' }
  ];
  const rowY = i => 36 + i * 48;
  const sx = v => left + (Math.max(0, Math.min(100, v)) / 100) * pw;

  let out = '';
  rows.forEach((r, i) => {
    const y = rowY(i);
    out += `<text x="${left - 14}" y="${y + 4}" text-anchor="end" font-size="13" font-weight="600" fill="#1A1E1C">${r.label}</text>`;
    out += `<line x1="${left}" y1="${y}" x2="${W - right}" y2="${y}" stroke="#DDD6C8" stroke-width="2" />`;
    out += `<text x="${left}" y="${y + 18}" font-size="11" fill="#7A827D">${r.lo}</text>`;
    out += `<text x="${W - right}" y="${y + 18}" text-anchor="end" font-size="11" fill="#7A827D">${r.hi}</text>`;
  });

  const traced = allPriced.find(o => o.id === STATE.selectedTraceId);
  if (traced) {
    const sc = calcScores(traced);
    const pts = [];
    rows.forEach((r, i) => { if (sc[r.key] != null) pts.push(`${sx(sc[r.key])},${rowY(i)}`); });
    if (pts.length > 1) {
      out += `<polyline points="${pts.join(' ')}" fill="none" stroke="${tierColor(traced)}" stroke-width="2.2" stroke-dasharray="4 3" opacity="0.88" />`;
    }
  }

  // Draw faded marks first, then active marks on top
  const ordered = [
    ...allPriced.filter(o => !shownIds.has(o.id)),
    ...allPriced.filter(o => shownIds.has(o.id) && o.id !== STATE.selectedTraceId),
    ...(traced ? [traced] : [])
  ];

  ordered.forEach((o, idx) => {
    const sc = calcScores(o);
    const isSel = o.id === STATE.selectedTraceId;
    const isShown = shownIds.has(o.id);
    const col = isShown ? tierColor(o) : '#B8B3A8';
    const op = isSel ? 1 : isShown ? 0.84 : 0.22;
    const jitter = ((idx % 5) - 2) * 2.2;
    rows.forEach((r, i) => {
      if (sc[r.key] == null) return;
      const x = sx(sc[r.key]);
      const y = rowY(i) + (isSel ? 0 : jitter);
      const rad = isSel ? 7 : isShown ? 4.8 : 3.6;
      const fill = o.available ? col : '#fff';
      const stroke = isSel ? '#1A1E1C' : (o.available ? '#fff' : col);
      out += `<g style="cursor:pointer" onclick="traceDot('${o.id}')" onmouseenter="traceDot('${o.id}')">`;
      if (o.type === 'house') {
        out += `<rect x="${x - rad}" y="${y - rad}" width="${rad * 2}" height="${rad * 2}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2 : 1.2}" opacity="${op}" />`;
      } else if (o.type === 'condo') {
        out += `<polygon points="${x},${y - rad - 1} ${x + rad + 1},${y} ${x},${y + rad + 1} ${x - rad - 1},${y}" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2 : 1.2}" opacity="${op}" />`;
      } else {
        out += `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2 : 1.2}" opacity="${op}" />`;
      }
      out += `<title>${esc(o.short)} · ${fmtMoney(getPrice(o))} · ${esc(o.beach?.catLabel)}</title></g>`;
    });
  });

  svg.innerHTML = out;
  updateDotTraceBar();
}

function traceDot(id) {
  STATE.selectedTraceId = id;
  renderDotPlot(getFiltered());
}
function updateDotTraceBar() {
  const bar = document.getElementById('dotTraceBar');
  const o = DATA.options.find(x => x.id === STATE.selectedTraceId);
  if (!o) return;
  const sc = calcScores(o);
  const hero = o.photos?.[0]?.thumb ? `<img src="${imgSrc(o.photos[0].thumb)}" alt="" class="row-thumb" onclick="openLightbox('${o.id}',0)" />` : '';
  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
      ${hero}
      <div>
        <strong>${esc(o.name)}</strong> <span class="pill ${o.tier === 'new_gem' ? 'pill-new' : ''}">${esc(o.liveLabel)}</span>
        <div style="font-size:12px;color:var(--muted);margin-top:2px;">
          Price: <strong>${fmtMoney(getPrice(o))}</strong> · Space: <strong>${getSqft(o) ? getSqft(o).toLocaleString() + ' sq ft' : 'n/a'}</strong> · Together: <strong>${getUnits(o) === 1 ? 'One roof' : (getUnits(o) || '—') + ' units'}</strong> · Food (10m): <strong>${o.food?.n10 ?? 0} (${o.food?.cafes10 ?? 0} cafes)</strong> · Beach: <strong>${esc(o.beach?.catLabel)}</strong> · Fit: <strong>${sc.fit}/100</strong>
        </div>
      </div>
    </div>
    <div style="display:flex;gap:6px;">
      <button class="btn btn-sm" onclick="showOnMap('${o.id}')">Show on map</button>
      <button class="btn btn-primary btn-sm" onclick="jumpToStay('${o.id}')">Open details →</button>
    </div>
  `;
}

/* SECTION 1B: GROUPED SORTABLE TABLE */
function statusPill(o) {
  if (o.tier === 'new_gem') return `<span class="pill pill-new">${esc(o.liveLabel)}</span>`;
  if (o.liveStatus === 'booked' || !o.available) return `<span class="pill pill-booked">${esc(o.liveLabel)}</span>`;
  if (o.liveStatus === 'open') return `<span class="pill pill-open">${esc(o.liveLabel)}</span>`;
  if (o.liveStatus === 'partial' || o.liveStatus === 'limited') return `<span class="pill pill-warn">${esc(o.liveLabel)}</span>`;
  return `<span class="pill">${esc(o.liveLabel)}</span>`;
}
function togetherPips(u) {
  const filled = u === 1 ? 5 : u === 2 ? 4 : u === 3 ? 2 : 1;
  return `<span class="pips" title="${u ? u + ' unit(s)' : 'n/a'}">${[1,2,3,4,5].map(i => `<span class="pip ${i <= filled ? 'on' : ''}"></span>`).join('')}</span>`;
}

function renderTable(items) {
  const sort = document.getElementById('fSort').value;
  document.querySelectorAll('table.stays-table th.sortable').forEach(th => {
    th.classList.toggle('sorted', th.dataset.sort === sort || (th.dataset.sort === 'priceAsc' && sort === 'priceDesc'));
  });
  const tbody = document.getElementById('staysTbody');
  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:30px;color:var(--muted);">No options match these filters. Loosen one, or click Reset filters.</td></tr>`;
    return;
  }
  let html = '';
  let lastTier = null;
  const tierTitles = {
    new_gem: 'New Dec 12 Live Gems (W Rescue, Direct On-Sand Condos & Houses)',
    shortlist: 'Original Shortlist (Live Status Updated Dec 12)',
    finds: 'From Your Doc',
    fallback: 'Resort Fallback',
    other: 'Other Rentals Priced',
    priced: 'Price-Check Hotels (24)'
  };

  items.forEach(o => {
    if (sort === 'list' && o.tier !== lastTier) {
      lastTier = o.tier;
      const cnt = items.filter(x => x.tier === o.tier).length;
      html += `<tr class="group-row"><td colspan="9">${tierTitles[o.tier] || o.tierLabel} (${cnt})</td></tr>`;
    }
    const sc = calcScores(o);
    const p = getPrice(o);
    const u = getUnits(o);
    const q = getQuote(o);
    const checked = STATE.h2h.includes(o.id) ? 'checked' : '';
    const hero = o.photos?.[0]?.thumb
      ? `<img src="${imgSrc(o.photos[0].thumb)}" alt="${esc(o.short)}" class="row-thumb" loading="lazy" onclick="event.stopPropagation();openLightbox('${o.id}',0)" title="Click to view ${o.photos.length} photos" />`
      : `<div class="row-thumb" style="display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--muted);">Hotel</div>`;
    const beachTone = o.beach?.cat === 'sand' ? 'color:var(--emerald);font-weight:700;' : o.beach?.cat === 'lane' ? 'color:var(--teal);font-weight:600;' : (o.beach?.cat === 'bridge' || o.beach?.cat === 'drive') ? 'color:var(--red);' : '';
    const vote = STATE.votes[o.id];
    const voteTag = vote ? ` <span class="pill pill-open">${esc(vote)}</span>` : '';

    html += `
      <tr class="stay-row ${!o.available ? 'unavail' : ''}" onclick="jumpToStay('${o.id}')" style="cursor:pointer;">
        <td onclick="event.stopPropagation()"><input type="checkbox" ${checked} onchange="toggleH2H('${o.id}')" style="width:16px;height:16px;accent-color:var(--teal);cursor:pointer;" /></td>
        <td>
          <div style="display:flex;align-items:center;gap:8px;">
            ${hero}
            <div>
              <div style="font-weight:600;display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <span class="shape shape-${o.type}" style="background:${tierColor(o)}"></span>
                <span>${esc(o.short)}</span>
                ${o.photos?.length ? `<span style="font-size:11px;color:var(--muted);font-weight:400;">(${o.photos.length})</span>` : ''}
                ${voteTag}
              </div>
              <div style="font-size:11.5px;color:var(--muted);">${esc(o.area)} · ${o.rating?.score ? `${o.rating.score}/${o.rating.scale} (${o.rating.count})` : 'No score'}</div>
            </div>
          </div>
        </td>
        <td>${statusPill(o)}</td>
        <td>
          <div style="font-weight:700;font-variant-numeric:tabular-nums;">${o.available ? sc.fit : '—'}</div>
          <div class="meter-bar"><div class="meter-fill" style="width:${sc.fit}%"></div></div>
        </td>
        <td style="font-variant-numeric:tabular-nums;">
          <div style="font-weight:700;font-size:14px;">${fmtMoney(p)}</div>
          <div style="font-size:11px;color:var(--muted);">${esc(q?.label || o.availNote || '')}</div>
        </td>
        <td style="font-size:12px;">
          <div style="display:flex;align-items:center;gap:5px;">${togetherPips(u)} <strong>${u === 1 ? '1 roof' : (u ? u + ' units' : '—')}</strong> · ${getBeds(o) ? getBeds(o) + ' BR' : '—'}</div>
          <div style="font-size:11px;color:var(--muted);">${getSqft(o) ? getSqft(o).toLocaleString() + ' sq ft' : 'sq ft n/a'} · ${o.kitchen === 'full' ? 'Kitchen' : o.kitchen || 'none'}</div>
        </td>
        <td style="font-size:12px;">
          <div style="${beachTone}">${esc(o.beach?.catLabel || '—')}${o.beach?.mins && o.beach.cat !== 'sand' ? ` · ${o.beach.mins}m` : ''}</div>
          <div style="font-size:11px;color:var(--muted);max-width:155px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(o.beach?.crossing)}">${esc(o.beach?.crossing || '')}</div>
        </td>
        <td style="font-size:12px;">
          <div><strong>${o.food?.n10 ?? 0}</strong> · <strong>${o.food?.cafes10 ?? 0}</strong> cafes</div>
          <div style="font-size:11px;color:var(--muted);max-width:150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(o.food?.cafe?.n || '')}">${esc(o.food?.cafe?.n || 'No cafe in 10m')}</div>
        </td>
        <td style="font-size:11.5px;">
          ${o.sdVibe != null ? `<div style="font-weight:600;font-variant-numeric:tabular-nums;">V:${o.sdVibe} · W:${o.wfh} · B:${o.baby}</div>` : `<div style="color:var(--muted);">Price-check</div>`}
          <div style="font-size:11px;color:var(--muted);">${esc(q?.cancel?.label || '—')}</div>
        </td>
      </tr>
    `;
  });
  tbody.innerHTML = html;
}

function sortByCol(key) {
  const sel = document.getElementById('fSort');
  if (key === 'priceAsc' && sel.value === 'priceAsc') sel.value = 'priceDesc';
  else sel.value = key;
  renderAll();
}

/* SECTION 2: REAL MAPLIBRE STREET MAP + 1,213 FOOD/CAFE POIs + WALKING ROUTES */
function initMap() {
  const el = document.getElementById('mapCanvas');
  if (typeof maplibregl === 'undefined') { renderFallbackSvgMap(); return; }
  try {
    MAP = new maplibregl.Map({
      container: el,
      style: 'https://tiles.openfreemap.org/styles/positron',
      center: [-80.114, 25.975],
      zoom: 10.2,
      attributionControl: true
    });
    MAP.addControl(new maplibregl.NavigationControl(), 'top-right');
    MAP.on('load', () => {
      MAP_READY = true;
      const beachFeatures = (DATA.beachPolygons || []).map(ring => ({
        type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] }, properties: {}
      }));
      MAP.addSource('beaches', { type: 'geojson', data: { type: 'FeatureCollection', features: beachFeatures } });
      MAP.addLayer({ id: 'beach-fill', type: 'fill', source: 'beaches', paint: { 'fill-color': '#E8D59B', 'fill-opacity': 0.72 } });

      const poiFeatures = (DATA.foodPois || []).map(p => ({
        type: 'Feature', geometry: { type: 'Point', coordinates: [p[0], p[1]] }, properties: { cat: p[2], name: p[3] }
      }));
      MAP.addSource('food-pois', { type: 'geojson', data: { type: 'FeatureCollection', features: poiFeatures } });
      MAP.addLayer({
        id: 'food-circles', type: 'circle', source: 'food-pois', minzoom: 12,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 3, 15, 5.5],
          'circle-color': ['match', ['get', 'cat'], 'cafe', '#D97706', 'bar', '#7C3AED', '#C2410C'],
          'circle-stroke-width': 1, 'circle-stroke-color': '#ffffff', 'circle-opacity': 0.88
        }
      });

      const poiPopup = new maplibregl.Popup({ closeButton: false, closeOnClick: false });
      MAP.on('mouseenter', 'food-circles', e => {
        MAP.getCanvas().style.cursor = 'pointer';
        const f = e.features[0];
        poiPopup.setLngLat(f.geometry.coordinates).setHTML(`<div style="font-size:12px;"><strong>${esc(f.properties.name)}</strong><br><span style="color:#666;text-transform:capitalize;">${esc(f.properties.cat)}</span></div>`).addTo(MAP);
      });
      MAP.on('mouseleave', 'food-circles', () => { MAP.getCanvas().style.cursor = ''; poiPopup.remove(); });

      MAP.addSource('walk-route', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      MAP.addLayer({
        id: 'walk-route-line', type: 'line', source: 'walk-route',
        paint: { 'line-color': '#1A1E1C', 'line-width': 3, 'line-dasharray': [2, 2] }
      });

      syncMapMarkers(getFiltered());
      selectMapStay(STATE.selectedMapId, false);
    });
  } catch { renderFallbackSvgMap(); }
}

function syncMapMarkers(items) {
  if (!MAP_READY || !MAP) { renderMapDir(items); return; }
  MAP_MARKERS.forEach(m => m.remove());
  MAP_MARKERS = [];

  items.forEach(o => {
    if (o.lat == null || o.lng == null) return;
    const el = document.createElement('div');
    const col = tierColor(o);
    const isSel = o.id === STATE.selectedMapId;
    el.style.width = isSel ? '18px' : '13px';
    el.style.height = isSel ? '18px' : '13px';
    el.style.background = o.available ? col : '#fff';
    el.style.border = isSel ? '3px solid #1A1E1C' : `2px solid ${o.available ? '#fff' : '#888'}`;
    el.style.borderRadius = o.type === 'hotel' ? '999px' : '3px';
    if (o.type === 'condo') el.style.transform = 'rotate(45deg)';
    el.style.boxShadow = '0 1px 4px rgba(0,0,0,0.32)';
    el.style.cursor = 'pointer';
    el.title = `${o.short} · ${fmtMoney(getPrice(o))} · ${o.beach?.catLabel}`;
    el.addEventListener('click', () => selectMapStay(o.id, true));

    MAP_MARKERS.push(new maplibregl.Marker({ element: el }).setLngLat([o.lng, o.lat]).addTo(MAP));
  });
  renderMapDir(items);
}

function renderMapDir(items) {
  const dir = document.getElementById('mapDir');
  const byReg = {};
  items.forEach(o => { (byReg[o.region] = byReg[o.region] || []).push(o); });
  dir.innerHTML = Object.entries(byReg).map(([reg, arr]) => `
    <div class="map-dir-group">${esc(reg)} (${arr.length})</div>
    ${arr.map(o => `
      <button class="map-dir-item ${STATE.selectedMapId === o.id ? 'active' : ''}" onclick="selectMapStay('${o.id}', true)">
        <span style="display:flex;align-items:center;gap:7px;min-width:0;overflow:hidden;">
          <span class="shape shape-${o.type}" style="background:${tierColor(o)}"></span>
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(o.short)}</span>
        </span>
        <span style="font-variant-numeric:tabular-nums;color:var(--muted);flex-shrink:0;font-size:12px;">${fmtMoney(getPrice(o))} · ${o.beach?.cat === 'sand' ? 'sand' : (o.beach?.mins ? o.beach.mins + 'm' : 'drv')}</span>
      </button>
    `).join('')}
  `).join('');
}

function selectMapStay(id, zoomTo, fitWalk = false) {
  STATE.selectedMapId = id;
  const o = DATA.options.find(x => x.id === id);
  if (!o) return;
  if (MAP_READY && MAP) {
    const route = o.beach?.route;
    const fc = route && route.length > 1
      ? { type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: route } }] }
      : { type: 'FeatureCollection', features: [] };
    MAP.getSource('walk-route')?.setData(fc);

    if (fitWalk && route && route.length > 1) {
      const bounds = route.reduce((b, pt) => b.extend(pt), new maplibregl.LngLatBounds(route[0], route[0]));
      bounds.extend([o.lng, o.lat]);
      MAP.fitBounds(bounds, { padding: { top: 80, right: 80, bottom: 210, left: 80 }, maxZoom: 16.5, duration: 700 });
    } else if (zoomTo && o.lat && o.lng) {
      MAP.flyTo({ center: [o.lng, o.lat], zoom: 15.2, duration: 700 });
    }
    syncMapMarkers(getFiltered());
  }
  const pop = document.getElementById('mapPopup');
  const hero = o.photos?.[0]?.thumb ? `<img src="${imgSrc(o.photos[0].thumb)}" alt="" class="map-popup-img" onclick="openLightbox('${o.id}',0)" />` : '';
  pop.style.display = 'block';
  pop.innerHTML = `
    <div class="map-popup-top">
      ${hero}
      <div style="flex:1;min-width:0;">
        <div style="display:flex;justify-content:space-between;gap:6px;">
          <strong style="font-size:14px;">${esc(o.short)}</strong>
          <button onclick="document.getElementById('mapPopup').style.display='none'" style="border:none;background:none;cursor:pointer;color:var(--muted);">✕</button>
        </div>
        <div style="font-size:12px;color:var(--muted);">${esc(o.area)} · ${esc(o.liveLabel)}</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 8px;font-size:12px;">
      <div><div style="color:var(--muted);font-size:11px;">Total</div><strong>${fmtMoney(getPrice(o))}</strong></div>
      <div><div style="color:var(--muted);font-size:11px;">Beach</div><strong>${esc(o.beach?.catLabel)}</strong></div>
      <div><div style="color:var(--muted);font-size:11px;">Food (10m)</div><strong>${o.food?.n10 ?? 0} (${o.food?.cafes10 ?? 0} cafes)</strong></div>
    </div>
    <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">${esc(o.beach?.crossing || '')}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-primary btn-sm" onclick="jumpToStay('${o.id}')">Details and photos (${o.photos?.length || 0})</button>
      <button class="btn btn-sm" onclick="selectMapStay('${o.id}', true, true)">Show the walk</button>
    </div>
  `;
}

function showOnMap(id) {
  if (typeof STATE.view !== 'undefined' && STATE.view !== 'explorer' && typeof jumpFromGuide === 'function') {
    jumpFromGuide(id, 'map');
    return;
  }
  document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => selectMapStay(id, true, true), 250);
}
function jumpMap(reg) {
  STATE.mapRegion = reg;
  document.querySelectorAll('#mapJumpBtns .chip').forEach(b => b.classList.toggle('active', b.dataset.region === reg));
  if (!MAP_READY || !MAP) return;
  const views = {
    'all': { center: [-80.114, 25.975], zoom: 10.2 },
    'Fort Lauderdale': { center: [-80.105, 26.124], zoom: 13.4 },
    'Hollywood': { center: [-80.117, 26.013], zoom: 13.2 },
    'Sunny Isles and Surfside': { center: [-80.122, 25.915], zoom: 12.6 },
    'Miami Beach': { center: [-80.126, 25.805], zoom: 12.6 }
  };
  MAP.flyTo({ ...(views[reg] || views.all), duration: 750 });
}
function toggleFoodLayer() {
  STATE.showFoodPois = document.getElementById('toggleFoodPois').checked;
  if (MAP_READY && MAP) MAP.setLayoutProperty('food-circles', 'visibility', STATE.showFoodPois ? 'visible' : 'none');
}
function renderFallbackSvgMap() {
  document.getElementById('mapCanvas').innerHTML = `<div style="padding:24px;color:var(--muted);">MapLibre WebGL unavailable; use the right-hand directory to browse stays by area.</div>`;
}

/* SECTION 3: ALL 6 SCATTER PLOTS ("Better on both ↗" + Faded Context Marks) + PRIORITY RANKER */
function renderTradeoffs(items) {
  const shownIds = new Set(items.map(o => o.id));
  const allPriced = DATA.options.filter(o => o.available && getPrice(o) != null);
  const shownPriced = items.filter(o => o.available && getPrice(o) != null);

  // Price X-axis is reversed (39k left -> 4k right) so top-right is ALWAYS "Better on both ↗"
  const specs = [
    { title: 'Price vs beach', sub: 'Top-right = cheaper AND closer to the sand', x: o => getPrice(o), xmin: 4000, xmax: 39000, revX: true, xfmt: v => '$' + Math.round(v/1000) + 'k', y: o => calcScores(o).sBeach, ymin: 0, ymax: 105, band: true },
    { title: 'Price vs together', sub: 'Top-right = cheaper AND under one roof / ≤2 units', x: o => getPrice(o), xmin: 4000, xmax: 39000, revX: true, xfmt: v => '$' + Math.round(v/1000) + 'k', y: o => calcScores(o).sTogether, ymin: 0, ymax: 105, band: true },
    { title: 'Price vs food on foot', sub: 'Top-right = cheaper AND packed with walkable dining', x: o => getPrice(o), xmin: 4000, xmax: 39000, revX: true, xfmt: v => '$' + Math.round(v/1000) + 'k', y: o => o.food?.n10 ?? 0, ymin: 0, ymax: 320, band: true },
    { title: 'Price vs space', sub: 'Houses buy the most sq ft per dollar (unpublished omitted)', x: o => getPrice(o), xmin: 4000, xmax: 39000, revX: true, xfmt: v => '$' + Math.round(v/1000) + 'k', y: o => getSqft(o), ymin: 0, ymax: 5500, band: true },
    { title: 'Beach vs food on foot', sub: 'Your two strongest preferences together — top-right = on sand + dining', x: o => calcScores(o).sBeach, xmin: 0, xmax: 105, revX: false, xfmt: v => v === 100 ? 'Sand' : v + '', y: o => o.food?.n10 ?? 0, ymin: 0, ymax: 320, band: false },
    { title: 'Together vs beach', sub: 'Top-right = one roof / 2 units AND on or steps to sand', x: o => calcScores(o).sBeach, xmin: 0, xmax: 105, revX: false, xfmt: v => v === 100 ? 'Sand' : v + '', y: o => calcScores(o).sTogether, ymin: 0, ymax: 105, band: false }
  ];

  const keyIds = new Set(['lyfe4111','w_rescue','carillon','seacoast','marlinkey','greekgod','bw6','conrad','harbor','marg']);
  document.getElementById('scatterGrid').innerHTML = specs.map(sp => {
    const W = 380, H = 225, pl = 42, pr = 14, pt = 18, pb = 28, pw = W - pl - pr, ph = H - pt - pb;
    const sx = v => sp.revX
      ? pl + ((sp.xmax - v) / (sp.xmax - sp.xmin)) * pw
      : pl + ((v - sp.xmin) / (sp.xmax - sp.xmin)) * pw;
    const sy = v => pt + ph - ((v - sp.ymin) / (sp.ymax - sp.ymin)) * ph;

    let svg = '';
    if (sp.band) {
      const x1 = Math.min(sx(10000), sx(27000)), x2 = Math.max(sx(10000), sx(27000));
      svg += `<rect x="${x1}" y="${pt}" width="${x2 - x1}" height="${ph}" fill="#0F6E6E" opacity="0.07" />`;
    }
    svg += `<text x="${W - pr - 2}" y="${pt - 4}" text-anchor="end" font-size="10" font-weight="600" fill="#0F6E6E">Better on both ↗</text>`;

    [0, 0.5, 1].forEach(t => {
      const y = pt + ph - t * ph;
      const yv = Math.round(sp.ymin + t * (sp.ymax - sp.ymin));
      svg += `<line x1="${pl}" y1="${y}" x2="${W - pr}" y2="${y}" stroke="#EAE5DC" />`;
      svg += `<text x="${pl - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#7A827D">${yv}</text>`;
      const x = pl + t * pw;
      const xv = sp.revX ? (sp.xmax - t * (sp.xmax - sp.xmin)) : (sp.xmin + t * (sp.xmax - sp.xmin));
      svg += `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#7A827D">${sp.xfmt(xv)}</text>`;
    });

    const ordered = [...allPriced.filter(o => !shownIds.has(o.id)), ...allPriced.filter(o => shownIds.has(o.id))];
    ordered.forEach(o => {
      const xv = sp.x(o), yv = sp.y(o);
      if (xv == null || yv == null) return;
      const cx = Math.max(pl + 4, Math.min(W - pr - 4, sx(xv)));
      const cy = Math.max(pt + 4, Math.min(pt + ph - 4, sy(yv)));
      const isShown = shownIds.has(o.id);
      const col = isShown ? tierColor(o) : '#B8B3A8';
      const big = isShown && keyIds.has(o.id);
      const op = !isShown ? 0.2 : big ? 0.96 : 0.72;
      svg += `<circle cx="${cx}" cy="${cy}" r="${big ? 5.2 : isShown ? 3.8 : 3}" fill="${col}" stroke="#fff" stroke-width="1.2" opacity="${op}" style="cursor:pointer" onclick="jumpToStay('${o.id}')" onmouseenter="showScatterTip('${o.id}')"><title>${esc(o.short)} · ${fmtMoney(getPrice(o))}</title></circle>`;
    });
    return `<div class="scatter-card"><h3>${sp.title}</h3><p>${sp.sub}</p><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">${svg}</svg></div>`;
  }).join('');

  // Ranked grid
  const totalW = Object.values(STATE.weights).reduce((a, b) => a + b, 0);
  const rg = document.getElementById('rankedGrid');
  if (totalW === 0) {
    rg.innerHTML = `<div style="grid-column:1/-1;color:var(--muted);padding:12px;">Every slider is set to ignore. Raise at least one to rank the options.</div>`;
    return;
  }
  if (!shownPriced.length) {
    rg.innerHTML = `<div style="grid-column:1/-1;color:var(--muted);padding:12px;">No priced options match the filters.</div>`;
    return;
  }
  const ranked = [...shownPriced].sort((a, b) => calcScores(b).fit - calcScores(a).fit);
  const shown = STATE.showAllRanked ? ranked : ranked.slice(0, 12);
  document.getElementById('rankShowAllBtn').textContent = STATE.showAllRanked ? 'Show the top 12' : `Show all (${ranked.length})`;
  rg.innerHTML = shown.map((o, i) => {
    const sc = calcScores(o);
    const thumb = o.photos?.[0]?.thumb ? `<img src="${imgSrc(o.photos[0].thumb)}" alt="" class="rank-thumb" loading="lazy" />` : `<div class="rank-thumb" style="display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--muted);">Hotel</div>`;
    return `
      <div class="rank-item" onclick="jumpToStay('${o.id}')">
        ${thumb}
        <div style="min-width:0;flex:1;">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;">
            <span style="color:var(--muted);font-weight:600;">#${i + 1}</span>
            <strong style="color:var(--teal);">Fit ${sc.fit}/100</strong>
          </div>
          <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(o.short)}</div>
          <div style="font-size:11.5px;color:var(--muted);">${fmtMoney(getPrice(o))} · ${esc(o.beach?.catLabel)} · ${o.food?.n10 ?? 0} food</div>
        </div>
      </div>
    `;
  }).join('');
}
function showScatterTip(id) {
  const o = DATA.options.find(x => x.id === id);
  if (!o) return;
  document.getElementById('scatterTip').textContent = `${o.short} · ${fmtMoney(getPrice(o))} · ${o.beach?.catLabel} · ${o.food?.n10 ?? 0} food (${o.food?.cafes10 ?? 0} cafes) · Fit ${calcScores(o).fit}/100`;
}

/* SECTION 4: HEAD-TO-HEAD */
function renderH2H() {
  const optsHtml = `<option value="">None</option>` + DATA.options.map(o => `<option value="${o.id}">${esc(o.short)} (${fmtMoney(getPrice(o))})</option>`).join('');
  for (let i = 0; i < 3; i++) {
    const sel = document.getElementById('h2hSel' + i);
    sel.innerHTML = optsHtml;
    sel.value = STATE.h2h[i] || '';
  }
  const items = STATE.h2h.map(id => DATA.options.find(x => x.id === id)).filter(Boolean);
  if (items.length < 2) {
    document.getElementById('h2hGrid').innerHTML = `<div class="card" style="grid-column:1/-1;color:var(--muted);">Choose at least two options to compare them.</div>`;
    return;
  }
  const minP = Math.min(...items.map(o => getPrice(o) ?? 999999));
  const maxFit = Math.max(...items.map(o => calcScores(o).fit));
  const maxFood = Math.max(...items.map(o => o.food?.n10 ?? 0));
  const maxBeach = Math.max(...items.map(o => calcScores(o).sBeach));
  const minUnits = Math.min(...items.map(o => getUnits(o) ?? 99));

  document.getElementById('h2hGrid').innerHTML = items.map(o => {
    const sc = calcScores(o);
    const p = getPrice(o);
    const u = getUnits(o);
    const q = getQuote(o);
    const hero = o.photos?.[0]?.thumb
      ? `<img src="${imgSrc(o.photos[0].thumb)}" alt="${esc(o.name)}" class="h2h-hero" onclick="openLightbox('${o.id}',0)" />`
      : `<div class="h2h-hero" style="display:flex;align-items:center;justify-content:center;color:var(--muted);">Price-check hotel (no photo gallery)</div>`;

    return `
      <article class="h2h-card">
        ${hero}
        <div class="h2h-body">
          <div>
            ${statusPill(o)}
            <h3 style="margin:6px 0 2px;font-size:17px;">${esc(o.name)}</h3>
            <div style="font-size:12px;color:var(--muted);">${esc(o.area)} · ${o.photos?.length || 0} photos</div>
          </div>
          <div>
            <div class="h2h-metric"><span>Priority Fit</span><span><strong>${sc.fit}/100</strong>${sc.fit === maxFit ? '<span class="best-tag">Best of these</span>' : ''}</span></div>
            <div class="h2h-metric"><span>6–7 Night Total</span><span><strong>${fmtMoney(p)}</strong>${p === minP ? '<span class="best-tag">Best of these</span>' : ''}</span></div>
            <div class="h2h-metric"><span>Beach Access</span><span><strong>${esc(o.beach?.catLabel)}</strong>${sc.sBeach === maxBeach ? '<span class="best-tag">Best of these</span>' : ''}</span></div>
            <div class="h2h-metric"><span>Food &amp; Cafes (10m)</span><span><strong>${o.food?.n10 ?? 0} (${o.food?.cafes10 ?? 0} cafes)</strong>${(o.food?.n10 ?? 0) === maxFood ? '<span class="best-tag">Best of these</span>' : ''}</span></div>
            <div class="h2h-metric"><span>Staying Together</span><span><strong>${u === 1 ? 'One roof' : (u || '—') + ' units'} · ${getBeds(o) || '—'} BR</strong>${u === minUnits ? '<span class="best-tag">Best of these</span>' : ''}</span></div>
            <div class="h2h-metric"><span>Cancellation</span><span style="text-align:right;max-width:60%;">${esc(q?.cancel?.label || '—')}</span></div>
            ${o.sdVibe != null ? `<div class="h2h-metric"><span>Vibe / WFH / Baby</span><span><strong>${o.sdVibe} / ${o.wfh} / ${o.baby}</strong></span></div>` : ''}
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin:0;">${esc(o.liveNote || o.visualSummary || o.verdict || '')}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px;">
            <button class="btn btn-primary btn-sm" onclick="jumpToStay('${o.id}')">All ${o.photos?.length || 0} photos</button>
            <button class="btn btn-sm" onclick="showOnMap('${o.id}')">Show on map</button>
            ${(o.links || []).slice(0, 1).map(l => `<a class="btn btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* SECTION 5: ALL 35 PROFILED STAYS × GROUPED CATEGORIZED PHOTO GALLERIES + ALL 6 ACCORDIONS */
function renderProfiles(items) {
  const profiled = items.filter(o => o.profiled);
  const pricedOnly = items.filter(o => !o.profiled);
  const stack = document.getElementById('profilesStack');
  stack.innerHTML = profiled.length
    ? profiled.map(o => renderProfileCard(o)).join('')
    : `<div class="card" style="color:var(--muted);">No profiled stays match your current filters.</div>`;

  const miniWrap = document.getElementById('miniHotelsWrap');
  miniWrap.style.display = pricedOnly.length ? 'block' : 'none';
  document.getElementById('miniHotelsGrid').innerHTML = pricedOnly.map(o => {
    const p = getPrice(o);
    const q = getQuote(o);
    return `
      <div class="mini-hotel-card" id="stay-${o.id}">
        <div>
          <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start;">
            <strong style="font-size:14px;">${esc(o.name)}</strong>
            <strong style="font-size:14px;font-variant-numeric:tabular-nums;">${fmtMoney(p)}</strong>
          </div>
          <div style="color:var(--muted);margin-top:2px;">${esc(o.area)} · ${esc(o.beach?.catLabel)} · ${o.food?.n10 ?? 0} food (${o.food?.cafes10 ?? 0} cafes)</div>
          <div style="margin-top:6px;">${statusPill(o)}</div>
          ${o.liveNote ? `<p style="margin:6px 0 0;color:var(--ink);font-size:12px;">${esc(o.liveNote)}</p>` : `<p style="margin:6px 0 0;color:var(--muted);font-size:12px;">${esc(o.verdict || o.availNote || '')}</p>`}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <button class="btn btn-sm" onclick="showOnMap('${o.id}')">Show on map</button>
          ${(o.links?.[0]) ? `<a href="${esc(o.links[0].url)}" target="_blank" rel="noopener" style="font-weight:600;">${esc(o.links[0].label)} ↗</a>` : `<span style="color:var(--muted);font-size:11.5px;">${esc(q?.cancel?.label || '—')}</span>`}
        </div>
      </div>
    `;
  }).join('');
}

function renderGroupedGallery(o, activeCat) {
  const photos = o.photos || [];
  if (!photos.length) return '';
  if (activeCat !== 'All') {
    const filtered = photos.filter(ph => (ph.cat || 'Gallery') === activeCat);
    return `<div class="gallery-grid">${filtered.map(ph => {
      const idx = photos.indexOf(ph);
      return `<div class="gallery-tile" onclick="openLightbox('${o.id}', ${idx})" title="${esc(ph.cap)}"><img src="${imgSrc(ph.thumb)}" alt="${esc(ph.cap)}" loading="lazy" /><span class="tile-cat">${esc(ph.cat || '')}</span></div>`;
    }).join('')}</div>`;
  }
  // Group cleanly under category subheadings just like fl-beach-stays-2026.pplx.app!
  const order = ['Beach and location', 'Living and kitchen', 'Bedrooms', 'Bathrooms', 'Pool and outdoor', 'Dining and amenities', 'Plans and notices'];
  const groups = {};
  photos.forEach((ph, idx) => {
    const c = ph.cat || 'Gallery';
    (groups[c] = groups[c] || []).push({ ph, idx });
  });
  const sortedKeys = Object.keys(groups).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  return sortedKeys.map(cat => `
    <div class="gallery-group">
      <div class="gallery-group-head">${esc(cat)} (${groups[cat].length})</div>
      <div class="gallery-grid">
        ${groups[cat].map(({ ph, idx }) => `
          <div class="gallery-tile" onclick="openLightbox('${o.id}', ${idx})" title="${esc(ph.cap)}">
            <img src="${imgSrc(ph.thumb)}" alt="${esc(ph.cap)}" loading="lazy" />
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderProfileCard(o) {
  const sc = calcScores(o);
  const p = getPrice(o);
  const q = getQuote(o);
  const photos = o.photos || [];
  const cats = ['All', ...new Set(photos.map(ph => ph.cat || 'Gallery'))];
  const activeCat = STATE.galleryCat[o.id] || 'All';
  const vote = STATE.votes[o.id] || '';
  const voteOpts = ['Wife Loves', 'Husband Loves', 'Shortlist', 'Ruled Out'];

  return `
    <article class="profile-card ${o.tier === 'new_gem' ? 'is-new' : ''}" id="stay-${o.id}">
      <div class="profile-header">
        <div class="profile-hero-wrap" onclick="openLightbox('${o.id}', 0)">
          <img src="${imgSrc(photos[0]?.thumb)}" alt="${esc(o.name)}" loading="lazy" />
          <span class="photo-count-badge">View all ${photos.length} photos</span>
        </div>

        <div>
          <div class="profile-title-row">
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                ${statusPill(o)}
                <span class="pill">${esc(o.tierLabel)}</span>
                ${o.inDoc ? `<span class="pill">In your doc</span>` : ''}
              </div>
              <h3 class="profile-title">${esc(o.name)}</h3>
              <div style="font-size:13px;color:var(--muted);margin-top:3px;">${esc(o.area)} · ${esc(o.typeLabel)} · ${o.rating?.score ? `${o.rating.score}/${o.rating.scale} (${o.rating.count} reviews, ${o.rating.src})` : 'Unrated'}</div>
            </div>
            <div class="profile-price-box">
              <div class="profile-price">${fmtMoney(p)}</div>
              <div style="font-size:12px;color:var(--muted);">${esc(q?.label || o.availNote || '')} · Fit <strong>${sc.fit}/100</strong></div>
              <div style="font-size:12px;color:var(--teal);font-weight:600;">${esc(q?.cancel?.label || '')}</div>
            </div>
          </div>

          <p style="margin:10px 0 0;font-size:14px;">${esc(o.verdict || '')}</p>

          ${o.liveNote ? `<div class="live-banner ${o.liveStatus === 'booked' ? 'booked' : ''}"><strong>Dec 12 Live Check:</strong> ${esc(o.liveNote)}</div>` : ''}

          <div class="stat-strip">
            <div><div class="stat-k">Beach &amp; crossing</div><div class="stat-v">${esc(o.beach?.catLabel)}${o.beach?.mins && o.beach.cat !== 'sand' ? ` (${o.beach.mins}m)` : ''}</div><div style="font-size:11.5px;color:var(--muted);">${esc(o.beach?.crossing || '')}</div></div>
            <div><div class="stat-k">Food &amp; cafes on foot</div><div class="stat-v">${o.food?.n10 ?? 0} places · ${o.food?.cafes10 ?? 0} cafes</div><div style="font-size:11.5px;color:var(--muted);">${esc(o.food?.cafe?.n ? `${o.food.cafe.n} (${o.food.cafe.m}m)` : 'No cafe in 10m')}</div></div>
            <div><div class="stat-k">Layout &amp; space</div><div class="stat-v">${getUnits(o) === 1 ? 'One roof' : (getUnits(o) || '—') + ' units'} · ${getBeds(o) || '—'} BR / ${o.baths || '—'} BA</div><div style="font-size:11.5px;color:var(--muted);">${getSqft(o) ? getSqft(o).toLocaleString() + ' sq ft' : 'sq ft n/a'} · ${o.kitchen === 'full' ? 'Full kitchen' : o.kitchen || 'No kitchen'}</div></div>
            <div><div class="stat-k">Walk Score &amp; Grocery</div><div class="stat-v">${o.food?.walkScore ? `Walk Score ${o.food.walkScore}` : 'Walk Score n/a'}</div><div style="font-size:11.5px;color:var(--muted);">${esc(o.food?.grocery?.n ? `${o.food.grocery.n} (${o.food.grocery.m}m)` : 'No nearby grocery')}</div></div>
          </div>

          <!-- Key Facts Spec Grid (Full Parity) -->
          <div class="key-facts-grid">
            <div><strong>Beds:</strong> ${esc(Array.isArray(o.beds) ? o.beds.join(' · ') : (o.beds || 'Verify'))}</div>
            <div><strong>Shared space:</strong> ${esc(o.living || 'None listed')}</div>
            <div><strong>Pool:</strong> ${o.pool === 'private' ? 'Private pool' : o.pool === 'shared' ? 'Shared pool' : 'No pool'}${o.hotTub ? ' + hot tub' : ''}</div>
            <div><strong>Parking:</strong> ${esc(o.parking || 'Verify')}</div>
            <div><strong>Laundry:</strong> ${o.laundry === true ? 'Washer and dryer' : o.laundry === false ? 'None listed' : 'Verify'}</div>
            <div><strong>Baby gear:</strong> ${esc(o.crib || 'Verify crib')}</div>
          </div>

          ${o.sdVibe != null ? `
            <div class="vibe-strip">
              <span class="vibe-pill">San Diego Vibe: ${o.sdVibe}/10</span>
              <span class="vibe-pill">WFH: ${o.wfh}/10</span>
              <span class="vibe-pill">1-Year-Old Baby: ${o.baby}/10</span>
              ${(o.flags || []).map(f => `<span class="pill">${esc(f)}</span>`).join('')}
            </div>
          ` : ''}

          <div class="vote-bar">
            <span style="font-size:12px;color:var(--muted);font-weight:600;">Family vote:</span>
            ${voteOpts.map(v => `<button class="vote-btn ${vote === v ? 'active' : ''}" onclick="setVote('${o.id}','${vote === v ? '' : v}')">${v}</button>`).join('')}
            <span style="flex:1;"></span>
            <button class="btn btn-sm" onclick="showOnMap('${o.id}')">Show on map</button>
            ${(o.links || []).map(l => `<a class="btn btn-sm ${l === o.links[0] ? 'btn-primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}
          </div>
        </div>
      </div>

      <!-- FULL CATEGORIZED PHOTO GALLERY -->
      <div class="gallery-section">
        <div class="gallery-tabs">
          ${cats.map(c => {
            const cnt = c === 'All' ? photos.length : photos.filter(ph => (ph.cat || 'Gallery') === c).length;
            return `<button class="chip ${activeCat === c ? 'active' : ''}" onclick="setGalleryCat('${o.id}','${esc(c)}')">${esc(c)} (${cnt})</button>`;
          }).join('')}
        </div>
        ${renderGroupedGallery(o, activeCat)}
      </div>

      <!-- ALL 7 DEEP-DIVE ACCORDIONS (6 Original Parity + Visual Audit) -->
      <div class="acc-list">
        ${o.visualSummary ? `<details class="acc" open><summary>Visual audit (San Diego beach-house vibe, WFH &amp; 1-year-old safety)</summary><div class="acc-body">${esc(o.visualSummary)}</div></details>` : ''}
        ${o.sections?.fit ? `<details class="acc"><summary>Why it is on the list</summary><div class="acc-body">${renderSectionVal(o.sections.fit)}</div></details>` : ''}
        ${o.sections?.tradeoffs ? `<details class="acc"><summary>Trade-offs</summary><div class="acc-body">${renderSectionVal(o.sections.tradeoffs)}</div></details>` : ''}
        ${o.sections?.booking ? `<details class="acc"><summary>Price and booking</summary><div class="acc-body">${renderSectionVal(o.sections.booking)}${q?.note ? `<p><strong>Price note:</strong> ${esc(q.note)}</p>` : ''}</div></details>` : ''}
        ${o.sections?.ask ? `<details class="acc"><summary>Ask before paying</summary><div class="acc-body">${renderSectionVal(o.sections.ask)}</div></details>` : ''}
        ${o.sections?.listing ? `<details class="acc"><summary>More from the listing</summary><div class="acc-body">${renderSectionVal(o.sections.listing)}</div></details>` : ''}
        ${o.sections?.measure ? `<details class="acc"><summary>How the numbers were measured</summary><div class="acc-body">${renderSectionVal(o.sections.measure)}</div></details>` : ''}
      </div>
    </article>
  `;
}

function renderSectionVal(val) {
  if (!val) return '';
  if (typeof val === 'string') return `<p>${mdInline(val)}</p>`;
  if (Array.isArray(val)) return `<ul>${val.map(x => `<li>${mdInline(typeof x === 'string' ? x : JSON.stringify(x))}</li>`).join('')}</ul>`;
  if (typeof val === 'object') {
    let html = '';
    if (val.summary) html += `<p>${mdInline(val.summary)}</p>`;
    if (Array.isArray(val.items)) html += `<ul>${val.items.map(x => `<li>${mdInline(typeof x === 'string' ? x : (x.label ? `**${x.label}:** ${x.text || ''}` : JSON.stringify(x)))}</li>`).join('')}</ul>`;
    if (Array.isArray(val.paras)) html += val.paras.map(x => `<p>${mdInline(x)}</p>`).join('');
    return html || `<p>${mdInline(JSON.stringify(val))}</p>`;
  }
  return '';
}

/* SECTION 6: NOTES, ARBITRAGE LEDGER & FACT-CHECKS */
function renderNotes() {
  const n = DATA.notes || {};
  const arbRows = (n.dec12Arbitrage || []).map(r => `<tr><td><strong>${esc(r.stay)}</strong></td><td style="color:var(--emerald);font-weight:600;">${esc(r.best)}</td><td>${esc(r.alt)}</td><td><span class="pill pill-new">${esc(r.delta)}</span></td></tr>`).join('');
  const qRows = (n.questions || []).map(x => `<p><strong>${mdInline(x.q)}</strong><br>${mdInline(x.a)}</p>`).join('');
  const artList = Array.isArray(n.artifact) ? n.artifact : (n.artifact && typeof n.artifact === 'object' ? [n.artifact] : []);
  const artHtml = artList.map(tbl => `
    ${tbl.intro ? `<p>${mdInline(tbl.intro)}</p>` : ''}
    <table class="notes-table">
      <thead><tr>${(tbl.head || []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${(tbl.rows || []).map(r => `<tr>${(Array.isArray(r) ? r : [r]).map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    ${tbl.note ? `<p style="margin-top:8px;">${mdInline(tbl.note)}</p>` : ''}
  `).join('');

  document.getElementById('notesContainer').innerHTML = `
    <details class="acc" open>
      <summary>Live Dec 12 Cross-Platform Arbitrage Ledger (${(n.dec12Arbitrage || []).length} verified spreads)</summary>
      <div class="acc-body">
        <div style="overflow-x:auto;">
          <table class="notes-table">
            <thead><tr><th>Property</th><th>Best Verified Channel &amp; Price</th><th>Competing Channel(s)</th><th>Arbitrage / Unlock</th></tr></thead>
            <tbody>${arbRows}</tbody>
          </table>
        </div>
      </div>
    </details>
    <details class="acc" open>
      <summary>Live Verification &amp; Anti-Bot Transparency Log (Dec 12, 2026)</summary>
      <div class="acc-body">${(n.botGateLog || []).map(p => `<p>${mdInline(p)}</p>`).join('')}</div>
    </details>
    <details class="acc">
      <summary>Open questions in your doc, answered (${(n.questions || []).length})</summary>
      <div class="acc-body">${qRows}</div>
    </details>
    <details class="acc">
      <summary>Original booking deadlines (${(n.deadlines || []).length})</summary>
      <div class="acc-body"><ul>${(n.deadlines || []).map(d => `<li>${mdInline(d)}</li>`).join('')}</ul></div>
    </details>
    <details class="acc">
      <summary>What you asked for, and what was assumed</summary>
      <div class="acc-body">
        <p><strong>Asked:</strong></p><ul>${(n.asked || []).map(a => `<li>${mdInline(a)}</li>`).join('')}</ul>
        <p><strong>Assumed:</strong></p><ul>${(n.assumptions || []).map(a => `<li>${mdInline(a)}</li>`).join('')}</ul>
        <p><strong>How prices are stated:</strong></p><ul>${(n.prices || []).map(a => `<li>${mdInline(a)}</li>`).join('')}</ul>
      </div>
    </details>
    <details class="acc">
      <summary>What was not verified in Dec 7 baseline (${(n.notVerified || []).length})</summary>
      <div class="acc-body"><ul>${(n.notVerified || []).map(v => `<li>${mdInline(v)}</li>`).join('')}</ul></div>
    </details>
    <details class="acc">
      <summary>The Claude artifact, claim by claim (${artList[0]?.rows?.length || 12})</summary>
      <div class="acc-body"><div style="overflow-x:auto;">${artHtml}</div></div>
    </details>
  `;
}

/* LIGHTBOX CAROUSEL */
function openLightbox(stayId, idx) {
  const o = DATA.options.find(x => x.id === stayId);
  if (!o || !o.photos || !o.photos.length) return;
  STATE.lb = { stayId, photos: o.photos, idx: Math.max(0, Math.min(idx, o.photos.length - 1)) };
  renderLightbox();
  document.getElementById('lightbox').classList.remove('hidden');
}
function renderLightbox() {
  const { stayId, photos, idx } = STATE.lb;
  const o = DATA.options.find(x => x.id === stayId);
  const ph = photos[idx];
  document.getElementById('lbStayName').textContent = o?.name || '';
  document.getElementById('lbCounter').textContent = `Photo ${idx + 1} of ${photos.length}`;
  document.getElementById('lbCatBadge').textContent = ph.cat || 'Gallery';
  const fullSrc = window.__EMBEDDED_THUMBS__ ? imgSrc(ph.thumb) : imgSrc(ph.src || ph.thumb);
  document.getElementById('lbImg').src = fullSrc;
  document.getElementById('lbImg').alt = ph.cap || '';
  document.getElementById('lbCaptionText').textContent = ph.cap || '';
  const link = document.getElementById('lbCreditLink');
  if (ph.creditUrl) { link.href = ph.creditUrl; link.style.display = 'inline'; link.textContent = (ph.credit || 'Source listing') + ' ↗'; }
  else link.style.display = 'none';

  document.getElementById('lbThumbs').innerHTML = photos.map((p, i) => `
    <img src="${imgSrc(p.thumb)}" alt="" class="${i === idx ? 'active' : ''}" onclick="STATE.lb.idx=${i};renderLightbox()" />
  `).join('');
}
function stepLightbox(dir) {
  if (!STATE.lb.photos.length) return;
  STATE.lb.idx = (STATE.lb.idx + dir + STATE.lb.photos.length) % STATE.lb.photos.length;
  renderLightbox();
}
function closeLightbox() { document.getElementById('lightbox').classList.add('hidden'); }
document.addEventListener('keydown', e => {
  if (document.getElementById('lightbox').classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft') stepLightbox(-1);
});

/* CONTROLS & INTERACTIONS */
function setHotelMode(m) {
  STATE.hotelMode = m;
  document.getElementById('hotelMode5').classList.toggle('active', m === 'five');
  document.getElementById('hotelMode3').classList.toggle('active', m === 'three');
  renderAll();
}
function applyPreset(p) {
  resetFilters(true);
  STATE.preset = p;
  if (p === 'onsand') document.getElementById('fWalk').value = '1';
  if (p === 'free_cancel') document.getElementById('swCancel').checked = true;
  if (p === 'under_15k') { document.getElementById('fBudget').value = 15000; document.getElementById('budgetLabel').textContent = '$15k'; }
  if (p === 'doc' && document.getElementById('swDoc')) document.getElementById('swDoc').checked = true;
  renderAll();
}
function resetFilters(silent) {
  STATE.preset = 'all';
  document.getElementById('fSearch').value = '';
  document.getElementById('fRegion').value = 'all';
  document.getElementById('fType').value = 'all';
  document.getElementById('fTier').value = 'all';
  document.getElementById('fUnits').value = 'all';
  document.getElementById('fWalk').value = 'all';
  document.getElementById('fFood').value = '0';
  document.getElementById('fBeds').value = '0';
  document.getElementById('fBudget').value = 40000;
  document.getElementById('budgetLabel').textContent = '$40k';
  document.getElementById('swPriced').checked = true;
  document.getElementById('swKitchen').checked = false;
  document.getElementById('swPool').checked = false;
  document.getElementById('swCancel').checked = false;
  if (document.getElementById('swDoc')) document.getElementById('swDoc').checked = false;
  if (document.getElementById('swPricedOnly')) document.getElementById('swPricedOnly').checked = false;
  document.getElementById('swAvail').checked = false;
  document.getElementById('fSort').value = 'list';
  if (!silent) renderAll();
}
function toggleFilters() {
  const g = document.getElementById('filterGrid');
  g.classList.toggle('collapsed');
  document.getElementById('toggleFiltersBtn').textContent = g.classList.contains('collapsed') ? 'Show filters' : 'Hide filters';
}
function onBudgetSlider() {
  document.getElementById('budgetLabel').textContent = '$' + (Number(document.getElementById('fBudget').value) / 1000) + 'k';
  renderAll();
}
function setBudgetVal(v) { document.getElementById('fBudget').value = v; onBudgetSlider(); }
function setWeights(b, fd, t, fam, p, sp) {
  document.getElementById('wBeach').value = b;
  document.getElementById('wFood').value = fd;
  document.getElementById('wTogether').value = t;
  document.getElementById('wFamily').value = fam;
  document.getElementById('wPrice').value = p;
  document.getElementById('wSpace').value = sp;
  onWeights();
}
function onWeights() {
  STATE.weights = {
    beach: Number(document.getElementById('wBeach').value),
    food: Number(document.getElementById('wFood').value),
    together: Number(document.getElementById('wTogether').value),
    family: Number(document.getElementById('wFamily').value),
    price: Number(document.getElementById('wPrice').value),
    space: Number(document.getElementById('wSpace').value)
  };
  const fmtW = v => v === 0 ? 'Ignore' : v + '/5';
  document.getElementById('wvBeach').textContent = fmtW(STATE.weights.beach);
  document.getElementById('wvFood').textContent = fmtW(STATE.weights.food);
  document.getElementById('wvTogether').textContent = fmtW(STATE.weights.together);
  document.getElementById('wvFamily').textContent = fmtW(STATE.weights.family);
  document.getElementById('wvPrice').textContent = fmtW(STATE.weights.price);
  document.getElementById('wvSpace').textContent = fmtW(STATE.weights.space);
  renderAll();
}
function toggleRankAll() { STATE.showAllRanked = !STATE.showAllRanked; renderTradeoffs(getFiltered()); }
function toggleH2H(id) {
  const idx = STATE.h2h.indexOf(id);
  if (idx >= 0) STATE.h2h.splice(idx, 1);
  else { if (STATE.h2h.length >= 3) STATE.h2h.shift(); STATE.h2h.push(id); }
  renderH2H();
}
function setH2H(slot, id) { STATE.h2h[slot] = id; renderH2H(); }
function setGalleryCat(stayId, cat) { STATE.galleryCat[stayId] = cat; renderProfiles(getFiltered()); }
function setVote(stayId, v) {
  if (v) STATE.votes[stayId] = v;
  else delete STATE.votes[stayId];
  saveVotes();
  renderAll();
}
function jumpToStay(id) {
  if (typeof STATE.view !== 'undefined' && STATE.view !== 'explorer' && typeof jumpFromGuide === 'function') {
    jumpFromGuide(id, 'details');
    return;
  }
  const el = document.getElementById('stay-' + id);
  if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  resetFilters(false);
  setTimeout(() => document.getElementById('stay-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}
function copyFamilyVotes() {
  const entries = Object.entries(STATE.votes);
  const lines = ['Florida Beach Stays (Dec 26–Jan 1) — Family Shortlist:'];
  if (!entries.length) {
    lines.push('Top Dec 12 Picks: Lyfe 4111 (2x2BR ON SAND, ~$13.8k Free Dec 19), W FLL Rescued, Carillon Miami (Dec 27–Jan 2 ON SAND, $19.5k–$23.4k), Seacoast 4BR ON SAND ($10.4k), Marlin Key 5BR 5.0★ ($15.4k 7nt Direct), 6BR Broadwalk ($26.8k Airbnb).');
  } else {
    entries.forEach(([id, v]) => {
      const o = DATA.options.find(x => x.id === id);
      if (o) lines.push(`- [${v}] ${o.name} (${fmtMoney(getPrice(o))}) — ${o.links?.[0]?.url || ''}`);
    });
  }
  navigator.clipboard?.writeText(lines.join('\n')).then(() => alert('Shortlist copied to clipboard!'));
}

function renderAll() {
  const items = getFiltered();
  const scEl = document.getElementById('shownCount');
  if (scEl) scEl.textContent = `${items.length} of ${DATA.options.length} shown`;
  document.querySelectorAll('#quickChips .chip').forEach(c => c.classList.toggle('active', c.dataset.preset === STATE.preset));
  renderDotPlot(items);
  renderTable(items);
  syncMapMarkers(items);
  renderTradeoffs(items);
  renderH2H();
  renderProfiles(items);
  if (typeof renderEditorialViews === 'function') renderEditorialViews();
}

async function boot() {
  if (window.__EMBEDDED_DATA__) {
    DATA = window.__EMBEDDED_DATA__;
  } else {
    const res = await fetch('./data/site_data.json');
    DATA = await res.json();
  }
  try { renderNotes(); } catch (e) { console.error('renderNotes error:', e); }
  try { renderAll(); } catch (e) { console.error('renderAll error:', e); }
  if (STATE.view === 'explorer') {
    try { initMap(); } catch (e) { console.error('initMap error:', e); }
  }
}
boot();
