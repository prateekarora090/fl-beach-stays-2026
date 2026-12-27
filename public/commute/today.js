// The action list is dated. Keep conclusions separate from private correspondence.
// Every primary price is verified against its registry entry in check-commute.mjs.
const cases = [
  {
    id:'mobility', label:'MobiMed · 2 booked', photo:'gear/portable.webp', alt:'Four-wheel mobility scooter example from MobiMed, actual model unverified',
    name:'Limited walking · no pedals', price:'$448 · 2 scooters · 4 nights', offer:'mobimed-booked',
    status:'Paid · Sun 11 am–noon ET',
    actions:[['Booking','vendors/?offer=mobimed-booked'],['Compare fit','#wheelchair-fit'],['Earlier CJ prices','#scooter-prices']],
    body:`<p><b>Four wheels, a seat and handlebars.</b> For adults with limited walking, including older adults. Each rider needs to get on and off safely, sit steadily and steer and stop. <a href="#wheelchair-fit">If unsure, compare a power chair.</a></p>
      <p class="dispatch-note"><b>Paid · Dec 27–31.</b> Sun 11 am–noon delivery, Thu 4–5 pm pickup ET. $199 each × 2 + $50 accidental damage protection for both = $448. Photo is an example.</p>
      <p><b>Check both on arrival.</b> Verify fit, controls, brakes, turning, charging and storage. Try on dry level pavement with help. Keep off sand. Reopen the search only if needed.</p>
      <details><summary>CJ · earlier estimates and models</summary>
      <p>Superseded by the direct MobiMed booking. CJ <a href="https://cjmobilityscooters.com/pages/faq">advertises trials</a>. <a href="https://cjmobilityscooters.com/policies/terms-of-service">No cancellation refund within 48 hours</a> of the start.</p>
      <div class="scooter-pair">
        <figure><img loading="lazy" src="gear/elite.jpg" alt="CJ’s compact four-wheel Go-Go Elite Traveller"><figcaption><a href="https://cjmobilityscooters.com/products/go-go-elite-traveller%C2%AE-4-wheel">Elite · tighter turns</a><br>300 lb limit · 44 in turn<br>Up to 6 mi</figcaption></figure>
        <figure><img loading="lazy" src="gear/pride.jpg" alt="CJ’s longer-range Go-Go Sport with four wheels"><figcaption><a href="https://cjmobilityscooters.com/products/pride-go-go-sport-4-wheel">Sport · longer outings</a><br>325 lb limit · 52 in turn<br>Up to 12 mi at 150 lb</figcaption></figure>
      </div>
      <div id="scooter-prices">
        <table class="mobility-price">
          <caption>Estimates · Fri Jan 1 pickup · Elite 8 am, Sport 10 am</caption>
          <thead><tr><th scope="col">Start times · ET</th><th scope="col">Elite</th><th scope="col">Sport</th></tr></thead>
          <tbody>
            <tr><th scope="row"><a href="report/?lane=singlemobility&amp;date=2026-12-26#comparisons">One Saturday</a><small>4 pm · 6 billed days</small></th><td><a href="vendors/?offer=cj-mobility">$186</a></td><td><a href="vendors/?offer=cj-sport-week">$208</a></td></tr>
            <tr><th scope="row"><a href="report/?lane=mobilepair&amp;date=2026-12-26#comparisons">Two Saturday</a><small>4 pm · 6 billed days each</small></th><td><a href="vendors/?offer=cj-elite-pair">$313</a></td><td><a href="vendors/?offer=cj-sport-pair">$357</a></td></tr>
            <tr><th scope="row"><a href="report/?lane=mobilesplit&amp;date=2026-12-26#comparisons">Two visits</a><small>Sat 4 pm + Sun 8 am<br>Billed days by unit</small></th><td><a href="vendors/?offer=cj-elite-split">$372</a><small>6 + 5 days</small></td><td><a href="vendors/?offer=cj-sport-split">$416</a><small>6 + 6 days</small></td></tr>
          </tbody>
        </table>
        <p><b>Earlier pickup choices.</b> Elite showed 8 am, Sport 10 am. Neither time was guaranteed. Includes $59 per visit before tax and extras.</p><details><summary>Why the same price for fewer days?</summary>The previous 7-day estimate ended Jan 1 at 8 pm, after departure. The new morning returns show the same base rates for these shorter rentals. Checked Dec 26.</details>
      </div>
      <p>CJ · 561-552-6639. Saturday evening and Sunday 8 am appeared as form choices only. A supervised fitting, delivery and earlier pickup were never confirmed.</p>
      <p>Elite $127 or Sport $149 per rental. Optional damage coverage added $23.95 each. Without it the renter bore damage or loss costs. Return charged. A missed visit could cost $50.</p>
      </details>
      <details id="wheelchair-fit"><summary>When to ask about a power wheelchair</summary>
        <figure><img loading="lazy" src="gear/go-chair.jpg" alt="Blue Pride Go Chair power wheelchair with a joystick beside the armrest"><figcaption><a href="vendors/?offer=cj-go-chair">$248 · 1 Pride Go Chair · 7 days</a> · Previous quote through Fri 8 pm, after departure. Reprice for early pickup. $149 plus $99 service. Dispatch unconfirmed.</figcaption></figure>
        <p>A joystick can help if handlebars are hard to use. If transfers, sitting support or controls are uncertain, get an individual assessment from a mobility professional before renting either device. <a href="https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33789">Scooter fit criteria</a></p>
      </details>
      <details><summary>Fit, beach limits &amp; backup vendors</summary><p><b>Check fit.</b> Try turning, braking, reversing and the threshold on dry, level pavement with another adult. Charge in a dry, ventilated space. Keep off sand and out of standing water. The beach route has no verified continuous step-free path.</p>
      <p><b>Backup · <a href="tel:+18884417575">Scootaround</a>.</b> One scooter costs <a href="vendors/?offer=scootaround-single-short">$114 for 1–3 days</a> or <a href="vendors/?offer=scootaround">$186 for 7 days</a> before delivery. CJ’s archived six-day estimate included a doorstep fee. Confirm four wheels at Scootaround.</p>
      <figure><img loading="lazy" src="gear/portable.webp" alt="MobiMed’s four-wheel portable scooter"><figcaption><a href="vendors/?offer=mobimed-portable">MobiMed</a> · direct confirmation superseded the blocked online calendar. <a href="https://wa.me/13214055445">WhatsApp</a></figcaption></figure>
      <a href="vendors/?offer=beach-chair">Beach wheelchair</a></details>`
  },
  {
    id:'jet',label:'Jet skis · GalleryONE',photo:'photos/jetski_ftl_1.jpg',alt:'Jet Ski FL rental fleet behind the GalleryONE hotel',cover:true,
    name:'Inland only · no stops', price:'$322.50 · 2 skis · 1 hour',offer:'jetskifl-sun',
    status:'Passports accepted · $600 hold',
    actions:[['Sunday checkout','https://fareharbor.com/embeds/book/jetskifl/items/318903/availability/-90368117/book/?flow=597819&amp;full-items=yes'],['Call dock','tel:+19543838724']],
    body:`<p><b>Sun Dec 27, 1:40–2:40 pm.</b> Closest timed pair we found. Jet Ski FL accepted passports with any required boating proof. Blue Moon costs $18.76 more for a guided hour with no hold, but ID terms conflict.</p>
      <p><span data-until="refund">Cancel at least 24 hours ahead for a refund. Cutoff Sat 1:40 pm ET.</span><span hidden data-after="refund">The Sat 1:40 pm ET voluntary refund cutoff has passed.</span> Operator weather cancellations get a refund or credit. <a href="vendors/?offer=jetskifl-sat">Sat 4:15 pm</a> conflicts with arrival and <a href="https://marine.weather.gov/MapClick.php?zoneid=AMZ651">rough exposed water</a>. Sunday depends on launch conditions.</p>
      <details><summary>Full cost, boating test &amp; what to bring</summary><p><b>Two solo riders.</b> Checkout checked Sat 12:28 pm ET. $250 + $17.50 tax + $40 fuel + $15 fees. The operator accepted foreign passports without road licenses for this inquiry. Ages 18+, max 290 lb each. Bring original payment card, IDs and a phone at 80%+. Wear flotation and attach the cutoff lanyard.</p>
      <p><b>Born Jan 1, 1988 or later?</b> Bring <a href="#water-id">accepted boating proof</a> or complete the operator’s $10 online test per person after booking, before arrival. With two tests and two $5 bus passes, budget <b>$352.50 total</b> plus $600 refundable security. Allow $952.50 including security.</p></details>
      <p><b><a href="https://www.google.com/maps/search/?api=1&amp;query=GalleryONE+2670+E+Sunrise+Blvd+Fort+Lauderdale">2670 E Sunrise Blvd</a></b> · through the hotel lobby to the rear dock. Closest timed rental found, 2.4 mi straight-line. Aim for 1:10 pm, allowing 30 minutes. Confirm arrival instructions and parking with <a href="https://www.jetskifl.com/">Jet Ski FL</a>.</p>
      <p><b>Ride past yachts and homes.</b> Intracoastal only, advertised 2.5-mile area. Follow the briefing and slow zones. Return here. No stops or ocean. <a href="#docks">Marina Village</a> is closer at 0.8 mi, but $15 per ski for two hours only buys visitor dockage.</p>
      <details><summary>Sunday transport and alternatives</summary>
        <p>Route 40 from #3055 at 12:11 pm to #3896 at 12:21. Change to westbound 36 at 12:43 for #1820 at 12:45. Cross at NE 26th and head east. Back on 40 from #1635 at 3:24 to #2498 at 3:37, or 4:05–4:21. Allow for access, bridge delays and the walk home. <a href="https://www.broward.org/BCT/Schedules">Schedules</a></p>
        <div class="scooter-pair"><figure><img loading="lazy" src="gear/blue.jpg" alt="Blue Moon tour example with three skis"><figcaption>Blue Moon · tour example</figcaption></figure>
        <figure><img loading="lazy" src="gear/ocean.jpg" alt="Doctor Jetski promotional photo of a yellow jet ski"><figcaption>Doctor Jetski · promotional photo</figcaption></figure></div>
        <p><a href="vendors/?offer=blue-moon-sun">Blue Moon</a> · two skis guided inland 1–2 pm for $341.26 before tip. $18.76 more, no security hold, conflicting ID rules. <a href="vendors/?offer=doctor-sun">Ocean Sky</a> · two skis at 11:30 am for $372.90 per hour or <a href="vendors/?offer=doctor-sun-half">$223.74 per half hour</a>. Farther away, exposed Atlantic, stricter ID.</p>
      </details>
      <a href="report/?lane=jetski&amp;date=2026-12-27#comparisons">Compare Sunday</a> · <a href="#launch-map">Launch map</a>`
  },
  {
    id:'pedal', label:'Pedal bikes · Carvelle',photo:'gear/beaumont.webp',alt:'Carvelle’s low-step blue Beaumont ST with rear rack',
    name:'Best for 4+ beach days', price:'$280 · 2 bikes · 1 week',offer:'carvelle-st-week',
    status:'Passport on form · stock unknown',
    actions:[['Call Carvelle','tel:+19544061568'],['Request bikes','https://www.carvellebikes.com/rentals']],
    body:`<p><b>Best for repeat beach trips.</b> Low-step frame, easier to push than an e-bike. $80 per pair per day. The weekly rate saves $40 vs four days. Bike Dude reported full for Saturday. Ignore its earlier carts for this request.</p>
      <p><b>Shop pickup · Saturday closing time 6 pm</b> · <a href="https://www.google.com/maps/search/?api=1&amp;query=2917+NE+6th+Ave+Wilton+Manors+FL">2917 NE 6th Ave, Wilton Manors</a>. Ask for two Beaumont ST bikes, helmets, locks and lights. Confirm both passports, sizes, holiday hours, transport home, secure storage and early return Thursday before committing to a week.</p>
      <details><summary>Short ride instead of a week</summary><p><b>Only want a trial?</b> <a href="vendors/?offer=big-cat-pair">Big Cat</a> accepts passports, includes helmets and locks, $70 for two pedal bikes until close. Very little riding time after 4 pm. Avoid paying a day rate just for a fitting.</p></details>
      <a href="#directions">Beach directions</a> · <a href="#collect-pair">Moving two bikes</a>`
  },
  {
    id:'assist',label:'E-bikes · pedal assist',photo:'gear/bigcat.webp',alt:'Rental e-bikes outside Big Cat in Lauderdale-by-the-Sea',cover:true,
    name:'Big Cat · try at the shop', price:'$50 · 2 e-bikes · 1 hour',offer:'big-cat-hour',
    status:'Passport OK · check stock',
    actions:[['Call Big Cat','tel:+17542063646'],['Text shop','sms:+16313162999'],['Call EzeBike','tel:+19546984433']],
    body:`<p><b>Two wheels, saddle and pedals.</b> Both riders must balance and steer. Assist helps on longer rides but adds weight at crossings. <a href="#pick-mobility">Need help walking?</a></p>
      <div class="scooter-pair">
        <figure><img loading="lazy" src="photos/ebike_ezebike_ftl.jpg" alt="EzeBike rental bikes with pedals and saddles, example only"><figcaption><a href="#ezebike">EzeBike · bicycles</a><br>2 for 24 hours · $216<br>Saturday offer only</figcaption></figure>
        <figure><img loading="lazy" src="gear/seated.webp" alt="Cloud number 433 single-seat two-wheel electric scooter with a basket"><figcaption><a href="#seated-433">Cloud · scooter #433</a><br>1 seat per scooter<br>$161.99 · 1 for 4 nights</figcaption></figure>
      </div>
      <p><b>Big Cat for a short trial.</b> Two for one hour at the shop, $50. Passports accepted. Verify the motor labels and stock. Ride only in calm, dry conditions.</p>
      <p><b><span data-until="ezDelivery">EzeBike offered 5 pm Saturday at the earliest.</span><span hidden data-after="ezDelivery">EzeBike’s earliest Saturday offer has passed.</span></b> Free delivery on <a href="vendors/?offer=ezebike-day">two for 24 hours · $216</a> before extras. No passport or road license requested. <b>Wait for the bike labels and property clearance.</b> No appointment.</p>
      <details id="ezebike"><summary>Why 750 W matters · delivery &amp; return</summary>
        <p><a href="https://ezebike.us/hotel-ebike-delivery">EzeBike</a> includes helmets and locks. The exact bikes are unassigned. Ask for a photo of both labels and the full price, then confirm the handoff, charger and pickup.</p>
        <p>Florida requires <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.003">under 750 W</a> for an e-bike. The vendor said 750 W. It could be peak power. Check the <a href="https://www.flsenate.gov/Laws/Statutes/2026/316.20655">class, speed and wattage labels</a> on both bikes. Skip if unclear or rated 750 W.</p>
        <p>Big Cat charges $250 for two for 24 hours. EzeBike saves $34 but leaves at most 37 minutes before sunset. Allow for a fitting, secure overnight storage, charger and Sunday pickup. Prefer a daylight trial.</p>
      </details>
      <details><summary>Big Cat · shop address &amp; trial times</summary><p><b>Try near <a href="https://www.bigcatbikes.com/pages/fl-rentals">the shop</a>.</b> 262 E Commercial Blvd, Lauderdale-by-the-Sea. <span data-until="trial">A 4:15 pm Saturday fitting conflicts with a 4 pm home delivery. Prioritize the mobility scooter if one person handles both. Start by 4:30, finish by 5:30 and return before 6.</span><span hidden data-after="trial">The planned Saturday fitting window has passed.</span> <a href="https://api.weather.gov/products/9a979661-1f4e-43f7-b9d8-9c0dca3142f0">Sunset 5:37 pm</a>. If late, skip the full hour. Sunday opens at 10 am. Both adults sign. Helmets and locks included, no deposit. Four hours cost $150 for two.</p></details>
      <details><summary>EzeBike · Sunday trial for 4 hours</summary><p>Sunday’s four-hour option was offered for two or four. <a href="https://book.peek.com/s/729aa2a2-65f0-4fe9-9ab9-92e8ee789b25/eB8A7">Two $130</a> or <a href="https://book.peek.com/s/729aa2a2-65f0-4fe9-9ab9-92e8ee789b25/63xKY">one bundle of four $195</a> before extras.</p>
      <p><span data-until="sundayTrial">Sunday 9–1 overlaps <a href="https://www.fortlauderdale.gov/Residents/City-News/Higher-Tides-Expected-Dec-20-27">high tide</a> and the jet ski departure. Choose one outing unless someone else handles pickup.</span><span hidden data-after="sundayTrial">The Sunday 9 am window has passed.</span> Verify the shorter rental terms, access, times and the bike’s <a href="#scooters">motor rating and class</a> before paying. Check the return time.</p></details>`
  },
  {
    id:'seated',label:'Cloud · seated scooter',photo:'gear/seated.webp',alt:'Cloud #433 single-rider electric scooter with a saddle and rear basket',
    name:'Seated · 1 of 5 booked',price:'$161.99 · 1 scooter · 4 nights',offer:'cloud-one-dec31',
    status:'Both times unconfirmed',
    actions:[['Compare leads','report/?lane=seatedgap&amp;date=2026-12-27#comparisons'],['Booked unit','vendors/?offer=cloud-one-dec31'],['Scooter #433','https://www.cloudofgoods.com/ft-lauderdale-fl/mobility-rentals/scooter-bike-433']],
    body:`<div id="seated-433">
      <p><b>Sun Dec 27–Thu Dec 31.</b> The partner had one. Both amended times are blank. Reconfirm delivery before 10 am and request Thursday afternoon pickup. The original Sun 10 am–noon window was for three.</p>
      <p><b>4 more needed.</b> Accept 1–4 from multiple suppliers. One rider, two wheels, saddle, wide flat footboard, throttle, no pedals. Balance required. <a href="#pick-mobility">Limited walking? See four-wheel aids.</a> Verify photo, model, speed, legal class, passport or state ID without a license, helmets, locks, chargers and all fees.</p>
      <p><b>Sunday test preferred</b> before work Mon–Wed. Check Prime first. If short, reassess <a href="report/?lane=bananapair&amp;date=2026-12-28#comparisons">Banana’s shorter rentals</a> Sunday afternoon. The $400 pair would leave $288.01 for two more before fees.</p>
      <details><summary>Amended order and refund status</summary><p>At 12:39 am Sunday, three for Dec 27–31 cost $441.99. The 12:54 and 12:56 am amendments show one for $161.99. The $280 refund was initiated. Allow 7–10 business days. Posting unverified. Saturday’s separate combined order was canceled without capture.</p></details>
      <details><summary>Archive · Dec 26 quotes and checkout image</summary>
      <p>Returning four on Dec 31 saved $100 in the earlier cart. Five cost $65 more than four through Jan 1. Those quantities were never fulfilled.</p>
      <table class="mobility-price">
        <caption>Whole rental · delivery Dec 26, 4–6 pm ET</caption>
        <thead><tr><th scope="col">Pickup requested</th><th scope="col">Qty</th><th scope="col">Total</th></tr></thead>
        <tbody>
          <tr><th scope="row">Dec 31 · 4–6 pm<small>5 nights</small></th><td>4</td><td><a href="vendors/?offer=cloud-four-dec31">$681.99</a></td></tr>
          <tr><th scope="row">Dec 31 · 4–6 pm<small>5 nights</small></th><td>5</td><td><a href="vendors/?offer=cloud-five-dec31">$846.99</a></td></tr>
          <tr><th scope="row">Jan 1 · 8–10 am<small>6 nights</small></th><td>4</td><td><a href="vendors/?offer=cloud-seated">$781.99</a></td></tr>
        </tbody>
      </table>
      <details><summary>Original screenshot &amp; fees</summary>
        <figure><a href="https://prateekarora090.github.io/fl-beach-stays-2026/commute/gear/cloud-four-checkout.png"><img loading="lazy" src="gear/cloud-four-checkout.png" alt="Cloud selection for four, Dec 26 from 4–6 pm until Jan 1 from 8–10 am"></a>
        <figcaption>Original selection · tap to enlarge. The payment page showed each total separately. No confirmed booking.</figcaption></figure>
        <p>Equipment per scooter for the full rental · $165 through Dec 31 or $190 through Jan 1. Each order adds $5 drop-off, $5 pickup and $11.99 platform fee.</p>
        <p><a href="https://www.cloudofgoods.com/cancellation_policy">Same-day cancellation</a> · generally one hour for standard orders or ten minutes for expedited orders before acceptance. Check the specific checkout terms.</p>
      </details>
      </details>
      <details><summary>Model, gear &amp; route</summary><p>Cloud lists 450 W, 15.5 mph, an adjustable seat, basket and 265 lb limit. Confirm the model, charger, lock, helmet, route restrictions and approved handoff. <a href="#scooters">Riding rules</a> · <a href="#dividers">Road photos</a></p></details>
      </div>`
  },
  {
    id:'kick',label:'Kick scooters · SOBE',photo:'photos/kick_segway_max.jpg',alt:'Example Segway standing scooter, actual Bike Ride SOBE model unknown',
    name:'Skip the Miami pickup', price:'$170 · 2 scooters · 24 hours',offer:'sobe-kick',
    status:'4 pm pickup · example photo',
    actions:[['Text SOBE','sms:+17863571518'],['Rates','https://bikeridesobe.com/rentals'],['Call Cloud','tel:+14075453103']],
    body:`<p><b>Skip unless already in Miami Beach.</b> Passports accepted for a 4 pm Saturday pickup at 556 Euclid Ave, Unit 1. No Harbor Beach delivery on Dec 26. Standing model pictured is an example. $170 is the listed pair rate with chargers. One hour for two is $30, subject to hours. Confirm deposit, top speed, exact model, legal route and Sunday return appointment first.</p>
      <div class="scooter-pair"><figure><img loading="lazy" src="gear/manual.webp" alt="Cloud’s folding foot-powered scooter"><figcaption><a href="vendors/?offer=cloud-manual">Manual #355</a><br>Folds, no battery. Foot brake, 200 lb limit.</figcaption></figure>
      <figure><img loading="lazy" src="gear/seated.webp" alt="Cloud’s seated two-wheel scooter with rear basket"><figcaption><a href="vendors/?offer=cloud-one-dec31">Seated #433</a><br>Basket, 15.5 mph, 265 lb limit. Needs balance.</figcaption></figure></div>
      <p><b>Cloud of Goods</b> has <a href="#seated-433">one seated unit booked</a>. Manual prices and local stock are unknown. Check the exact vehicle class. The seated version is for one rider and cannot replace a mobility aid. WOW requires a road license. A street-legal golf cart needs a licensed driver and an approved route.</p>
      <a href="report/?lane=recscooter&amp;date=2026-12-26#comparisons">Compare types</a> · <a href="#scooters">Rules</a>`
  },
  {
    id:'beach',label:'Bike to Beach Park',photo:'../commute-map/streetview/sv_seabreeze_nb.jpg',alt:'A driveway cuts across both the bike lane and sidewalk on Seabreeze',cover:true,
    name:'Daylight · push about ⅓',price:'0.6 mi · ~9 min out / 8 back',status:'Paint only in bike lanes',
    actions:[['Route out &amp; back','#directions'],['Road photos','#dividers']],
    body:`<p><b>Confident adults only.</b> Times exclude lights, crowds and locks. The curb protects the sidewalk from the roadway. The bike lanes have paint. Driveways cross both. No child trailer. Try brakes on level, dry ground first. Skip the route in darkness, standing water or poor visibility.</p>
      <p><b>Out via Parkway, back via Holiday.</b> Push across each signal. Ride slowly on clear, permitted portions only. The rack at Beach Park appears in older photos. Holiday Drive is closer for sand but has no verified rack. Photo above from Nov 2024.</p>
      <p data-until="weekend"><b>Dec 26–27</b> · High rip-current risk means water can pull swimmers offshore. Stay out of the surf. This swimming warning is separate from the inland marine forecast.</p>
      <a href="#conditions">Beach forecast</a> · <a href="../commute-map/?to=beach_south&amp;mode=bike">Bike map</a>`
  }
]

const compare = {
  seated:['seated-scooter','Seated scooters','#scooters','Riding rules'],
  mobility:['ada-mobility-scooter','Mobility aids','../commute-map/?to=beach_south&amp;mode=ada','Path limits'],
  jet:['standard-jetski','Jet ski rentals','#docks','Nearest docks'],
  pedal:['pedal-bike','Pedal bikes','#pedal-prices','Price comparison'],
  assist:['stepthrough-ebike','E-bikes','../commute-map/?to=beach_south&amp;mode=ebike','Route limits'],
  kick:['kick-scooter','Kick scooters','vendors/?mode=seated-scooter','Seated scooters']
}
function alternatives(id){
  if(!compare[id])return ''
  const [mode,title,target,details]=compare[id]
  return `<div class="pick-compare"><a href="vendors/?mode=${mode}">${title} · all vendors</a> · <a href="${target}">${details}</a></div>`
}
export const scooterBrief = `<section class="scooter-brief" id="sunday" aria-labelledby="sunday-title">
  <div class="brief-head"><h2 id="sunday-title">3 booked · 4 seated scooters still needed</h2><small>Sun Dec 27 · 1:21 am ET update</small></div>
  <div class="bookings">
    <a href="#pick-seated"><img src="gear/seated.webp" alt="Requested flat-footboard scooter with a saddle">
      <span><b>Cloud · 1 of 5 seated</b>$161.99 for 1 · Dec 27–31<br>Both times missing. Recheck before 10 am.</span></a>
    <a href="#pick-mobility"><img src="gear/portable.webp" alt="Example of a four-wheel mobility aid for limited walking">
      <span><b>MobiMed · 2 of 2 mobility aids</b>$448 for both · Dec 27–31<br>Sun 11 am–noon → Thu 4–5 pm</span></a>
  </div>
  <p><b>$688.01 left for 4</b> · about $172 each for all 4 nights. Any 1–4 helps. <a href="report/?lane=seatedgap&amp;date=2026-12-27#comparisons">Compare suppliers →</a></p>
  <div class="supplier-strip">
    <div><a href="vendors/?offer=prime-seated">Prime · check from 8 am</a><span>No reply yet. Maps says Sun 8 am–6 pm. Other listings say closed. Verify before traveling.</span></div>
    <div><a href="vendors/?offer=banana-pair-31">Banana · Sunday blocked</a><span>2 shown Mon–Thu · $400 before fees. Delivery unverified.</span></div>
    <div><a href="vendors/?offer=sunshine-seated">Sunshine · Coral Springs</a><span>Operating Mon–Sat 10 am–6 pm. <b>Closed Sunday. Email failed.</b> Phone Mon 10 am.</span></div>
  </div>
  <details><summary>$609.99 for 5 calendar days · budget and timing</summary>
    <p>Only the $161.99 Cloud rental counts against the flexible $850 seated budget. The $448 mobility pair is separate. Delivery remains unverified for all three.</p>
    <p>Both photo requests sent at 1:16 am. No Prime reply or bounce at cutoff. Sunshine’s inbox rejected the message. No reply to wait for there.</p>
    <p>Prime · <a href="tel:+19548260632">954-826-0632</a>. Maps shows Sun 8 am–6 pm. Other listings say closed. Sunshine · <a href="tel:+15614282786">561-428-2786</a> or <a href="tel:+15615125000">561-512-5000</a>.</p>
    <p>Test Sunday morning before work Mon–Wed. Decide on Monday backups Sunday afternoon. <a href="https://github.com/prateekarora090/fl-beach-stays-2026/blob/main/research/sunday-scooters.md">Timeline, sources and rejected options ↗</a></p>
  </details>
</section>`

export const today = `<div class="today" aria-label="Weekend choices">
  ${['mobility','seated','jet','beach','pedal','assist','kick'].map(id=>cases.find(c=>c.id===id)).map(c=>`<details id="pick-${c.id}" name="weekend-pick">
    <summary><img class="${c.cover?'scene':'product'}" src="${c.photo}" alt="${c.alt}">
      <span><b>${c.label}</b><strong>${c.name}</strong><span${c.offer?' data-quote="'+c.offer+'"':''}>${c.price}</span><small data-status="${c.id}">${c.status}</small></span>
    </summary>
    <div class="pick-body">
      <div class="pick-links">${c.actions.map(([title,url])=>`<a${url.startsWith('https://fareharbor.com')?' data-until="jet"':''} href="${url}">${title}</a>`).join('')}</div>
      ${alternatives(c.id)}
      ${c.body}
      ${c.alternative?`<a class="pick-source" href="vendors/?offer=${c.alternative}">Elite price details →</a>`:''}
      ${c.offer?`<a class="pick-source" href="vendors/?offer=${c.offer}">${c.alternative?"Sport price details":"Price breakdown &amp; source"} →</a>`:''}
    </div>
  </details>`).join('')}
</div>`
