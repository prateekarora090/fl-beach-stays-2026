/* ==========================================================================
   Florida Beach Stays 2026 — Curated Editorial Tabs, In-Place Categorized
   Photo Modal, Catch-to-Photo Links & Floating Return-to-Guide Navigation.
   Single source of truth: reads directly from window.DATA (DATA.options +
   DATA.editorial) with zero duplicated photos or pricing records.
   ========================================================================== */

const VIEW_LABELS = {
  shortlist: 'Family Shortlist',
  resorts: 'Best Resorts & Condos',
  houses: 'One-Roof Houses',
  w_rescue: 'W Rescue & Holds',
  explorer: 'Full Explorer & Map'
};

STATE.view = 'shortlist';
STATE.returnTo = null;
STATE.lbMode = 'single'; // 'single' | 'grid'
STATE.lbCat = 'All';

/* --------------------------------------------------------------------------
   TOP-LEVEL TAB SWITCHING & FLOATING RETURN-TO-GUIDE BREADCRUMB
   -------------------------------------------------------------------------- */
function switchView(view, opts = {}) {
  if (!VIEW_LABELS[view]) view = 'shortlist';
  STATE.view = view;

  document.querySelectorAll('.view-tab').forEach(btn => {
    const active = btn.dataset.view === view;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  Object.keys(VIEW_LABELS).forEach(v => {
    const el = document.getElementById('view-' + v);
    if (el) el.classList.toggle('hidden', v !== view);
  });

  const subnav = document.getElementById('explorerSubnav');
  if (subnav) subnav.classList.toggle('hidden', view !== 'explorer');

  if (!opts.keepReturn && view !== 'explorer') {
    clearReturnPill();
  }

  if (view === 'explorer') {
    if (!MAP) {
      try { initMap(); } catch (e) { console.error('Lazy initMap error:', e); }
    } else {
      setTimeout(() => { try { MAP.resize(); } catch {} }, 60);
    }
  }

  if (!opts.preserveScroll) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function jumpFromGuide(stayId, mode = 'details') {
  if (STATE.view !== 'explorer') {
    STATE.returnTo = {
      view: STATE.view,
      scrollY: window.scrollY || document.documentElement.scrollTop || 0,
      label: VIEW_LABELS[STATE.view] || 'guide'
    };
    const pill = document.getElementById('returnPill');
    const lbl = document.getElementById('returnPillLabel');
    if (pill && lbl) {
      lbl.textContent = 'Back to ' + STATE.returnTo.label;
      pill.classList.remove('hidden');
    }
    switchView('explorer', { keepReturn: true, preserveScroll: true });
  }

  if (mode === 'map') {
    setTimeout(() => {
      document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        try { MAP?.resize(); } catch {}
        selectMapStay(stayId, true, true);
      }, 220);
    }, 80);
  } else {
    setTimeout(() => {
      let el = document.getElementById('stay-' + stayId);
      if (!el) {
        resetFilters(false);
        el = document.getElementById('stay-' + stayId);
      }
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }
}

function returnToGuide() {
  if (!STATE.returnTo) return;
  const target = { ...STATE.returnTo };
  clearReturnPill();
  switchView(target.view, { preserveScroll: true });
  setTimeout(() => {
    window.scrollTo({ top: target.scrollY, behavior: 'smooth' });
  }, 40);
}

function clearReturnPill() {
  STATE.returnTo = null;
  document.getElementById('returnPill')?.classList.add('hidden');
}

function scrollToInView(elId) {
  document.getElementById(elId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* --------------------------------------------------------------------------
   UPGRADED IN-PLACE LIGHTBOX + FULL CATEGORIZED GALLERY MODAL
   Single source of truth: pulls directly from opt.photos!
   -------------------------------------------------------------------------- */
function openLightbox(stayId, idx = 0, mode = 'single') {
  const o = DATA.options.find(x => x.id === stayId);
  if (!o || !o.photos || !o.photos.length) return;
  STATE.lb = { stayId, photos: o.photos, idx: Math.max(0, Math.min(idx, o.photos.length - 1)) };
  STATE.lbMode = mode === 'grid' ? 'grid' : 'single';
  STATE.lbCat = 'All';
  renderLightbox();
  document.getElementById('lightbox').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}

function toggleLightboxMode(forceMode) {
  STATE.lbMode = forceMode || (STATE.lbMode === 'grid' ? 'single' : 'grid');
  renderLightbox();
}

function setLightboxCat(cat) {
  STATE.lbCat = cat;
  if (STATE.lbMode === 'single' && cat !== 'All') {
    const firstIdx = STATE.lb.photos.findIndex(ph => (ph.cat || 'Gallery') === cat);
    if (firstIdx >= 0) STATE.lb.idx = firstIdx;
  }
  renderLightbox();
}

function renderLightbox() {
  const { stayId, photos, idx } = STATE.lb;
  const o = DATA.options.find(x => x.id === stayId);
  if (!o || !photos.length) return;

  const ph = photos[idx] || photos[0];
  document.getElementById('lbStayName').textContent = o.name;
  document.getElementById('lbCounter').textContent = STATE.lbMode === 'grid'
    ? `${photos.length} photos (all categories)`
    : `Photo ${idx + 1} of ${photos.length}`;
  const catBadge = document.getElementById('lbCatBadge');
  catBadge.textContent = ph.cat || 'Gallery';
  catBadge.style.display = STATE.lbMode === 'grid' ? 'none' : 'inline-flex';

  const modeBtn = document.getElementById('lbModeBtn');
  if (modeBtn) {
    modeBtn.textContent = STATE.lbMode === 'grid' ? 'Single photo view' : `All ${photos.length} photos grid`;
  }

  // Render category tabs inside lightbox
  const catOrder = ['Beach and location', 'Living and kitchen', 'Bedrooms', 'Bathrooms', 'Pool and outdoor', 'Dining and amenities', 'Plans and notices'];
  const rawCats = [...new Set(photos.map(p => p.cat || 'Gallery'))].sort((a, b) => {
    const ia = catOrder.indexOf(a), ib = catOrder.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  const allCats = ['All', ...rawCats];
  const lbCatsEl = document.getElementById('lbCats');
  if (lbCatsEl) {
    lbCatsEl.innerHTML = allCats.map(c => {
      const cnt = c === 'All' ? photos.length : photos.filter(p => (p.cat || 'Gallery') === c).length;
      return `<button class="lb-cat-btn ${STATE.lbCat === c ? 'active' : ''}" onclick="setLightboxCat('${esc(c)}')">${esc(c)} (${cnt})</button>`;
    }).join('');
  }

  const stageWrap = document.getElementById('lbStageWrap');
  const capWrap = document.getElementById('lbCaptionWrap');
  const thumbsWrap = document.getElementById('lbThumbs');
  const gridView = document.getElementById('lbGridView');

  if (STATE.lbMode === 'grid') {
    stageWrap?.classList.add('hidden');
    capWrap?.classList.add('hidden');
    thumbsWrap?.classList.add('hidden');
    gridView?.classList.remove('hidden');
    const lbImgEl = document.getElementById('lbImg');
    if (lbImgEl) lbImgEl.removeAttribute('src');

    const groups = {};
    photos.forEach((p, i) => {
      const c = p.cat || 'Gallery';
      if (STATE.lbCat !== 'All' && c !== STATE.lbCat) return;
      (groups[c] = groups[c] || []).push({ p, i });
    });
    const keys = Object.keys(groups).sort((a, b) => {
      const ia = catOrder.indexOf(a), ib = catOrder.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    gridView.innerHTML = keys.map(cat => `
      <div class="lb-grid-group-head">${esc(cat)} (${groups[cat].length})</div>
      <div class="lb-grid-cards">
        ${groups[cat].map(({ p, i }) => `
          <div class="lb-grid-tile" onclick="STATE.lb.idx=${i};toggleLightboxMode('single')">
            <img src="${imgSrc(p.thumb)}" alt="${esc(p.cap)}" loading="lazy" />
            <div class="lb-grid-cap">${esc(p.cap || cat)}</div>
          </div>
        `).join('')}
      </div>
    `).join('');
  } else {
    stageWrap?.classList.remove('hidden');
    capWrap?.classList.remove('hidden');
    thumbsWrap?.classList.remove('hidden');
    gridView?.classList.add('hidden');

    const fullSrc = window.__EMBEDDED_THUMBS__ ? imgSrc(ph.thumb) : imgSrc(ph.src || ph.thumb);
    document.getElementById('lbImg').src = fullSrc;
    document.getElementById('lbImg').alt = ph.cap || '';
    document.getElementById('lbCaptionText').textContent = ph.cap || '';
    const link = document.getElementById('lbCreditLink');
    if (ph.creditUrl) {
      link.href = ph.creditUrl;
      link.style.display = 'inline';
      link.textContent = (ph.credit || 'Source listing') + ' ↗';
    } else {
      link.style.display = 'none';
    }
    thumbsWrap.innerHTML = photos.map((p, i) => `
      <img src="${imgSrc(p.thumb)}" alt="" class="${i === idx ? 'active' : ''}" onclick="STATE.lb.idx=${i};renderLightbox()" />
    `).join('');
  }
}

/* --------------------------------------------------------------------------
   SHARED EDITORIAL CARD HELPERS (SINGLE SOURCE OF TRUTH)
   -------------------------------------------------------------------------- */
function cancelPillHtml(o) {
  const c = getQuote(o)?.cancel;
  if (!c) return `<span class="cancel-pill cancel-none">Verify cancel policy</span>`;
  if (c.kind === 'date' || c.kind === 'refundable') {
    return `<span class="cancel-pill cancel-free">✓ ${esc(c.label)}</span>`;
  }
  if (c.kind === '24h') {
    return `<span class="cancel-pill cancel-24h">⏱ ${esc(c.label)}</span>`;
  }
  return `<span class="cancel-pill cancel-none">✕ ${esc(c.label)}</span>`;
}

function pickDiversePhotoIndices(photos) {
  if (!photos || !photos.length) return [];
  const chosen = [0];
  const wantCats = ['Living and kitchen', 'Pool and outdoor', 'Bedrooms', 'Beach and location', 'Bathrooms', 'Dining and amenities'];
  for (const cat of wantCats) {
    if (chosen.length >= 5) break;
    const idx = photos.findIndex((p, i) => !chosen.includes(i) && p.cat === cat);
    if (idx >= 0) chosen.push(idx);
  }
  for (let i = 1; i < photos.length && chosen.length < 5; i++) {
    if (!chosen.includes(i)) chosen.push(i);
  }
  return chosen;
}

function renderPhotoMosaic(o, badgeText) {
  const photos = o.photos || [];
  if (!photos.length) {
    return `<div style="padding:18px 22px;background:var(--surface-alt);color:var(--muted);font-size:13px;">Price-check property — see live booking links below.</div>`;
  }
  const idxs = pickDiversePhotoIndices(photos);
  const mainIdx = idxs[0];
  const subIdxs = idxs.slice(1, 5);
  const extraCount = Math.max(0, photos.length - idxs.length);

  return `
    <div class="ed-mosaic">
      <div class="ed-mosaic-main" onclick="openLightbox('${o.id}', ${mainIdx}, 'single')">
        <img src="${imgSrc(photos[mainIdx].src || photos[mainIdx].thumb)}" alt="${esc(photos[mainIdx].cap || o.name)}" loading="lazy" />
        ${badgeText ? `<span class="ed-mosaic-badge">${esc(badgeText)}</span>` : ''}
        <div class="ed-mosaic-cap">${esc(photos[mainIdx].cap || o.short)}</div>
      </div>
      <div class="ed-mosaic-sub">
        ${subIdxs.map((pi, pos) => {
          const isLast = pos === subIdxs.length - 1;
          const ph = photos[pi];
          return `
            <div class="ed-mosaic-tile" onclick="openLightbox('${o.id}', ${isLast ? 0 : pi}, '${isLast ? 'grid' : 'single'}')">
              <img src="${imgSrc(ph.thumb)}" alt="${esc(ph.cap || '')}" loading="lazy" />
              ${isLast ? `<div class="ed-mosaic-more">${extraCount > 0 ? `+${extraCount} more` : `All ${photos.length}`}<span>Browse all ${photos.length} photos</span></div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderCatchItem(o, item, tone = 'con') {
  if (typeof item === 'string') return `<li>${mdInline(item)}</li>`;
  const hasPhoto = item && item.photoIdx != null && o.photos && o.photos[item.photoIdx];
  const cls = tone === 'pro' ? 'catch-photo-btn' : 'catch-photo-btn';
  const style = tone === 'pro' ? 'style="border-color:#9ED8B8;color:var(--emerald);"' : '';
  const btn = hasPhoto
    ? `<button class="${cls}" ${style} onclick="openLightbox('${o.id}', ${item.photoIdx}, 'single')">📷 ${esc(item.photoLabel || 'See photo')}</button>`
    : '';
  return `<li>${mdInline(item?.text || '')}${btn}</li>`;
}

function fmtBeachWalk(o) {
  const lbl = o.beach?.catLabel || '—';
  const mins = o.beach?.mins;
  if (!mins || o.beach?.cat === 'sand' || /\d+\s*min/i.test(lbl)) return lbl;
  return `${lbl} (${mins} min)`;
}

function fmtPoolLabel(o) {
  if (o.pool === 'private') return 'Private pool';
  if (o.pool === 'shared') return 'Resort pool';
  if (o.pool === 'none') return 'No pool (baby-safe)';
  return 'Pool on site';
}

function renderEditorialCard(cfg) {
  const o = DATA.options.find(x => x.id === cfg.id);
  if (!o) return '';
  const sc = calcScores(o);
  const p = getPrice(o);
  const q = getQuote(o);
  const u = getUnits(o);
  const photos = o.photos || [];
  const vote = STATE.votes[o.id] || '';
  const voteOpts = ['Wife Loves', 'Husband Loves', 'Shortlist', 'Ruled Out'];

  return `
    <article class="ed-card tone-${cfg.tone || 'teal'}" id="ed-${cfg.tabPrefix || 'c'}-${o.id}">
      ${renderPhotoMosaic(o, cfg.badge)}
      <div class="ed-body">
        <div class="ed-top-row">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              ${statusPill(o)}
              ${cancelPillHtml(o)}
              ${o.available ? `<span class="pill">Fit ${sc.fit}/100</span>` : ''}
            </div>
            <h3 class="ed-title">${esc(cfg.titleOverride || o.name)}</h3>
            <div class="ed-meta">
              ${esc(o.area)} · ${esc(o.typeLabel)} · ${o.rating?.score ? `★ ${o.rating.score}/${o.rating.scale} (${o.rating.count} reviews, ${o.rating.src})` : 'New / unrated listing'}
            </div>
          </div>
          <div class="ed-price-col">
            <div class="ed-price">${fmtMoney(p)}</div>
            <div class="ed-price-sub">${esc(q?.label || o.availNote || '')}</div>
            ${q?.basis ? `<div class="ed-price-sub">${esc(q.basis)}</div>` : ''}
          </div>
        </div>

        <div class="ed-verdict-quote">${mdInline(cfg.tagline || o.verdict || o.liveNote || '')}</div>

        <div class="ed-specs">
          <div class="ed-spec-box">
            <div class="ed-spec-k">Beach &amp; crossing</div>
            <div class="ed-spec-v">${esc(fmtBeachWalk(o))}</div>
            <div class="ed-spec-s">${esc(o.beach?.crossing || '')}</div>
          </div>
          <div class="ed-spec-box">
            <div class="ed-spec-k">Walkable food &amp; cafes (10m)</div>
            <div class="ed-spec-v">${o.food?.n10 ?? 0} spots · ${o.food?.cafes10 ?? 0} cafes</div>
            <div class="ed-spec-s">${esc(o.food?.cafe?.n ? `${o.food.cafe.n} (${o.food.cafe.m}m)` : 'No cafe in 10 min')}${o.food?.grocery?.n ? ` · ${o.food.grocery.n} (${o.food.grocery.m}m)` : ''}</div>
          </div>
          <div class="ed-spec-box">
            <div class="ed-spec-k">Layout &amp; togetherness</div>
            <div class="ed-spec-v">${u === 1 ? 'All under 1 roof' : (u || '—') + ' units'} · ${getBeds(o) || '—'} BR / ${o.baths || '—'} BA</div>
            <div class="ed-spec-s">${getSqft(o) ? getSqft(o).toLocaleString() + ' sq ft · ' : ''}${o.kitchen === 'full' ? 'Full kitchen' : o.kitchen || 'No kitchen'}${o.laundry ? ' · W/D' : ''}</div>
          </div>
          <div class="ed-spec-box">
            <div class="ed-spec-k">Visual family audit</div>
            <div class="ed-spec-v">${o.sdVibe != null ? `Beach Vibe ${o.sdVibe} · WFH ${o.wfh} · 1yo ${o.baby}` : 'See listing notes'}</div>
            <div class="ed-spec-s">${esc(fmtPoolLabel(o))}${o.hotTub ? ' + hot tub' : ''} · ${esc(o.parking || 'Check parking')}</div>
          </div>
        </div>

        <div class="ed-pros-cons">
          <div class="ed-box-pro">
            <div class="ed-box-head">Why family will love it</div>
            <ul class="ed-list">${(cfg.pros || []).map(x => renderCatchItem(o, x, 'pro')).join('')}</ul>
          </div>
          <div class="ed-box-con">
            <div class="ed-box-head">Real catches (photo-verified)</div>
            <ul class="ed-list">${(cfg.catches || []).map(x => renderCatchItem(o, x, 'con')).join('')}</ul>
          </div>
        </div>

        ${cfg.extraHtml || ''}

        <div class="ed-actions">
          <span style="font-size:12px;color:var(--muted);font-weight:600;">Vote:</span>
          ${voteOpts.map(v => `<button class="vote-btn ${vote === v ? 'active' : ''}" onclick="setVote('${o.id}','${vote === v ? '' : v}')">${v}</button>`).join('')}
          <span style="flex:1;"></span>
          ${photos.length ? `<button class="btn btn-sm" onclick="openLightbox('${o.id}', 0, 'grid')">📷 Browse all ${photos.length} photos</button>` : ''}
          <button class="btn btn-sm" onclick="jumpFromGuide('${o.id}', 'map')">🗺 Show on map</button>
          <button class="btn btn-sm" onclick="jumpFromGuide('${o.id}', 'details')">Full audit →</button>
          ${(o.links || []).slice(0, 2).map((l, idx) => `<a class="btn btn-sm ${idx === 0 ? 'btn-primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}
        </div>
      </div>
    </article>
  `;
}

function renderCompactCard(cfg) {
  const o = DATA.options.find(x => x.id === cfg.id);
  if (!o) return '';
  const p = getPrice(o);
  const photos = o.photos || [];
  const heroIdx = cfg.photoIdx != null && photos[cfg.photoIdx] ? cfg.photoIdx : 0;
  const hero = photos[heroIdx];
  return `
    <article class="compact-card">
      <div class="compact-img-wrap" onclick="openLightbox('${o.id}', ${heroIdx}, 'single')">
        ${hero ? `<img src="${imgSrc(hero.thumb)}" alt="${esc(o.short)}" loading="lazy" />` : `<div style="height:100%;display:flex;align-items:center;justify-content:center;color:var(--muted);">No photos</div>`}
        ${cfg.badge ? `<span class="ed-mosaic-badge">${esc(cfg.badge)}</span>` : ''}
        ${photos.length ? `<span class="photo-count-badge">${photos.length} photos</span>` : ''}
      </div>
      <div class="compact-body">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
          <strong style="font-size:15px;line-height:1.25;">${esc(cfg.title || o.short)}</strong>
          <strong style="font-size:15px;font-variant-numeric:tabular-nums;flex-shrink:0;">${fmtMoney(p)}</strong>
        </div>
        <div style="font-size:12px;color:var(--muted);">${esc(o.area)} · ${esc(o.beach?.catLabel)} · ${o.food?.n10 ?? 0} food (${o.food?.cafes10 ?? 0} cafes)</div>
        <div>${cancelPillHtml(o)}</div>
        <p style="margin:4px 0 0;font-size:12.5px;color:var(--ink);line-height:1.45;">${mdInline(cfg.note || o.verdict || '')}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:8px;border-top:1px solid var(--border);">
          ${photos.length ? `<button class="btn btn-sm" onclick="openLightbox('${o.id}', 0, 'grid')">📷 Photos (${photos.length})</button>` : ''}
          <button class="btn btn-sm" onclick="jumpFromGuide('${o.id}', 'details')">Full audit →</button>
          ${cfg.linkUrl ? `<a class="btn btn-primary btn-sm" href="${esc(cfg.linkUrl)}" target="_blank" rel="noopener">${esc(cfg.linkLabel || 'View ↗')}</a>` : (o.links?.[0] ? `<a class="btn btn-primary btn-sm" href="${esc(o.links[0].url)}" target="_blank" rel="noopener">${esc(o.links[0].label)} ↗</a>` : '')}
        </div>
      </div>
    </article>
  `;
}

/* --------------------------------------------------------------------------
   TAB 1: FAMILY SHORTLIST (START HERE)
   -------------------------------------------------------------------------- */
function renderShortlistTab() {
  const ed = DATA.editorial;
  if (!ed) return;
  const host = document.getElementById('view-shortlist');
  if (!host) return;

  const pathCards = (ed.paths || []).map(p => {
    const thumbs = (p.thumbIds || []).map(id => {
      const o = DATA.options.find(x => x.id === id);
      if (!o || !o.photos?.[0]) return '';
      return `<img src="${imgSrc(o.photos[0].thumb)}" alt="${esc(o.short)}" onclick="openLightbox('${o.id}', 0, 'grid')" title="Click to browse ${esc(o.short)} photos" />`;
    }).join('');
    return `
      <div class="path-card">
        <div>
          <div class="path-kicker">${esc(p.kicker)}</div>
          <div class="path-title">${esc(p.title)}</div>
          <p class="path-desc">${mdInline(p.desc)}</p>
          <div class="path-thumbs">${thumbs}</div>
        </div>
        <button class="btn btn-primary" onclick="switchView('${p.targetView}')">${esc(p.cta)} →</button>
      </div>
    `;
  }).join('');

  const holdsRows = (ed.refundableHolds || []).map(h => {
    const o = DATA.options.find(x => x.id === h.id);
    const thumb = o?.photos?.[0]?.thumb
      ? `<img src="${imgSrc(o.photos[0].thumb)}" class="matrix-thumb" alt="${esc(o.short)}" onclick="openLightbox('${o.id}', 0, 'grid')" />`
      : '';
    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            ${thumb}
            <div>
              <strong>${esc(h.title || o?.short || h.id)}</strong>
              <div style="font-size:11.5px;color:var(--muted);">${esc(h.dates)} · ${esc(h.layout)}</div>
            </div>
          </div>
        </td>
        <td><span class="cancel-pill ${h.cancelKind === 'free' ? 'cancel-free' : 'cancel-24h'}">${esc(h.cancelDeadline)}</span></td>
        <td><strong style="font-size:14px;font-variant-numeric:tabular-nums;">${esc(h.priceLabel)}</strong><div style="font-size:11px;color:var(--muted);">${esc(h.depositNote || '')}</div></td>
        <td style="font-size:12px;">${mdInline(h.whyHold)}</td>
        <td style="white-space:nowrap;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${o?.photos?.length ? `<button class="btn btn-sm" onclick="openLightbox('${o.id}', 0, 'grid')">📷 ${o.photos.length}</button>` : ''}
            ${h.url ? `<a class="btn btn-primary btn-sm" href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.linkLabel || 'Hold ↗')}</a>` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  host.innerHTML = `
    <div class="ed-hero">
      <p class="eyebrow">Family Decision Guide · 9 Adults + 1-Year-Old · Dec 26 – Jan 1 (+ Flex Dec 25 – Jan 3)</p>
      <h1>Where should our family stay on the beach?</h1>
      <p class="ed-hero-lead">
        We researched <strong>${DATA.options.length} Florida beach stays</strong> and <strong>${DATA.meta.totalPhotos} real photos</strong> from Fort Lauderdale to Miami Beach so nobody has to wade through spreadsheets. Click any photo to browse every room right in place without losing your spot — or open <strong>Full Explorer &amp; Map</strong> anytime for the interactive street map, 1,213 food/cafe pins, and comparison charts.
      </p>
      <div class="ed-jump-bar">
        <button class="chip active" onclick="scrollToInView('sl-paths')">3 realistic paths</button>
        <button class="chip" onclick="scrollToInView('sl-holds')">Safe free-cancel holds</button>
        <button class="chip" onclick="scrollToInView('sl-top5')">Top 5 visual contenders</button>
        <button class="chip" onclick="scrollToInView('sl-traps')">Why we skipped the traps</button>
        <button class="btn btn-sm" onclick="switchView('explorer')" style="margin-left:auto;">Open all ${DATA.options.length} on map &amp; charts →</button>
      </div>
    </div>

    <div id="sl-paths" class="path-grid">${pathCards}</div>

    <div id="sl-holds" class="ed-section-head">
      <div>
        <h2>What we can lock in TODAY with free cancellation</h2>
        <p>Holiday week sells out fast — these verified options let us hold a real backup right now with zero cancellation penalty while the family aligns on the final pick.</p>
      </div>
    </div>
    <div class="matrix-wrap">
      <table class="matrix-table">
        <thead>
          <tr>
            <th>Stay &amp; dates</th>
            <th>Free cancel deadline</th>
            <th>Total &amp; deposit</th>
            <th>Why hold this as a safety net</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>${holdsRows}</tbody>
      </table>
    </div>

    <div id="sl-top5" class="ed-section-head">
      <div>
        <h2>Top 5 overall contenders — visual walkthrough</h2>
        <p>Every card pulls directly from our single live dataset &amp; photo archive. Click any photo or <strong>📷 See photo</strong> catch pill to inspect rooms &amp; hazards right here.</p>
      </div>
    </div>
    <div class="ed-stack">
      ${(ed.topShortlist || []).map(c => renderEditorialCard({ ...c, tabPrefix: 'sl' })).join('')}
    </div>

    <div id="sl-traps" class="ed-section-head">
      <div>
        <h2>Visual "Beware" gallery — why we ruled out tempting listings</h2>
        <p>Several cheaper or high-scoring stays look great on paper until you inspect the actual photos, bridge walks, or noise/cafe reality.</p>
      </div>
    </div>
    <div class="compact-grid">
      ${(ed.traps || []).map(c => renderCompactCard(c)).join('')}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   TAB 2: BEST RESORTS & CONDOS
   -------------------------------------------------------------------------- */
function renderResortsTab() {
  const ed = DATA.editorial;
  if (!ed) return;
  const host = document.getElementById('view-resorts');
  if (!host) return;

  host.innerHTML = `
    <div class="ed-hero">
      <p class="eyebrow">Curated Guide · Resorts &amp; Beachfront Condo Suites</p>
      <h2>Best resorts &amp; condo-hotels (on the sand &amp; ≤2 units)</h2>
      <p class="ed-hero-lead">
        Ranked by what matters for 9 adults + a 1-year-old: <strong>staying in just 2 full-kitchen suites</strong> (so you still cook breakfast, hang out together, and put the baby down for naps), stepping straight onto the sand without crossing A1A, and walking out to real cafes &amp; restaurants.
      </p>
      <div class="ed-jump-bar">
        <button class="chip active" onclick="scrollToInView('res-onsand')">1. Direct on-sand 2-unit condos</button>
        <button class="chip" onclick="scrollToInView('res-fll')">2. FLL luxury condos (W &amp; Conrad)</button>
        <button class="chip" onclick="scrollToInView('res-hotels')">3. Traditional on-sand hotels (arbitrage)</button>
      </div>
    </div>

    <div id="res-onsand" class="ed-section-head">
      <div>
        <h2>Tier 1 — Direct ON-THE-SAND condo-resorts (2 units + full kitchens)</h2>
        <p>Zero highway crossing with a stroller, direct elevator to beach/pool, full kitchens for family mornings, and walkable cafes/bakeries.</p>
      </div>
    </div>
    <div class="ed-stack">
      ${(ed.resortsOnSand || []).map(c => renderEditorialCard({ ...c, tabPrefix: 'res' })).join('')}
    </div>

    <div id="res-fll" class="ed-section-head">
      <div>
        <h2>Tier 2 — Fort Lauderdale luxury residences (across A1A) &amp; construction catches</h2>
        <p>These require crossing A1A at a crosswalk to reach the sand, but W and Conrad deliver 5-star modern interiors and 40+ walkable beach restaurants.</p>
      </div>
    </div>
    <div class="ed-stack">
      ${(ed.resortsFll || []).map(c => renderEditorialCard({ ...c, tabPrefix: 'resf' })).join('')}
    </div>

    <div id="res-hotels" class="ed-section-head">
      <div>
        <h2>Tier 3 — Pure on-the-sand resort hotels (if we split into 3–5 hotel rooms)</h2>
        <p>No shared kitchen or living room, so only use these if the group prefers full resort service over togetherness — with live Dec 12 Google Hotels arbitrage noted.</p>
      </div>
    </div>
    <div class="ed-stack">
      ${(ed.resortsHotels || []).map(c => renderEditorialCard({ ...c, tabPrefix: 'resh' })).join('')}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   TAB 3: ONE-ROOF HOUSES
   -------------------------------------------------------------------------- */
function renderHousesTab() {
  const ed = DATA.editorial;
  if (!ed) return;
  const host = document.getElementById('view-houses');
  if (!host) return;

  const matrixRows = (ed.houseMatrix || []).map(m => {
    const o = DATA.options.find(x => x.id === m.id);
    if (!o) return '';
    const thumb = o.photos?.[0]?.thumb
      ? `<img src="${imgSrc(o.photos[0].thumb)}" class="matrix-thumb" alt="${esc(o.short)}" onclick="openLightbox('${o.id}', 0, 'grid')" />`
      : '';
    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:9px;">
            ${thumb}
            <div>
              <strong>${esc(o.short)}</strong>
              <div style="font-size:11.5px;color:var(--muted);">${esc(o.area)} · ${getBeds(o) || '—'}BR / ${o.baths || '—'}BA</div>
            </div>
          </div>
        </td>
        <td><strong>${fmtMoney(getPrice(o))}</strong><div style="font-size:11px;color:var(--muted);">${esc(m.nights || '6 nts')}</div></td>
        <td><span class="pill ${m.poolTone || ''}">${esc(m.poolSafety)}</span></td>
        <td>${esc(m.stairs)}</td>
        <td><strong>${esc(fmtBeachWalk(o))}</strong></td>
        <td><strong>${o.food?.n10 ?? 0}</strong> (${o.food?.cafes10 ?? 0} cafes)</td>
        <td>${cancelPillHtml(o)}</td>
      </tr>
    `;
  }).join('');

  host.innerHTML = `
    <div class="ed-hero">
      <p class="eyebrow">Curated Guide · All 10 Under One Roof</p>
      <h2>Best beach houses — recreating the San Diego vibe together</h2>
      <p class="ed-hero-lead">
        Staying under one roof gives everyone a shared kitchen, living room, and effortless hangout time while some people work and the baby naps. The trade-off in South Florida is <strong>pool fencing, stairs, and avoiding mainland drawbridge crossings</strong> — every catch below links straight to the photo so you can judge with your own eyes.
      </p>
      <div class="ed-jump-bar">
        <button class="chip active" onclick="scrollToInView('hs-matrix')">Baby-safety &amp; walk matrix</button>
        <button class="chip" onclick="scrollToInView('hs-barrier')">1. Barrier-island houses (no bridge!)</button>
        <button class="chip" onclick="scrollToInView('hs-mainland')">2. Mainland / bridge houses (why harder)</button>
      </div>
    </div>

    <div id="hs-matrix" class="ed-section-head">
      <div>
        <h2>One-roof baby safety, walk &amp; cafe matrix</h2>
        <p>Quick visual reality check for traveling with a newly walking 1-year-old. Click any thumbnail to open its full categorized photo gallery.</p>
      </div>
    </div>
    <div class="matrix-wrap">
      <table class="matrix-table">
        <thead>
          <tr>
            <th>House</th>
            <th>Total</th>
            <th>Pool / Water safety</th>
            <th>Stairs</th>
            <th>Walk to sand</th>
            <th>Food &amp; cafes (10m)</th>
            <th>Cancellation</th>
          </tr>
        </thead>
        <tbody>${matrixRows}</tbody>
      </table>
    </div>

    <div id="hs-barrier" class="ed-section-head">
      <div>
        <h2>Barrier-island houses (east of the Intracoastal — zero drawbridge!)</h2>
        <p>Ordered by overall fit for beach proximity, walkable dining, proven reviews, and baby safety.</p>
      </div>
    </div>
    <div class="ed-stack">
      ${(ed.housesBarrier || []).map(c => renderEditorialCard({ ...c, tabPrefix: 'hs' })).join('')}
    </div>

    <div id="hs-mainland" class="ed-section-head">
      <div>
        <h2>Mainland &amp; Intracoastal houses — why they miss the San Diego walkout feel</h2>
        <p>Larger square footage, but 11–15+ minute walks over busy drawbridges (or driving) with zero cafes within 10 minutes on foot.</p>
      </div>
    </div>
    <div class="compact-grid">
      ${(ed.housesMainland || []).map(c => renderCompactCard(c)).join('')}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   TAB 4: W FORT LAUDERDALE RESCUE, CANCELLATION PLAYBOOK & ARBITRAGE
   -------------------------------------------------------------------------- */
function renderWRescueTab() {
  const ed = DATA.editorial;
  if (!ed) return;
  const host = document.getElementById('view-w_rescue');
  if (!host) return;
  const wp = ed.wPlaybook || {};

  const comboCards = (wp.combos || []).map(cb => `
    <div class="w-combo-card ${cb.highlight ? 'highlight' : ''}">
      <div>
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="pill ${cb.highlight ? 'pill-new' : ''}">${esc(cb.tag)}</span>
          <strong style="font-size:18px;font-variant-numeric:tabular-nums;">${esc(cb.price)}</strong>
        </div>
        <h4 style="margin:8px 0 4px;font-size:15px;">${esc(cb.title)}</h4>
        <div style="margin-bottom:6px;"><span class="cancel-pill ${cb.cancelTone || 'cancel-24h'}">${esc(cb.cancel)}</span></div>
        <p style="margin:0;font-size:12.5px;color:var(--muted);line-height:1.45;">${mdInline(cb.details)}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:8px;border-top:1px solid var(--border);">
        ${(cb.links || []).map((l, idx) => `<a class="btn btn-sm ${idx === 0 ? 'btn-primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}
      </div>
    </div>
  `).join('');

  const unitRows = (wp.inventory || []).map(u => `
    <tr>
      <td><strong>${esc(u.unit)}</strong><div style="font-size:11.5px;color:var(--muted);">${esc(u.channel)} · ${esc(u.config)}</div></td>
      <td><span class="pill ${u.statusTone || ''}">${esc(u.status)}</span></td>
      <td><strong>${esc(u.price)}</strong><div style="font-size:11px;color:var(--muted);">${esc(u.dates)}</div></td>
      <td><span class="cancel-pill ${u.cancelTone || 'cancel-24h'}">${esc(u.cancel)}</span></td>
      <td style="font-size:12px;">${mdInline(u.poolNote)}</td>
      <td>${u.url ? `<a class="btn btn-sm" href="${esc(u.url)}" target="_blank" rel="noopener">Open ↗</a>` : '—'}</td>
    </tr>
  `).join('');

  const arbVisual = (ed.arbitrageVisual || []).map(a => {
    const o = DATA.options.find(x => x.id === a.id);
    const thumb = o?.photos?.[0]?.thumb
      ? `<img src="${imgSrc(o.photos[0].thumb)}" alt="${esc(o.short)}" loading="lazy" />`
      : '';
    return `
      <article class="compact-card">
        <div class="compact-img-wrap" onclick="openLightbox('${a.id}', 0, 'grid')">
          ${thumb}
          <span class="ed-mosaic-badge">${esc(a.savingsBadge)}</span>
        </div>
        <div class="compact-body">
          <strong style="font-size:15px;">${esc(a.title || o?.short)}</strong>
          <div style="font-size:12.5px;color:var(--emerald);font-weight:700;">Best: ${esc(a.best)}</div>
          <div style="font-size:12px;color:var(--muted);">Vs: ${esc(a.alt)}</div>
          <p style="margin:4px 0 0;font-size:12px;color:var(--ink);">${mdInline(a.note || '')}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;padding-top:8px;border-top:1px solid var(--border);">
            ${o?.photos?.length ? `<button class="btn btn-sm" onclick="openLightbox('${a.id}', 0, 'grid')">📷 Photos</button>` : ''}
            ${a.url ? `<a class="btn btn-primary btn-sm" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.linkLabel || 'Open deal ↗')}</a>` : ''}
          </div>
        </div>
      </article>
    `;
  }).join('');

  host.innerHTML = `
    <div class="ed-hero">
      <p class="eyebrow">W Fort Lauderdale Deep Dive · Live Dec 13 Exhaustive Marriott + OTA Sweep</p>
      <h2>${esc(wp.headline || 'W Fort Lauderdale: 2BR+2BR availability & refundable hold audit')}</h2>
      <p class="ed-hero-lead">${mdInline(wp.lead || '')}</p>
      <div class="ed-jump-bar">
        <button class="chip active" onclick="scrollToInView('w-combos')">Live W booking paths</button>
        <button class="chip" onclick="scrollToInView('w-ledger')">Every W 2BR/1BR checked</button>
        <button class="chip" onclick="scrollToInView('w-card')">W Rescue photos &amp; details</button>
        <button class="chip" onclick="scrollToInView('w-lookalikes')">Best W lookalikes ON THE SAND</button>
        <button class="chip" onclick="scrollToInView('w-arb')">Visual price arbitrage cards</button>
      </div>
    </div>

    <div id="w-combos" class="w-playbook">
      <h3 style="margin:0 0 4px;font-size:18px;">Actionable W Fort Lauderdale combinations (Dec 25 – Jan 3)</h3>
      <p style="margin:0;font-size:13px;color:var(--muted);">${mdInline(wp.poolWarning || '')}</p>
      <div class="w-combo-grid">${comboCards}</div>
    </div>

    <div id="w-ledger" class="ed-section-head">
      <div>
        <h2>Exhaustive W Fort Lauderdale 2BR &amp; 1BR unit-by-unit audit (Live Dec 13)</h2>
        <p>Every private-residence listing (Airbnb, Vrbo, Booking.com, HomeStakes, Short Stay, Walker, LVS, Whimstay, HomeToGo/e-domizil) and official W Hotel-managed suite (Marriott.com, Expedia, Hotels.com, Booking, Agoda) checked across Dec 25 – Jan 3.</p>
      </div>
    </div>
    <div class="matrix-wrap">
      <table class="matrix-table">
        <thead>
          <tr>
            <th>W Unit &amp; channel</th>
            <th>Live Dec 12 status</th>
            <th>Price &amp; dates</th>
            <th>Exact cancellation policy</th>
            <th>Pool &amp; key notes</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>${unitRows}</tbody>
      </table>
    </div>

    <div id="w-card" class="ed-section-head">
      <div>
        <h2>W Fort Lauderdale Rescued — photos &amp; full visual review</h2>
        <p>Compare the live available W units directly alongside the original photos your wife fell in love with.</p>
      </div>
    </div>
    <div class="ed-stack">
      ${(ed.wCards || []).map(c => renderEditorialCard({ ...c, tabPrefix: 'wr' })).join('')}
    </div>

    <div id="w-lookalikes" class="ed-section-head">
      <div>
        <h2>Best W-style luxury alternatives directly ON THE SAND</h2>
        <p>Modern condo-hotel suites with full kitchens, resort pools, and sleek interiors — upgraded so you never have to cross A1A with a stroller.</p>
      </div>
    </div>
    <div class="compact-grid">
      ${(ed.wLookalikes || []).map(c => renderCompactCard(c)).join('')}
    </div>

    <div id="w-arb" class="ed-section-head">
      <div>
        <h2>Visual cross-platform arbitrage — where the exact same stay costs way less</h2>
        <p>Every major verified price gap between Airbnb, Agoda, Booking.com, Direct managers, RedWeek, and Google Hotels — with photos so you don't have to guess what each name is.</p>
      </div>
    </div>
    <div class="compact-grid">${arbVisual}</div>
  `;
}

function renderEditorialViews() {
  if (!DATA || !DATA.editorial) return;
  try { renderShortlistTab(); } catch (e) { console.error('renderShortlistTab error:', e); }
  try { renderResortsTab(); } catch (e) { console.error('renderResortsTab error:', e); }
  try { renderHousesTab(); } catch (e) { console.error('renderHousesTab error:', e); }
  try { renderWRescueTab(); } catch (e) { console.error('renderWRescueTab error:', e); }
  const badge = document.getElementById('explorerCountBadge');
  if (badge) badge.textContent = String(DATA.options.length);
  const sub = document.getElementById('explorerSubtitle');
  if (sub && DATA.meta) {
    sub.innerHTML = `<strong>${DATA.meta.totalOptions} houses, condos &amp; resorts</strong> (49 baseline + <strong>${DATA.meta.newGemCount} live Dec 12–13 gems</strong>) priced for <strong>9 adults and 1 infant (1 yo)</strong>, featuring <strong>${DATA.meta.totalPhotos} full-resolution photos</strong>, <strong>${DATA.foodPois.length.toLocaleString()} walkable restaurants/cafes/bars</strong>, walking routes to the sand, a <strong>Marriott Direct W rescue</strong>, and cross-platform price arbitrage.`;
  }
}

if (typeof DATA !== 'undefined' && DATA) {
  renderEditorialViews();
}
