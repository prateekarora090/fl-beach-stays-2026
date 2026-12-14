// DoorDash delivery searches at the listing pins, Dec 13, 2026 ET.
// Distances are the platform's figures in miles. No saved destination or checkout.
export const menus = {
  1390723:['Taj Mahal Indian Cuisine','chana masala, kadai paneer'],
  225458:['Zaika Indian Cuisine','palak paneer, paneer tikka'],
  27865886:['Rasoi Indian Kitchen','paneer makhani, palak paneer'],
  1206016:['Namaste Indian Cuisine','vegan aloo gobhi, vegan chana masala'],
  25864346:['Kinoko','vegetable roll, mixed vegetable stir-fry'],
  26217980:['The Wrapper Miami','falafel wrap, falafel bowl'],
  31752329:['Taco Rico','veggie fajita, grilled veggies burrito'],
  317473:['Sproutz','baked tofu protein bowl, falafel bowl'],
  41486878:['Taste of India Halal','vegetable biryani, mixed vegetable korma'],
  466545:['Holi','dal tadka, dum aloo gobi'],
  51860083:['Indian Grill','chana masala, dal makhni'],
  757123:['Holi','dal tadka, dum aloo gobi'],
  24925475:['Taste of India Destin','vegetable dum biryani, paneer tikka masala'],
  466444:['Lotus Cafe','vegan portobello quesadilla'],
  24058215:['CAVA','Falafel Crunch'],
  466517:['Great White Pizza','veggie calzone'],
  36518624:['Oishi Thai','basil tofu'],
  1736643:['Fire Thai Fusion','tofu hibachi'],
  29709644:['Mother Earth’s Cafe','vegetarian stuffed eggplant'],
  2606349:['Istanbul Food Lovers','vegetarian pide']
}
export const delivery = {
  'surfside-cove':{
    indian:[['1390723',1.7],['225458',1.8],['27865886',2.1],['1206016',2.4]],
    other:[['25864346',1],['26217980',1.4],['31752329',2.6],['317473',4.3]]
  },
  "pugsys-paradise": {
    "indian": [
      ["41486878",8.4],
      ["466545",11.4]
    ],
    "other": [
      ["36518624",0.3],
      ["466517",1],
      ["24058215",1.4]
    ]
  },
  "burnt-bottom": {
    "indian": [
      ["41486878",2.5],
      ["466545",6]
    ],
    "other": [
      ["24058215",5.1],
      ["466517",5.3],
      ["36518624",6]
    ]
  },
  "perfect-view": {
    "indian": [
      ["41486878",7.6],
      ["466545",10.6]
    ],
    "other": [
      ["466517",0.2],
      ["36518624",0.6],
      ["24058215",0.8],
      ["466444",4.2]
    ]
  },
  "azure-201": {
    "indian": [
      ["51860083",1.6],
      ["757123",2.6],
      ["24925475",6]
    ],
    "other": [
      ["1736643",2.8],
      ["29709644",3],
      ["2606349",3.4]
    ]
  },
  "french-kiss": {
    "indian": [
      ["41486878",2.5],
      ["466545",6]
    ],
    "other": [
      ["466444",1.4],
      ["24058215",5.1],
      ["466517",5.3],
      ["36518624",6.1]
    ]
  },
  "reel-lucky": {
    "indian": [
      ["41486878",2.4],
      ["466545",5.9]
    ],
    "other": [
      ["466444",1.5],
      ["24058215",5.1],
      ["466517",5.4],
      ["36518624",6.1]
    ]
  }
}

export function foodScore(s){
  const {indian,other}=delivery[s.id]
  const walk=Math.min(5,s.local.food.length)
  const close=indian.filter(([,miles])=>miles<=3).length>=2
  // No exact-address holiday confirmation yet. The last point stays open.
  const order=Math.min(2,indian.length)+Number(other.length>=2)+Number(close)
  return {walk,order,total:walk+order}
}
export function dining(s,link){
  const data=delivery[s.id]
  if(!data)return ''
  const {walk,order,total}=foodScore(s)
  const rows=list=>list.map(([id,d])=>`<li>${link('https://www.doordash.com/store/'+id,menus[id][0])} · ${d} mi<br><small>${menus[id][1]}</small></li>`).join('')
  return `<section class="paper meal-review">
    <div class="kicker">Meals · Dec 13 · DoorDash</div>
    <h3>Food fit ${total}/10</h3>
    <p>${walk}/5 on foot · ${order}/5 for delivery. ${s.local.food.slice(0,3).map(f=>f.name+' ('+f.m+' m)').join(', ')||'No food stops mapped within 800 m of the approximate pin'}.</p>
    <div class="meal-grid"><div><b>Indian kitchens with vegetarian dishes</b><ul>${rows(data.indian)}</ul></div>
    <div><b>Other vegetarian options</b><ul>${rows(data.other)}</ul></div></div>
    <p>DoorDash showed delivery at the approximate map pin. Verify the actual address, holiday hours and capacity for ten before booking. Ask about egg, stock and fish sauce for strict vegetarian diets.</p>
    <details><summary>How we scored food</summary><p>Each mapped food stop within 800 m earns one point, up to five. Delivery adds one per Indian kitchen with vegetarian mains (up to two), one for at least two other kitchens, and one if two Indian kitchens are within three miles. The last point requires confirmed holiday service to the exact door. We keep that point open here.</p><p>The walking count stays separate in the five measurements. This provisional score applies to the DoorDash sample only. Menu links show a sample of restaurants and platform distances, which may change.</p></details>
  </section>`
}
export function mealResearch(stays,link,dollars){
  const checked=stays.filter(s=>delivery[s.id]).sort((a,b)=>a.units-b.units)
  const split=checked.find(s=>s.id==='perfect-view')
  const row=s=>{
    const {walk,order,total}=foodScore(s)
    return `<tr><td>${s.units===1?`<a href="#stay/${s.id}">${s.name}</a>`:`<a href="#annex" data-anchor="annex">A Perfect View · detached room</a>`}</td><td>${dollars(s.price,true)}<br>${s.nights} nights</td>
    <td>${s.local.food.length?' '+s.local.food.length+' · '+s.local.food.slice(0,2).map(f=>f.name).join(', '):'None mapped'}</td><td>${delivery[s.id].indian.map(([id,d])=>menus[id][0]+' · '+d+' mi').join('<br>')}</td>
    <td><b>${total}/10</b><br>${walk} walk + ${order} delivery</td></tr>`
  }
  const splitInfo=split?`<details id="annex" class="annex"><summary>Separate bedroom across a carport · A Perfect View · ${dollars(split.price,true)}</summary>
    <p>Research only · One booking, two doors. ${split.beds} ${split.table}</p>
    <div class="researchpics">${[28,31,33,6,21,27].map(i=>`<button class="photo" data-show="${split.id}" data-index="${i}"><img loading="lazy" src="${split.pics.find(p=>p.id===i).thumb}" alt="${split.pics.find(p=>p.id===i).cap}"></button>`).join('')}</div>
    <p>${split.review} · ${split.pics.length} Vrbo photos · Interior size unverified. ${split.walk} ${split.baby} ${split.work}</p>
    <p>${split.travel} ${split.risk} Nonrefundable. ${dollars(split.evidence.usd_tax,true)} tax included. ${split.evidence.deposit}</p>
    <div class="links">${link(split.evidence.url,'Vrbo · Dec 26 to Jan 1')} ${split.links.map(([name,url])=>link(url,name)).join(' ')}</div>
    ${dining(split,link)}
    <p>${split.local.food.map(f=>f.name+' · '+f.m+' m').join(' / ')}</p></details>`:''
  return `<section id="new-meals" class="paper meal-review"><span class="kicker">DoorDash sample · Dec 26 – Jan 1 or 2 · 9 adults and one infant</span>
    <h2>Seven homes checked on DoorDash</h2>
    <p>Burnt Bottom opens from the kitchen onto the pool deck, with a dining counter facing the beach. Azure 201 has two Indian restaurants within three miles, but adult nine shares a bedroom. A Perfect View has the most food stops and a detached bedroom. The comparison above also includes the ten homes checked on Uber Eats. The scores below apply only to this DoorDash sample.</p>
    <div class="scroll"><table class="audit"><thead><tr><th>New research</th><th>With tax</th><th>Within ten minutes</th><th>Indian delivery at the pin</th><th>Food fit</th></tr></thead><tbody>${checked.map(row).join('')}</tbody></table></div>
    <p>DoorDash delivery and menu checks on Dec 13. All seven had at least three additional kitchens with vegetarian options. Food fit combines walking and delivery, each worth five points. Exact addresses and holiday service are unconfirmed. Vrbo quotes are nonrefundable. Airbnb previews offered a 24-hour refund window.</p>
    <details><summary>What about the Daytona boardwalk?</summary>
    <p>${link('https://www.vrbo.com/3566878?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1','Ocean Walk Presidential')} has 21 preliminary food stops near its map pin, including King’s Pizza &amp; Mediterranean and Starlite Diner. DoorDash returned ${link('https://www.doordash.com/store/674279','5th Element')} (veg biryani) and ${link('https://www.doordash.com/store/30977856','Royal Rasoi Express')} (vegetarian lunch box). It also showed ${link('https://www.doordash.com/store/372091','Napoli')} for veggie pizza and ${link('https://www.doordash.com/store/25115800','Istanbul')} for a falafel plate. Strong neighborhood activity, but the listing says availability needs confirmation and location is assigned at check-in. No specific beach-facing deck or final price could be confirmed.</p></details>
    ${splitInfo}</section>`
}
