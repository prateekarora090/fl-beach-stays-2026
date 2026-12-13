// All positions are relative to the chart. Measure the packed, rendered buttons
// so a trace goes through the actual dots, including stacked ties at either edge.
const NS='http://www.w3.org/2000/svg'
const center=(box,root)=>({x:box.left-root.left+box.width/2,y:box.top-root.top+box.height/2})
function line(svg,a,b){
  const edge=document.createElementNS(NS,'line')
  for(const [name,v] of Object.entries({x1:a.x,y1:a.y,x2:b.x,y2:b.y}))edge.setAttribute(name,v)
  if(b.i-a.i>1)edge.classList.add('missing')
  svg.append(edge)
}
// Keep the value tag in the same track. Prefer an open patch to either side
// of the symbol, avoiding other options, the scale and the selected line.
function tagPosition(p,w,h,neighbors){
  const {left,right,top,bottom,marks}=p
  const clampY=y=>Math.max(top,Math.min(bottom-h,y))
  const candidates=[]
  for(const gap of [16,26,38]){
    for(const dir of p.x>(left+right)/2?[-1,1]:[1,-1]){
      for(const offset of [0,-h,h]){
        const x=p.x+(dir===1?gap:-gap-w)
        if(x<left-4||x+w>right+4)continue
        const y=clampY(p.y-h/2+offset)
        const collisions=marks.filter(m=>m.x>x-10&&m.x<x+w+10&&m.y>y-10&&m.y<y+h+10).length
        const intersects=neighbors.some(n=>[x,x+w/2,x+w].some(cx=>{
          const ratio=(cx-p.x)/(n.x-p.x)
          const cy=p.y+ratio*(n.y-p.y)
          return ratio>0&&ratio<1&&cy>=y-2&&cy<=y+h+2
        }))
        candidates.push({x,y,score:collisions*1000+Number(intersects)*52+gap+Math.abs(y+h/2-p.y)})
      }
    }
  }
  return candidates.sort((a,b)=>a.score-b.score)[0]
}
export function trace(tracks){
  const layer=tracks.querySelector('.trace-layer')
  if(!layer)return
  const root=tracks.getBoundingClientRect()
  const pts=[]
  for(const [i,t] of [...tracks.querySelectorAll('.track')].entries()){
    const chosen=t.querySelector('.chosen-dot')
    if(!chosen)continue
    const plot=t.querySelector('.plot').getBoundingClientRect()
    const pos=center(chosen.getBoundingClientRect(),root)
    pts.push({...pos,i,label:t.querySelector('output strong').textContent,
      left:plot.left-root.left,right:plot.right-root.left,top:plot.top-root.top,bottom:plot.bottom-root.top,
      marks:[...t.querySelectorAll('[data-point]')].map(b=>center(b.getBoundingClientRect(),root))})
  }
  const svg=document.createElementNS(NS,'svg')
  svg.setAttribute('width','100%')
  svg.setAttribute('height','100%')
  for(let i=1;i<pts.length;i++)line(svg,pts[i-1],pts[i])
  const tags=pts.map(p=>{
    const tag=document.createElement('span')
    tag.textContent=p.label
    tag.className='trace-value'
    return tag
  })
  layer.replaceChildren(svg,...tags)
  const sizes=tags.map(tag=>[tag.offsetWidth,tag.offsetHeight])
  tags.forEach((tag,i)=>{
    const at=tagPosition(pts[i],...sizes[i],[pts[i-1],pts[i+1]].filter(Boolean))
    if(!at){tag.remove();return}
    tag.style.transform=`translate(${at.x}px, ${at.y}px)`
  })
}
