"""Validate and combine dated Vrbo observations for the research view."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]/'public/family/data'
def load(key):
    return json.loads((root/f'vrbo-{key}.json').read_text())
def amount(x):
    return len(x) if isinstance(x,list) else int(bool(x))
def clean(d):
    return {k:v for k,v in d.items() if k not in ['photos','anchorSearch','partnerSearch','units']}
output={}
windows=load('north')['windows']
dates=[(w['start'],w['end']) for w in windows]
def add(key,g,counts):
    assert [(w['start'],w['end']) for w in g['windows']]==dates
    actual=[w['priced'] for w in g['windows']]
    assert counts==actual,(key,counts,actual)
    print(key,actual,sum(actual))
    output[key]=g
for key in ['north','central','extension','barrier','outer']:
    if key=='outer' and not (root/'vrbo-outer.json').exists(): continue
    g=load(key)
    if g.get('titles'):
        counts=[sum(int(code[i]) for code in g['titles'].values()) for i in range(5)]
    else:
        counts=[sum(amount(o['stay'][i]) for o in g['candidates']) for i in range(5)]
    if 'mapBounds' in g:
        g['geography']='Map bounds '+', '.join(f'{k} {v}' for k,v in g['mapBounds'].items())+'. '+g.get('comparison','')
    g['candidates']=[clean(c) for c in g['candidates']]
    add(key,clean(g),counts)
south=load('south')
for section in south['sections']:
    key={'KeyBiscayne':'key','MiamiBeach':'south','SunnyIsles':'sunny'}[section['id']]
    hits=[h for h in south['hits'] if section['id'] in h['areas']]
    counts=[sum(amount(h['nightly'][i]) or amount(h.get('stay',[None]*5)[i]) for h in hits) for i in range(5)]
    g=dict(ledger='south',area=section['name'],windows=section['windows'],geography='Map bounds from '+section['sw']+' to '+section['ne']+'.',method=south['method'])
    g['candidates']=[dict(clean(c),name=c['title'],decision=c.get('note','')) for c in hits]
    add(key,g,counts)
# Preserve the raw observations. In the UI display a cross-listed ID only once,
# merging card totals and field notes from the overlapping maps.
index={}
for key in ['central','north','extension','barrier','outer','south','sunny','key']:
    if key not in output:continue
    g=output[key]
    rows=[]
    for c in g['candidates']:
        url=c.get('url')
        if not url or url not in index:
            if url:index[url]=c
            rows.append(c)
            continue
        orig=index[url]
        for field in ['food','layout','beach','decision','rating','stage','screen']:
            if not orig.get(field) and c.get(field):orig[field]=c[field]
        for field in ['stay','nightly']:
            if c.get(field):
                orig[field]=[a or b for a,b in zip(orig.get(field,[None]*5),c[field])]
    g['candidates']=rows
print(len(index),'distinct listing URLs')
total=sum(w['priced'] for g in output.values() for w in g['windows'])
print(total,'priced observations')
(root/'coverage.json').write_text(json.dumps(output,ensure_ascii=False,indent=1)+'\n')
