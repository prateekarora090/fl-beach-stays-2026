import {
  TRIP_META,
  LEGAL_BASELINE,
  MAPS,
  OPTIONS,
  JETSKI_CLASSES,
  JETSKI_QA,
  JETSKI_COMMUTE_MATRIX,
  FLOATING_PORTS_INFO,
  PWC_VENDOR_LEDGER,
  DOCK_PLATFORM_LEDGER,
  LSV_SPEED_ROUTES,
  LSV_CHECKLIST,
  SCENARIO_SHOWDOWN,
  HOUSE_COMPARISON,
  BUDGET_ESTIMATE,
  OUTREACH_TEMPLATES,
  ALL_PHOTOS
} from './data/commute-data.js'

import {
  ROSTER,
  MAX_VOTES,
  getAllVotes,
  getActiveVoter,
  setActiveVoter,
  clearActiveVoter,
  getVoterPicks,
  getOptionVoters,
  toggleVote,
  clearVoterPicks,
  verifyPassword,
  onVotesChange,
  syncVotesFromLocation,
  shareVoteUrl,
  formatMemberVoteMessage,
  importVotesFromText,
  tallyByOption,
  voterPillsHtml
} from './votes.js'

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

const FILTERS = [
  { id: 'all', label: 'All Options' },
  { id: 'no-license', label: '✅ No Driver’s License' },
  { id: 'older-adults', label: '♿ Older Adults / Sidewalk' },
  { id: 'multi-person', label: '👨‍👩‍👧‍👦 Multi-Person (2–13 Pax)' },
  { id: 'water', label: '🚤 Water, Boats & Jet Skis' },
  { id: 'free-transit', label: '🚌 Free & Public Transit' },
  { id: 'licensed', label: '🚗 Licensed Driver / Chauffeur' }
]

let activeFilter = 'all'
let searchQuery = ''
let lbItems = ALL_PHOTOS
let lbIndex = 0
let pendingVoteOptionId = null

function optionMatches(opt) {
  if (activeFilter !== 'all' && !opt.categories.includes(activeFilter)) return false
  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    const hay = [
      opt.name,
      opt.tagline,
      opt.partLabel,
      opt.tierBadge,
      opt.licenseLabel,
      opt.capacity,
      opt.legality,
      opt.babySafety,
      opt.price,
      opt.distanceFromMangoKey,
      opt.tradeoffs,
      ...opt.paragraphs,
      ...opt.photos.map(p => p.caption),
      ...opt.vendorSuggestions.map(v => `${v.name} ${v.note || ''} ${v.phone || ''}`)
    ].join(' ').toLowerCase()
    return hay.includes(q)
  }
  return true
}

function renderPhotosGrid(photos, optionName) {
  if (!photos || !photos.length) return ''
  const cls = photos.length === 1 ? 'photo-grid single' : photos.length === 2 ? 'photo-grid pair' : 'photo-grid'
  return `
    <div class="opt-gallery">
      <div class="${cls}">
        ${photos.map((p, idx) => `
          <button type="button" class="photo-tile" data-lb-src="${esc(p.src)}" data-lb-title="${esc(optionName)}" data-lb-cap="${esc(p.caption)}" aria-label="Zoom photo: ${esc(p.caption)}">
            <span class="photo-tile-img">
              <img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy">
              <span class="photo-tile-num">${idx + 1} / ${photos.length}</span>
            </span>
            <span class="photo-tile-cap">${esc(p.caption)}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `
}

function renderVendorsFooter(opt) {
  if (!opt.vendorSuggestions || !opt.vendorSuggestions.length) return ''
  return `
    <details class="vendor-details">
      <summary>
        <span>Suggested Vendors &amp; Contacts (${opt.vendorSuggestions.length} starting points — not exhaustive)</span>
        <span>▾</span>
      </summary>
      <p class="vendor-disclaimer">Starting-point local leads collected during research — NOT claimed to be the only or best providers, and calling is not necessarily the only way to book. Future agents and family members can expand, verify, or replace these leads.</p>
      <ul class="vendor-list">
        ${opt.vendorSuggestions.map(v => `
          <li>
            <div class="vendor-head">
              <strong>${v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.name)} ↗</a>` : esc(v.name)}</strong>
              ${v.phone ? `<span class="vendor-contact">${esc(v.phone)}</span>` : ''}
              ${v.email ? `<span class="vendor-contact">${esc(v.email)}</span>` : ''}
            </div>
            ${v.note ? `<div>${esc(v.note)}</div>` : ''}
          </li>
        `).join('')}
      </ul>
    </details>
  `
}

function renderOptionCard(opt) {
  const voter = getActiveVoter()
  const myPicks = voter ? getVoterPicks(voter.id) : []
  const voted = myPicks.includes(opt.id)
  const voters = getOptionVoters(opt.id)
  const hidden = !optionMatches(opt)
  const licClass = opt.licenseLevel === 'good' ? 'license-good' : opt.licenseLevel === 'warn' ? 'license-warn' : 'license-bad'
  const licPillClass = opt.licenseLevel === 'good' ? 'good' : opt.licenseLevel === 'warn' ? 'warn' : 'bad'
  const licShort = opt.licenseLevel === 'good' ? 'No Driver’s License Needed' : opt.licenseLevel === 'warn' ? 'Conditional / Check Rules' : 'Full Driver’s License Required'

  return `
    <article class="opt-card${hidden ? ' hidden-by-filter' : ''}" id="opt-${esc(opt.id)}" data-opt-id="${esc(opt.id)}">
      <div class="opt-head">
        <div class="opt-title-block">
          <div class="opt-meta-row">
            <span class="pill neutral">${esc(opt.partLabel)}</span>
            <span class="pill neutral">${esc(opt.tierBadge)}</span>
            <span class="pill ${licPillClass}">${esc(licShort)}</span>
          </div>
          <h3>${esc(opt.name)}</h3>
          <p class="opt-tagline">${esc(opt.tagline)}</p>
        </div>
        <div class="opt-vote-box">
          <button type="button" class="vote-btn${voted ? ' voted' : ''}" data-vote-opt="${esc(opt.id)}" aria-pressed="${voted ? 'true' : 'false'}">
            <span>${voted ? '★ Voted' : '☆ Vote for this'}</span>
            <span>(${voters.length})</span>
          </button>
          <div class="opt-voters" data-voters-for="${esc(opt.id)}">${voterPillsHtml(voters, '')}</div>
        </div>
      </div>

      ${renderPhotosGrid(opt.photos, opt.name)}

      <div class="opt-body">
        <div class="opt-prose">
          ${opt.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
        </div>

        <div class="param-grid">
          <div class="param-box ${licClass}">
            <span class="param-label">Driver’s License &amp; Legal Requirement</span>
            <div class="param-val">${esc(opt.licenseLabel)}</div>
          </div>
          <div class="param-box">
            <span class="param-label">Passenger Capacity</span>
            <div class="param-val">${esc(opt.capacity)}</div>
          </div>
          <div class="param-box">
            <span class="param-label">Where It CAN vs. CAN’T Go (Legality)</span>
            <div class="param-val">${esc(opt.legality)}</div>
          </div>
          <div class="param-box">
            <span class="param-label">Baby (Age 1), Older Adults &amp; Safety</span>
            <div class="param-val">${esc(opt.babySafety)}</div>
          </div>
          <div class="param-box">
            <span class="param-label">Typical Pricing &amp; Duration</span>
            <div class="param-val">${esc(opt.price)}</div>
          </div>
          <div class="param-box">
            <span class="param-label">Distance / Access From Mango Key (1611 Seabreeze Blvd)</span>
            <div class="param-val">${esc(opt.distanceFromMangoKey)}</div>
          </div>
          <div class="param-box full">
            <span class="param-label">Key Tradeoffs &amp; Practical Reality Check</span>
            <div class="param-val">${esc(opt.tradeoffs)}</div>
          </div>
        </div>

        ${renderVendorsFooter(opt)}
      </div>
    </article>
  `
}

function renderSectionOptions(sectionId) {
  const items = OPTIONS.filter(o => o.section === sectionId)
  return `<div class="options-stack">${items.map(renderOptionCard).join('')}</div>`
}

function renderVoteBoardHtml() {
  const voter = getActiveVoter()
  const allVotes = getAllVotes()
  const tally = tallyByOption(OPTIONS)
  const totalVoters = ROSTER.filter(m => (allVotes[m.id]?.picks || []).length > 0).length

  return `
    <div class="vote-board">
      <div class="opt-head" style="padding:0;border:none;">
        <div>
          <span class="kicker">Family Poll · Same 10-Person Roster as House Guide</span>
          <h3 style="margin-bottom:6px;">Vote for Your Favorite Mango Key Commute &amp; Water Options</h3>
          <p class="opt-tagline">Each family member can pick up to <strong>${MAX_VOTES} options</strong> (since we’ll combine modes across the week). Sign in with your <code>iam&lt;name&gt;</code> phrase, tap ☆ Vote on any option above or below, then copy your share link into family chat so everyone’s votes merge automatically.</p>
        </div>
        <div class="vote-tools">
          ${voter
            ? `<span class="pill good">Signed in as ${voter.emoji} ${esc(voter.name)} (${getVoterPicks(voter.id).length}/${MAX_VOTES} picks)</span>
               <button type="button" class="btn-secondary" id="btn-switch-voter">Switch person</button>
               <button type="button" class="btn-secondary" id="btn-clear-my-votes">Clear my picks</button>`
            : `<button type="button" class="btn-primary" id="btn-signin-voter">Sign in to vote (iam&lt;name&gt;)</button>`
          }
        </div>
      </div>

      <div>
        <p style="font-size:13.5px;color:var(--sub);margin-bottom:10px;"><strong>Click your name to sign in</strong> (${totalVoters} of ${ROSTER.length} family members have voted on this device):</p>
        <div class="roster-grid">
          ${ROSTER.map(m => {
            const count = (allVotes[m.id]?.picks || []).length
            const isActive = voter?.id === m.id
            return `
              <button type="button" class="roster-btn${isActive ? ' active' : ''}" data-roster-pick="${esc(m.id)}">
                <strong>${m.emoji} ${esc(m.name)}</strong>
                <small>${esc(m.role)}</small>
                <small style="color:var(--teal-dark);font-weight:700;">${count} / ${MAX_VOTES} picks</small>
              </button>
            `
          }).join('')}
        </div>
      </div>

      <div class="vote-tools">
        <button type="button" class="btn-primary" id="btn-copy-vote-msg">Copy my vote summary + link for family chat</button>
        <button type="button" class="btn-secondary" id="btn-copy-vote-url">Copy shareable ?votes= URL</button>
        <span id="vote-copy-status" style="font-size:13.5px;color:var(--good-fg);font-weight:650;"></span>
      </div>

      <div class="table-wrap" style="margin:0;">
        <table>
          <thead>
            <tr>
              <th>Commute / Water Option</th>
              <th>Category</th>
              <th>Votes</th>
              <th>Who Voted</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${tally.map(({ option, voters, count }) => {
              const myVoted = voter && getVoterPicks(voter.id).includes(option.id)
              return `
                <tr>
                  <td><a href="#opt-${esc(option.id)}">${esc(option.name)}</a></td>
                  <td>${esc(option.tierBadge)}</td>
                  <td><strong>${count}</strong></td>
                  <td>${voterPillsHtml(voters, 'No votes yet')}</td>
                  <td>
                    <button type="button" class="vote-btn${myVoted ? ' voted' : ''}" style="padding:5px 11px;font-size:13px;" data-vote-opt="${esc(option.id)}">
                      ${myVoted ? '★ Voted' : '☆ Vote'}
                    </button>
                  </td>
                </tr>
              `
            }).join('')}
          </tbody>
        </table>
      </div>

      <div class="import-box">
        <label for="vote-import-text" style="font-weight:700;font-size:14px;">Merge Votes From Family Chat (Paste any <code>?votes=</code> link or chat summary lines)</label>
        <textarea id="vote-import-text" placeholder="Paste WhatsApp/iMessage links or lines like: 🌊 Prateek → Sea-Doo Switch (13-ft Compact & 21-ft Cruise/Sport)"></textarea>
        <div class="vote-tools">
          <button type="button" class="btn-secondary" id="btn-import-votes">Merge pasted votes</button>
          <span id="vote-import-status" style="font-size:13.5px;color:var(--teal-dark);font-weight:650;"></span>
        </div>
      </div>
    </div>
  `
}

function renderApp() {
  const app = document.getElementById('app')
  const visibleCount = OPTIONS.filter(optionMatches).length
  const voter = getActiveVoter()

  app.innerHTML = `
    <div id="top"></div>
    <section class="hero">
      <div>
        <span class="kicker">Fort Lauderdale · Dec 26, 2026 – Jan 2, 2027 · Booked Home: Mango Key</span>
        <h1>Complete Commute, Bikes, Sea-Doo Switch &amp; Jet Ski Guide</h1>
        <p class="hero-lead">
          Everything researched for getting around Fort Lauderdale from <strong>${esc(TRIP_META.houseName)}</strong> —
          covering <strong>no-license land vehicles</strong> (kick scooters to 3-wheel electric trikes &amp; ADA sidewalk mobility scooters for older adults),
          <strong>zero-license watercraft</strong> (4–12 person <em>Sea-Doo Switch</em> / pontoons, Jet Cars &amp; standard Jet Skis),
          <strong>street-legal golf carts &amp; chauffeur fleet</strong>, and <strong>free city transit / Water Taxi / baby car-seat logistics</strong>.
          Every single one of our <strong>42 verified photos and custom Fort Lauderdale maps</strong> is embedded below — click any image to zoom full-screen.
        </p>
        <div class="hero-actions">
          <button type="button" class="btn-primary" id="btn-open-all-photos">🖼️ Browse All 42 Photos &amp; Maps</button>
          <a class="btn-secondary" href="#vote">🗳️ Family Voting Board</a>
          <a class="btn-secondary" href="#scenarios">⚡ Scenario Cheat Sheet</a>
          <a class="btn-secondary" href="#objective-ledger">📋 Raw Dock &amp; PWC Ledger</a>
        </div>
      </div>
      <aside class="trip-box">
        <h3>Booked Base: Mango Key</h3>
        <dl>
          <div><dt>Address: </dt><dd>${esc(TRIP_META.address)}</dd></div>
          <div><dt>Dates: </dt><dd>${esc(TRIP_META.dates)}</dd></div>
          <div><dt>Check-in/out: </dt><dd>${esc(TRIP_META.checkInOut)}</dd></div>
          <div><dt>Group: </dt><dd>${esc(TRIP_META.party)}</dd></div>
          <div><dt>Key Context: </dt><dd>No private house dock (baby-safety pick) + several non-driving younger &amp; older adults + licensed relatives in group.</dd></div>
        </dl>
      </aside>
    </section>

    <section class="stats-strip" aria-label="Guide summary statistics">
      <div class="stat-tile"><strong>${OPTIONS.length} Options</strong><span>Full spectrum from walking &amp; free shuttles to Sea-Doo Switch &amp; Sprinter</span></div>
      <div class="stat-tile"><strong>${ALL_PHOTOS.length} Verified Visuals</strong><span>40 real vehicle/watercraft/port photos + 2 OSRM Fort Lauderdale maps</span></div>
      <div class="stat-tile"><strong>15+ PWC · 9 Dock Sites</strong><span>Pure objective ledger separating confirmed online facts vs. quote-only</span></div>
      <div class="stat-tile"><strong>10-Person Family Poll</strong><span>Vote with <code>iam&lt;name&gt;</code> &amp; share <code>?votes=</code> links in chat</span></div>
    </section>

    <section class="filter-dock" aria-label="Filter commute options">
      <div class="filter-row">
        ${FILTERS.map(f => `
          <button type="button" class="filter-chip" data-filter="${esc(f.id)}" aria-pressed="${activeFilter === f.id ? 'true' : 'false'}">${esc(f.label)}</button>
        `).join('')}
      </div>
      <div class="search-row">
        <input type="search" id="search-input" class="search-input" value="${esc(searchQuery)}" placeholder="Search options, statutes, places (e.g. Sea-Doo, trike, Bombay Darbar, car seat, sunset, Pier 66, 200 lb)…">
        <div class="voter-status-bar">
          <span id="visible-count">Showing <strong>${visibleCount}</strong> of ${OPTIONS.length} options</span>
          <button type="button" id="btn-reset-filter" class="btn-secondary" style="padding:5px 10px;font-size:12.5px;display:${activeFilter !== 'all' || searchQuery ? 'inline-flex' : 'none'};">Reset filters</button>
          <span>·</span>
          ${voter
            ? `<span>Voting as <strong>${voter.emoji} ${esc(voter.short)}</strong> (${getVoterPicks(voter.id).length}/${MAX_VOTES})</span>`
            : `<button type="button" class="text-btn" id="btn-bar-signin" style="color:var(--teal);font-weight:700;">Sign in to vote ↗</button>`
          }
        </div>
      </div>
    </section>

    <!-- SECTION 1: LEGAL BASELINE -->
    <section class="section" id="laws">
      <div class="section-head">
        <span class="kicker">Start Here · Zero Jargon</span>
        <h2>Quick Florida Legal Baseline (2026 Statutes)</h2>
        <p>Before picking vehicles or watercraft, here are the exact verified Florida rules covering NYC learner’s permits, foreign licenses, license-free e-bikes/trikes/scooters, ADA sidewalk rights, zero-license boating/Jet Skis, the strict sunset ban, and LSV car-seat laws.</p>
      </div>
      <div class="law-grid">
        ${LEGAL_BASELINE.map(l => `
          <div class="law-card">
            <div class="law-card-top">
              <div>
                <h3>${esc(l.question)}</h3>
                <div class="law-statute">${esc(l.statute)}</div>
              </div>
              <span class="pill ${esc(l.status)}">${esc(l.badge)}</span>
            </div>
            <p>${esc(l.summary)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- SECTION 2: PART 1 - BIG 4-10 PERSON JET-SKI BOAT, PONTOONS & JET CARS -->
    <section class="section" id="water-group">
      <div class="section-head">
        <span class="kicker">Part 1 · 5 Verified Photos · Zero Driver’s License</span>
        <h2>The “Big 4–10 Person Jet-Ski Boat” (Sea-Doo Switch), Self-Drive Pontoons &amp; Jet Cars</h2>
        <p>The big 4–10 person Jet-Ski style craft is the <strong>Sea-Doo Switch</strong> — a jet-propelled modular pontoon steered with actual Jet Ski handlebars that keeps 4 to 9 people completely DRY, alongside 10–12 person self-drive pontoons and novelty 2- &amp; 4-seater Jet Cars.</p>
      </div>

      ${renderSectionOptions('water-group')}

      <div class="callout">
        <strong>Smart First-Timer Check Before Booking a Self-Drive Sea-Doo Switch or Pontoon:</strong>
        While Florida law requires <strong>zero driver’s license</strong>, some individual Boatsetter owners and 17th St commercial marinas ask whether the driver has basic boat-docking experience (tight Intracoastal currents &amp; yacht wakes!). When inquiring, be upfront — if you want zero docking stress on your very first outing, adding a <strong>licensed captain (~$150–$350 for 4 hours)</strong> lets the whole family relax with drinks while still riding the exact same boat!
      </div>

      <h3 style="margin:22px 0 8px;">Verified Fort Lauderdale Watercraft Comparison (No Driver’s License Needed)</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Watercraft</th>
              <th>Capacity</th>
              <th>Driver’s License?</th>
              <th>Typical Fort Lauderdale Price</th>
              <th>Where to Look Locally</th>
              <th>Key Notes &amp; Caveats</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sea-Doo Switch Compact (13-ft)</strong></td>
              <td><strong>4–5 people</strong></td>
              <td><span class="pill good">No</span> (ID + $10–$13 quiz if born ≥1988)</td>
              <td>$300–$450 (4 hrs) · $550+ (8 hrs)</td>
              <td><a href="https://www.boatsetter.com/" target="_blank" rel="noopener">Boatsetter ↗</a>, <a href="https://www.getmyboat.com/" target="_blank" rel="noopener">GetMyBoat ↗</a>, <a href="https://www.sailo.com/" target="_blank" rel="noopener">Sailo ↗</a> (FLL / Dania / Hollywood)</td>
              <td>Jet-Ski handlebars, super nimble; many owners restrict to Intracoastal/sandbars (no rough ocean). Optional captain: +$150–$350.</td>
            </tr>
            <tr>
              <td><strong>Sea-Doo Switch Cruise / Sport (21-ft)</strong></td>
              <td><strong>7–9 people</strong></td>
              <td><span class="pill good">No</span> (ID + $10–$13 quiz)</td>
              <td>$350–$500 (4 hrs) · $600–$750+ (8 hrs)</td>
              <td><a href="https://www.boatsetter.com/" target="_blank" rel="noopener">Boatsetter ↗</a>, <a href="https://www.getmyboat.com/" target="_blank" rel="noopener">GetMyBoat ↗</a>, <a href="https://www.sailo.com/" target="_blank" rel="noopener">Sailo ↗</a></td>
              <td><strong>Best “giant Jet Ski” feel for the group!</strong> Shade top, Bluetooth, couches, dry storage. Confirm if owner requires prior boating experience or allows first-timers!</td>
            </tr>
            <tr>
              <td><strong>Self-Drive Pontoon / Tritoon (21–27 ft)</strong></td>
              <td><strong>6–8 pax</strong> or <strong>10–12 pax</strong> (fits ALL 10!)</td>
              <td><span class="pill good">No</span> (ID + $10–$13 quiz; some marinas require age 22+ &amp; basic comfort)</td>
              <td>$90–$115/hr (Rent A Boat FLL) · $350–$450 (4h, 6–8 pax) · $500–$700 (4h, 10–12 pax) · $850–$1,200 (8h)</td>
              <td><a href="https://www.rentaboatfortlauderdale.com/" target="_blank" rel="noopener">Rent A Boat Fort Lauderdale ↗</a>, <a href="https://www.hollywoodboatrentals.com/" target="_blank" rel="noopener">Hollywood Boat Rentals ↗</a>, <a href="https://www.boatsetter.com/" target="_blank" rel="noopener">Boatsetter ↗</a> (“Without Captain”), Coastal Florida Rides</td>
              <td>Easiest way to fit <strong>all 9 adults + baby</strong> dry and dock-and-dine at <em>15th St Fisheries</em>, <em>Coconuts</em>, or <em>Shooters</em>, or anchor at <em>Whiskey Creek / Fort Lauderdale Sandbar</em>!</td>
            </tr>
            <tr>
              <td><strong>2-Seater / 4-Seater Jet Car</strong></td>
              <td><strong>2 or 4 people</strong></td>
              <td><span class="pill good">No</span> (ID + $10–$13 quiz)</td>
              <td>From $64–$150+/hr depending on operator &amp; duration</td>
              <td><a href="https://lustrewatersports.com/" target="_blank" rel="noopener">Lustré Watersports ↗</a> (+1 786-850-6489), <a href="https://www.rentaboatfortlauderdale.com/" target="_blank" rel="noopener">Rent A Boat FLL ↗</a> (“LamBOAT”)</td>
              <td>Novelty supercar-shaped jet boat for photos &amp; cruising the Intracoastal!</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- SECTION 3: PART 2 - REAL STREET MAP + ALL 8 LICENSE-FREE LAND VEHICLE TIERS -->
    <section class="section" id="land-nolicense">
      <div class="section-head">
        <span class="kicker">Part 2 · Map 1 + All 18 Land Photos · Zero Driver’s License</span>
        <h2>Real Fort Lauderdale Street Map &amp; All 8 License-Free Land Vehicle Tiers</h2>
        <p>Every single category from Bird/Lime standing kick scooters → seated ≤20 mph scooters → 2-seater moped-style fat-tire e-bikes → step-through &amp; cargo e-bikes → <strong>no-license bike options for 3+ riders</strong> → <strong>3-wheel electric trikes</strong> → <strong>ADA sidewalk mobility scooters</strong> for older adults.</p>
      </div>

      <div class="map-block">
        <div class="map-header">
          <div>
            <span class="kicker">Map 1 · Real OSRM Street Geometries From 1611 Seabreeze Blvd</span>
            <h3>${esc(MAPS.land.title)}</h3>
          </div>
          <a class="btn-secondary" href="${esc(MAPS.land.src)}" target="_blank" rel="noopener">Open Full-Res Map ↗</a>
        </div>
        <button type="button" class="map-img-wrap" data-lb-src="${esc(MAPS.land.src)}" data-lb-title="${esc(MAPS.land.title)}" data-lb-cap="${esc(MAPS.land.caption)}">
          <img src="${esc(MAPS.land.src)}" alt="${esc(MAPS.land.title)}">
          <span class="map-zoom-badge">🔍 Click map to zoom full-screen</span>
        </button>
        <p class="map-caption">${esc(MAPS.land.caption)}</p>
      </div>

      <h3 style="margin:20px 0 8px;">The Quintessential Street Runs From Mango Key (All 3 Beaches &amp; Red No-Go Barriers)</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Map Pin</th>
              <th>Destination &amp; Vibe</th>
              <th>Bike Time</th>
              <th>Zone</th>
              <th>Key Rule</th>
            </tr>
          </thead>
          <tbody>
            ${MAPS.land.routes.map(r => `
              <tr>
                <td><strong><code>${esc(r.pin)}</code></strong></td>
                <td><strong>${esc(r.destination)}</strong><br><small style="color:var(--sub);">${esc(r.vibe)}</small></td>
                <td><strong>${esc(r.time)}</strong></td>
                <td><span class="pill ${esc(r.zoneClass)}">${esc(r.zone)}</span></td>
                <td>${esc(r.rule)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      ${renderSectionOptions('land-nolicense')}

      <div class="callout">
        <strong>So What’s the Closest Thing to a Beach Golf Cart Without a Driver’s License?</strong><br>
        • <strong>Best self-driven solo / beach-gear feel:</strong> <em>Pedego Fat-Tire Electric Trike (Tier 7)</em> — cushioned captain backrest, wide fat tires, giant trunk tub, zero tipping.<br>
        • <strong>Best self-driven 2-person beach cruiser:</strong> <em>RadRunner Plus (Tier 3)</em> rented 8 min walk away at Pier Sixty-Six — fits <strong>2 adults</strong>!<br>
        • <strong>Actual open-air beach golf-cart ride (someone else drives for FREE!):</strong> Hail <strong>LauderGO! Micro Mover</strong> via the <em>Ride Circuit</em> app around the Beach, Bahia Mar, 17th St &amp; Las Olas.
      </div>
    </section>

    <!-- SECTION 4: PART 3 & PART 4 - STANDARD JET SKIS, WATERWAY MAP, FLOATING PORTS & OBJECTIVE LEDGER -->
    <section class="section" id="jetski-docks">
      <div class="section-head">
        <span class="kicker">Parts 3 &amp; 4 · Map 2 + 9 Jet Ski &amp; Port Photos + Objective Evidence Ledger</span>
        <h2>Standard Jet Skis, Waterway Map, Floating Ports Explained &amp; Raw Dock / Vendor Ledger</h2>
        <p>All 7 real Jet Ski photos across every class, Map 2 with exact pickups &amp; water travel times, honest Q1–Q4 logistics, plain-English visual explanation of Floating Jet Ski Ports/Lifts, and the complete objective audit of 15+ watercraft vendors and 9 dock/marina platforms around Mango Key.</p>
      </div>

      ${renderSectionOptions('jetski-docks')}

      <h3 style="margin:24px 0 8px;">Every Kind of Jet Ski &amp; Watercraft Class (Side-by-Side)</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Photo Slide</th>
              <th>Watercraft Class</th>
              <th>People?</th>
              <th>Dry Storage?</th>
              <th>Rentable in FLL?</th>
              <th>Best Use Case</th>
            </tr>
          </thead>
          <tbody>
            ${JETSKI_CLASSES.map(c => `
              <tr>
                <td><strong>${esc(c.slides)}</strong></td>
                <td><strong>${esc(c.name)}</strong></td>
                <td>${esc(c.people)}</td>
                <td>${esc(c.storage)}</td>
                <td>${esc(c.rentable)}</td>
                <td>${esc(c.bestFor)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="map-block">
        <div class="map-header">
          <div>
            <span class="kicker">Map 2 · Pickups P1 / P2 / P3, Speed Zones &amp; Dock-and-Dine</span>
            <h3>${esc(MAPS.water.title)}</h3>
          </div>
          <a class="btn-secondary" href="${esc(MAPS.water.src)}" target="_blank" rel="noopener">Open Full-Res Map ↗</a>
        </div>
        <button type="button" class="map-img-wrap" data-lb-src="${esc(MAPS.water.src)}" data-lb-title="${esc(MAPS.water.title)}" data-lb-cap="${esc(MAPS.water.caption)}">
          <img src="${esc(MAPS.water.src)}" alt="${esc(MAPS.water.title)}">
          <span class="map-zoom-badge">🔍 Click map to zoom full-screen</span>
        </button>
        <p class="map-caption">${esc(MAPS.water.caption)}</p>
      </div>

      <h3 style="margin:20px 0 8px;">How Far Are the Real Jet Ski Pickups From Mango Key?</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Pin</th>
              <th>Pickup Spot &amp; Vendor</th>
              <th>Distance From Mango Key</th>
              <th>Water Type</th>
              <th>Price</th>
              <th>What You Can Actually Do From Here</th>
            </tr>
          </thead>
          <tbody>
            ${MAPS.water.pickups.map(p => `
              <tr>
                <td><strong><code>${esc(p.pin)}</code></strong></td>
                <td><strong>${esc(p.spot)}</strong></td>
                <td><strong>${esc(p.distance)}</strong></td>
                <td>${esc(p.waterType)}</td>
                <td>${esc(p.price)}</td>
                <td>${esc(p.details)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="callout">
        <strong>Key Water Travel Times From 17th St / Harbor Beach &amp; Local Waterway Reality:</strong><br>
        ${MAPS.water.travelTimes.map(t => `• <strong>${esc(t.dest)}</strong> (${esc(t.time)}) — ${esc(t.note)}`).join('<br>')}<br>
        • <strong>${esc(MAPS.water.fuelDock)}</strong><br>
        • <strong>Local Waterway Note (Fort Lauderdale boater / traveler consensus):</strong> South Intracoastal yacht canals near 17th St / Las Olas are strictly 5-mph No-Wake zones (save open-throttle blasting for north of Sunrise Blvd from P3 or offshore ocean waves from P1); late-December Atlantic ocean surf can get choppy on windy days while the Intracoastal stays calm and protected.
      </div>

      <h3 style="margin:24px 0 8px;">Straight Answers to Key Jet Ski Logistics (Q1–Q4)</h3>
      <div class="qa-grid">
        ${JETSKI_QA.map(item => `
          <div class="qa-card">
            <h4>${esc(item.q)}</h4>
            <p>${esc(item.a)}</p>
          </div>
        `).join('')}
      </div>

      <h3 style="margin:20px 0 8px;">What Commutes / Errands CAN a Jet Ski Support vs. CAN’T Support?</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Thing You Want to Do</th>
              <th>Works on a Jet Ski?</th>
              <th>Why (Zero Fluff)</th>
            </tr>
          </thead>
          <tbody>
            ${JETSKI_COMMUTE_MATRIX.map(r => `
              <tr>
                <td><strong>${esc(r.activity)}</strong></td>
                <td><span class="pill ${esc(r.badgeClass)}">${esc(r.works)}</span></td>
                <td>${esc(r.why)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="opt-card" style="margin:24px 0;">
        <div class="opt-head">
          <div class="opt-title-block">
            <div class="opt-meta-row">
              <span class="pill neutral">Plain-English Visual Explainer</span>
              <span class="pill warn">Why Bare Seawalls Scratch Jet Skis</span>
            </div>
            <h3>${esc(FLOATING_PORTS_INFO.title)}</h3>
            <p class="opt-tagline">${esc(FLOATING_PORTS_INFO.explanation)}</p>
          </div>
        </div>
        ${renderPhotosGrid(FLOATING_PORTS_INFO.photos, 'Floating Jet Ski Ports & Lifts')}
      </div>

      <div id="objective-ledger" style="scroll-margin-top:90px;">
        <div class="section-head" style="margin-top:28px;">
          <span class="kicker">Part 4 · Zero Spin · Directly Verified Online vs. Quote-Only</span>
          <h2>Pure Objective Evidence Ledger — Watercraft Vendors &amp; Nearby Docks</h2>
          <p>No assumptions — below is the exact raw evidence observed live across every Fort Lauderdale PWC vendor and dock/marina platform swept around <strong>1611 Seabreeze Blvd</strong>, clearly separating published online facts from items that require direct confirmation.</p>
        </div>

        <h3 style="margin:14px 0 8px;">A. Every Fort Lauderdale Jet Ski / Watercraft Vendor Inspected Live</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Vendor &amp; Direct Contact</th>
                <th>Published Online Offer</th>
                <th>Multi-Day / Weekly Dock Delivery?</th>
                <th>What Requires Calling / Texting to Confirm</th>
              </tr>
            </thead>
            <tbody>
              ${PWC_VENDOR_LEDGER.map(v => `
                <tr>
                  <td>
                    <strong>${v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.vendor)} ↗</a>` : esc(v.vendor)}</strong>
                    <br><small style="color:var(--sub);">${esc(v.contact)}</small>
                  </td>
                  <td>${esc(v.publishedOffer)}</td>
                  <td><span class="pill ${esc(v.weeklyClass)}">${esc(v.weeklyDelivery)}</span></td>
                  <td>${esc(v.toConfirm)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <h3 style="margin:22px 0 8px;">B. Every Dock &amp; Marina Platform Swept Live Around Mango Key (1611 Seabreeze Blvd)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Platform Checked Live</th>
                <th>Closest Verified Listings &amp; Real Street Walk / E-Bike From Mango Key</th>
                <th>Published Pricing &amp; Minimum Stay</th>
                <th>Jet Ski Lift / Floating Port?</th>
              </tr>
            </thead>
            <tbody>
              ${DOCK_PLATFORM_LEDGER.map(d => `
                <tr>
                  <td><strong>${d.url ? `<a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.platform)} ↗</a>` : esc(d.platform)}</strong></td>
                  <td>
                    ${d.closestListings.map(c => `
                      <div style="margin-bottom:6px;">
                        ${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)} ↗</a>` : `<strong>${esc(c.label)}</strong>`}
                        ${c.dist && c.dist !== '—' ? `<br><small style="color:var(--sub);">${esc(c.dist)}</small>` : ''}
                      </div>
                    `).join('')}
                  </td>
                  <td>${esc(d.pricing)}</td>
                  <td><span class="pill ${esc(d.liftClass)}">${esc(d.liftStatus)}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- SECTION 5: PART 5 - LICENSED-DRIVER FLEET & CHAUFFEUR OPTIONS -->
    <section class="section" id="licensed-fleet">
      <div class="section-head">
        <span class="kicker">Part 5 · All 8 Fleet Photos · Licensed Drivers &amp; Chauffeur Sprinter</span>
        <h2>Street-Legal Golf Cart (LSV), Blue Moke, 7-Seat Minivan &amp; 13-Seat VIP Sprinter</h2>
        <p>For the licensed drivers in the group (who can chauffeur up to 5 non-drivers in the golf cart or 6–7 in the minivan) — plus the <strong>13-passenger VIP Chauffeur Mercedes Sprinter</strong> where nobody in the family has to drive.</p>
      </div>

      ${renderSectionOptions('licensed-fleet')}

      <h3 style="margin:24px 0 8px;">Side-by-Side Fleet Pricing &amp; Policy Comparison (Latitude Key Official Amenity Rates)</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Capacity</th>
              <th>Full-Week (7 Days)</th>
              <th>Shorter-Stay Pricing</th>
              <th>Deposit &amp; Refund Policy</th>
              <th>Highway / Miami?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>6-Passenger Street-Legal Golf Cart (LSV)</strong></td>
              <td>6 people max (2 front + 2 mid + 2 rear-facing)</td>
              <td><strong>$1,050</strong> ($150/day)</td>
              <td>1d: $195 · 2d: $185/d · 3d: $175/d · 4d: $165/d</td>
              <td>$250 refundable deposit · Rental non-refundable once paid</td>
              <td><span class="pill bad">No</span> (≤35 mph roads only; 20–25 mph max)</td>
            </tr>
            <tr>
              <td><strong>Exclusive Blue Moke (Electric LSV)</strong></td>
              <td>4 people max (2 front + 2 rear bench)</td>
              <td><strong>$1,400</strong> ($200/day)</td>
              <td>1d: $300 · 2d: $275/d · 3d: $250/d · 4d: $225/d</td>
              <td>$250 refundable deposit · Rental non-refundable once paid</td>
              <td><span class="pill bad">No</span> (≤35 mph roads only; 20–25 mph max)</td>
            </tr>
            <tr>
              <td><strong>Toyota Sienna Minivan (Self-Drive)</strong></td>
              <td>7–8 people + luggage/stroller/folded scooters</td>
              <td><strong>$1,000</strong> (weekly special — $50 less than golf cart!)</td>
              <td>$250/day (2-day min); $135/day after 7d</td>
              <td>$250 refundable deposit · Min driver age 25+</td>
              <td><span class="pill good">Yes</span> (FLL, Miami, I-95, A/C, LATCH)</td>
            </tr>
            <tr>
              <td><strong>13-Passenger VIP Mercedes Sprinter (Chauffeur)</strong></td>
              <td>13 people (ENTIRE 10-person family together!)</td>
              <td>Hourly charter</td>
              <td><strong>$295 first hr</strong> + <strong>$250/extra hr</strong></td>
              <td>Quoted per trip (2-hr min to Delray; MIA/FLL/Miami)</td>
              <td><span class="pill good">Yes</span> (private chauffeur, leather, TV)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="margin:22px 0 8px;">Where a Street-Legal Golf Cart (LSV) CAN vs. CAN’T Drive Around Mango Key</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Destination From Mango Key (1611 Seabreeze Blvd)</th>
              <th>Drive Time in Cart</th>
              <th>Posted Road Speed</th>
              <th>Verdict</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            ${LSV_SPEED_ROUTES.map(r => `
              <tr>
                <td><strong>${esc(r.dest)}</strong></td>
                <td>${esc(r.time)}</td>
                <td>${esc(r.speed)}</td>
                <td><span class="pill ${esc(r.cls)}">${esc(r.verdict)}</span></td>
                <td>${esc(r.note)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="callout warn">
        <strong>LSV Parking Rules &amp; Local Third-Party Comparison:</strong><br>
        • <strong>Parking:</strong> An LSV MUST park in a normal, full-sized legal car parking space — you CANNOT pull it onto a sidewalk, grass median, or beach boardwalk entrance. Metered / Pay-By-Phone beach parking applies just like a regular car (or use resort valet at Pier Sixty-Six / Marriott / B Ocean when dining there).<br>
        • <strong>Price Check:</strong> Independent local 6-passenger LSV delivery services typically run <strong>$700–$950/week</strong> + delivery &amp; $250–$300 deposit. Latitude Key’s $1,050/week costs ~$100–$250 more, but arrives charged &amp; sanitized right in Mango Key’s driveway at 4:00 PM check-in and is picked up at 10:00 AM check-out with zero extra handoff coordination.
      </div>

      <div class="check-list">
        <h3>5-Question Checklist Before Adding a Street-Legal Golf Cart</h3>
        <ol>
          ${LSV_CHECKLIST.map(item => `<li>${esc(item)}</li>`).join('')}
        </ol>
      </div>
    </section>

    <!-- SECTION 6: PART 6 - WALKING, FREE & PUBLIC TRANSIT, ON-DEMAND RIDES & BABY CAR SEATS -->
    <section class="section" id="transit-rides">
      <div class="section-head">
        <span class="kicker">Part 6 · Zero-Driving Mobility, Water Taxi, Free Shuttles &amp; Baby Car Seats</span>
        <h2>Walking, Free &amp; Public Car-Free Transit, Uber Family, Baby Safety &amp; Delivery</h2>
        <p>Every zero-driving way to explore Fort Lauderdale, Aventura, Hollywood Broadwalk, and Miami right outside Mango Key — plus the critical baby car-seat plan since Fort Lauderdale does not reliably offer Uber Car Seat.</p>
      </div>

      ${renderSectionOptions('transit-rides')}
    </section>

    <!-- SECTION 7: SCENARIO SHOWDOWN, HOUSE CONTEXT & OPTIONAL NOTES -->
    <section class="section" id="scenarios">
      <div class="section-head">
        <span class="kicker">Part 7 · Quick Decision Cheat Sheet</span>
        <h2>Scenario Showdown: Which Option to Grab for Each Activity</h2>
        <p>Use this quick matrix all week so anyone in the family instantly grabs the right option for coffee, beach exploring, Indian food on Las Olas, WFH Jet Ski breaks, dock-and-dine lunches, groceries, or New Year’s Eve.</p>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>What You Feel Like Doing From Mango Key</th>
              <th>#1 Best Choice</th>
              <th>Backup Choice</th>
              <th>Why NOT the Others?</th>
            </tr>
          </thead>
          <tbody>
            ${SCENARIO_SHOWDOWN.map(s => `
              <tr>
                <td><strong>${esc(s.scenario)}</strong></td>
                <td><strong style="color:var(--teal-dark);">${esc(s.best)}</strong></td>
                <td>${esc(s.backup)}</td>
                <td>${esc(s.whyNot)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <h3 style="margin:26px 0 8px;">Trip Context Snapshot for Non-Drivers: Booked Mango Key vs. The Broadwalk House</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Factor</th>
              <th>Mango Key (Booked · 1611 Seabreeze Blvd, Fort Lauderdale)</th>
              <th>The Broadwalk House (Reference · 320 Polk St, Hollywood Beach)</th>
            </tr>
          </thead>
          <tbody>
            ${HOUSE_COMPARISON.map(h => `
              <tr>
                <td><strong>${esc(h.factor)}</strong></td>
                <td>${esc(h.mangoKey)}</td>
                <td>${esc(h.broadwalk)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <details class="vendor-details" style="margin-top:22px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 20px;">
        <summary style="background:#f3f7f5;">
          <span>Optional Reference: Rough Weekly Budget Rollup &amp; Draft Inquiry Notes (Starting Points Only)</span>
          <span>▾</span>
        </summary>
        <p class="vendor-disclaimer">These estimates and draft inquiry messages were compiled during initial research as optional starting points for future planning or follow-up agents — NOT mandatory steps or exclusive vendor endorsements.</p>

        <div class="table-wrap" style="margin:12px 0;">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Example Setup</th>
                <th>Estimated Full-Week Cost</th>
              </tr>
            </thead>
            <tbody>
              ${BUDGET_ESTIMATE.map(b => `
                <tr>
                  <td><strong>${esc(b.item)}</strong></td>
                  <td>${esc(b.setup)}</td>
                  <td><strong>${esc(b.cost)}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <h4 style="font-family:var(--serif);font-size:18px;margin:16px 0 6px;">Optional Copy-Paste Inquiry Templates (If You Decide to Message Any Provider)</h4>
        ${OUTREACH_TEMPLATES.map(t => `
          <div class="template-card">
            <strong>${esc(t.title)}</strong>
            <div style="font-size:12.5px;color:var(--sub);margin-top:2px;">Target: ${esc(t.recipient)}</div>
            <pre>${esc(t.text)}</pre>
          </div>
        `).join('')}
      </details>
    </section>

    <!-- SECTION 8: FAMILY VOTING BOARD -->
    <section class="section" id="vote">
      <div id="vote-mount">${renderVoteBoardHtml()}</div>
    </section>
  `

  bindEvents()
}

function openLightbox(items, startIndex = 0) {
  lbItems = items && items.length ? items : ALL_PHOTOS
  lbIndex = ((startIndex % lbItems.length) + lbItems.length) % lbItems.length
  const dlg = document.getElementById('lightbox')
  renderLightboxFrame()
  if (!dlg.open) dlg.showModal()
}

function renderLightboxFrame() {
  const dlg = document.getElementById('lightbox')
  const item = lbItems[lbIndex]
  dlg.innerHTML = `
    <div class="lb-shell">
      <div class="lb-top">
        <div>
          <small>${esc(item.group || 'Mango Key Commute Guide')} · ${lbIndex + 1} / ${lbItems.length}</small>
          <div style="font-weight:700;font-size:16px;margin-top:2px;">${esc(item.title || '')}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <a class="lb-raw" href="${esc(item.src)}" target="_blank" rel="noopener">Open Full Resolution ↗</a>
          <button type="button" class="lb-close" id="lb-close-btn">✕ Close</button>
        </div>
      </div>
      <div class="lb-stage">
        ${lbItems.length > 1 ? `<button type="button" class="lb-nav prev" id="lb-prev-btn" aria-label="Previous photo">‹</button>` : ''}
        <img src="${esc(item.src)}" alt="${esc(item.caption)}">
        ${lbItems.length > 1 ? `<button type="button" class="lb-nav next" id="lb-next-btn" aria-label="Next photo">›</button>` : ''}
      </div>
      <div class="lb-foot">
        <p>${esc(item.caption)}</p>
      </div>
    </div>
  `
  dlg.querySelector('#lb-close-btn')?.addEventListener('click', () => dlg.close())
  dlg.querySelector('#lb-prev-btn')?.addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length
    renderLightboxFrame()
  })
  dlg.querySelector('#lb-next-btn')?.addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % lbItems.length
    renderLightboxFrame()
  })
}

function openVoterDialog(preselectedMemberId = null) {
  const dlg = document.getElementById('voter-dialog')
  const selected = preselectedMemberId || getActiveVoter()?.id || ROSTER[0].id
  const member = ROSTER.find(m => m.id === selected) || ROSTER[0]

  dlg.innerHTML = `
    <form class="vd-form" id="voter-form">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <h3 style="font-size:23px;">Sign In to Vote</h3>
        <button type="button" id="vd-cancel" style="font-size:18px;color:var(--sub);">✕</button>
      </div>
      <p style="font-size:14px;color:var(--sub);">Same family self-identification phrase as the House Guide (<code>iam&lt;name&gt;</code>).</p>
      <div>
        <label for="vd-member" style="display:block;font-size:13px;font-weight:700;margin-bottom:4px;">Who are you?</label>
        <select id="vd-member" style="width:100%;padding:10px;border:1px solid #c5cfcc;border-radius:9px;background:#fff;">
          ${ROSTER.map(m => `<option value="${esc(m.id)}"${m.id === member.id ? ' selected' : ''}>${m.emoji} ${esc(m.name)} (${esc(m.role)})</option>`).join('')}
        </select>
      </div>
      <div>
        <label for="vd-pass" style="display:block;font-size:13px;font-weight:700;margin-bottom:4px;">Passphrase (hint: <code id="vd-hint">${esc(member.hint)}</code>)</label>
        <input id="vd-pass" type="text" autocomplete="off" placeholder="${esc(member.hint)}" required>
      </div>
      <div class="vd-err" id="vd-err"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button type="button" class="btn-secondary" id="vd-close-btn">Cancel</button>
        <button type="submit" class="btn-primary">Confirm Identity</button>
      </div>
    </form>
  `

  const sel = dlg.querySelector('#vd-member')
  const hint = dlg.querySelector('#vd-hint')
  const pass = dlg.querySelector('#vd-pass')
  const err = dlg.querySelector('#vd-err')

  sel.addEventListener('change', () => {
    const m = ROSTER.find(x => x.id === sel.value)
    if (m) {
      hint.textContent = m.hint
      pass.placeholder = m.hint
      err.textContent = ''
    }
  })
  dlg.querySelector('#vd-cancel').addEventListener('click', () => { pendingVoteOptionId = null; dlg.close() })
  dlg.querySelector('#vd-close-btn').addEventListener('click', () => { pendingVoteOptionId = null; dlg.close() })

  dlg.querySelector('#voter-form').addEventListener('submit', e => {
    e.preventDefault()
    if (!verifyPassword(sel.value, pass.value)) {
      const m = ROSTER.find(x => x.id === sel.value)
      err.textContent = `Try "${m?.hint || 'iam<name>'}" (case-insensitive, spaces ignored).`
      return
    }
    setActiveVoter(sel.value)
    const pending = pendingVoteOptionId
    pendingVoteOptionId = null
    dlg.close()
    if (pending) toggleVote(pending, sel.value)
    refreshVoteUi()
  })

  if (!dlg.open) dlg.showModal()
  pass.focus()
}

function applyFiltersToDom() {
  let visible = 0
  for (const opt of OPTIONS) {
    const card = document.querySelector(`[data-opt-id="${opt.id}"]`)
    if (!card) continue
    const show = optionMatches(opt)
    card.classList.toggle('hidden-by-filter', !show)
    if (show) visible++
  }
  const el = document.getElementById('visible-count')
  if (el) el.innerHTML = `Showing <strong>${visible}</strong> of ${OPTIONS.length} options`
  const resetBtn = document.getElementById('btn-reset-filter')
  if (resetBtn) resetBtn.style.display = activeFilter !== 'all' || searchQuery ? 'inline-flex' : 'none'
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.dataset.filter === activeFilter ? 'true' : 'false')
  })
}

function refreshVoteUi() {
  const voter = getActiveVoter()
  const myPicks = voter ? getVoterPicks(voter.id) : []
  for (const opt of OPTIONS) {
    const voters = getOptionVoters(opt.id)
    const voted = myPicks.includes(opt.id)
    document.querySelectorAll(`[data-vote-opt="${opt.id}"]`).forEach(btn => {
      btn.classList.toggle('voted', voted)
      btn.setAttribute('aria-pressed', voted ? 'true' : 'false')
      const spans = btn.querySelectorAll('span')
      if (spans.length === 2) {
        spans[0].textContent = voted ? '★ Voted' : '☆ Vote for this'
        spans[1].textContent = `(${voters.length})`
      } else {
        btn.textContent = voted ? '★ Voted' : '☆ Vote'
      }
    })
    const holder = document.querySelector(`[data-voters-for="${opt.id}"]`)
    if (holder) holder.innerHTML = voterPillsHtml(voters, '')
  }
  const mount = document.getElementById('vote-mount')
  if (mount) {
    mount.innerHTML = renderVoteBoardHtml()
    bindVoteBoardEvents()
  }
}

function handleVoteClick(optionId) {
  const voter = getActiveVoter()
  if (!voter) {
    pendingVoteOptionId = optionId
    openVoterDialog()
    return
  }
  const res = toggleVote(optionId, voter.id)
  if (!res.ok && res.reason === 'max') {
    alert(`You've already used all ${MAX_VOTES} votes (${voter.name}). Unvote an option first to swap picks!`)
    return
  }
  refreshVoteUi()
}

function bindVoteBoardEvents() {
  document.getElementById('btn-signin-voter')?.addEventListener('click', () => openVoterDialog())
  document.getElementById('btn-switch-voter')?.addEventListener('click', () => openVoterDialog())
  document.getElementById('btn-clear-my-votes')?.addEventListener('click', () => {
    const v = getActiveVoter()
    if (v && confirm(`Clear all commute votes for ${v.name}?`)) {
      clearVoterPicks(v.id)
      refreshVoteUi()
    }
  })
  document.querySelectorAll('[data-roster-pick]').forEach(btn => {
    btn.addEventListener('click', () => openVoterDialog(btn.dataset.rosterPick))
  })
  document.querySelectorAll('#vote-mount [data-vote-opt]').forEach(btn => {
    btn.addEventListener('click', () => handleVoteClick(btn.dataset.voteOpt))
  })
  document.getElementById('btn-copy-vote-msg')?.addEventListener('click', async () => {
    const v = getActiveVoter()
    const text = v ? formatMemberVoteMessage(v.id, OPTIONS) : `See all 42 Mango Key Fort Lauderdale commute photos & add your votes: ${shareVoteUrl('#vote')}`
    try { await navigator.clipboard.writeText(text) } catch {}
    const st = document.getElementById('vote-copy-status')
    if (st) st.textContent = 'Copied vote summary + link!'
  })
  document.getElementById('btn-copy-vote-url')?.addEventListener('click', async () => {
    const url = shareVoteUrl('#vote')
    try { await navigator.clipboard.writeText(url) } catch {}
    const st = document.getElementById('vote-copy-status')
    if (st) st.textContent = 'Copied shareable ?votes= URL!'
  })
  document.getElementById('btn-import-votes')?.addEventListener('click', () => {
    const ta = document.getElementById('vote-import-text')
    const st = document.getElementById('vote-import-status')
    const res = importVotesFromText(ta?.value || '', OPTIONS)
    if (res.imported > 0) {
      if (ta) ta.value = ''
      refreshVoteUi()
      const newSt = document.getElementById('vote-import-status')
      if (newSt) newSt.textContent = `Merged votes for ${res.imported} family member(s)!`
    } else if (st) {
      st.textContent = 'No new ?votes= links or recognized vote lines found.'
    }
  })
}

function bindEvents() {
  document.getElementById('btn-open-all-photos')?.addEventListener('click', () => openLightbox(ALL_PHOTOS, 0))
  document.getElementById('btn-bar-signin')?.addEventListener('click', () => openVoterDialog())
  document.getElementById('btn-reset-filter')?.addEventListener('click', () => {
    activeFilter = 'all'
    searchQuery = ''
    const inp = document.getElementById('search-input')
    if (inp) inp.value = ''
    applyFiltersToDom()
  })

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter
      applyFiltersToDom()
    })
  })

  document.getElementById('search-input')?.addEventListener('input', e => {
    searchQuery = e.target.value.trim()
    applyFiltersToDom()
  })

  document.querySelectorAll('.opt-card [data-vote-opt]').forEach(btn => {
    btn.addEventListener('click', () => handleVoteClick(btn.dataset.voteOpt))
  })

  document.querySelectorAll('[data-lb-src]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.lbSrc
      const idx = ALL_PHOTOS.findIndex(p => p.src === src)
      if (idx >= 0) {
        openLightbox(ALL_PHOTOS, idx)
      } else {
        openLightbox([{ src, title: el.dataset.lbTitle || '', caption: el.dataset.lbCap || '' }], 0)
      }
    })
  })

  bindVoteBoardEvents()
}

// Keyboard navigation for lightbox
window.addEventListener('keydown', e => {
  const dlg = document.getElementById('lightbox')
  if (!dlg?.open) return
  if (e.key === 'ArrowRight') {
    lbIndex = (lbIndex + 1) % lbItems.length
    renderLightboxFrame()
  } else if (e.key === 'ArrowLeft') {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length
    renderLightboxFrame()
  }
})

// Boot
syncVotesFromLocation(new Set(OPTIONS.map(o => o.id)))
onVotesChange(() => {
  const status = document.querySelector('.voter-status-bar')
  if (status) {
    const voter = getActiveVoter()
    const visible = OPTIONS.filter(optionMatches).length
    status.innerHTML = `
      <span id="visible-count">Showing <strong>${visible}</strong> of ${OPTIONS.length} options</span>
      <span>·</span>
      ${voter
        ? `<span>Voting as <strong>${voter.emoji} ${esc(voter.short)}</strong> (${getVoterPicks(voter.id).length}/${MAX_VOTES})</span>`
        : `<button type="button" class="text-btn" id="btn-bar-signin" style="color:var(--teal);font-weight:700;">Sign in to vote ↗</button>`
      }
    `
    document.getElementById('btn-bar-signin')?.addEventListener('click', () => openVoterDialog())
  }
})
renderApp()
