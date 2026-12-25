// Keep the mode IDs stable. Research categories supplement the existing vote targets.
export const files = ['cycles', 'mobility', 'road', 'watercraft', 'transit', 'docks']
export const modes = {
  'pedal-bike': 'Pedal bikes',
  'stepthrough-ebike': 'Step-through e-bikes',
  'electric-trike': 'Electric trikes',
  'moped-ebike': 'Bench and moped-style e-bikes',
  'cargo-ebike': 'Cargo e-bikes',
  'surrey-3rider': 'Surreys',
  'kick-scooter': 'Kick scooters',
  'seated-scooter': 'Seated scooters',
  'ada-mobility-scooter': 'Mobility scooters and beach aids',
  'walking-mango-key': 'Walking and beach access',
  'golf-cart-6seat': 'Six-seat golf carts',
  'blue-moke-4seat': 'Four-seat Moke',
  'minivan-7seat': 'Minivans',
  'group-van': 'Self-drive passenger vans',
  'vip-sprinter-13seat': 'Chauffeured vans',
  'airport-van': 'Airport transfers',
  'water-taxi-f5': 'Water Taxi',
  'laudergo-transit': 'Local buses and shuttles',
  'uber-baby-delivery': 'Rides and delivery',
  'brightline-waymo': 'Rail and onward rides',
  'standard-jetski': 'Jet Skis',
  dock: 'Dock access and storage',
  'jet-car': 'Jet cars',
  'seadoo-switch': 'Sea-Doo Switch',
  'self-drive-pontoon': 'Self-drive pontoons',
  'group-charter': 'Captained group boats',
  'ecoboats-captained': 'Electric boat tours'
}
export const related = {
  'pedal-bike': 'stepthrough-ebike',
  'group-charter': 'self-drive-pontoon',
  'airport-van': 'vip-sprinter-13seat',
  'group-van': 'minivan-7seat',
  dock: 'standard-jetski'
}
export const statuses = {
  review: 'Recheck before booking',
  quote: 'Quote needed',
  conflict: 'Conflicting evidence',
  blocked: 'Doesn’t fit this use',
  lead: 'Unverified lead'
}
export const kinds = {
  checkout: 'Checkout',
  calendar: 'Booking form',
  source: 'Published source',
  lead: 'Earlier lead'
}

export const money = amount => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2
}).format(amount)
export const fold = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
export function checkedAt(at) {
  if (!at) return 'No recorded check'
  const dayOnly = at.length === 10
  const date = new Date(dayOnly ? at + 'T12:00:00Z' : at)
  const day = date.toLocaleDateString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', year: 'numeric' })
  if (dayOnly) return day + ' · date only'
  return day + ' · ' + date.toLocaleTimeString('en-US', {timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit'}) + ' ET'
}
export function priceLabel(price) {
  if (!price) return 'Price unknown'
  return money(price.amount) + (price.max == null ? '' : '–' + money(price.max))
}
export function evidenceCount(row) {
  return row.checks.filter(check => check.checkedAt).length
}
export function filterRows(rows, {mode, status, kind, q, depth, review}) {
  const term = fold(q || '').trim()
  return rows.filter(r =>
    (!mode || r.modes.includes(mode)) && (!status || r.status === status) &&
    (!kind || r.checks[0].kind === kind) &&
    (!review || (review==='pending' ? !r.checks.some(c=>c.review) : r.checks.some(c=>c.review===review))) &&
    (!depth || (depth === 'multiple' ? evidenceCount(r) > 1 : evidenceCount(r) === Number(depth))) &&
    (!term || fold([r.vendor, r.product, r.pro, r.con, r.next, r.price?.unit, ...r.modes.map(m => modes[m]), ...r.checks.map(c => c.note)].join(' ')).includes(term)))
}
export function ordered(rows) {
  const rank = Object.keys(statuses)
  return [...rows].sort((a,b) => rank.indexOf(a.status) - rank.indexOf(b.status) ||
    a.vendor.localeCompare(b.vendor, 'en') || a.id.localeCompare(b.id))
}
export async function loadRows() {
  const blocks = await Promise.all(files.map(async file => {
    const res = await fetch(new URL('../data/vendors/' + file + '.json', import.meta.url))
    if (!res.ok) throw new Error(file + ' returned HTTP ' + res.status)
    return res.json()
  }))
  return ordered(blocks.flat())
}
