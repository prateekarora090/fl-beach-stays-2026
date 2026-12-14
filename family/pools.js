// Verified pool and swim-spa status for every registered layout (Dec 13, 2026).
// Kept separate from stays.js so approved placement fingerprints remain untouched.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const p = (kind, cls, label, short, note) => ({kind, cls, label, short, note})

export const pools = {
  bw6: p('private', 'good', '🏊 Private pool', 'Private pool', 'Private backyard pool with raised spa section; confirm pool barrier.'),
  'villa-del-sol': p('spa', 'warn', '🏊 Private swim spa', 'Swim spa', 'Raised private swim spa rather than a full swimming pool; verify cover and safety.'),
  'surfside-house': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool on site; patio and grill with direct Broadwalk beach access.'),
  bungalow: p('shared', 'warn', '🏊 Shared pool + hot tubs', 'Shared pool', 'Community pool plus two private hot tubs near the doors.'),
  'southern-exposure': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private backyard pool; yard fence alone leaves pool accessible—confirm barrier.'),
  'summer-house': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private pool with slide and spa right off the living area; verify barrier and door alarms.'),
  'happy-ours': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool on site; private dune path straight onto Gulf beach.'),
  'gritz-carlton': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private pool and jetted spa off the lower lounge (heating extra); confirm barrier.'),
  'five-oclock': p('private', 'good', '🏊 Private pool', 'Private pool', 'Gulf-front private pool (heating listed at $35/day); confirm gates.'),
  esmeralda: p('private', 'good', '🏊 Private rooftop pool', 'Rooftop pool', 'Private rooftop pool reached by spiral stairs; verify locks and barrier.'),
  'dunes-205': p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared beachside condo pool; confirm pool gate.'),
  'double-jack': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; Gulf-front home with fire table, turf lawn and private beach.'),
  'sea-winds-9': p('none', 'bad', '🏊 No pool', 'No pool', 'No private or community pool; multi-level beachfront decks directly on the sand.'),

  lyfe4111: p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared oceanfront infinity pool deck; confirm west pool maintenance status.'),
  roami250: p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared rooftop swimming pool and sun deck.'),
  sole_pair: p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared oceanfront resort pool deck.'),
  alexander: p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared oceanfront resort pool and deck.'),
  w: p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared residents’ pool deck; verify private vs hotel pool rights.'),
  vrbo1939329: p('unknown', 'warn', '🏊 Pool unconfirmed', 'Pool ?', 'Aerial arrow shows a pool though none is listed; confirm with host.'),

  'whale-rested': p('private', 'good', '🏊 Private splash pool', 'Splash pool', 'Private Gulf-front splash pool outside a lower bedroom; verify barrier and door alarms.'),
  stargazer: p('private', 'good', '🏊 Private splash pool', 'Splash pool', 'Private 8½ × 6 ft splash pool on lower deck (heating extra) plus neighborhood pool.'),
  'rendon-house': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; beachfront lawn and private walkover directly to the sand.'),
  'little-house': p('none', 'bad', '🏊 No pool', 'No pool', 'No private or community pool; direct Gulf-front decks on the sand.'),
  'flagler-patio': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; oceanfront stone patio, fire pit and lawn facing the beach.'),
  'ocean-vistas-502': p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared oceanfront pool deck between the condo building and sand.'),
  'sunchase-1': p('none', 'bad', '🏊 No pool', 'No pool', 'No private or community pool; beachfront townhouse directly on the sand.'),
  'blue-mountain': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; 1,200 ft² Gulf-front deck with private beach stairs.'),
  'beachside-paradise': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private second-level pool terrace ($60/day heating option); confirm barriers and alarms.'),
  'great-expectations': p('private', 'good', '🏊 Private pool', 'Private pool', '15 × 30 ft private gunite pool (heatable for weekly fee); confirm fence and alarms.'),
  'dune-allen-4kings': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; direct Gulf-front balconies and beach access.'),
  'winston-224': p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Community pool access (no private pool).'),
  'the-brookie': p('private', 'good', '🏊 Private splash pool', 'Splash pool', 'Fenced 5 ft private splash pool ($35/day + tax heat) plus community pool.'),
  'dunes-101': p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared beachside condo pool (not private despite listing tag).'),
  'sea-turtle-cottage': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; private boardwalk directly to the sand.'),
  'grand-pelican': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; second-row home with beach path beside the house.'),
  'quiet-tide': p('none', 'bad', '🏊 No pool (hot tub)', 'No pool · hot tub', 'No pool; private year-round hot tub on shaded oceanfront patio (confirm cover and locks).'),
  'astral-weeks': p('private', 'warn', '🏊 Private pool (unfenced)', 'Unfenced pool', 'Oceanfront saltwater pool, unfenced alongside an unshielded koi pond—toddler safety flag.'),
  'turquoise-turtle': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; two covered porches a short walk from the sand.'),
  'reel-lucky': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private pool deck connecting to private beach boardwalk; confirm alarms and heat fee.'),
  'french-kiss': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private pool directly outside second-floor living area; verify barrier and door alarms.'),
  'perfect-view': p('none', 'bad', '🏊 No pool', 'No pool', 'No private or community pool; covered beachfront deck facing Pier Park.'),
  'burnt-bottom': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private pool beside the outdoor kitchen counter and private boardwalk; check heat fee and isolation.'),
  'azure-201': p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared resort pool deck; verify winter heating and pool gates.'),
  'pugsys-paradise': p('none', 'bad', '🏊 No pool', 'No pool', 'No pool; direct beachfront townhouse with Gulf-facing deck.'),
  'kokomo-30a': p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Heated community pool in the gated Old Florida Beach neighborhood (no private pool).'),
  'le-fortune': p('private', 'good', '🏊 Private splash pool', 'Splash pool', 'Private Gulf-front splash pool; confirm pool barrier and gate.'),
  'el-dorado-clearwater': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private backyard heated pool; confirm pool fence and door alarms.'),
  'modern-oceana': p('shared', 'warn', '🏊 Shared pool', 'Shared pool', 'Shared beachfront condo pool and sun deck; verify pool gating.'),
  'hollywood-broadwalk-pool': p('private', 'good', '🏊 Private heated pool + hot tub', 'Heated pool', 'Private heated backyard pool and hot tub (heater stops below 65°F ambient); confirm pool barrier and alarms.'),
  'toast-to-the-coast': p('private', 'good', '🏊 Private oceanfront pool', 'Oceanfront pool', 'Private Gulf-front pool under covered terrace overlooking the sand ($65/day heating option); verify barrier and alarms.'),
  'winston-at-rosemary': p('private', 'good', '🏊 Private pool', 'Private pool', 'Private walled courtyard pool ($65/day heating option) beside putting green and carriage house; confirm barrier.'),
  'white-haven-rosemary': p('shared', 'warn', '🏊 Shared pool (8 homes)', 'Shared pool', 'Neighborhood pool shared among 8 Pinecrest homes; no private pool.'),
  'feeling-good-seaside': p('shared', 'warn', '🏊 Community pool ($280/day)', 'Paid pool pass', 'No private pool; access to Seaside’s 3 community pools costs $280/day extra.'),
  'selah-seaside': p('private', 'good', '🏊 Private covered pool', 'Covered pool', 'Private ground-floor indoor/covered plunge pool ($65/day heating option) plus Seaside community pool access; verify toddler door locks.'),
  'seven-isles-8br': p('private', 'good', '🏊 Heated saltwater pool', 'Saltwater pool', 'Heated saltwater waterfront pool with shaded sun shelf overlooking 100-ft Seven Isles dock; unfenced—verify door alarms.'),
  'saltaire-key': p('private', 'good', '🏊 Private heated pool', 'Heated pool', 'Curved heated waterfront backyard pool shared across the 4 private suites; unfenced by canal seawall.'),
  'hollywood-north-lake-7br': p('private', 'good', '🏊 Fenced heated pool', 'Fenced pool', 'Fenced heated waterfront backyard pool by North Lake dock (rare toddler-fenced pool in South Florida; heating fee extra).'),
  'luna-seven-isles': p('private', 'good', '🏊 Heated pool + hot tub', 'Pool + hot tub', 'Private heated waterfront pool and hot tub right beside the Intracoastal dock; unfenced.'),
  'all-glass-las-olas': p('private', 'good', '🏊 Waterfront pool + hot tub', 'Pool + hot tub', 'All-glass pavilion opens directly onto an unfenced waterfront pool and hot tub; strict toddler watch.'),
  'mango-key': p('private', 'good', '🏊 Heated pool + hot tub (no canal)', 'Pool · no canal', 'Completely landlocked Harbor Beach lot (verified on aerial) with tall hedge-enclosed yard, oversized heated pool, hot tub, Pack ’n Play & high chair; confirm working heater in writing (Oct ’26 1★ review) and rental mesh pool fence.'),
  'victoria-park-luxe': p('private', 'good', '🏊 Courtyard heated pool (no canal)', 'Pool · no canal', 'No canal or lake. Walled/hedged private courtyard heated pool directly outside 20-ft glass sliders; ask host about removable mesh pool fence and heat fee.'),
  'rio-vista-5king': p('private', 'good', '🏊 Heated pool + spa (no canal)', 'Pool · no canal', 'No canal or lake. Tall cedar-fenced private backyard with 28×14 ft heated pool and spillover spa; verify pool barrier and door alarms.'),
  'hollywood-modern-6br': p('private', 'good', '🏊 Free-heated pool (no canal)', 'Free heated pool', 'No canal or lake, single-story home. Fully fenced backyard with heated pool at no extra charge; verify pool barrier/door locks.'),
  'hollywood-beach-villa': p('private', 'good', '🏊 Heated pool (no canal)', 'Pool · no canal', 'No canal or lake. Tall white privacy-fenced backyard with heated pool; confirm pool safety fence and heating terms.'),
  'hollywood-lakes-8br': p('private', 'good', '🏊 Heated pool + mini golf (no canal)', 'Pool · no canal', 'No canal or lake. Continuous solid white privacy wall around curved heated pool and putting green; confirm pool barrier.'),
  'lbts-pickleball-6br': p('private', 'good', '🏊 Heated pool + playground (no canal)', 'Pool · no canal', 'No canal or lake. Enclosed private backyard with heated pool (small fee), kids playground and pickleball court; confirm pool barrier.'),
  'hollywood-playground-5br': p('private', 'good', '🏊 Heated pool + playground (no canal)', 'Pool · no canal', 'No canal or lake, single-story home. Solid white-fenced backyard with heated pool (small fee) and playground; confirm pool barrier.'),
  'surfside-cove': p('private', 'warn', '🏊 Private heated pool · no gate', 'Ungated pool', 'Airbnb discloses a pool without a gate or lock. The railing ends beside open steps. Verify pool heat costs, door locks and barriers to both pool and bay.'),
  'middle-river-estate': p('private', 'good', '🏊 Glass-railed waterfront pool + spa', 'Railed waterfront', 'Clear-glass seawall barrier between concrete piers + wrought-iron side fence separates patio from Middle River; heated pool & spillover spa sit inside the railed deck—confirm far-right seawall closure, pool barrier/door alarms and smoke/CO detectors.'),
  'the-verdant-design': p('private', 'good', '🏊 Private sun-shelf pool · fenced yard (no canal)', 'Pool · no canal', 'Zero open canal or lake. Wood-fenced turf backyard encloses a private sun-shelf pool off the covered 10-seat loggia; confirm pool heating availability, rental mesh pool fence and stair supervision for the floating interior stairs.'),
  'design-district-villa': p('private', 'good', '🏊 Private pool · walled yard (no canal)', 'Pool · no canal', 'Zero open canal or lake. Solid white privacy walls and hedges enclose the private backyard pool and pergola dining; confirm pool heating and removable mesh pool barrier.'),
  'ivory-rook-house': p('private', 'good', '🏊 Raised heated pool · 4-ft wall (no canal)', 'Raised heated pool', 'Zero open canal or lake! 21-ft heated above-ground black-concrete pool with ~4-ft exterior walls keeps a walking toddler from simply wandering off the turf into the water; still verify deck/step access and adult supervision.'),
  'mimosa-manor': p('private', 'good', '🏊 Raised-deck heated pool + hot tub (no canal)', 'Raised pool + tub', 'Zero open canal or lake! Heated pool sits on an elevated wood deck accessed via a single flight of stairs (easy baby-gate point), plus a covered hot tub in the rear courtyard.'),
  'hollywood-young-circle-6br': p('private', 'good', '🏊 Screened-in heated pool + jacuzzi (no canal)', 'Screened pool', 'Zero open canal or lake and single-story (zero stairs!). Full screened-in pool lanai/cage with heated pool (heating fee extra), jacuzzi, volleyball net and ping-pong; verify patio slider door alarms/mesh barrier.'),
}

export function poolInfo(s) {
  return pools[typeof s === 'string' ? s : s?.id] || null
}

export function poolChipHtml(s) {
  const info = poolInfo(s)
  if (!info) return ''
  return `<span class="chip ${info.cls}" title="${esc(info.note)}">${esc(info.label)}</span>`
}
