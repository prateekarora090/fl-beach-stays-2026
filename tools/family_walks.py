"""Build schematic walk maps and a named food sample from small OSM extracts.
Usage from root: python3 tools/family_walks.py /private/tmp
Only road network estimates. No stroller, crossing, open-hours or access guarantee.
"""
import json, math, sys, heapq, re
from collections import defaultdict
from pathlib import Path
directory=Path(sys.argv[1])
site=json.loads(Path('public/data/site_data.json').read_text())
areas={i['id']:(i['lat'],i['lng']) for i in site['options']}
sources={'bungalow':'crescent','surfside-house':'surf','alexander':'seacoast','bw6':'broad','lyfe4111':'lyfe','roami250':'roami','sole_pair':'sole','vrbo1939329':'galt','w':'w',
         'villa-del-sol':'ami','southern-exposure':'siesta','summer-house':'siesta'}
areas.update({'bungalow':(27.24981,-82.53441),'surfside-house':(26.02075,-80.11594),'villa-del-sol':(27.526238,-82.73642),'southern-exposure':(27.2755,-82.5671),'summer-house':(27.2764,-82.5669)})
# The manager's approximate map position for the home on Magnolia Avenue.
sources['happy-ours']='ami'
areas['happy-ours']=(27.5248818,-82.7359934)
# Approximate Vrbo map pins. IDs refer to listings, not exact addresses.
statewide={
    'double-jack':('3846255',30.28709,-86.0421),
    'whale-rested':('3161605',30.37727,-86.38034),
    'stargazer':('2067611',30.37721,-86.37989),
    'little-house':('2086017',30.37649,-86.3768),
    'rendon-house':('4552566',29.17916,-80.98365),
    'ocean-vistas-502':('4100539',29.20372,-80.99625),
    'flagler-patio':('1260094',29.03161,-80.89204),
    'great-expectations':('144888',30.34726,-86.23307),
    'dune-allen-4kings':('45013458',30.34992,-86.24303),
    'winston-224':('2707907',30.2759,-86.01159),
    'the-brookie':('9787745ha',30.37692,-86.37827),
    'dunes-101':('1105942',30.38262,-86.42953),
    'sea-turtle-cottage':('5465275',30.30898,-86.10416),
    'grand-pelican':('1421089690721766842',30.3073,-81.393),
    'quiet-tide':('1605053788144705918',30.25617,-81.38108),
    'astral-weeks':('1267419447600237016',28.0634,-80.555372),
    'turquoise-turtle':('18999287',29.0249,-80.8887),
    'kokomo-30a':('1416884',30.34348,-86.22062),
    'le-fortune':('20217459ha',30.37699,-86.37852),
    'el-dorado-clearwater':('291228',27.99495,-82.82753),
    'modern-oceana':('1286128',27.76139,-82.76649),
    'hollywood-broadwalk-pool':('3003845',26.01372,-80.11627),
    'toast-to-the-coast':('5360356',30.27507,-86.00703),
    'winston-at-rosemary':('5057410',30.27928,-86.01188),
    'white-haven-rosemary':('4997772',30.27852,-86.0109),
    'feeling-good-seaside':('1561103',30.32029,-86.13651),
    'selah-seaside':('4504082',30.31964,-86.13625),
    'seven-isles-8br':('4069383',26.12264,-80.111661),
    'saltaire-key':('47710123',26.1463,-80.1098),
    'hollywood-north-lake-7br':('48733369',26.0105,-80.1201),
    'luna-seven-isles':('826618785075634791',26.12077,-80.11071),
    'all-glass-las-olas':('1729634358343037172',26.12212,-80.11306),
}
# Independently named businesses at mapped addresses. See links on the records.
miramar={('node',8616138218):[('Bad Ass Coffee of Hawaii','cafe')],
         ('way',929424821):[('Pascalli Kitchen','restaurant')],
         ('way',929218304):[('Whale’s Tail','restaurant')]}
supplement={'whale-rested':miramar,'stargazer':miramar,'little-house':miramar,'the-brookie':miramar,'le-fortune':miramar,
            # Same four confirmed addresses as Gritz, plus the named Shunk Gulley node.
            'great-expectations':{('way',940407432):[('Pizza by the Sea','restaurant')],
                                  ('way',940407412):[('Amor Cafe at 30A','cafe')],
                                  ('way',940407411):[('The Perfect Pig','restaurant')],
                                  ('way',940780649):[('Papa Surf Burger Bar','restaurant')]},
            'rendon-house':{('way',911139046):[('The Shores Marketplace','cafe'),('Azure Oceanfront Dining','restaurant')]},
            'ocean-vistas-502':{('node',8641434097):[('Venn Bar','restaurant')],
                                ('node',8641403317):[('Daytona Diner','restaurant')]}}
# Airbnb approximate public pin in Surfside.
statewide['surfside-cove']=('1804821679941103283',25.87256,-80.13236)
# Dec 13 walkable zero-canal South Florida pool villas (Miami Design District / Edgewater & Downtown Hollywood).
statewide['the-verdant-design']=('1779014503072603613',25.815,-80.19583)
statewide['design-district-villa']=('3638746',25.81617,-80.1925)
statewide['ivory-rook-house']=('1748800666509208676',25.8212,-80.1955)
statewide['mimosa-manor']=('1765560718869477790',25.81118,-80.1866)
statewide['hollywood-young-circle-6br']=('1647963894357517582',26.012,-80.13754)
for key,(source,y,x) in statewide.items():
    sources[key]=source
    areas[key]=(y,x)
def create(key,source):
    data=json.loads((directory/f'guide-{source}map.json').read_text())['elements']
    lat,lon=areas[key]
    scale=111320*math.cos(math.radians(lat))
    def xy(a,b): return round((b-lon)*scale),round((lat-a)*111132)
    nodes={x['id']:xy(x['lat'],x['lon']) for x in data if x['type']=='node'}
    graph=defaultdict(list)
    edges,roads,coast,places=[],[],[],[]
    for obj in data:
        tags=obj.get('tags',{})
        ids=obj.get('nodes',[])
        points=[nodes[n] for n in ids if n in nodes]
        if len(points)>1:
            if tags.get('natural')=='coastline': coast.append(points)
            h=tags.get('highway')
            if h in ['primary','secondary','tertiary','residential','footway','path','pedestrian','living_street','service','unclassified','track','steps','cycleway'] and tags.get('access') not in ['private','no'] and tags.get('foot')!='no':
                if h not in ['service','footway','steps','path','cycleway']: roads.append(points)
                for a,b in zip(ids,ids[1:]):
                    if a in nodes and b in nodes:
                        weight=math.dist(nodes[a],nodes[b])
                        edges.append((a,b))
                        graph[a].append((b,weight))
                        graph[b].append((a,weight))
        for business,category in supplement.get(key,{}).get((obj['type'],obj['id']),[]):
            point=nodes[obj['id']] if obj['type']=='node' else tuple(round(sum(r)/len(r)) for r in zip(*points))
            places.append((business,category,point))
        name=tags.get('name')
        kind=tags.get('amenity') or tags.get('shop')
        # Older Gulf Place names conflict with current businesses or lack confirmation.
        if key=='great-expectations' and name in {'Amore Pizza',"Miss Lucille's Gossip Parlor",
                'Smiling Fish Cafe',"Enzo's Italian","Bloom's Cafe",'The Vue'}:
            continue
        if name and kind in ['restaurant','fast_food','cafe','bakery','coffee']:
            if obj['type']=='node': p=nodes[obj['id']]
            elif points: p=tuple(round(sum(r)/len(r)) for r in zip(*points))
            else: continue
            places.append((name,kind,p))
    if key=='surfside-house':
        places.extend((name,t,xy(y,x)) for x,y,t,name in site['foodPois'] if name in ['Nicks Bar & Grill','Margaritaville Coffee Shop','El Aleph Coffee Haus',"Giorgio's Bakery & Bistro"])
    if key=='bw6':
        places.extend((name,t,xy(y,x)) for x,y,t,name in site['foodPois'] if name in ['Margaritaville Coffee Shop','El Aleph Coffee Haus',"Giorgio's Bakery & Bistro"])
    # Snap to the closest passable segment; retain the length of both connectors.
    def snap(p):
        def projection(a,b):
            x,y=nodes[a]
            dx,dy=nodes[b][0]-x,nodes[b][1]-y
            f=max(0,min(1,((p[0]-x)*dx+(p[1]-y)*dy)/(dx*dx+dy*dy or 1)))
            q=(round(x+dx*f),round(y+dy*f))
            return math.dist(q,p),q,a,b
        return min(projection(a,b) for a,b in edges)
    start,q,a,b=snap((0,0))
    paths={}
    queue=[(start+math.dist(nodes[n],q),n,[q,nodes[n]]) for n in [a,b]]
    heapq.heapify(queue)
    while queue:
        cost,n,path=heapq.heappop(queue)
        if n in paths: continue
        paths[n]=(cost,path)
        for m,d in graph[n]:
            if m not in paths and cost+d<1450: heapq.heappush(queue,(cost+d,m,path+[nodes[m]]))
    food=[]
    for name,kind,p in places:
        if math.hypot(*p)>850: continue
        last,r,c,d=snap(p)
        options=[(paths[n][0]+math.dist(nodes[n],r)+last,paths[n][1]+[r]) for n in [c,d] if n in paths]
        if {a,b}=={c,d}: options.append((start+math.dist(q,r)+last,[q,r]))
        if not options or last>90: continue
        cost,path=min(options)
        if cost>800: continue
        food.append(dict(name=name,kind=kind,m=round(cost),point=p,path=path))
    unique={}
    for f in sorted(food,key=lambda p:p['m']):
        k=re.sub('[^a-z]','',f['name'].lower()).rstrip('s')
        unique.setdefault(k,f)
    food=list(unique.values())
    if key=='kokomo-30a':
        # Dec 13, 2026. Café Tango closed and the west Goatfeathers is temporarily
        # closed. Recheck both before restoring a route, see FAMILY_GUIDE.md.
        food=[f for f in food if not f['name'].lower().startswith(('goatfeather','cafe tango','café tango'))]
    if key=='alexander':
        # Hotel website lists both businesses on site. No invented street routes.
        food=[dict(name=name,kind=kind,m=0,point=[0,0],path=[[0,0]]) for name,kind in [('Hotel coffee shop','cafe'),('Silan','restaurant')]]
    print(key,round(start),len(food),[(f['name'],f['m']) for f in food[:9]])
    return dict(origin=(lat,lon),roads=roads,coast=coast,food=food)
target=Path('public/family/data/walks.json')
# Allow individual research refreshes without overwriting approved records.
selected=sys.argv[2:]
result=json.loads(target.read_text()) if selected else {}
for key in selected or sources:
    result[key]=create(key,sources[key])
target.write_text(json.dumps(result,separators=(',',':'),ensure_ascii=False))
