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
  'mini-boat': 'Mini powerboats',
  paddle: 'Kayaks, canoes, boards and water bikes',
  dock: 'Dock access and storage',
  'jet-car': 'Jet cars',
  'seadoo-switch': 'Sea-Doo Switch',
  'self-drive-pontoon': 'Self-drive pontoons and other boats',
  'group-charter': 'Captained group boats',
  'ecoboats-captained': 'Electric boat tours'
}
export const related = {
  'pedal-bike': 'stepthrough-ebike',
  'group-charter': 'self-drive-pontoon',
  'airport-van': 'vip-sprinter-13seat',
  'group-van': 'minivan-7seat',
  'mini-boat': 'self-drive-pontoon',
  paddle: 'ecoboats-captained',
  dock: 'standard-jetski'
}
// These anchors lead to the recommendation, independent of the original 22 vote targets.
export function guideTarget(id){
  const destinations={
    'pedal-bike':'pick-pedal','stepthrough-ebike':'pick-assist',
    'kick-scooter':'pick-kick','seated-scooter':'seated-433',
    'ada-mobility-scooter':'pick-mobility','standard-jetski':'pick-jet',
    dock:'docks','mini-boat':'other-water',paddle:'other-water','jet-car':'jetcar',
    'golf-cart-6seat':'scooters','group-charter':'family','group-van':'family',
    'airport-van':'family','walking-mango-key':'other-places'
  }
  return destinations[id] || 'opt-'+id
}
export const statuses = {
  booked: 'Booked · delivery unverified',
  pending: 'Sent · reply pending',
  partial: 'Partial dates · no hold',
  bounced: 'Email failed · phone only',
  review: 'Recheck before booking',
  quote: 'Quote needed',
  conflict: 'Conflicting evidence',
  blocked: 'Doesn’t fit this use',
  historical: 'Earlier comparison',
  lead: 'Unverified lead'
}
export const kinds = {
  booking: 'Booking summary',
  outreach: 'Inquiry outcome',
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
  return (price.minimum ? 'From ' : '') + money(price.amount) + (price.max == null ? '' : '–' + money(price.max))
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
// Named offers only. Generic examples must never imply a guaranteed unit.
const pictureGroups = [
  [['mobimed-booked'],'gear/portable.webp','MobiMed · four-wheel example, model unverified'],
  [['cloud-one-dec31'],'gear/seated.webp','Cloud #433 · requested model'],
  [['prime-seated','sunshine-seated','banana-pair-31','banana-pair-30','banana-pair-29','banana-pair-28'],'gear/seated.webp','Requested shape only · supplier model unverified'],
  [['cj-mobility','cj-elite-pair','cj-elite-split'],'gear/elite.jpg','CJ · Go-Go Elite Traveller'],
  [['cj-go-chair'],'gear/go-chair.jpg','CJ · Pride Go Chair power wheelchair'],
  [['cj-sport-week','cj-sport-pair','cj-sport-split'],'gear/pride.jpg','CJ · Pride Go-Go Sport'],
  [['mobimed-portable'],'gear/portable.webp','MobiMed · portable model shown'],
  [['carvelle-st','carvelle-st-week'],'gear/beaumont.webp','Carvelle · Beaumont ST'],
  [['big-cat-hour','big-cat-trial','big-cat-electric'],'gear/bigcat.webp','Big Cat · rental fleet'],
  [['ezebike-trial','ezebike-monday','ezebike-monday-four','ezebike-four','ezebike-day','ezebike-tuesday','ezebike-tuesday-four','ezebike-sun-pair','ezebike-sun-four','ezebike-mid-pair','ezebike-mid-four'],'photos/ebike_ezebike_ftl.jpg','EzeBike · example from vendor'],
  [['sobe-kick','cloud-kick'],'photos/kick_segway_max.jpg','Standing scooter example · model unknown'],
  [['cloud-manual'],'gear/manual.webp','Cloud #355 · manual model shown'],
  [['cloud-seated','cloud-four-dec31','cloud-five-dec31'],'gear/seated.webp','Cloud #433 · seated model shown'],
  [['jetskifl-sun','jetskifl-sun-am','jetskifl-sat','jetskifl-pair','jetskifl-tue','jetskifl-tue-double','jetskifl-tue-four'],'photos/jetski_ftl_1.jpg','Jet Ski FL · GalleryONE rear dock'],
  [['blue-moon-sun','blue-moon-tue','blue-moon-hour','blue-moon-90'],'gear/blue.jpg','Blue Moon · tour example, route varies'],
  [['doctor-sun','doctor-sun-noon','doctor-sun-half','doctor-sun-noon-half','doctor-tue','doctor-ocean','doctor-tue-four'],'gear/ocean.jpg','Doctor Jetski · promotional image']
]
const offerPictures = new Map(pictureGroups.flatMap(([ids,src,label])=>ids.map(id=>[id,{src,label}])))
export function offerPhoto(id) {
  const pic=offerPictures.get(id)
  if(!pic)return ''
  const url='../'+pic.src
  return `<figure class="offer-photo"><img loading="lazy" src="${url}" alt="${pic.label}"><figcaption>${pic.label}</figcaption></figure>`
}

export async function loadRows() {
  const blocks = await Promise.all(files.map(async file => {
    const res = await fetch(new URL('../data/vendors/' + file + '.json?v=sunday7', import.meta.url))
    if (!res.ok) throw new Error(file + ' returned HTTP ' + res.status)
    return res.json()
  }))
  return ordered(blocks.flat())
}
