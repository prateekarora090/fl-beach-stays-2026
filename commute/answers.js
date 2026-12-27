import { modes, guideTarget } from './vendors/registry.js?v=sunday7'
import { today, scooterBrief } from './today.js?v=sunday7'
import { waterMap } from './water-map.js?v=sunday7'
import { routeMap } from './beach-route.js?v=sunday7'

// Keep the original photos, individual mode links and voting IDs. The longer
// research and superseded estimates stay in the repository, outside the trip advice.
export const notes = {
  'walking-mango-key': 'Use Holiday Drive for sand or the park farther north for facilities. The Surf Club entrance is private.',
  'laudergo-transit': 'Route 40 crosses the bridge to Harbor Shops. The nearest free Beach Link stops on the tracker are at Bahia Mar. Circuit’s published zone excludes the house.',
  'water-taxi-f5': 'From Pier Sixty-Six, F5 connects to Marina Village, Las Olas and GalleryONE (F8). The Haskins sidewalk link and the route to the dock are unverified. Allow for boarding and waiting.',
  'uber-baby-delivery': 'Use a cab or rideshare for heavier loads. A ride category alone cannot guarantee an appropriate child seat.',
  'kick-scooter': 'SOBE accepted passports for Miami Beach pickup only. WOW requires a car license. Cloud has no confirmed local pair.',
  'seated-scooter': 'Cloud #433 · 1 of 5 booked for $161.99 total Dec 27–31. Both times unknown. Requires balance. Verify class and ID.',
  'stepthrough-ebike': 'Two-wheel bikes with saddles and pedals require balance. Big Cat accepts passports at the shop. EzeBike offered delivery from 5 pm Sat on a 24-hour rental. Verify motor labels and property access. For short beach trips a lighter pedal bike is easier to push at crossings.',
  'moped-ebike': 'Working pedals, motor power and class matter. An electric moped can have different licensing requirements.',
  'cargo-ebike': 'No specific rental with an appropriate child seat and weight limits has been verified. Prefer walking with the stroller.',
  'electric-trike': 'Availability, width and the turning space needed on the return are unresolved. Three wheels do not provide traffic separation.',
  'surrey-3rider': 'Treat this as an outing within a rental area. Road access from the house has not been established.',
  'ada-mobility-scooter': 'MobiMed · 2 four-wheel aids booked for $448 total Dec 27–31. Limited walking, no pedaling. Check transfers, seated stability and tiller control. Compare the joystick chair if steering is difficult. Beach wheelchairs are separate.',
  'standard-jetski': 'GalleryONE limits self-directed riding to the Intracoastal. Doctor Jetski offers bounded Atlantic riding farther north. Blue Moon has a guided ocean option in suitable conditions. No house-side launch verified.',
  'seadoo-switch': 'This is a boat. Capacity and operator requirements depend on the actual model and the rental agreement.',
  'self-drive-pontoon': 'Confirm capacity including the child, the allowed route and boating credentials. A captained charter is another option.',
  'jet-car': 'Exotic Watersport in Hollywood allows an adult without a road license. Two or four riders. Stay aboard and return to the dock. See the jet car price and trip details under jet skis.',
  'golf-cart-6seat': 'A street-legal low-speed vehicle requires a licensed driver. Six seats split the group. Journee excludes state roads including A1A outside the house.',
  'blue-moke-4seat': 'Requires a qualified driver. Check vehicle class and route restrictions. Four seats limit its value for this group.',
  'minivan-7seat': 'Seven seats leave three people needing other transport. Compare a larger self-drive van if there is a qualified driver.',
  'vip-sprinter-13seat': 'A chauffeured alternative for all ten. Luggage room, a suitable rear-facing seat and total waiting costs remain open.',
  'ecoboats-captained': 'A captained outing avoids needing a family operator. Verify route and child policies for a particular boat.',
  'brightline-waymo': 'For a regional trip, include the ride to the station and the connection at the other end.'
}

// Keep the first screen usable without opening the full directories.
const offer = (id, label) => `<a href="vendors/?offer=${id}">${label}</a>`
const street = (pano, heading, pitch, fov, label) =>
  `<a href="https://www.google.com/maps/@?api=1&amp;map_action=pano&amp;pano=${pano}&amp;heading=${heading}&amp;pitch=${pitch}&amp;fov=${fov}">${label} ↗</a>`

const route = home => `
  <div class="ride-plan ${home?'homeward':'outward'}">
    <div>
      <h3>${home?'Beach Park to home · ~8 min':'Home to Beach Park · ~9 min'}</h3>
      <p>0.6 mi each way. Moving time only, before signals, crowds and locking up.</p>
      <ol>${home?`
        <li><b>Leave the rack on foot.</b> Push south on the ocean side, back under the hotel bridge. Watch for turning cars.</li>
        <li><b>At Holiday Drive, cross Seabreeze west.</b> Use the signal on the north side of the junction. Stay on the house side from here.</li>
        <li><b>Head south on the west sidewalk.</b> Ride slowly only where permitted and clear. Push across Harbor Beach Parkway on the pedestrian signal. If the crossing is closed or unclear, turn back.</li>
        <li><b>Stay on the west sidewalk.</b> Watch every driveway and stop before turning into the house.</li>`:`
        <li><b>Push north on the house side</b> for about 235 m. You’re approaching driveways against traffic on this side.</li>
        <li><b>At Harbor Beach Parkway, use two crossings.</b> Push east across Seabreeze at the signal before crossing Parkway. Turn left and push north across Parkway. Wait for the pedestrian signal on each leg.</li>
        <li><b>Use the east sidewalk.</b> Ride slowly north with traffic only where permitted and clear. Stop at driveways. Push straight across Holiday Drive, then continue north under the hotel bridge. Watch the resort entrance.</li>
        <li><b>Enter at the south end.</b> Push to the silver bike rack beside the white wave wall and accessible parking. Walk bikes inside the park.</li>`}</ol>
      ${home?'<p><b>Unsure of the west Parkway crossing?</b> From Holiday stay on foot on the ocean sidewalk. On pedestrian signals push south across Holiday and, at Parkway, south then west. Push the last stretch home.</p>':''}
      <p class="proof">${street('AjV1oVWwccPmhKVWlC3sRQ',165,-8,45,'Rack in June 2024')} · ${street('xV8PZRr25O7skaUA8T7pZg',112,-6,94,'Second angle')} · <a href="../commute-map/?to=beach_south&amp;mode=bike#street-evidence">Road photos</a></p>
    </div>
    <figure>${routeMap(home)}<figcaption><span>Push bike</span><span>Slow ride if clear</span></figcaption></figure>
  </div>`

// Keep the comparison separate from the decision. Every price has its own
// quantity, rental window and evidence link, even on narrow screens.
const rate = (id, name, scope, amount, limit) => `
  <li data-rate="${id}"><div>${offer(id,name)}<strong>${amount}</strong></div>
    <span>${scope}</span><small>${limit}</small></li>`

const rates = `
  <details id="prices">
    <summary>Compare rental prices for two adults</summary>
    <div class="rate-jump"><a href="#pedal-prices">Pedal bikes</a><a href="#electric-prices">E-bikes</a><a href="#ski-prices">Jet skis</a></div>
    <div class="rate-grid">
      <article id="pedal-prices">
        <h3>Pedal bikes</h3>
        <p>At Carvelle, a week costs less than four separate days.</p>
        <ul>
          ${rate('big-cat-pair','Big Cat','2 bikes · return by closing that day','$70','Shop return in Lauderdale-by-the-Sea. Passports accepted.')}
          ${rate('carvelle-st','Carvelle','2 bikes · 1 day','$80','Pickup at the shop. Passport option on the form.')}
          ${rate('carvelle-st-week','Carvelle','2 bikes · 1 week','$280','Listed rate. Holiday stock unconfirmed.')}
          ${rate('baby-borrow-weekdays','Baby Borrow','2 bikes · Dec 28–31, four calendar days','From $154','Includes minimum delivery. Tax extra. House approval unconfirmed.')}
        </ul>
      </article>
      <article id="electric-prices">
        <h3>E-bikes</h3>
        <p>Big Cat for a short trial. EzeBike saves $34 over 24 hours for two. Check motor labels and delivery clearance.</p>
        <ul>
          ${rate('big-cat-hour','Big Cat','2 e-bikes · 1 hour','$50','Passports accepted. Ride near the shop and return before closing.')}
          ${rate('prime-ebike-4h','Prime','2 e-bikes · 4 hours','$118','Listed rate before fees and delivery. No dated stock.')}
          ${rate('ezebike-trial','EzeBike','2 e-bikes · 4 hours','$130','Dec 27, 9 am–1 pm. Before extras. Handoff unconfirmed.')}
          ${rate('big-cat-trial','Big Cat','2 e-bikes · 4 hours','$150','Shop return. Includes helmets and locks. No dated stock.')}
          ${rate('ezebike-day','EzeBike','2 e-bikes · 24 hours','$216','Sat 5 pm earliest offered. Free delivery. Motor rating and property access unresolved.')}
        </ul>
      </article>
      <article id="ski-prices">
        <h3>Jet skis · Sun Dec 27</h3>
        <p>One hour for two costs $50.40 less inland at GalleryONE than at Ocean Sky. Blue Moon adds a guide without a security hold.</p>
        <ul>
          ${rate('jetskifl-sun','GalleryONE','2 jet skis · 1 hour · 1:40 pm','$322.50','Intracoastal only. Add $600 refundable security.')}
          ${rate('doctor-sun','Ocean Sky','2 jet skis · 1 hour · 11:30 am','$372.90','Atlantic riding area. $300 security may apply per ski.')}
          ${rate('blue-moon-sun','Blue Moon','2 jet skis · 1 hour · 1 pm','$341.26','Guided tour. Insurance included. Tips extra.')}
        </ul>
      </article>
    </div>
    <p class="rate-foot">USD for the full rental shown. Check each booking status. <a href="#top">Back to summary ↑</a></p>
  </details>`

export const modeNotes = {
  ...notes,
  'pedal-bike':'Choose a light step-through for repeated beach trips. Carvelle’s week beats four day rentals. Big Cat accepts passports for a short trial.',
  'group-charter':'A captain lets the whole family go without a family operator. Verify capacity including the child, boarding and life jackets.',
  'group-van':'Check for a licensed driver, a suitable rear-facing seat and enough luggage room.',
  'airport-van':'Some airport fares cover hotels only. Verify both endpoints and the child seat.',
  dock:'Marina Village sells visiting dock space. We found no nearby berth paired with permission to take a rental ski there.',
  paddle:'Birch’s lagoon is separated from the Intracoastal. Other launches may have passing motorboats.',
  'mini-boat':'Las Olas Boat & Paddle limits trips to sightseeing with no passenger stops.'
}
const modeFinder = `<div class="mode-finder">
  <select id="mode-finder" aria-label="Explore all transport modes and services">
    <option value="">All ${Object.keys(modes).length} modes &amp; services</option>
    ${Object.entries(modes).map(([id,title])=>`<option value="${id}">${title}</option>`).join('')}
  </select>
  <div aria-live="polite">${Object.keys(modes).map(id=>`<div data-mode-guide="${id}" hidden>
    <p>${modeNotes[id]}</p>
    <a href="#${guideTarget(id)}">Open guide</a> · <a href="vendors/?mode=${id}">See all vendors &amp; evidence</a>
  </div>`).join('')}</div>
</div>`

export const answers = `
  <header class="intro" id="top">
    <div><p>Return flight · Fri Jan 1 at 12:54 pm ET · Collect rentals Thursday</p>
    <h1>Harbor Beach without a car</h1></div>
    ${modeFinder}
  </header>
  ${scooterBrief}
  <aside data-clock><small></small><div><strong></strong><span></span></div><a href="#pick-jet">Ride &amp; costs</a></aside>
  <div class="beach-brief">
    <div><b>Beach Park</b> · Light pedal bikes beat e-bikes at crossings. <strong>No protected bike path end to end.</strong></div>
    <nav aria-label="Beach route"><a href="#directions">Both directions</a><a href="#dividers">Road photos</a><a href="../commute-map/?to=beach_south&amp;mode=bike">Bike map ↗</a></nav>
  </div>
  ${today}
  <details class="recap"><summary>Non-driver options, beach safety and nearby docks</summary>
  <div class="answers">
    <section id="transit-rides">
      <div class="topic"><span>01</span> No driver’s license?</div>
      <h2>Choose a light pedal bike</h2>
      <p>Easier to push at crossings than an e-bike. Big Cat accepts passports. Home delivery unconfirmed.</p>
      <div class="water-links"><a class="answer-link" href="#prices">Bike prices</a><a class="answer-link" href="#rentals">Rentals</a><a class="answer-link" href="#scooters">Scooters &amp; carts</a></div>
    </section>
    <section id="land-nolicense">
      <div class="topic"><span>02</span> Bike to Beach Park?</div>
      <h2>Confident adults in daylight</h2>
      <p>0.6 mi each way to Beach Park. Painted lanes offer no barrier. Push about ⅓ of the trip. No child trailer.</p>
      <div class="water-links"><a class="answer-link" href="#directions">See both directions</a><a class="answer-link" href="#dividers">Road photos</a></div>
    </section>
    <section id="jetski-docks">
      <div class="topic"><span>03</span> Jet skis from home?</div>
      <h2>No nearby launch verified</h2>
      <p>GalleryONE offers inland rides (2.4 mi away). Ocean Sky offers ocean rides (5.3 mi). Straight-line distances. No stops verified.</p>
      <div class="water-links"><a class="answer-link" href="#ski-prices">Ski prices</a><a class="answer-link" href="#water">Rides</a><a class="answer-link" href="#launch-map">Map</a><a class="answer-link" href="#docks">Docks</a></div>
    </section>
  </div>
  </details>
  <aside class="arrival-alert" data-until="weekend"><b>Dec 26–27 · Skip swimming and wading.</b> Rip currents can pull people offshore. Plan for time on the sand. <a href="#conditions">Swimming forecast →</a></aside>
  <p class="as-of">Open a photo for actions and terms. USD totals cover the quantity and period shown. Estimates and checkouts do not reserve stock.</p>
  <h2 id="guide">Compare costs, routes &amp; restrictions</h2>
  <div class="guide">
    ${rates}
    <details id="rentals">
      <summary>Bikes, scooters and golf carts</summary>
      <div class="inside">
        <p><b>Bike Dude reported full for Saturday. Its older price examples below are for comparison only.</b> No supplier has confirmed ID, stock and approved home delivery together. <a href="#prices">Prices for two</a></p>
        <details class="rental-set"><summary>Home delivery rules and deadlines</summary><div>
        <details><summary>Dec 26–27 · deadlines for Monday</summary>
          <p><b>Saturday before 4 pm.</b> If the published house terms apply, outside vendors need advance approval and a liability certificate before check-in. No property visit is cleared here.</p>
          <p><a href="https://ababyschoice.com/terms-of-service">A Baby’s Choice</a> needs 48 hours’ notice for its online delivery guarantee. For 10 am Monday that means 10 am Saturday. <a href="https://www.babyborrow.com/">Baby Borrow</a> requires 24 hours online, so 10 am Sunday for the same example. Neither time confirms a slot.</p>
          <p><a href="https://www.bikeduderentals.com/faq/">Bike Dude</a> gives a full refund only with more than 48 hours’ notice. For Monday at 1 pm, the refundable window closes before 1 pm Saturday. This is a cancellation rule.</p>
        </details>
        <details><summary>Where can a rental be handed over?</summary>
          <p>${offer('house-delivery','Published house rules')} call for prior approval and a $1 million liability certificate per occurrence before check-in for outside vendors. These are syndicated terms. The <a href="https://latitudekey.com/715/fort-lauderdale-vacation-rentals/">host’s bike list</a> includes EzeBike and Big Cat. A recommendation alone doesn’t show the host arranged delivery. Whether the stay agreement covers a no-entry drop is unresolved.</p>
          <p><a href="https://ezebike.us/">EzeBike advertises beach handoffs</a>. No particular lot has agreed to one. <a href="https://www.parks.fortlauderdale.gov/parks/park-rules">City parks restrict business activity</a>. Shop pickup and same-shop return avoid entry to the house. Bringing rentals home needs permission, transport and secure storage.</p>
        </details>
          </div>
        </details>
        <p><a href="report/?lane=weekdays&amp;date=2026-12-28#comparisons">Compare three December 28 options for two</a> · <a href="report/?lane=fourbikes&amp;date=2026-12-28#comparisons">Four riders</a></p>
        <details><summary>Shop pickup with a passport · Big Cat and Carvelle</summary>
          <div class="choice-list">
            <div><h3>${offer('big-cat-pair','Big Cat')} · shop return</h3><p><b>$70 for two pedal bikes</b> until closing or ${offer('big-cat-trial','$150 for two e-bikes for 4 hours')}. Each adult 18+ shows their own photo ID and signs. <a href="https://waiver.smartwaiver.com/w/ispy4vnfyqwsmei8dmjrbu/web/">Passports accepted</a>. Locks and helmets included. No deposit, but liability for loss. 262 E Commercial Blvd, Lauderdale-by-the-Sea. No dated stock check. <a href="https://www.bigcatbikes.com/pages/fl-rentals">Hotel service is $100 each way</a>. No verified residential service.</p></div>
            <div><h3>${offer('carvelle-st','Carvelle')} · shop pickup</h3><p><b>Two step-through bikes $80/day or $280/week.</b> Four bikes cost $160 per day or $560 per week. <a href="https://www.carvellebikes.com/rentals">Passport is an ID choice</a>. Two ${offer('carvelle-magnum','electric step-throughs')} $180/day or $600/week. <a href="#collect-pair">Getting a pedal pair home</a>. No stock, equipment, motor label, deposit or cancellation confirmation.</p></div>
          </div>
        </details>
        <details class="rental-set"><summary>Pedal bikes with delivery · Dec 28–31</summary>
          <div>
            <details><summary>Baby Borrow · 2 bikes · Dec 28–31 · from $154</summary>
              <div><h3>${offer('baby-borrow-weekdays','Baby Borrow')} · delivered</h3><p><b>Dec 28–31 · four calendar days from $154 for two bikes.</b> Two cruisers with helmets and locks came to $94 in the cart. Add at least $60 delivery, tax and possible extras. ${offer('baby-borrow-four','Four bikes, Dec 28–31, with helmets and locks')} reached $188 in the cart, or <b>from $248</b> with minimum delivery before tax. Weekday hours 9 am–5 pm. Cancellation costs $25 plus 3% and possibly 5% restocking. Needs advance notice. ${offer('baby-borrow-week','Two bikes, Dec 27–Jan 1')} start at $176 before Sunday fees and tax. Holiday pickup, sizes, ID and inventory unresolved.</p></div>
            </details>
            <details><summary>Bike Dude · earlier quote · $192.10 for two, three days</summary>
              <p><b>Monday Dec 28</b> · ${offer('bike-dude-mon-3','One cruiser plus one city bike')}. The separate forms allowed one of each at $84.75 and $107.35 with taxes and fees. Neither allowed two of the same type. No joint hold, rider ID decision or guaranteed pickup hour.</p>
              <p><b>Sun Dec 27</b> · ${offer('bike-dude-sun-4','Four days $231.65')} or ${offer('bike-dude-sun-5','five days $259.90')}. If counted as full 24-hour periods, four ends Dec 31 and five needs Jan 1 collection. Exact ends unconfirmed. <b>Sunday is already inside the nonrefundable window.</b> <a href="report/?lane=sundaybikes&amp;date=2026-12-27#comparisons">Compare terms</a></p>
              <p>The three-speed has hand brakes and a basket. The cruiser has one speed. Helmets, lights and cable locks included. Delivery advertised free for 3+ days within ten miles, or advance pickup by appointment. The forms offer 9 am–1 pm or 1–6 pm with collection at the same hour on the last day. More than 48 hours’ notice required for a refund.</p>
              <p>${offer('bike-dude-mon-1','One day · $79.10')} plus $20–$30 delivery, possibly per order. ${offer('bike-dude-mon-4','Four days · $231.65')} has a New Year’s return risk. <a href="report/?lane=weekdays&amp;date=2026-12-28#comparisons">Compare weekday options</a></p>
            </details>
            <details><summary>A Baby’s Choice · two or four with insurance process</summary>
              <p><b>Dec 28–31 · Fort Lauderdale Beach.</b> ${offer('abc-pair','Two for $271.53')} or ${offer('abc-four','Four for $469.58')}. Includes low-bar 26″ Jamis cruisers, helmets and combination locks, $69 delivery, tax and fees. Coaster brakes. Advertised for riders from about 5′2″. Adult helmet fit and lights unconfirmed.</p>
              <p>The provider advertises $1 million liability insurance and handles certificate requests. No proof of a matching policy per occurrence, property approval, rider ID or holiday stock. Its <a href="https://ababyschoice.com/terms-of-service">terms</a> call for 48 hours’ delivery notice. Have equipment ready by noon on return day. $25 of the total charged at submission. A holiday cancellation or date change can cost the entire order less delivery.</p>
            </details>
          </div>
        </details>
        <details class="rental-set" id="assisted"><summary>E-bikes · trials, delivery and longer rentals</summary>
          <div>
        <details><summary>EzeBike · 4 hours · $130 for 2 or $195 for 4</summary>
          <div><h3>EzeBike · delivery</h3><p><b>Mon Dec 28, 10 am–2 pm</b> · ${offer('ezebike-monday','$130 for two')} or ${offer('ezebike-monday-four','$195 for four')} before extras. For four, select <b>one bundle</b>. Four individual bikes priced at $260.</p><p><a href="https://book.peek.com/s/729aa2a2-65f0-4fe9-9ab9-92e8ee789b25/eB8A7">Individual bikes ↗</a> · <a href="https://book.peek.com/s/729aa2a2-65f0-4fe9-9ab9-92e8ee789b25/63xKY">Four-bike bundle ↗</a></p><p>${offer('ezebike-tuesday','Tuesday pair')} and ${offer('ezebike-tuesday-four','Tuesday bundle')} showed the same rates, but overlap the better jet-ski window. ${offer('ezebike-trial','Sunday also priced at $130')}. <a href="https://www.fortlauderdale.gov/Residents/City-News/Higher-Tides-Expected-Dec-20-27">Sunday’s high tide around 10:45 am</a> could flood low spots that morning. Prefer a later trial on dry pavement. <a href="https://ezebike.us/hotel-ebike-delivery">Aventon pedal assist with free Harbor Beach delivery and pickup</a>, locks, helmets and fitting advertised.</p><p><b>Which model?</b> <a href="https://ezebike.us/rentals">Rental photos name Aventon Sinch.</a> The <a href="https://www.aventon.com/blogs/aventon_bikes/introducing-aventon-s-foldable-step-through-ebike-sinch-st">Sinch ST</a> has a 500 W motor with a 750 W peak. The assigned bike must qualify by class and carry the right label, including rated power under 750 W. For a <a href="#ezebike">24-hour delivery from 5 pm Saturday</a>, EzeBike waived passport and license requirements but cited 750 W. Peak or rated remains unresolved. Sunday trials were offered separately.</p></div>
          <p>${offer('ezebike-aruba','Off-site pickup at Aruba Beach Cafe')} · $130 for two for four hours. 1 Commercial Blvd in Lauderdale-by-the-Sea, near Big Cat. This avoids house delivery but is a separate outing. No specific café slot or return confirmed.</p>
          <details><summary>Keep the bikes through Thursday evening</summary>
            <p><b>Return Dec 31 at 5 pm.</b> Start <a href="report/?lane=keepbikes&amp;date=2026-12-28#comparisons">Mon Dec 28 at 8 am</a> for ${offer('ezebike-mid-pair','$558 for two')} or ${offer('ezebike-mid-four','$799 for four')}. Start <a href="report/?lane=keepbikes&amp;date=2026-12-27#comparisons">Sun Dec 27 at 8 am</a> for ${offer('ezebike-sun-pair','$638 for two')} or ${offer('ezebike-sun-four','$899 for four')}. Use one bundle for four.</p>
            <p>${offer('ezebike-pair','Six dates for two')} · Dec 27 at 8 am to Jan 1 at 5 pm showed $698. That pickup is after departure. Reprice for Dec 31. All are subtotals. No charger, overnight storage or delivery clearance established.</p>
          </details>
        </details>
        <details><summary>Prime · 2 e-bikes · 4 hours · $118</summary>
          <p><b>Prime</b> lists two step-through or folding bikes at ${offer('prime-ebike-4h','$118 for four hours')}, ${offer('prime-ebike-3d','$318 for three days')} or ${offer('prime-ebike-week','$498 for a week')}. No dated inventory. Its form asks for delivery and pickup times. The office address doesn’t establish local collection. Model, IDs, fees and service to the house are unknown.</p>
          <details><summary>A specific low-power model and the local office</summary>
            <p>Prime lists the <a href="https://www.primegolfcars.com/bintelli-b2-ebike/">Bintelli B2</a> for rental. 350 W, 20 mph, pedal assist and throttle, 200 lb rider limit. Each weighs 58 lb. No bike assignment. Confirm the class label and working pedals. Two other ${offer('seeker-24','peer rentals in Davie')} advertise 750 W, outside Florida’s e-bike definition.</p>
            <p><a href="https://www.primegolfcars.com/contact-us/">729 NW 1st St, Bay 1</a>. For a possible 11 am visit Dec 28 or 31 take 40 at 9:31 from <a href="#racks">#2498</a> or 9:34 from #1897 to Central B4 at 9:53, then about 0.6 mi. Return from A1 at 11:50 to #3054 at 12:13 or 12:20 to 12:43. Passenger directions only. No clearance to carry these bikes aboard.</p>
          </details>
          <p><a href="report/?lane=lowstep&amp;date=2026-12-28#comparisons">Compare four-hour offers</a>. ${offer('sobe-bikes','Bike Ride SOBE')} also quotes out-of-area delivery by mileage. Its two ordinary bikes cost $110 for 24 hours before extras. No confirmed Broward delivery.</p>
        </details>
        <details><summary>Back to Eden · 2 e-bikes · 4 hours · $140</summary>
          <p><a href="https://www.edenebikes.com/rent-e-bikes">Back to Eden</a> lists ${offer('eden-trial','two for four hours at $140')}, ${offer('eden-five','five days at $500')} or ${offer('eden-six','six days at $580')}. Includes a lock, helmet, basket and orientation. Step-throughs offered. No throttle. No verified power or speed label.</p>
          <p>The house falls inside the published radius by air but the road estimate is longer, and the delivery description names Dania and Hollywood Beach. Contact details precede dates. No confirmed inventory, passport acceptance or approval at the house. <a href="report/?lane=assist&amp;date=2026-12-29#comparisons">Compare four-hour offers</a></p>
        </details>
          </div>
        </details>
        <details class="rental-set" id="more-bikes"><summary>More places to ride, including a park loop</summary>
          <div>
            <details><summary>A park ride with a government photo ID</summary>
              <p><b>Wed Dec 30 · Hugh Taylor Birch State Park.</b> A separate outing without riding on A1A. ${offer('birch-cruisers','The Grove')} holds a government photo ID and requires a credit card and waiver. The <a href="https://fareharbor.com/embeds/book/thegrove_hughtaylorbirch/items/514861/availability/1970722138/book/?flow=1101585&amp;full-items=yes">10:30–11:30 am form</a> priced two cruisers at $56.50 with fees. Add $4 park admission and $8 bus fare for <b>$68.50 for two</b>. One ${offer('birch-tandem','tandem')} costs $33.90, or ${offer('birch-four','four cruisers')} $113, before admission and travel. Cancellation within 24 hours costs the full rental unless the operator cancels for weather.</p>
              <p>Route 40 from Harbor Beach Parkway #3055 at 9:31 am to Sunrise #3896 by 9:39. Aim for a 10:30 ride. The shared 1.9-mile loop can close for flooding. Return bikes before visiting the beach. Return bus #1819 at 12:49 pm to Harbor Beach Parkway #2498 by 1 pm. Scheduled times exclude walking and delays.</p>
            </details>
            <details><summary>Can we pick up bikes right by the beach?</summary>
              <p><b>${offer('bahia-pass','Bahia Mar · 801 Seabreeze')}</b> offers bike rentals subject to availability on a <a href="https://www.resortpass.com/experiences/day-pass-3221650?date=2026-12-28">Dec 28 day pass</a>. The selector priced admission at $70 for two or $140 for four. Bike cost, simultaneous availability, off-site use and rider ID unverified. Hotel overnight benefits are different. Don’t pay just for bikes.</p>
              <p>About 0.8 mi north on the house side. Monday Route 40 #3055 at 10:01 am reaches #1893 at 10:04, with Seabreeze crossings at both ends. Use the Bahia Mar signal. BCT flags #1893 as inaccessible. The same bus also reaches #3620 at 10:04, about 340 m farther north by air. Step-free link unverified. Return #3510 at 1:34 pm to <a href="#racks">#2498 at 1:37 or #1897 at 1:39</a>. Allow extra time for delays.</p>
              <p>${offer('ac-room','AC Hotel · 3029 Alhambra')} lists two hours of bike rental for two with a day room. About $269 before tax using the higher mandatory fee. Named 21+ guest must be present throughout. Leaving with both bikes, ID and availability unresolved.</p>
            </details>
            <details><summary>More options for delivery, trikes and shopping</summary>
              <p><b>Cloud · three days for two</b> at advertised rates before fees. ${offer('cloud-hybrid','Hybrid')} about $160, ${offer('cloud-cruiser','cruisers')} $180 and ${offer('cloud-electric','electric')} about $320. Two hybrids reached the contact step for Dec 28–31. The local delivery page mentions passports. Specific rider terms, partner assignment and fees remain open. Pedal listings include helmets and locks.</p>
              <p>${offer('bike-dude-pair','Bike Dude')} · $305.10 for two bikes over six rental days from separate carts. Pickup by appointment is another possibility. Check collection before checkout. ${offer('ezebike-cargo','Cargo bikes')} lack a guaranteed rack or seat. ${offer('big-cat-trike','Big Cat')} and ${offer('cloud-trike','Cloud')} haven’t established a local pedal trike with a fit for these paths. No child-carrying recommendation.</p>
              <div><h3>Other local leads</h3><p>A separate ${offer('bahia-bike','Bahia Mar boating vendor')} appears in a visitor directory at $20 per bicycle per day. The operator’s Fort Lauderdale menu showed ten boats and no bike checkout. Don’t count on local pickup.</p><p>${offer('downtown-bikes','Downtown Bicycles')} priced one pedal bike at $165.85 and ${offer('downtown-electric','one e-bike')} at $267.50 with tax for Dec 27 noon–Dec 31, 2:30 pm. Two would be $331.70 or $535 if available. Jan 1 was disabled. ${offer('schwinn-pair','Two Schwinns')} in Wilton Manors list at $100 a day or $370 a week before fees and delivery. ID and stock unresolved for both vendors.</p></div>
            </details>
          </div>
        </details>
        <details class="rental-set"><summary>Shop trips · how two adults get the bikes home</summary>
          <div>
        <details id="bike-pickup"><summary>Bike Dude · historical · 2 bikes · 3 days · $208.10 with bus fares</summary>
          <p><b>Mon Dec 28 to Thu Dec 31 · ${offer('bike-dude-transfer','$208.10 modeled')}.</b> The two separate bike orders cost $192.10. Four trips per person at $2 add $16. Two trips need space for both bikes on one bus. No deposit per the <a href="https://www.bikeduderentals.com/faq/">FAQ</a>. The shop is unstaffed. Both 1 pm appointments, passports, rack space and a secure place to keep the bikes are unconfirmed.</p>
          <p>Take <a href="https://www.broward.org/BCT/Schedules">Route 40</a> from Harbor Beach Parkway <a href="#racks">#2498</a> at noon to Andrews #0998 at 12:23 pm. Cross Andrews at the light. Use SW 2nd Street toward 220 SW 3rd Ave, about 430 m. Avoid the <a href="https://www.fortlauderdale.gov/Residents/City-News/Riverwalk-Seawall-Emergency-Replacement-Project">Riverwalk work zone</a>. Return via Andrews #0910 at 1:53 to Mayan #3054 at 2:15, or 2:25 to 2:46. Cross at the light via both islands.</p>
          <p>On Dec 31 bring bikes on the 11:30 am bus, arriving at 11:53. Keep noon as backup and allow for <a href="https://www.fortlauderdale.gov/Explore-FTL/Event-Calendar/Downtown-Countdown">New Year’s Eve setup</a>. Same buses back. <b>If both bikes can’t fit,</b> the driver cannot promise space on the next bus. A fallback is ${offer('lugg-local','a bike mover')} by prior agreement for both transfers. Don’t count on a protected ride across Las Olas. <a href="https://d4fdot.com/wp-content/uploads/2026/01/12-18-26-Broward-County-Traffic-Report_HighlightedFullClosures.pdf#page=12">Holiday operations pause through Dec 30</a> still leaves a <a href="https://d4fdot.com/projects/s-r-842-las-olas-blvd-over-icww/">bridge under construction</a>.</p>
          <details><summary>Past comparison · Jan 1 return conflicts with departure</summary>
          <p><b>After departure · $275.90 for two including bus fare.</b> Requires an agreed 1 pm exchange at <a href="https://www.goriverwalk.com/riverwalk-recreation">220 SW 3rd Ave</a> on Dec 27 and Jan 1. The shop has no walk-in service. No appointment or bike rack space guaranteed. Passport acceptance is open.</p>
          <p>Sun Dec 27 · Route 40 from #2498 at 12:16 pm to #0998 at 12:34. Cross Andrews at the light and continue about 430 m west. After pickup, push about 405 m to #0910. The 1:53 arrives at Mayan #3054 at 2:11, with a 2:36 backup. Use the light and islands toward home.</p>
          <p>Fri Jan 1 · Same holiday schedule. Take the bikes on the earlier 11:36 am to #0998 at 11:54, leaving the 12:16 as backup. Same return times. <a href="https://www.broward.org/bct/riders/HowToRide">Remove loose gear</a> and tell the driver. <a href="https://watertaxi.com/frequently-asked-questions/">Water Taxi excludes bikes</a>.</p>
          </details>
        </details>
        <details id="collect-pair"><summary>Carvelle · getting the bikes home and back</summary>
          <p><b>Mon Dec 28 to Thu Dec 31.</b> Carvelle lists passports. Two step-throughs for three days cost $240 at daily rates. Four billed days cost $320, above its $280 weekly rate. Add $20 total for <a href="https://www.broward.org/BCT/Fares">two people’s bus passes on both days</a>, plus gear and tax. No confirmed pair, return time or promise of weekly pricing on an early return.</p>
          <p><b>Three-day estimate for two.</b> $260 using bus racks both ways, subject to space. About $471 with a bike mover and both riders taking buses. Or about $342 if a licensed family member can transport the bikes twice. <a href="#carriers">See costs and other choices</a>.</p>
          <p><b>Same-stop transfers both days.</b> Schedule for an 11 am visit. Take 40 at #2498 at 9:03 am to #2502 at 9:31. Stay there for 60 at 9:51 to #2505 at 10:05. Follow Oakland Park Blvd east to NE 6th, then south to 2917, about 1.1 km. Push on foot with bikes. On return day leave a bus earlier, 8:33 and 9:18, in case the rack is full.</p>
          <p>Back at Andrews and Oakland Park use the marked crossings to southbound #2022. Take 60 at 11:55 am to #2513 at 12:08 pm. From that stop take 40 at 12:43 to Mayan #3054 at 1:14. Cross with the pedestrian signals and islands.</p>
          <p><a href="#racks">Stop and rack guidance</a> · <b>Four buses must fit both bikes</b> between pickup and return. <a href="https://www.broward.org/bct/riders/HowToRide">Bike racks</a> are unreserved. If necessary, the next 60 leaves #2022 at 12:28, then 40 from #2513 at 1:13. No guarantee of space. Shop permission, secure storage and another means to return the bikes remain essential.</p>
        </details>
        <details id="carriers"><summary>Getting two bikes home without using bus racks</summary>
          <p><b>Carvelle · Dec 28 to 31.</b> These estimates include $240 for two bikes over three billed days. Add $40 if the weekly rate applies, $80 if charged for four individual days. No confirmed stock, gear, tax, loading permission, secure storage or coverage. <a href="report/?lane=carriers&amp;date=2026-12-28#comparisons">Compare transport charges alone</a></p>
          <details><summary>No family driver · movers carry the bikes</summary>
            <p>${offer('lugg-local','Lugg with two movers')} · $105.39 each way for Pickup or $137.25 each way for Van. Total with bikes and $20 rider transit <b>$470.78 or $534.50</b>. Both estimates use 3030 Holiday Drive as a public distance reference only. No handoff there. These are undated examples for the area.</p>
            <p>Riders travel separately via the <a href="#collect-pair">shop buses</a>. Arrange a receiving adult, check condition both ways and insure the bikes. Lugg can issue a certificate. No confirmed host approval or adequate coverage. Card authorization at the high end of the estimate. ${offer('go-oversize','GO')} carries oversized baggage by arrangement but has not verified fully assembled bikes.</p>
          </details>
          <details><summary>Licensed helper · bikes in an enclosed van</summary>
            <p>${offer('five-points-van','U-Haul Five Points')} · Dec 28 and 31 showed the 9 ft cargo van at $19.95 + $1.19/mi each time. <b>$342.03</b> with two rentals, ~27 miles, bikes and $30 for buses. Excludes securement, fuel, tax, coverage and fees. Two seats including the driver. Both riders take the shop buses. No passengers in cargo areas.</p>
            <p>Helper only, 2801 N Dixie Hwy. Take 40 at #2498 at 8:04 to Central B4 at 8:26, then 50 at A6 at 9 to #1914 at 9:15. About 300 m via the NE 26th signal. On return day start at 7:29 instead and take 50 at 8:30. After returning the van, #3997 at 12:25 pm to A6 at 12:45. Take 40 at A1 at 1:20 to #3054 at 1:45. Exact availability, timing and driving clearances unverified.</p>
          </details>
          <details><summary>Three seats · helper and both riders together</summary>
            <p>${offer('depot-transfer','Home Depot F250')} · <b>$334–$354</b> with two 120–150 min truck rentals, bikes and $26 transit. No holiday slot or final charges verified. Requires a third adult 21+ with US or Canadian license, personal auto insurance, credit card and required identity verification. Allow for deposit, fuel, padding, tie-downs and fees. Three belted seats required, nobody rides in the bed.</p>
            <p>All three on Dec 28, driver alone on Dec 31. From #2498 at 9:03 am take 40 to Central B4 at 9:25 then 50 at A6 at 10 to #1908 at 10:05. About 330 m via the Sunrise signal to 1000 NE 4th Ave. On the return day start at 8:04 am and take 50 at 9. Return from #1973 via the Sunrise crossings. Take 50 at 12:37 pm to A6, then 40 at A1 at 1:20 to #3054 at 1:45.</p>
          </details>
          <p>Already hiring a suitable vehicle? Check the ${offer('cloud-cycle-rack','three-bike rental rack')} or ${offer('model-y-bikes','two-bike vehicle extra')}. Frame, receiver, weight limits, vehicle permission and stock are unverified.</p>
        </details>
        <details><summary>Carvelle &amp; Downtown Bicycles in one trip</summary>
          <p><b>Mon Dec 28 · two pedal bikes for one day plus bus passes from $90.</b> Use the bikes near the shop and return before boarding. Carvelle is at 2917 NE 6th Ave, Wilton Manors. Downtown is another ~430 m north at 518 E Oakland Park Blvd. Holiday opening and pickup need confirmation. Two Carvelle posts disagree on Sunday opening.</p>
          <p>Walk north across Parkway on the house side to #2498. <a href="https://www.broward.org/BCT/Schedules">BCT</a> 40 at 9:03 am reaches Central Terminal Bay B4 at 9:25. Take 50 from Bay A6 at 10 to #1912 at 10:12. Continue north on foot about 960 m for a 10:45 visit.</p>
          <p>For ${offer('lugg-pair','typical Lugg ranges')} and rental transport, see <a href="#carriers">bike pickup and return</a>. ${offer('downtown-purchase','Buying two medium bikes')} at Downtown came to $975.99 before gear and tax. Two distinct models showed in-stock indicators. Fit and assembly uncertain.</p>
          <p>Return via #1967 at Wilton Drive, ~910 m south. <b>BCT flags #1967 as inaccessible.</b> For a stop with accessible boarding, use #2022 in the Carvelle plan above. Walkway access remains unverified. Take 50 at 1:56 pm to Central at 2:12. Take 40 from Bay A1 at 2:22 or 2:48, arriving near Mayan #3054 at 2:46 or 3:15. Use the signal and islands for the house side. Leave time for delays. <a href="https://www.broward.org/bct/riders/HowToRide">Bus bike racks</a> need space and fit on every bus. Do not rely on carrying two rentals back.</p>
        </details>
        <details><summary>How to reach Big Cat without driving</summary>
          <p>For stop #3055, follow the house sidewalk north about 235 m. Cross Seabreeze at Harbor Beach Parkway on the near side and look for the bus sign immediately south. The return stop #2498 is on the house side, north of Parkway.</p>
          <p>Ride near the shop and return the bikes there. Two <a href="https://www.broward.org/BCT/Fares">BCT day passes</a> add $10. No need to count on space for bikes on the return bus. Aim for shop return by 2:25 pm or the rental deadline if earlier.</p>
          <p><b>Mon–Thu, Dec 28–31</b> · Take 40 at Harbor Beach Parkway #3055 at 9:17 am to Las Olas #3616. Transfer there to 11 at 9:40, arriving at Commercial #0941 around 9:59. Watch for <a href="https://d4fdot.com/wp-content/uploads/2026/01/12-18-26-Broward-County-Traffic-Report_HighlightedFullClosures.pdf#page=13">lane closures near Commercial and A1A</a> through Dec 30. Return on 11 from #0973 at 2:47 pm to Banyan #3507, then 40 at 3:28 to Harbor Beach Pkwy #2498 by 3:33.</p>
          <p><b>Sun Dec 27</b> · Same stops. Out at 9:27 and 9:54 am, arriving 10:15. Back at 2:56 and 3:32 pm, arriving 3:37. Usual Sunday closing is 4 pm. <a href="https://www.broward.org/BCT/Schedules">Scheduled times</a> exclude access, delays and detours.</p>
        </details>
        <details><summary>Would buying two be easier?</summary>
          <p>Carvelle lists pairs at ${offer('harper-pair','$399.98 for single speeds')}, ${offer('beaumont-pair','$599.98 for low-step bikes')} or ${offer('judd-pair','$759.98 for folding bikes')}. ${offer('hiboy-s2-pair','Two Hiboy scooters at $599.98')} have conflicting model names. No confirmed ready-to-ride pair, transport, storage or plan after checkout. These are retail prices before taxes and gear.</p>
        </details>
          </div>
        </details>
        <details id="scooters"><summary>Scooters and golf carts without a license</summary>
          <p><b>Seated scooters · <a href="#seated-433">1 booked, 4 still needed</a>.</b> A qualifying kick scooter is possible. Two shops require a driver’s license and Cloud has yet to confirm eligibility. No unlicensed golf cart route from the house.</p>
          <p>Florida allows adults to use <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.20655">qualifying e-bikes</a> and <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.2128">motorized scooters</a> without a car license. An <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.003">e-bike</a> must have working pedals, a seat, a motor under 750 W and meet a class definition. Prefer a low-step pedal bike or low-assist Class 1.</p>
          <p>For an ordinary pedal bike, <a href="https://library.municode.com/Fl/fort_lauderdale/codes/code_of_ordinances?nodeId=COOR_CH26TRPA_ARTVBIPLVE_S26-183BIRE">local registration</a> is optional for riders who live outside the city. Carry proof of residence and the rental paperwork. An e-bike motor doesn’t solve the sidewalk or crossing problems.</p>
          <p>${offer('wow-kick','WOW')} requires a driver’s license even for a kick scooter. Greetwell lists the same supplier. ${offer('buy-two-kick','Buy2Rental')} also requires a driver’s license for scooters. ${offer('cloud-kick','Cloud')} describes a 250 W model. Its local handoff policy mentions passports. Top speed, renter ID, two units and deposit terms remain unresolved. ${offer('cloud-manual','Its folding manual scooter')} has a 200 lb limit. The <a href="https://library.municode.com/fl/fort_lauderdale/codes/code_of_ordinances?nodeId=COOR_CH27VEHI_ARTVIINOVESEPR_DIV2MIPR">city’s shared-device program</a> excludes this side of the Intracoastal apart from a designated corral. Private rentals have separate terms. ${offer('fun-e-pair','Fun E Ride’s two-bike offer')} specifies 750 W, outside the state electric bicycle definition. The local ${offer('razor-manual','folding kick scooter')} purchase check found only one red unit, in Miami Lakes.</p>
          <p>${offer('sobe-kick','Bike Ride SOBE')} lists $170 for two electric scooters for 24 hours with chargers. Saturday pickup in Miami Beach only. Passports accepted for this inquiry. Model and Sunday return still need confirmation.</p>
          <details><summary>Buying two electric scooters · $799.98 before tax</summary>
            <p>${offer('trikke-aria','Hollywood Beach Trikke · Ettrone Aria LX')} showed 14 online. Two at $399.99 each, 350 W, 20 mph, 29 lb each. ${offer('us1-kick','US1 Scooters · two Hiboy S2 SE')} at $1,099.98, 19 mph. No confirmed pickup pair or authorized return. A folded scooter still needs <a href="https://www.broward.org/bct/riders/HowToRide">space on the bus</a>.</p>
            <p>US1 also lists ${offer('us1-bikes','two folding C1 bikes at $1,399.98')}. These are purchases. Recreational lithium batteries over 160 Wh exceed <a href="https://www.faa.gov/hazmat/packsafe/lithium-batteries">ordinary airline baggage limits</a>. No verified way to take these home by air.</p>
          </details>
          <details><summary>Buying folding kick scooters</summary>
            <p>${offer('dicks-hex','Jetson Hex · $159.98 a pair')} showed <b>zero pickup stores</b> in both colors within 100 miles of 33316. ${offer('sprite-pair','NINI and LOLI · $259.98')} listed pink and blue Micro Sprite LED models online. No local pickup date verified. Child and teen sizing, 37″ maximum bar, 220 lb limit. Adult fit uncertain. Buying means keeping or transporting both after checkout.</p>
            <details><summary>What a pickup in Aventura would cost</summary>
              <p><a href="report/?lane=manual#comparisons">Compare folding scooters</a>. Two Sprites, estimated 7% tax and two <a href="https://www.broward.org/BCT/Fares">$5 day passes</a> come to about $288.18 before safety gear. No verified pair at the <a href="https://aventuramall.com/shops/nini-and-loli/">upper-level store</a>. Online stock alone doesn’t justify the trip.</p>
              <p>Dec 28 or 29 · <a href="https://www.broward.org/BCT/Schedules">BCT 40</a> from <a href="#racks">#2498</a> at 8:33 am to Central B4 at 8:55. Route 1 from C1 at 9:23 to Aventura #2347 at 10:41. Back on 1 at 11:38 or 12:36 pm. Change to 40 at A1 at 1:20 or 2:22 to reach Mayan #3054 at 1:45 or 2:46 pm. Fold before boarding. Carriage unconfirmed.</p>
            </details>
            <p>For a manual scooter, use only smooth dry paths where allowed. Dismount across driveways and intersections. Stay out of road lanes, sand and crowds. Use helmets and pads. <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.2065">Florida rules on human-powered devices</a>.</p>
          </details>
          <p><a href="https://www.flsenate.gov/Laws/Statutes/2026/316.212">Ordinary golf carts</a> can allow adult operators with government photo ID on designated roads. No designation found for this A1A exit. <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.2122">Street-legal low-speed vehicles</a> need a licensed driver. <a href="https://journeerentals.com/rental-agreement.pdf#page=2">Journee excludes state roads</a>, including A1A here. No verified unlicensed cart route from the house.</p>
        </details>
        <details id="racks"><summary>Bus stops · alternative to the west Parkway crossing</summary>
          <p>For #2498 north of Parkway, use the house-side sidewalk and pedestrian signal only if open. If unsure, use <a href="../commute-map/?to=pier66_main&amp;mode=walk">the alternate Pier entrance route</a>. Cross via the Mayan islands, use the south sidewalk and cross north on the east leg of SE 23rd. Turn right about 50 m for stop #1897. No guarantee of step-free access.</p>
          <p>Weekday #1897 times for the same buses are 9:05 am for Carvelle and 11:33 am or 12:03 pm for Bike Dude. Coming home, #1897 is after #2498. Reverse this route via SE 23rd. If using a bike rack, the rider loads the bike. Only ride if both bikes fit. <a href="https://www.broward.org/BCT/Documents/PTASP_FY2025.pdf#page=194">Bus rules</a></p>
        </details>
        <p class="proof"><a href="vendors/?mode=pedal-bike">All pedal bikes</a> · <a href="vendors/?mode=stepthrough-ebike">All e-bikes</a> · <a href="vendors/?mode=kick-scooter">Scooters</a> · <a href="#top">Back to top ↑</a></p>
      </div>
    </details>
    <details id="directions">
      <summary>Beach Park · directions, crossings and bike parking</summary>
      <div class="inside">
        <p class="notice"><b>Confident adults only. Aim for 7:30 am–5 pm.</b> This leaves a buffer around <a href="https://aa.usno.navy.mil/api/rstt/oneday?date=2026-12-26&amp;coords=26.102,-80.110&amp;tz=-5">daylight</a>. Skip this ride with the baby or a trailer. Push where signed or crowded. Keep the motor off near people. If flooded or blocked, turn back. Never detour into traffic.</p>
        <p><b>Does electric assist help?</b> Very little on this route. Plan to push about 340 m out and 260 m back, more if busy. That leaves about 0.8 mi of slow riding across the whole round trip. A lighter pedal bike is easier to handle at the crossings.</p>
        <div class="rides" role="group" aria-label="Beach Park direction">
          <input type="radio" name="direction" id="out" checked><label for="out">To the beach</label>
          <input type="radio" name="direction" id="back"><label for="back">Back home</label>
          ${route(false)}${route(true)}
        </div>
        <details><summary>Wind, daylight and beach maintenance</summary>
          <p><a href="https://api.weather.gov/gridpoints/MFL/111,65/forecast">NWS land forecast</a> at 3:02 am showed gusts to 24 mph Saturday. Sunday has a 30% shower chance after 10 am. Gusts to 21 mph Monday make Tuesday’s 9 mph wind the better first-ride prospect. Forecasts can change. <a href="https://forecast.weather.gov/MapClick.php?lat=26.11&amp;lon=-80.106">Current conditions ↗</a></p>
          <p><a href="https://www.fortlauderdale.gov/Residents/City-News/Fort-Lauderdale-Beach-Maintenance">Daily maintenance</a> between Harbor Dr and NE 18th runs 6 am–1 pm. The city expects access points to stay open. Stay beyond machinery and taped-off upper sand.</p>
        </details>
        <details id="dividers"><summary>What the dividers separate · four photos</summary>
          <p>Historic Google Street View. The first two views are on the beach route. The other two show different barriers on the grocery and coffee routes.</p>
          <div class="lane-photos">
            <figure><img loading="lazy" width="960" height="600" src="../commute-map/streetview/sv_1611_seabreeze.jpg" alt="Near home the narrow space lies between a white stripe and the raised sidewalk on the left."><figcaption><b>At the house · Nov 2024</b> On the left, a white line separates bikes from moving traffic. The curb separates bikes from the sidewalk.</figcaption></figure>
            <figure><img loading="lazy" width="960" height="600" src="../commute-map/streetview/sv_seabreeze_nb.jpg" alt="The bike lane to the right of the car lane passes a driveway and the sidewalk dips."><figcaption><b>Toward Holiday · Nov 2024</b> See the driveway on the right. Vehicles turn across both the striped lane and sidewalk.</figcaption></figure>
            <figure><img loading="lazy" width="960" height="600" src="../commute-map/streetview/sv_pier66_17th.jpg" alt="A center divider and a rail at the water edge of the sidewalk beside the small canal."><figcaption><b>Small bridge near Mayan · Nov 2024</b> The center divider separates opposing traffic. The rail on the right is between the sidewalk and water.</figcaption></figure>
            <figure><img loading="lazy" width="960" height="600" src="../commute-map/streetview/sv_drawbridge_span.jpg" alt="The bridge has steel barriers. The painted bicycle space is on the road side of the outside rail."><figcaption><b>17th Street drawbridge · Jun 2024</b> A rail shields the walkway on the span. The marked road lane remains next to traffic.</figcaption></figure>
          </div>
          <p><b>Both directions by the house</b> have painted bike lanes. No continuous physical barrier for cyclists has been established.</p>
          <p><a href="https://services1.arcgis.com/O1JpcwDW8sjYuddV/ArcGIS/rest/services/Bike_Lane_TDA/FeatureServer/0/query?where=ROADWAY%3D%2786180000%27%20AND%20BEGIN_POST%3C2.45%20AND%20END_POST%3E1.38&amp;returnGeometry=false&amp;geometryType=esriGeometryEnvelope&amp;inSR=4326&amp;spatialRel=esriSpatialRelIntersects&amp;outFields=*&amp;outSR=4326&amp;geometryPrecision=6&amp;f=pjson">FDOT’s two directions</a> use <a href="https://ftp.fdot.gov/public/file/FEpK78STbEepvxkCCln3Dw/FDOT_RCI_Handbook_F216.pdf#page=2">code 1 for striped lanes, 5 for shared markings and 6 for physical separation</a>. The last is absent on this stretch. The route above uses sidewalk sections. Five feet on a plan can include poles and other obstacles. The crossings still have turning traffic.</p>
          <p>FDOT estimates <a href="https://services1.arcgis.com/O1JpcwDW8sjYuddV/arcgis/rest/services/Annual_Average_Daily_Traffic_TDA/FeatureServer/0/query?where=ROADWAY%3D%2786180000%27&amp;outFields=YEAR_,AADT,AADTFLG,BEGIN_POST,END_POST,DESC_FRM,DESC_TO&amp;returnGeometry=false&amp;f=pjson">36,500 vehicles per day</a> across this corridor in 2025. The county recorded <a href="https://services1.arcgis.com/vEO7zMZKFkKFr1Do/arcgis/rest/services/BSAP_Crash_Data/FeatureServer/0/query?where=CRASH_YEAR%20BETWEEN%202018%20AND%202023%20AND%20S4_BICYCLIST_COUNT%3E0&amp;geometry=-80.1102%2C26.10217%2C-80.10623%2C26.1094&amp;geometryType=esriGeometryEnvelope&amp;inSR=4326&amp;spatialRel=esriSpatialRelIntersects&amp;outFields=OBJECTID,CRASH_YEAR,ON_STREET_ROAD_HIGHWAY,FROM_INTERSECTION_OF,S4_IS_BICYCLIST_INVOLVED,S4_BICYCLIST_COUNT,P_MODE,P_KSI_CRASH,P_PRIVATE_PARKING_LOT,S4_CRASH_TYPE_SIMPLIFIED,S4_GEOLOCATION_STATUS_x&amp;outSR=4326&amp;geometryPrecision=7&amp;f=pjson">five bicycle-involved crashes</a> in the surrounding search area in 2018–23. These records don’t identify a particular sidewalk or measure risk per ride.</p>
          <p>Riding against adjacent traffic compounds <a href="https://floridabicycle.org/infoforbicyclists">driveway risk</a>. That’s why the crossings change coming home. On permitted sidewalks, <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.2065">yield and give an audible signal before passing</a>. Follow <a href="https://library.municode.com/Fl/fort_lauderdale/codes/code_of_ordinances?nodeId=COOR_CH26TRPA_ARTVBIPLVE_S26-182RIPR">posted restrictions</a>. If delayed past sunset, Florida requires a white front lamp, red rear lamp and red rear reflector. Walk the bike across intersections and on <a href="https://www.parks.fortlauderdale.gov/parks/park-rules">park paths</a>.</p>
          <p>Compare the November 2024 views of ${street('YBCCBXzf-elFaW2zkx6qVg',4,-11,76,'Seabreeze south')}, ${street('Jsgo8bb_fd0azoYjBsZAsw',124,-8,82,'Parkway east')}, ${street('tJNzf05pzyiNx_WBps18Nw',314,-8,78,'Parkway west')} and ${street('vNM1kcgdIXg1tmwP7CIGIw',282,-6,90,'Holiday')}. <a href="https://www.fortlauderdale.gov/Residents/City-News/Seabreeze-Boulevard-Asphalt-Improvement-Project">December resurfacing</a> from SE 5th to the park included a later striping phase. The return crossing on the west side of Parkway appears striped in the older view. The latest aerial is less clear. Don’t assume the markings or lights are unchanged.</p>
          <p><b>January 2026 county aerials</b> · <a href="https://tiles.arcgis.com/tiles/JMAJrTsHNLrSsWf5/arcgis/rest/services/Aerials2026_V2/MapServer/tile/19/222742/145475">Home</a> · <a href="https://tiles.arcgis.com/tiles/JMAJrTsHNLrSsWf5/arcgis/rest/services/Aerials2026_V2/MapServer/tile/20/445478/290953">Parkway crossing east</a> · <a href="https://tiles.arcgis.com/tiles/JMAJrTsHNLrSsWf5/arcgis/rest/services/Aerials2026_V2/MapServer/tile/20/445477/290954">Turning north</a> · <a href="https://tiles.arcgis.com/tiles/JMAJrTsHNLrSsWf5/arcgis/rest/services/Aerials2026_V2/MapServer/tile/19/222732/145479">Holiday crossing</a> · <a href="https://tiles.arcgis.com/tiles/JMAJrTsHNLrSsWf5/arcgis/rest/services/Aerials2026_V2/MapServer/tile/19/222729/145481">Park entrance</a>.</p>
          <p>Estimates use city sidewalk lines and short crossing connectors, 6 mph on clear stretches and 2.5 mph pushing. About 950 m out and 960 m back. The rack is visible in older images. Its current condition, free space, signs, ramps and traffic haven’t been verified in person. If there’s no secure spot, keep the bikes with you and stay out of the way of accessible spaces.</p>
        </details>
        <details><summary>Recognize the rack</summary><p>Look for the ${offer('park-bike','silver bicycle shape by the white wave wall')}. Skip the ${street('eafsyOtOfsSSeWCCX99e6Q',140,-6,52,'black bike-share docks')} beside the resort in older photos. The ${offer('broward-share','bike-share feed')} returned no usable station list. No confirmed rental service or permission to lock a private bike there.</p></details>
        <p class="proof"><a href="../commute-map/?to=beach_south&amp;mode=bike">Open the neighborhood map</a> · <a href="#top">Back to top ↑</a></p>
      </div>
    </details>
    <details id="conditions">
      <summary>Swimming conditions · Dec 26–27</summary>
      <div class="inside">
        <p><b>Plan to stay out of the water both days.</b> A rip current is a narrow stream of water flowing away from shore. It can carry swimmers beyond the breaking waves, even on a sunny day. <a href="https://www.weather.gov/safety/ripcurrent">Beach safety ↗</a></p>
        <p>The <a href="https://api.weather.gov/products/9a979661-1f4e-43f7-b9d8-9c0dca3142f0">Fort Lauderdale surf forecast</a> issued at 2:56 am on Dec 26 rates the risk high Saturday and Sunday. The <a href="https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7e293d13360244a260fddd4368d7ff131914186a.002.1">Saturday alert</a> runs through 7 pm. Sunday’s smaller waves can still produce dangerous currents.</p>
        <p>This warning concerns swimming and wading. It says nothing about road access or later jet ski departures. <a href="https://www.weather.gov/beach/mfl">Current beach forecast ↗</a></p>
          <p><b>Use a staffed tower at Beach Park.</b> <a href="https://www.fortlauderdale.gov/Government/Departments/Fire-Rescue/Emergency-Response/Ocean-Rescue">City coverage</a> starts at South Beach Picnic Area and runs north. Dec 26 hours are 8:45 am–5:30 pm, then 9:15 am–6 pm from Dec 27. No staffing established at the Holiday or Anchor entrances. Respect flags and closures.</p>
      </div>
    </details>
    <details id="other-places">
      <summary>Other beaches, coffee and groceries</summary>
      <div class="inside">
        <details><summary>Holiday Drive · shortest approach to sand</summary><h3><a href="../commute-map/?to=holiday_beach&amp;mode=walk">Holiday Drive</a> · 0.56 mi</h3><p><b>Shortest mapped public approach.</b> About 12–15 minutes on foot each way before delays. Cross at the Holiday signal, head east, then left to the ${offer('holiday-walk','public street end')}. The club is private. The <a href="https://latitudekey.com/rentals/MangoKey/">house lists a beach cart, cooler and four beach chairs</a>. Sidewalk continuity is unverified in both directions. No confirmed rack or restroom. For a bike trip, stay on Seabreeze to Beach Park and use the south rack. Push farther north inside the park for the playground and restrooms.</p></details>
        <details><summary>Anchor Drive · skip the A1A bike lanes</summary><h3><a href="../commute-map/?to=anchor_beach&amp;mode=bike">Anchor Drive</a> · 0.67 mi</h3><p><b>Avoid riding on A1A.</b> Push southwest about 130 m to the Mayan light. Use the marked crossings and islands to the south side of Mayan. Watch for turns. Ride east on Mayan, right on S Ocean <b>Drive</b> over the canal, follow the slight bend east at Barbara, then turn left toward the ocean at SE 20th / Anchor. Stop at S Ocean <b>Lane</b>. Reverse to return.</p><p>Shared streets with cars and incomplete sidewalks. ${offer('anchor-gate','Public entrance FL2263')} leads to another ~220 m on foot to open sand. ${street('GywB2EUYnTcBa6T-NmTDWA',112,-3,40,'Entrance')} shows loops, but their use for bikes is uncertain. No confirmed lock-up, bike passage or restroom. Avoid private lots.</p></details>
        <details><summary>Coffee near the beach rack</summary><h3>${offer('clipper-coffee','Coffee by Beach Park')}</h3><p>From the south rack, head back on foot toward B Ocean. Clipper Express in the Clipper lobby is on the ocean side of A1A and lists daily hours of 6 am–3 pm. Non-guest entry is unconfirmed. Elate explicitly welcomes visitors.</p></details>
        <details><summary>Breakfast and supplies at Bahia Mar</summary><h3>${offer('market-deli','Bahia Mar Market Deli')}</h3><p><b>Breakfast, fruit and supplies from 7 am</b> at 801 Seabreeze. From the south rack, follow the wave wall north ~430 m, head west ~60 m across active parking aisles, then use the south crosswalk at Bahia Mar Road. Return the same way. Allow 7–8 minutes on foot plus crossing time. Published close 8 pm Sun–Thu, 9 pm Fri–Sat. Holiday hours uncertain.</p></details>
        <details><summary>Marina Village · food and bike stands</summary><h3>${offer('marina-bike','Marina Village bike stands')}</h3><p>Outside Mainland Bar at 849 Seabreeze. Two November 2024 views show three metal loops with a bike at one, matching the filed plan. ${street('VYxwu7V0De-D3-0YnLD3_Q',293,-8,30,'Side view')} · ${street('axrakNwlOHXV9gvHHZAhEA',275,-7,19,'Front view')}. No space guarantee. Use the Bahia Mar signal above, then head south about 75 m. Push the bike on the promenade and across the lot. Reverse to the beach rack and use the homeward directions.</p></details>
        <details><summary>Sunday produce market at Las Olas</summary><h3>${offer('las-olas-market','Produce at Las Olas Oceanside Park')}</h3><p><b>Sunday Dec 27 · aim for noon–3 pm</b> if dry after the morning high tide. About 1.3 mi. Continue north on the ocean side from Beach Park. Push in the park and crowds, then west at the Las Olas light across the northbound lanes. City-listed rack, unknown capacity. Return east there, push south to Beach Park, then follow the homeward directions.</p></details>
        <details><summary>Keeping the bikes while shopping</summary>
          <p><b>Two riders, no rack?</b> One stays with both bikes in a permitted space away from traffic, doors and accessible paths while the other shops. Switch if needed. Solo, skip any stop without secure parking. Keep purchases in a backpack or strapped down.</p>
          <p>Use a rack and secure the frame. Avoid <a href="https://www.fortlauderdale.gov/Government/Departments/Transportation-and-Mobility/Transportation-Division/Programs-Policies-and-Initiatives/Bike-Parking">trees, railings and benches</a>. <a href="https://www.babyborrow.com/cobination-bike-lock/">Baby Borrow’s lock</a> is a two-foot cable. Fit around a rack and frame is unconfirmed. <a href="https://www.babyborrow.com/terms-and-conditions/">Loss is charged to the renter</a>.</p>
        </details>
        <details><summary>Speedway · closest small errand here</summary><h3>${offer('speedway-store','Speedway · 0.39 mi')}</h3><p>For a small errand without crossing the big bridge, push to the Mayan light and across all three marked links via two islands. Go west on the south sidewalk over the short bridge. Watch turns at unsignalized SE 25th. Stay on foot through the forecourt before SE 23rd. Reverse to return. No rack confirmed.</p></details>
        <details><summary>Elate · café before the main bridge</summary><h3>${offer('pier66-walk','Elate at Pier Sixty-Six')}</h3><p><a href="https://piersixtysix.com/faq">Elate</a> serves visitors in the cashless resort lobby, normally 6 am–3 pm. Push bikes throughout. Use the Mayan islands and the south sidewalk past Speedway to avoid the uncertain link at Haskins. Cross north on the east leg at SE 23rd / Harbor Inlet. Return south at that light and east on the same sidewalk to the Mayan islands. No verified bike storage.</p></details>
        <details><summary>Publix and Walgreens · groceries and pharmacy</summary><h3><a href="report/?to=publix">Publix at Harbor Shops</a></h3><p>The drawbridge, high-traffic approach and Cordova crossing make this a poor first loaded ride. No continuous protected connection or verified rack. ${offer('route-40','Route 40')} costs $8 round trip for two. Outbound #2498 to #1900 at Cordova. Return #1887 to #3054 at Mayan. Space for two bikes isn’t guaranteed. <a href="https://www.fortlauderdale.gov/Residents/City-News/Sanitary-Sewer-Force-Main-Rehabilitation-and-Replacement-Project">Detour traffic</a> may affect Cordova and SE 17th.</p><p><b>Pharmacy switch.</b> On Sun Dec 27, <a href="https://www.publix.com/locations/1097-the-harbor-shops">Publix pharmacy</a> lists 11 am–6 pm while Walgreens pharmacy is closed. On Fri Jan 1, Publix pharmacy is closed. <a href="https://www.walgreens.com/locator/walgreens-1680%2Bse%2B17th%2Bst-ft%2Blauderdale-fl-33316/id%3D7125">Walgreens pharmacy</a> at 1680 SE 17th St lists 9 am–5 pm, with a 1:30–2 pm break. Stores and pharmacies differ. Publix groceries close at 9 pm Dec 31 and 7 pm Jan 1. Walgreens store closes at 6 pm Jan 1.</p></details>
        <p class="proof"><a href="#directions">Beach Park directions</a> · <a href="#top">Back to top ↑</a></p>
      </div>
    </details>
    <details id="water">
      <summary>Jet skis · where you can ride</summary>
      <div class="inside">
        <p><b>All three rides return to the start.</b> No home pickup, beach landing or restaurant stop verified. No infant rides.</p>
        <p><a href="#pick-jet">Sun Dec 27 · GalleryONE departure, costs and return</a></p>
        <p><b>Weekday alternatives · Dec 29</b> · GalleryONE stays inland. Ocean Sky offers a bounded ocean ride. Blue Moon is guided. <a href="#water-id">Passport and age rules →</a></p>
        ${waterMap}
        <div class="water-choices">
          <details><summary>GalleryONE · 2 skis · 1 hour · $322.50</summary><h3><a href="https://fareharbor.com/embeds/book/jetskifl/items/318903/availability/2135257583/book/?flow=597819&amp;full-items=yes">Jet Ski FL · Dec 29, 11 am–noon ↗</a></h3><p><b>Closest dated standalone rental found.</b> GalleryONE, 2670 E Sunrise Blvd, through the hotel to the back dock. Stay in the operator’s 2.5-mile Intracoastal area among yachts and waterfront homes. No ocean. Exact boundaries come from the operator. <a href="#wake">Slow and idle zones apply.</a></p>
            <p>${offer('jetskifl-tue','Two solo skis')} $322.50 + $600 refundable security. ${offer('jetskifl-tue-double','Four people sharing two skis')} $345.10 + $600 with a 350 lb combined limit per ski. ${offer('jetskifl-tue-four','Four solo skis')} $645 + $1,200. Price includes $20 fuel per ski, higher than the rate page. <a href="https://fareharbor.com/embeds/book/jetskifl/items/318903/availability/2135257709/book/">Dec 30, 12:20–1:20 pm ↗</a> showed $161.25 solo + $300 security. Wednesday’s forecast is choppier on exposed water.</p></details>
          <details><summary>Ocean Sky · 2 skis · 1 hour · $282.50</summary><h3><a href="https://fareharbor.com/embeds/book/fortlauderdale-doctorjetskirentals/items/112036/availability/1958552677/book/?flow=72311&amp;full-items=yes">Doctor Jetski · Dec 29, 10–11 am ↗</a></h3><p><b>Ride independently in the Atlantic.</b> <a href="https://www.oceanskyresort.com/amenities.htm">Ocean Sky</a>, 4060 Galt Ocean Dr. Stay inside the operator’s boundaries. Subject to ocean conditions. ${offer('doctor-tue','Two skis at 10 am')} $282.50. <b>For four skis,</b> ${offer('doctor-tue-four','9:30 am showed $565')}. The FAQ says operations start at 9 am, earlier than the contact hours. Passengers who never drive don’t need a boater credential here. No infant rides. The 10 and 10:30 am forms capped the selection at two. The <a href="https://doctorjetskirentals.com/faq/">FAQ</a> lists $300 refundable security without specifying whether that’s per ski or booking. The morning special needs 24 hours’ advance booking.</p><p>The form requires matching photo ID, booking name and original credit card. See <a href="#water-id">passport and age rules</a>. Non-guest check-in remains unresolved. Allow 30 minutes for check-in.</p></details>
          <details><summary>Blue Moon tour · 2 skis · 2 hours · $537.88</summary><h3><a href="https://fareharbor.com/embeds/book/bluemoonkayak/items/595741/availability/1939827601/book/?flow=1302748&amp;full-items=yes">Blue Moon · Dec 29, 10 am–noon ↗</a></h3><p><b>Choose this for a chance at the Atlantic.</b> Guided from <a href="https://fortlauderdale.legistar.com/LegislationDetail.aspx?ID=5571663&GUID=39F77B0E-163C-4101-8A72-59348439DC38">George English Park</a> via Port Everglades if conditions permit. ${offer('blue-moon-tue','Two solo skis')} $537.88 with required insurance before tips. The city concession requires chaperones for motorized rentals. No guaranteed ocean leg or landing. The operator lists government photo ID. A reseller asks for a driver’s license. Eligibility unresolved.</p>
            <p>On Dec 28, inland guided alternatives for two solo skis cost ${offer('blue-moon-hour','$341.26 for 60 min')} or ${offer('blue-moon-90','$424.88 for 90 min')}. Jet Ski FL also advertises a ${offer('jetskifl-guided','separate guided tour')} with a 20% guide tip. Its longer itinerary does not apply to the standard rental.</p></details>
        </div>
        <details class="rental-set"><summary>More dates, longer rides and other boats</summary><div>
        <details><summary>Lower fare, farther away · Pompano Beach</summary>
          <p><b>Dec 29 · 11 am.</b> <a href="https://www.americanwatersports.net/rentals/jet-ski-rental-fort-lauderdale/">American Watersports</a> showed three units. Two cost ${offer('american-hour','$271.20 for 60 min')} or ${offer('american-half','$180.80 for 30 min')} including displayed fees. The FAQ lists lower prices. Exact zone, ID acceptance, security and weather policy unverified.</p>
          <p><b>Why it ranks lower.</b> Only $11.30 less per hour for the pair than Ocean Sky. <a href="https://www.seagardens.com/amenities/">Sea Gardens</a>, 615 N Ocean Blvd, is about 9.7 mi by air. Off the map to the north. No verified ride south to the house. <a href="report/?lane=ocean&amp;date=2026-12-29#comparisons">Compare Atlantic rides</a></p>
          <p>Two bus day passes add $10. From #3055 take 40 at 9:17 am to #3616 at 9:21. Transfer to 11 at 9:40 to #1139 by 10:13. Sea Gardens is just north on the beach side. Gate and check-in time unresolved. Cross at the resort pedestrian signal then go south to #1145. Take 11 at 1:04 pm to #3507 at 1:40. Take 40 at 1:59 to #2498 at 2:04. Timetable only.</p>
        </details>
        <details id="long-skis"><summary>Longer ski rentals · up to six hours priced</summary>
          <p><b>Rent A Boat Fort Lauderdale · <a href="https://fareharbor.com/embeds/book/rentaboatfortlauderdale/items/756349/availability/-7695621/book/?flow=549551&amp;full-items=yes">Dec 29, 10 am ↗</a>.</b> Two skis with fuel and fees. ${offer('rent-ski-1','1 hour $339')} · ${offer('rent-ski-2','2 hours $678')} · ${offer('rent-ski-3','3 hours $1,017')} · ${offer('rent-ski-4','4 hours $1,356')} · ${offer('rent-ski-6','6 hours $1,921')}. <a href="report/?lane=longskis&amp;date=2026-12-29#comparisons">Compare durations</a>.</p>
          <p>The business lists 4501 SW 44th Ave, about 6.5 mi away by air. No exact ski launch, operator ID, security or route established. The form repeats the start as the end. No guarantee of time on the water. Refund or credit at 48 hours or if the operator cancels for weather. The advertised boat loop gives no permission for ski stops.</p>
          <details><summary>Same company · a jet car, including two days</summary>
            <p><a href="https://fareharbor.com/embeds/book/rentaboatfortlauderdale/items/642876/availability/1779340761/book/?flow=549551&amp;full-items=yes">LamBOAT at the SW 44th Avenue marina</a> · Dec 29, 10 am. ${offer('lamboat-hour','One hour $293.80')} including fuel or ${offer('lamboat-repeat','two days $2,825')} before possible extras. Both conflict with other published rates. A separate article lists $500 security. No confirmed overnight possession, delivery, dock rights or return hour.</p>
            <p>25+ driver, government photo ID, matching credit card, boating credentials as applicable. Two people up to 420 lb together. Foreign ID eligibility less certain than the Hollywood option below. Treat 48 hours as the refund cutoff.</p>
          </details>
          <details><summary>Reaching 4501 SW 44th Ave without a car</summary>
            <p>Dec 29 · a long trip for one hour. Leave on Route 40 at 7:29 am from #2498 to Central B4 at 7:49. From C4 take 22 at 8:06 to #0893 at 8:32. About 75 m east to #2429. Take 18 at 8:52 to #1296 at 9:07. Use the Griffin Road signal across US 441, then head east and north on SW 44th, about 760 m. Last sidewalk and marina gate unverified.</p>
            <p>For an 11 am finish, return via Griffin to #1381, about 570 m. Take 18 at 11:49 to #2438 at 12:03 pm. About 310 m north then east to #0715. Take 22 at 12:30 to Central C4 at 12:57. From A1 take 40 at 1:20 to Mayan #3054 at 1:45. Two day passes add $10. Stop #1382 is flagged inaccessible. No claim of a step-free trip.</p>
          </details>
        </details>
        <details id="dine"><summary>Can we take a boat to lunch? · self-drive options</summary>
          <p><b>Best match for a stop · Dania Beach Marina to 15th Street Fisheries.</b> A rental boat, no jet ski. <a href="https://newriverboatrentals.com/boaters-guide">Sun’s Dania guide</a> lists the restaurant. ${offer('fisheries-stop','The restaurant')} accepts boats, downstairs walk-ins from 11:30 am. Neither a berth nor an arrival time is guaranteed.</p>
          <details id="sun-dania"><summary>Dec 29 · 1 boat · $352.03 for 4 hours or $501.83 for 6 hours</summary>
            <p><a href="https://app.rentaltide.com/booking/customerId/ten_41308496/item/1792538503630">24 ft Excalibur at 10 am</a>. ${offer('sun-bare','Four hours $352.03')} through 2 pm, ${offer('sun-dania-6','six $501.83')} through 4 pm. The extra $149.80 buys time for port traffic and waiting, with no guaranteed stop. <a href="report/?lane=sunboat&amp;date=2026-12-29#comparisons">Compare times</a>.</p>
            <p>Stay on the Intracoastal. North past Port Everglades to Lake Sylvia in Harbor Beach or the restaurant near 17th Street. South toward Hollywood’s North Lake. <a href="https://www.law.cornell.edu/cfr/text/33/165.760">Port security can hold traffic</a>. No ocean or house stop. Return to the same marina.</p>
            <p><b>Why it’s conditional.</b> 25+, major credit card, photo ID. No explicit passport acceptance. Boating card for operators born in 1988 or later. Full displayed amount due on booking. Required <a href="https://newriverboatrentals.com/">insurance quoted afterward</a>, fuel extra. 48-hour cancellation policy. Listing says 12 and 1,695 lb maximum. Other copy shows a different boat. The ${offer('dania-boat','marina requires written commercial authorization')}. No individual clearance established. Keep the infant ashore.</p>
            <details><summary>Other durations and captain</summary>
              <p>Two hours ${offer('sun-dania-2','$234.33')}, three ${offer('sun-dania-3','$319.93')}, five ${offer('sun-dania-5','$426.93')}, seven ${offer('sun-dania-7','$576.73')} and eight ${offer('sun-dania-8','$636.65')}. All start at 10 am. A captain adds $50/hour before tax. Earlier four-hour ${offer('sun-crew','captained quote $566.03')}. Daylight and travel time rule out assuming that every duration works.</p>
            </details>
            <details><summary>Dania round trip · $10 in bus passes for two</summary>
              <p>Dec 29 · <a href="https://www.broward.org/BCT/Schedules">Route 40</a> from <a href="#racks">#2498 at 6:59 or #1897 at 7:01 am</a> to Central B4 at 7:20. Take 1 from C1 at 7:40 to #0017 at 8:18. Go west along the south side of Dania Beach Blvd to City Hall #0583. Take 4 at 8:55 to #0588 at 9:04. Follow N Beach Rd toward 151, left at the far end of the lot before the park gate. Gate access and check-in duration unresolved.</p>
              <p>For a 2 pm finish take 4 toward Dania City Hall from #0588 at 2:36 to #1289 at 2:45. Head east, cross at the signals to the east side of US 1, north to NE 1st. Route 1 from #0110 at 3:14 to Central C1 at 3:47. Take 40 from A1 at 4:27 to #3054 at 4:49. For a 4 pm finish, use 4 at 4:36 to 4:46, 1 at 5:22 to 6 and 40 at 6:30 to 6:54. These are estimates without delays or boarding guarantees.</p>
            </details>
          </details>
          <details id="sun-river"><summary>New River · launch and fuel restrictions</summary>
            <p>A 22 ft inflatable priced at ${offer('sun-river-4','$511.83 for four hours')} on Dec 29 at 10 am. ${offer('coconuts-stop','Coconuts')} has limited first-come dockage. The selector excludes fuel although the home page includes it. Insurance extra. The listed meeting point is in RS-8 where boat rental is restricted. Exact licensed handoff unverified. <a href="report/?lane=riverboat&amp;date=2026-12-29#comparisons">Compare 3–6 hours</a>.</p>
            <p>${offer('coastal-24','Coastal Florida Rides')} names Coconuts and Fisheries. $450 for four hours before holiday changes, experienced operator or captain extra. Zoning varies across the advertised parcel. An address cannot establish which berth a vendor uses.</p>
          </details>
          <details><summary>Other boats · one with an explicit passport policy</summary>
          <p>${offer('mia-passport','MiaBoats')} accepts an experienced signing renter 21+ with a passport and qualifying boating proof. $587.43 with tax for four hours, $500 security and fuel extra. Miami only. No Fort Lauderdale travel or verified beach landing.</p>
          <p><b>South Florida Fun Rentals · Dec 29 at 10 am.</b> The <a href="https://www.greetwell.com/us/direct/private-self-drive-boat-rental-fort-lauderdale">Greetwell listing</a> allows a restaurant or sandbar stop subject to conditions. One boat up to seven, renter 21+, no captain. ${offer('sff-dine-3','Three hours $339')}, ${offer('sff-dine-4','four $429.40')} or ${offer('sff-dine-5','five $519.80')}. Fuel and pickup costs listed as included. <a href="report/?lane=dine&amp;date=2026-12-29#comparisons">Compare lengths</a>.</p>
          <p>No published meeting point, home pickup, approved ID, insurance or paired berth. A 25% deposit is nonrefundable. No refund within 72 hours. Weather may mean rescheduling. Do not rely on this for door-to-door travel.</p>
          <p>${offer('boatyard-dining','Boatyard')} requires a slip reservation and deposit. ${offer('pelican-dock-a','Pelican Landing')} requires advance contact and uses first come, first served. Neither restaurant confirmed this boat. Another ${offer('sundeck-dine','Sea Ray listing')} requires prior experience and insurance.</p>
          </details>
        </details>
        <details id="jetcar"><summary>Self-drive jet car · no car license required</summary>
          <p><b>Dec 29 · 11:30 am–12:30 pm.</b> Exotic Watersport at <a href="https://www.exoticwatersport.com/location/">900 N Ocean Dr, Hollywood</a>, about 5.8 mi south by air. The selector showed ${offer('exotic-pair','two adults $295')} or ${offer('exotic-four','four $375')} in one craft. Fuel, flotation and instruction included. Refundable deposit amount unknown. Terms allow tax. <a href="report/?lane=jetcar&amp;date=2026-12-29#comparisons">Compare both sizes</a></p>
          <p><b>Where can it go?</b> Self-drive past homes and marinas on the Hollywood Intracoastal within briefing limits. <a href="https://www.exoticwatersport.com/faq/">Everyone stays aboard</a> and returns to the dock. No restaurant, beach or swim stop. No verified trip to the house.</p>
          <p>Arrive by 11:10. <a href="https://www.exoticwatersport.com/">Driver 18+ without a road license</a>, government photo ID for every rider and <a href="#water-id">boating requirements</a> for every driver. Exact foreign ID and weight limits open. Waivers required. No infant plan. Full refund at least 24 hours out, half inside, none for a missed ride. Weather cancellation can mean rescheduling or credit.</p>
          <details><summary>Bus connections · long trip for one hour</summary>
            <p><b>About seven hours away for one on the water.</b> Scheduled times only. $5 day pass each. From #2498 at 8:04 take 40 to Central B4 at 8:26. Take 1 from C1 at 9:02 to #0017 at 9:37. Go west on the south side of Dania Beach Blvd to #0583. Take 4 at 10:05 to #0597 at Johnson St by 10:22. Follow the west sidewalk south toward the dock. Exact gate and boarding access unverified.</p>
            <p>Return north to Johnson St. Cross at the light to 4 at #0566 at 1:04 pm. Alight at #1289 at 1:24. Go east on Dania Beach Blvd, use the signals to reach the east side of US 1 and head north to NE 1st. Avoid #2951 for wheelchair boarding. Take 1 at #0110 at 1:56 to Central C1 at 2:29. Take 40 at A1 at 2:48 to Mayan #3054 at 3:15. Use the island crossings to the house side.</p>
          </details>
        </details>
        <details id="other-water"><summary>Other rentals · mini-boats, water bikes and kayaks</summary>
          <details><summary>Mini powerboat · Dec 29, 11:30 am</summary>
          <p><b>11:30 am–12:30 pm.</b> <a href="https://reservations.waverez.com/lasolaspaddleboards/details/5699">Las Olas Boat &amp; Paddle</a> starts at 934 NE 20th Ave. Self-guided with a map and briefing. The <a href="https://www.lasolasboatco.com/faqs">operator</a> names the Las Olas canals and New River across one to three hours. No promised one-hour circuit. <b>No stops, no passage under the 17th Street bridge, no ocean or Port Everglades.</b> ${offer('las-olas-mini','One boat $112.29')} or ${offer('las-olas-two','two $224.57')} incl. displayed fees, before extras. Up to two people and under 325 lb total per boat.</p>
          <p>Arrive by 11:15. Adult captain, booking card, matching ID and applicable boating credentials. Passport and final coverage unconfirmed. The protection prompt conflicts with the 24-hour refund policy. <a href="report/?lane=powerboat&amp;date=2026-12-29#comparisons">Compare powerboats</a></p>
          <p><b>Dec 29 bus plan for two · $10 with day passes.</b> Take 40 from #3055 at 10:01 am to #3896 at 10:09. Take 36 west from there at 10:31 to #1822 at 10:37. Use the marked crossings at NE 20th and Sunrise to reach the east sidewalk of NE 20th. Head south to 934 from Sunrise. <a href="https://www.fortlauderdale.gov/Residents/City-News/Sanitary-Sewer-Force-Main-Rehabilitation-and-Replacement-Project">NE 9th Place is closed at NE 20th</a> south of the shop. Don’t approach through the work zone.</p>
          <p>After returning the boat, head north to Sunrise. Cross west over NE 20th, stay on the south side of Sunrise and follow it west to #1818. Take 36 east at 12:58 pm to #1819 at 1:05, then 40 at 1:25 to #2498 at 1:37. Backup from #1818 at 1:28, then #1819 at 1:52, arriving 2:04. Allow for bridge delays.</p>
          </details>
          <details><summary>Water bikes · Dec 30, 11 am</summary>
          <p> George English Park, 1101 Bayview Dr. <a href="https://fareharbor.com/embeds/book/bluemoonkayak/items/638864/availability/1768074801/book/?flow=1411185&amp;full-items=yes">Blue Moon</a> showed ${offer('blue-pedal-pair','two for $133.34')} or ${offer('blue-pedal-four','four for $266.68')} for one hour, ${offer('blue-pedal-long','two for $178.54')} for 90 min. Includes vests, briefing and fees. Age 10+, 5′–6′7″, 250 lb max. The form repeats 11 am as the end time. The Dec 26 forecast calls for chop in exposed areas Wednesday. Avoid rough water. Duration, ID and riding boundary need confirmation. No refund inside 24 hours.</p>
          <p>Arrive by 10:45. Take 40 at #3055 at 9:17 am to #3896 at 9:27. At the same stop take 36 at 9:35 to #1737 at 9:39. Cross Sunrise at the signal for the return on 40 from #1634 at 12:46 pm to #2498 at 1 pm, or 1:23 to 1:37. Two day passes add $10. Allow for bridge delays. <a href="report/?lane=waterbikes&amp;date=2026-12-30#comparisons">Compare water bikes</a></p>
          </details>
          <details><summary>Birch lagoon · Dec 30, 11 am–noon</summary>
          <p> No connection to Intracoastal traffic. <a href="https://fareharbor.com/embeds/book/thegrove_hughtaylorbirch/items/515856/availability/2142719359/book/?flow=1717034&amp;full-items=yes">The Grove</a> priced ${offer('birch-kayak','one tandem kayak at $39.55')} up to 450 lb or ${offer('birch-solo','two singles at $67.80')} up to 275 lb each. $51.55 or $79.80 including admission and bus for two. Government photo ID held, credit card and safety video. Canoe unavailable.</p>
          <p>Take 40 from #3055 at 10:01 am to #3896 at 10:09. West about 110 m to the main gate. Follow the <a href="https://birchstatepark.org/wp-content/uploads/2026/08/FOBSP_BirchVisitors-Map-2026.webp">park map</a> to rentals at #6. Return to the gate, use the Birch crossing and take #1819 at 12:49 pm to #2498 at 1 pm. <a href="report/?lane=lagoon&amp;date=2026-12-30#comparisons">Compare paddling</a></p>
        </details>
        </details>
        <details><summary>Monday prices and passenger options</summary>
          <p>Dec 28 had rougher seas in the forecast. No ride is guaranteed. Combining two adults on a ski depends on weight limits and ID terms. No confirmed driver swaps.</p>
          <ul><li><b>GalleryONE · 11 am · 1 hour</b> · <a href="https://fareharbor.com/embeds/book/jetskifl/items/318903/availability/2135257580/book/?flow=597819&amp;full-items=yes">Two skis $322.50 ↗</a>, ${offer('jetskifl-double-pair','two doubles $345.10')} or ${offer('jetskifl-four','four solo $645')}. Add $300 security per ski. ${offer('jetskifl-pair','Price details')}.</li>
          <li><b>Ocean Sky · 10 am · 1 hour unless noted</b> · ${offer('doctor-ocean','Two skis $282.50')}, ${offer('doctor-ocean-four','four $565')}, or ${offer('doctor-ocean-half','two for 30 min $201.14')}, plus security.</li>
          <li><b>Blue Moon · 10 am · 2 hours</b> · ${offer('blue-moon-ocean','Two solo $537.88')} or ${offer('blue-moon-ocean-four','two doubles $571.78')} with insurance before tips.</li></ul>
        </details>
        </div></details>
        <details class="rental-set"><summary>Deposits, extra costs and travel to the launch</summary><div>
        <details><summary>Estimated totals with bus fares and two boating exams</summary>
          <p><b>Weekday examples · Dec 29 · two solo skis.</b> Includes $10 for two bus passes. Budget $10 each for the GalleryONE test or $3 each for the other two examples if the operator accepts the exam-only option. Subtract the corresponding exam cost for anyone already qualified. Excludes tips or unlisted charges.</p>
          <ul><li><b>GalleryONE · 2 skis · 1 hour · $352.50</b> plus $600 refundable security. Allow $952.50 including security.</li><li><b>Ocean Sky · 2 skis · 1 hour · $298.50</b> plus security. Allow $598.50 if $300 per booking or $898.50 if per ski. The FAQ doesn’t specify which.</li><li><b>Blue Moon · 2 skis · $553.88</b> for two hours with insurance. No extra security included in this calculation.</li></ul>
          <p><a href="report/?lane=jetski&amp;date=2026-12-29#comparisons">Check the three rental offers</a> · <a href="report/?lane=jetgroup&amp;date=2026-12-29#comparisons">Four riders</a></p>
        </details>
        <details><summary>GalleryONE and Blue Moon · round trip by bus</summary>
          <p><b>Dec 28 or 29 · ${offer('ski-bus-36','two day passes cost $10')}.</b> The <a href="https://www.broward.org/BCT">Route 40 construction detour</a> changes the Galleria loop. These <a href="https://www.broward.org/BCT/Schedules">scheduled connections</a> transfer before the bridge. Leave extra time for crossings, bridge openings and check-in.</p>
          <p><b>GalleryONE, 11 am.</b> Use the Parkway signal to reach stop #3055 on the ocean side, just south of the intersection. Take 40 at 9:17 to Sunrise #3896 at 9:27. Take 36 west from the same stop at 9:35 to NE 26th #1820 at 9:37. Use the signal to reach the hotel side. Head east on the sidewalk to the ${street('RFjzYpyWyHE2xyKD_733ag',112,-8,81,'hotel drive before the bridge')}, then through the lobby to the rear dock. Watch turning vehicles and follow construction signs. The next westbound 36 is scheduled at 10:03.</p>
          <p><b>Blue Moon, 10 am.</b> Same stops to transfer, earlier buses. Take 40 at 8:45 to #3896 at 8:55. Take 36 west at 9:04 to Bayview #1737 at 9:08. Use the south boat ramp lot at George English Park, 1101 Bayview Dr. Complete all paperwork ahead of arrival.</p>
          <p><b>If the 36 is missed</b>, the <a href="https://d4fdot.com/wp-content/uploads/2026/01/12-18-26-Broward-County-Traffic-Report_HighlightedFullClosures.pdf#page=13">Sunrise bridge work</a> closes the south sidewalk. From #3896, use only the signed north path west if open. NE 26th is at least 0.44 mi away, Bayview at least 0.67 mi. Allow extra time for crossings and bridge lifts. Do not enter the roadway.</p>
          <p><b>Direct return from both.</b> Take 40 from Bayview #1634 at 12:46 pm or NE 26th #1635 at 12:47 to Parkway #2498 by 1 pm. Check for the detour at boarding. <b>Backup</b> · Take 36 east from Bayview #1634 at 1:01 pm or NE 26th #1635 at 1:02. Transfer at Birch Rd #1819 at 1:05 to 40 at 1:25. Get off at Harbor Beach Parkway #2498 around 1:37 and cross Parkway toward home. These times are scheduled, with no reserved space or guaranteed connection.</p>
          <p><b>Wed Dec 30 solo at 12:20 pm.</b> Take 40 at 10:01 am from #3055 to #3896 at 10:09. Take 36 west at 10:31 to #1820 at 10:34. For a 1:20 finish, return on 40 from #1635 at 1:50 pm to #2498 at 2:04, or 2:21 to 2:35.</p>
        </details>
        <details><summary>Ocean Sky · round trip by bus</summary>
          <p><b>Dec 28 or 29 · ${offer('ski-bus-11','two day passes $10')}.</b> Take 40 from #3055 at 8:20 am to Las Olas #3616 at 8:24. Transfer there to 11 at 8:56 and get off at NE 41st #0937 at 9:11. <b>For 9:30 am,</b> take 40 at 7:49 and 11 at 8:16, arriving 8:31.</p>
          <p>Head north to NE 41st, east toward <a href="https://www.google.com/maps/@?api=1&amp;map_action=pano&amp;viewpoint=26.179115,-80.09824&amp;heading=72&amp;pitch=-8&amp;fov=110">Galt Ocean Drive</a>, then south on the hotel side to <a href="https://www.google.com/maps/@?api=1&amp;map_action=pano&amp;viewpoint=26.17842,-80.09819&amp;heading=82&amp;pitch=-5&amp;fov=100">Ocean Sky</a>. Watch for turns and use the crossings. On return cross A1A at the NE 41st signal. Take 11 from #3745 at 11:54 to Banyan #3507 at 12:14, then 40 at 12:24 to #2498 at 12:29. Missed that transfer? The 12:55 arrives at 1 pm. Later trip from #3745 at 12:37 to #3507 at 12:57, then 40 at 1:32 to #2498 at 1:37. Scheduled times only.</p>
        </details>
        </div></details>
        <details id="water-id"><summary>Who can drive and what to bring</summary>
          <p><b>GalleryONE</b> lists photo ID. Foreign passports accepted for the weekend inquiry with required boating credentials. <a href="#pick-jet">Sunday logistics</a>. <a href="#jetcar">Jet car without a car license →</a></p>
          <p>At <a href="https://doctorjetskirentals.com/faq/">Ocean Sky</a> the reservation, original credit card and photo ID need matching names. Each driver born Jan 1, 1988 or later can bring a passport and temporary certificate. Drivers born earlier need a road license under the posted policy.</p>
          <p><b>Explicit driver passport language, unknown launch.</b> <a href="https://p.localbird.com/experience/fort-lauderdale-jet-ski-rentals">Localbird</a> accepts passports from drivers. Its Dec 29, 11 am selector estimated ${offer('localbird-pair','$340 for two')} or ${offer('localbird-four','$680 for four')} solo riders, 1 hour before taxes. It names Fort Lauderdale and Pompano but withholds the exact location until booking. It keeps the card during the ride. ${offer('jetski-riding','Another passport offer')} also hides its launch. <a href="report/?lane=waterid&amp;date=2026-12-29#comparisons">Compare ID terms</a></p>
          <p><b>Florida boating credentials are separate from a car license.</b> Operators born Jan 1, 1988 or later generally need <a href="https://www.flsenate.gov/Laws/Statutes/2026/327.395">qualifying proof and photo ID</a> for these engines. Each operator must qualify and receive the <a href="https://myfwc.com/boating/regulations/liveries/">rental briefing</a> and <a href="https://myfwc.com/media/qntixpht/attestation-motorized.pdf#page=2">on-water check ride</a>. No swapping operators without individual clearance. Rental ID rules can be stricter.</p>
          <p>${offer('fwc-temporary','Aceboater')} · <a href="https://allsafety.courses/en-us/products/usfl2024rental2">$3 exam only</a> per attempt, separate email per rider. <a href="https://myfwc.com/boating/safety-education/temporary-certificate/">FWC</a> requires 19 of 25 correct. Temporary certificate valid 90 days. <a href="https://aceboater.com/en-us/florida-boat-rental">Aceboater</a> accepts visitors without a road license. Study and retries cost $11.95 together. <a href="https://www.boat-ed.com/floridarental/">Boat Ed</a> also lists an $8 exam.</p>
          <details><summary>Visitor registration and proof to carry</summary>
            <p>${offer('take-boat-test','Take My Boat Test')} · $14.53 each with study and retries, about 30 minutes. Its <a href="https://takemyboattest.com/course/florida-temporary-boaters-certificate-license">registration</a> includes international country choices. No foreign billing test. Two people plus day passes and the Dec 29 Ocean Sky ride would total $321.56 before security.</p>
            <p>Each operator takes the test personally. Keep the issued certificate available offline or printed and carry original photo ID. If issuance is pending, <a href="https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-68D-36-108">Florida provides seven days from passing</a> with the required emailed or printed proof plus photo ID. A rental business can still require the actual certificate.</p>
          </details>
          <p>For first-time operators, prefer instruction. ${offer('boatus-course','BoatUS')} offers a free full course with an exam. For the first 90 days, qualifying proof needs first and last name, birth date and exam pass date, plus photo ID. A test doesn’t replace supervised practice. Jet Ski FL counts unfinished testing against riding time.</p>
          <p><a href="https://www.jetskifortlauderdalefl.com/">Jet Ski FL</a> lists 18+ to rent, photo ID for every adult and every driver, original payment card, and one phone charged to 80% or more per group. Bring the passport used for the booking. Limit 290 lb solo or 350 lb combined. <a href="https://bluemoonoutdooradventures.com/jet-ski-tours/">Blue Moon</a> requires adult drivers and a briefing. The operator advertises 490 lb combined. The original concession proposal says 400 lb. Do not rely on the higher figure without the assigned ski’s limit. <a href="https://www.flsenate.gov/Laws/Statutes/2026/327.39">PWC rules</a> include wearing approved noninflatable flotation and using the fitted cutoff lanyard.</p>
          <p><b>Security is not a liability limit.</b> <a href="https://www.flsenate.gov/Laws/Statutes/2026/327.54">Florida rental law</a> requires an annual livery permit and insurance. The business must cover the renter or offer coverage for purchase, with signed acknowledgment if declined. No individual permit or renter policy was independently verified here. Don’t rely on a calendar slot after sunset. Stay in daylight.</p>
          <p><b>Hotel access.</b> <a href="https://www.viator.com/tours/Fort-Lauderdale/1-Hour-Jet-Ski-Rental/d660-86313P1">GalleryONE directions</a> lead to the dock through the hotel. Separate <a href="https://www.resortpass.com/experiences/day-pass-3220529">GalleryONE</a> and <a href="https://www.resortpass.com/experiences/day-pass-3230955">Ocean Sky</a> pool passes charge extra for watersports. Neither pass establishes ski access. No separate pass requirement identified in the ski offers.</p>
        </details>
        <details><summary>Weather, booking checks and cancellations</summary>
        <p><b>Sunday afternoon for the weekend. Tuesday morning, Dec 29, is a weekday alternative.</b> The <a href="https://marine.weather.gov/MapClick.php?zoneid=AMZ651">NWS forecast</a> issued Dec 26 at 2:36 am put Monday seas at 4–6 ft, occasionally 8 ft, and Tuesday at 2–4 ft, occasionally 5 ft. Intracoastal chop was forecast to ease from moderate to light. These are regional estimates. Skip rough water. Conditions at the launch and operator approval still control.</p>
        <p class="notice"><b>Return to the starting dock or beach.</b> Both Dec 29 one-hour prices for two skis were rechecked at 6:26–6:27 am on Dec 26. No slots held. All four nearby Marriott booking forms showed no availability. No verified ski pickup at home, restaurant stop or one-way trip. No infant jet-ski plan. <a href="#docks">Docks</a> · <a href="#long-skis">Longer rentals</a> · <a href="#dine">Boat with stops</a></p>
          <p><b>Doctor Jetski</b> lists a 50% late cancellation fee in the FAQ and 100% on the form. Assume the full amount is at risk inside 24 hours unless rescheduled. The FAQ offers refund or rescheduling if the operator closes for weather.</p>
          <p><b>Jet Ski FL</b> lists refund or credit with 24 hours’ notice and for weather cancellations by the operator. Inside 24 hours, no refund. The same checkout lists both $75 and $100 for a change. Budget for the higher figure until resolved.</p>
          <p><b>Blue Moon</b> lists no refund inside 24 hours, one rebooking at no added cost and forfeiture for a second miss or late cancellation inside 48 hours. Its site says insurance is paid on arrival. The prices here include it once by selecting the mandatory boxes at checkout.</p>
        </details>
        <details class="rental-set"><summary>Speed limits and closer launch sites</summary><div>
        <details id="wake"><summary>How fast can we ride from GalleryONE?</summary>
          <p><b>No guaranteed fast section.</b> The ski’s top speed does not determine where it can go. The operator’s riding area may be smaller. These are local rules in order from north to south, not an itinerary.</p>
          <dl class="water-zones">
            <dt>Oakland Park bridge</dt><dd>Idle · no wake</dd>
            <dt>Between Oakland Park and Sunrise</dt><dd>Slow · minimum wake year-round since <a href="https://flrules.org/gateway/RuleNo.asp?ID=68D-24.008&amp;title=BOATING+RESTRICTED+AREAS">Feb 3, 2026</a>. This affects guided rides heading north, too.</dd>
            <dt>Sunrise bridge by GalleryONE</dt><dd>Idle · no wake</dd>
            <dt>South toward Las Olas</dt><dd>Conditional · see below</dd>
            <dt>Las Olas bridge</dt><dd>Idle · no wake</dd>
            <dt>Stranahan River between bridge zones</dt><dd>Slow · minimum wake</dd>
            <dt>17th Street bridge</dt><dd>Idle · no wake</dd>
          </dl>
          <p>Between the Sunrise and Las Olas idle zones, slow-speed rules apply on weekends and state holidays, including Sun Dec 27 and Fri Jan 1. <a href="https://gis.myfwc.com/hosting/rest/services/Open_Data/State_Boating_Safety_Zones_Florida/MapServer/10">FWC safety zones</a> overlap manatee protections. Weekdays can allow up to 25 mph away from the 50-foot shoreline buffer where stricter limits don’t apply. No fast section is guaranteed. Bridges, posted zones and the operator’s boundaries still control.</p>
          <p><a href="https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-68C-22-010">Broward zones</a> · <a href="https://myfwc.com/media/7288/browardmpz-bramaps.pdf#page=5">FWC map p. 5</a> · <a href="https://content.govdelivery.com/accounts/FLFFWCC/bulletins/3fb4a75">North of Sunrise</a> · <a href="https://www.flsenate.gov/Laws/Statutes/2026/110.117">Holidays</a></p>
        </details>
        <details id="charter-skis"><summary>Why the closest addresses don’t qualify</summary>
          <p>${offer('bouyah-marriott','Marriott Harbor Beach')} lists guest kayaks and paddleboards. Both older product links return 404. <a href="https://www.bouyahwatersports.com/locations?activity=jet-ski">BouYah’s ski filter</a> shows only Miami Beach. The old ${offer('aloha-marriott','Aloha listing')} leads to a missing booking page. Both 30- and 60-minute rentals and the one- and two-hour tours showed no availability. ${offer('all-access-address','801 Seabreeze')} is a mailing address. ${offer('prime-water-address','Prime')} lists a different location. ${offer('aqua-toys','Aqua Flight')} advertises yacht delivery. No confirmed commercial ski handoff at Cox’s Landing, a <a href="https://www.fortlauderdale.gov/Government/Departments/Fire-Rescue/Emergency-Response/Ocean-Rescue/Beach-Rules-and-Regulations">public beach</a> or the house. ${offer('jetskifl-delivery','Delivery')} requires an approved dock. ${offer('shark-delivery','Shark')} marked its skis unavailable.</p>
          <p><b>Nearby boat boarding with a ski is possible on paper.</b> At Bahia Mar, ${offer('galeon-bahia','a 64′ Galeon')} plus a one-hour ski models to $5,745. At Pier Sixty-Six, ${offer('ferretti-pier','an 88′ Ferretti')} lists one ski for $6,584. Both are four-hour crewed charters. ${offer('monterey-extra','A three-hour Monterey')} farther away at Esplanade models to $1,090 with one ski. Add deposits and possible holiday increases of 20% or more. No verified ski launch at the berth, inventory, operator ID clearance or infant arrangements.</p>
          <p>${offer('astondoa-bahia','Bahia Mar’s Astondoa')} lists a ski as equipment at $5,000 for four hours. At Loggerhead in Hollywood, ${offer('prestige-hollywood','75 Prestige')} lists one with the $4,945 package plus $750 security. A ${offer('azimut-four','57 Azimut')} advertises up to four skis for an extra charge. <a href="report/?lane=charterskis#comparisons">Compare these boats</a></p>
        </details>
        </div></details>
        <p class="proof"><a href="vendors/?mode=standard-jetski">Compare all jet skis</a> · <a href="vendors/?mode=dock">Dock checks</a> · <a href="#top">Back to top ↑</a></p>
      </div>
    </details>
    <details id="docks">
      <summary>Nearby docks and storage</summary>
      <div class="inside">
        <p><b>No matched rental and dock near the house.</b> A working plan needs a supplier, an authorized handoff, permission to leave and return independently, and pickup or secure storage. The house has no verified berth. <a href="#launch-map">Map of nearby sites</a>. <a href="https://www.parks.fortlauderdale.gov/beach/beaches">Beach Park’s ramp</a> is for nonmotorized use.</p>
        <div class="choice-list">
          <div><h3>Visit by water</h3><p>${offer('marina-village-pwc','Marina Village')} at 849 Seabreeze lists <b>$15 per jet ski for two hours</b>. About 0.8 mi from home. This only helps with a craft allowed to visit. No confirmed rental pickup, commercial drop, overnight use or permission to stop on a timed ride.</p></div>
          <div><h3>Pier Sixty-Six</h3><p>${offer('pelican-dock-a','Pelican Landing · Dock A')} lists A110–A116 at <b>$20 for two hours</b> or $20 minimum fuel, with prior marina contact. For boats. The <a href="https://www.piersixtysixmarina.com/faqs">marina’s range starts at 40 ft</a>. No jet ski exception, launch or handoff verified.</p></div>
          <div><h3>Delivery</h3><p>${offer('jetskifl-delivery','Jet Ski FL')} advertises an instructor and round-trip delivery to a waterfront property at <b>$250 per ski</b>. Two cost $500 before rental. No approved site or permission to keep them between rides. ${offer('cox-ramp','Cox’s Landing')} is a public ramp ~0.8 mi by air, ~2.1 by road. <a href="https://webdocs.fortlauderdale.gov/WebLink/edoc/10450744/UDP-T22010_BACKUP.pdf?dbid=0&amp;repo=COFTL#page=12">City enforcement guidance</a> distinguishes launching from running a rental business there.</p></div>
          <div><h3>Closest dual lift</h3><p>${offer('dockskipper','Lucille Drive')} · roughly 0.51 mi by air or 0.76 mi on mapped streets. The request form accepted Dec 27–Jan 1 and a 12 ft boat. The pin is in RS-4.4. <a href="https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/13463/559847/pdf#page=3">City §8-91(g)</a> prohibits dock rentals in RS-4.4 and RS-8. Excluded from the paid plan even though a tariff appears online. Gated access and lift fit are separate barriers.</p></div>
        </div>
        <details><summary>Other berths, insurance and repeated use</summary>
          <p>${offer('seabreeze-key','Seabreeze Key')}, ${offer('mercedes-slip','Mercedes Drive')} and ${offer('isla-slip','Isla Bahia')} have the same zoning problem at the published positions. ${offer('lago-key','Lago Key')} maps to RML-25, but guest instructions don’t grant outsiders access. Approximate pins can’t establish the legal status of a specific berth.</p>
          <p>${offer('dockshare','Shady Banks')} advertises a $300 week for two skis. Earliest tested stay runs Dec 27–Jan 3, past checkout. ${offer('piershare-lift','Another floating dock')} needs insurance and limits boarding. Neither verifies a commercial exchange, unrestricted gate access or storage of rentals.</p>
          <p>Dec 26–Jan 2 calculators for a 12 ft boat returned ${offer('dockwa-seventeenth','$1,617.84 at 17th Street')}, ${offer('dockwa-bahia-mar','$1,674.12 at Bahia Mar')} and ${offer('dockwa-las-olas','$3,159.66 at Las Olas')}. These are examples for one boat. None confirms personal watercraft, a lift, available space, insurance, fuel, guest keys or supplier permission.</p>
          <p><b>Dania ramps.</b> ${offer('dania-towne','Harbour Towne')} lists $20 for a launch and parking with a trailer. ${offer('dania-mizell','Mizell State Park')} lists $9 plus entry with restrictions on commercial rentals. No paired supplier at either.</p>
          <p><a href="report/?lane=mobile&amp;to=marina_village&amp;mode=walk#comparisons">Mobile vendors</a> · <a href="report/?lane=slips&amp;to=marina_village&amp;mode=walk#comparisons">Marina comparison</a> · <a href="vendors/?mode=dock">All dock checks</a></p>
        </details>
        <details><summary>Could a ski reach a restaurant or the ocean?</summary>
          <p>None of the tested timed rentals expressly authorizes a stop at a restaurant, the house or a public beach. Ocean Sky uses its own Atlantic zone. Blue Moon may travel through Port Everglades with a guide. GalleryONE stays inland.</p>
          <p>Even an independently authorized craft faces <a href="https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-68D-24-008">idle and no-wake zones</a> near the 17th Street and Las Olas bridges with slow speed between, plus <a href="https://www.law.cornell.edu/cfr/text/33/165.760">port security restrictions</a>. Don’t count on quick hops. Follow posted limits, restricted areas and instructions.</p>
        </details>
        <p class="proof"><a href="#water">Rentals with dates</a> · <a href="#top">Back to top ↑</a></p>
      </div>
    </details>
    <details id="family">
      <summary>Group trips, mobility and the baby</summary>
      <div class="inside">
        <p><b>For nine adults and one infant.</b> These group options need a driver, crew or mobility support. They don’t solve independent riding.</p>
        <details><summary>All ten on one boat · eligibility and costs</summary>
          <p><b>Keep the infant ashore for recreational boat outings.</b> The <a href="https://www.dco.uscg.mil/CG-ENG-4/PFDSel/">Coast Guard advises against taking infants aboard</a>. Ticket counts and advertised child vests don’t establish safety for this child. These are cost checks only.</p>
          <p><b>Wed Dec 30 · 2:30–4 pm.</b> <a href="https://fareharbor.com/embeds/book/junglequeen/items/400928/availability/1782609257/book/?flow=796592&amp;full-items=yes">Jungle Queen scenic cruise ↗</a> · arrive by 1:45 at Marina Village Dock A, 951 Seabreeze. ${offer('jungle-ten','Nine adults plus one free infant')} priced at <b>$320.31</b> including fees, or $365.38 with preselected protection. Shared boat. No outside food. Infant flotation fit and day-of boarding assignment unverified.</p>
          <p><b>Tue Dec 29 · 10 am.</b> <a href="https://fareharbor.com/embeds/book/baymingo/items/331964/availability/1832132333/book/?flow=463760&amp;full-items=yes">Baymingo private Four Winns ↗</a> · ${offer('bay-one','one hour $311.87')} or ${offer('baymingo-four','two hours $590.47')}. Includes separate captain pay of $50 or $90, before tip. The published express price differs. Standard full refund cutoff passed. No discount applied.</p>
          <p>Calendar and <a href="https://baymingoboatrental.com/baymingo-boat-rental-and-tour-in-fort-lauderdale/">location page</a> give 1520 SE 15th St, but older copy names Anglers Ave. No <a href="https://www.fortlauderdale.gov/Government/Departments/Transportation-and-Mobility/Transportation-Division/Transportation-Planning/SE-15th-Street-Sidewalk-Feasibility">dependable stroller path</a> east of Cordova. ${offer('bay-express','Jan 1 at 10 am · $271.14')} is a different one-hour listing at 4491 Anglers Ave. Pickup conflict and travel costs could erase the savings. <a href="report/?lane=privatewater&amp;profile=group&amp;date=2026-12-29#comparisons">Compare daytime rentals</a></p>
          <p><b>Tue Dec 29 · 4:30–6:30 pm.</b> <a href="https://fareharbor.com/embeds/book/baymingo/items/415021/availability/-77113396/book/?full-items=yes">Baymingo holiday lights ↗</a> · 12 seats, babies counted. ${offer('bay-evening','Four Winns')} $523.75 plus $90 captain = $613.75. ${offer('bay-cabin','Axopar with cabin')} $756.53 plus $120 = $876.53. Before tip. Separate captain, departure point and infant life jacket fit need confirmation. Standard weather remedy is rescheduling. 50% refund 2–5 days ahead, none inside two.</p>
          <p>${offer('eco-holiday','Eco Boats')} caps at six including infants. Two boats from $598 for 90 minutes, late evening, no simultaneous pair verified. <a href="report/?lane=familywater&amp;to=marina_village&amp;profile=group&amp;date=2026-12-30#comparisons">Compare group water trips</a></p>
        </details>
        <details><summary>One road vehicle and a rear-facing seat</summary>
          <p>${offer('art-family','ART Executive Services')} lists rear-facing seats for young toddlers, $20 per transfer by advance request, and vans up to 14. Two transfers add $40 to the quoted fare. Gratuity adds 20% of the fare. No confirmed seat fit, vehicle or trip price.</p>
          <p>${offer('miami-limo-local','Miami Limo')} · up to 14 people. Two hours $370 or four hours $720 with one $20 seat, before tips and holiday changes. <b>The advertised rear-facing seat is for under one year.</b> That leaves a seat gap for this trip.</p>
          <p>${offer('kidmoto-twelve','Kidmoto Sprinter')} advertises 12 passengers, ten bags and rear-facing options for 5–15 or 15–40 lb. Seat fit, stroller room, round-trip rate and availability unresolved. ${offer('latitude-sprinter-four','Host Sprinter')} lists $1,045 base for four continuous hours. No confirmed child seat. <a href="report/?lane=continuous&amp;profile=group#comparisons">Compare group transport</a></p>
          <p>Two six-seat carts would require two licensed drivers and still lack a verified infant setup. ${offer('latitude-cart-day','Latitude Key')} advertises A1A and $195 for one day plus $250 security. Payment nonrefundable. No all-road clearance. <a href="vendors/?mode=group-van">Self-drive vans and insurance</a></p>
        </details>
        <details><summary>Accessible sand and paved routes</summary>
          <p>Beach Park South has accessible facilities. The city’s ${offer('beach-chair','beach wheelchair service')} is farther north at Sebastian Street by A1A, Ocean Rescue, 10 am–4:30 pm by reservation. ${offer('birch-chair','Birch ranger station')} is a separate lead. No confirmed chair, transfer help or continuous step-free connection from home.</p>
          <p><a href="#pick-mobility">MobiMed · two booked, fit and handoffs</a></p>
          <p>${offer('scootaround-short','Two mobility scooters')} from $228 for 1–3 days at published rates. Use on permitted dry paved surfaces only. No child passengers. A ${offer('mobimed-beach','dedicated sand chair')} starts at $217.35 for three days. Home handoff and equipment fit remain open. <a href="report/?profile=mobility&amp;to=beach_park#bus">Review accessible approach</a></p>
        </details>
        <details><summary>New Year’s Eve · no midnight bus home</summary>
          <p><b>Dec 31, last scheduled Route 40.</b> Las Olas #3508 at 10:30 pm, Marina Village #3510 at 10:31, Beach Park #1894 and Holiday #3056 at 10:32, Pier #1891 at 10:56. Plan an earlier return. Don’t cycle home after a party.</p>
          <p>On <a href="https://webapps.broward.org/NewsRelease/View.aspx?intMessageID=16082">Jan 1, Sunday service</a> puts those beach stops’ final returns around 7:37–7:40 pm and Pier at 8:19 pm. <a href="https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown">Downtown Countdown</a> affects some streets west of Andrews from Dec 30.</p>
        </details>
        <details><summary>Which backups reach the house?</summary>
          <p>${offer('circuit','Circuit’s service boundary')} excludes home, both Parkway stops, Pier Sixty-Six and Harbor Shops. Holiday Drive, Beach Park, Bahia Mar and Las Olas are inside. No dispatch guarantee. <a href="https://watertaxi.com/route-map/">Water Taxi F5 to F8</a> connects Pier Sixty-Six and GalleryONE, but access to the starting dock is unresolved. Avoid relying on it for a timed rental. The free ${offer('laudergo-beach','Beach Link tracker')} shows its nearest stops at Bahia Mar. The paid ${offer('route-40','BCT 40')} has Parkway stops. <a href="report/?to=publix#bus">See the timetable</a></p>
        </details>
        <p class="proof"><a href="#top">Back to top ↑</a></p>
      </div>
    </details>
  </div>
`
