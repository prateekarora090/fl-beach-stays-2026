import {readFileSync, writeFileSync, readdirSync} from 'node:fs'
import {answers,notes} from '../public/commute/answers.js'
import {files,modes} from '../public/commute/vendors/registry.js'
import {Script} from 'node:vm'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
// Build a portable, read-only guide using only public source files. Never embed credentials or family votes.
// Run with Node 22. Pass an output path outside the checkout, or omit it for an in-memory build check.
const root=fileURLToPath(new URL('../public/commute/',import.meta.url))
const read=file=>readFileSync(root+file,'utf8')
const json=x=>JSON.stringify(x).replace(/</g,'\\u003c')
const blocks=files.flatMap(f=>JSON.parse(read('data/vendors/'+f+'.json')))
const assets=Object.fromEntries(readdirSync(root+'../commute-map/streetview').filter(k=>k.endsWith('jpg')).map(k=>[k,'data:image/jpeg;base64,'+readFileSync(root+'../commute-map/streetview/'+k).toString('base64')]))
const data=Object.fromEntries(['route40','route40-beach','route40-local'].map(k=>[k,JSON.parse(read('data/'+k+'.json'))]))
const shared=read('../commute-map/places.js')
const simple=code=>code.replace(/^import .*$/gm,'').replace(/^export \{.*$/gm,'').replace(/^export /gm,'')
const registry=simple(read('vendors/registry.js')).replace("const url='../'+pic.src","const url=parent.tripData.gear[pic.src]").replace(/async function loadRows[\s\S]*/,'async function loadRows(){return ordered(parent.tripData.rows)}')
function codeFor(type){
  let body=type==='report'?simple(read('report/model.js'))+'\n'+simple(read('report/report.js')).replace(/const load = async file=>\{[\s\S]*?\n\}/,"const load=async file=>parent.tripData.network[file]").replace('src="../../commute-map/streetview/sv_${photo}.jpg"','src="${parent.tripData.img[\'sv_\'+photo+\'.jpg\']}"'):simple(read('vendors/render.js'))+'\n'+simple(read('vendors/vendors.js'))
  body=(type==='report'?shared+'\n':'')+registry+'\n'+body.replace(/history\.replaceState\([^\n]+/g,'').replaceAll('location.','offlineAddress.')
  // Keep the actual mode when leaving a comparison. The original vote target can be a different mode.
  body=body.replaceAll("(related[groupModes[0]]||groupModes[0])","groupModes[0]").replaceAll("(related[mode]||mode)","mode")
  new Script(body)
  return body
}
function make(type){
 const app=type==='map'?'../commute-map':type
 let page=read(app+'/index.html')
 if(type==='map'){
  page=page.replace('<script src="places.js"></script>',()=>'<script>'+shared+'</script>')
   .replace(/if \(window\.history.*replaceState.+/,'').replaceAll('window.location','offlineAddress')
   .replace(/'streetview\/(sv_\w+\.jpg)'/g,(_,img)=>'parent.tripData.img["'+img+'"]')
   .replace('<a href="../family/">Family Stays</a> ·','')
 }else{
  page=page.replace('<a href="../#vote">Family vote</a>','').replace(/<link rel="stylesheet" href="[^"]+">/,()=>'<style>'+read(app+'/'+app+'.css')+'</style>')
   .replace(/<script [^>]*src="[^"]+"><\/script>/g,'').replace('</body>',()=>'<script>'+codeFor(type)+'</script></body>')
   .replace('<button id="share"','<button hidden style="display:none" id="share"')
 }
 return page.replace(/<a [^>]*href="https:\/\/github\.com\/[^"]+"[^>]*>[^<]*<\/a>/g,'')
  .replace('<head>',()=>'<head><meta name="referrer" content="no-referrer"><base href="@@BASE@@"><script>const offlineAddress=new URL(document.baseURI);window.addEventListener("load",()=>{if(offlineAddress.hash==="#street-evidence"){const section=document.getElementById("street-evidence");if(section){section.open=true;section.scrollIntoView()}}});document.addEventListener("click",event=>{let a=event.target.closest("a[href]");if(!a)return;let u=new URL(a.href);if(["tel:","sms:","mailto:"].includes(u.protocol))return;event.preventDefault();if(u.hostname==="local.invalid"){if(a.getAttribute("href").startsWith("#")){document.getElementById(u.hash.slice(1))?.scrollIntoView();if(!u.hash)scrollTo(0,0);return}parent.openTrip(u.href)}else if(u.protocol==="https:")window.open(u.href,"_blank","noopener,noreferrer")});</script>')
}
const pages={map:make('map'),report:make('report'),vendors:make('vendors')}
const paths={'/commute-map/':'map','/commute/report/':'report','/commute/vendors/':'vendors'}
for(let m of answers.matchAll(/href="vendors\/\?offer=([^"]+)"/g))if(!blocks.some(r=>r.id===m[1]))throw Error(m[1])
const style=read('commute.css')+'body{padding-bottom:40px}.preview-links{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:12px;font-weight:700}.preview-links a{padding:10px 0}.guide .inside summary{line-height:1.45}.proof{overflow-wrap:anywhere}#tool{border:none;margin:0;width:100%;height:100%;max-width:none;max-height:none;padding:0;background:#faf9f6}#tool[open]{display:flex;flex-direction:column}#tool iframe{width:100%;border:0;flex:1;min-height:0}#close{color:white;background:#123d3a;padding:13px 20px;border:0;text-align:left;font:600 16px system-ui;cursor:pointer}body:has(#tool[open]){overflow:hidden}'
const script=source=>'<script>'+source+'</script>'
const gear = {}
const portableAnswers=answers.replace(/src="((?:gear|photos)\/[\w.-]+\.(jpg|webp))"/g,(_,file,ext)=>{
  gear[file]='data:image/'+(ext==='jpg'?'jpeg':ext)+';base64,'+readFileSync(root+file).toString('base64')
  return 'data-gear="'+file+'"'
}).replace(/src="\.\.\/commute-map\/streetview\/(sv_\w+\.jpg)"/g,(_,name)=>{
  if(!assets[name])throw Error('Missing road photo '+name)
  return 'data-road="'+name+'"'
})
if(portableAnswers.includes('src="../'))throw Error('Local image dependency in offline answers')
const logic=String.raw`
const modal=document.getElementById("tool"),pane=document.getElementById("view")
for(const img of document.querySelectorAll('img[data-gear]'))img.src=tripData.gear[img.dataset.gear]
for(const img of document.querySelectorAll('img[data-road]'))img.src=tripData.img[img.dataset.road]
function reveal(target){
 let t=document.getElementById(target);if(!t)t=document.getElementById('top')
 for(let p=t;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true
 t.scrollIntoView({behavior:'instant'})
}
function openTrip(url){
 const u=new URL(url,"https://local.invalid/commute/"),name=tripData.paths[u.pathname]
 if(!name){
   const target=u.hash.slice(1)
   if(target.startsWith("opt-")&&!document.getElementById(target))return openTrip("vendors/?mode="+encodeURIComponent(target.slice(4)))
   if(modal.open)modal.close()
   reveal(target);return
 }
 pane.srcdoc=tripData.pages[name].replace('@@BASE@@',()=>u.href.replaceAll('&','&amp;').replaceAll('"','&quot;'))
 if(!modal.open)modal.showModal()
}
document.getElementById("close").onclick=()=>modal.close()
modal.addEventListener("close",()=>pane.removeAttribute('srcdoc'))
document.addEventListener("click",event=>{
 let link=event.target.closest("a[href]");if(!link)return
 let href=link.getAttribute("href")
 if(href.startsWith('#')){event.preventDefault();reveal(href.slice(1));return}
 if(/^(?:sms|mailto|tel):/.test(href))return
 if(/^https:/.test(href)){link.target="_blank";link.rel="noopener noreferrer";return}
 event.preventDefault();openTrip(href)
})
if(location.hash)reveal(location.hash.slice(1))
`
new Script(logic)
const nav='<nav class="preview-links" aria-label="Explore"><a href="../commute-map/">Route map</a><a href="report/">Trip planner</a><a href="vendors/">Compare rentals</a></nav>'
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const options='<details id="options"><summary>Explore transport modes</summary><div class="inside">'+Object.entries(modes).map(([id,name])=>{
  const note=notes[id]||({
    'pedal-bike':'See the bike rental and crossing instructions above. Stock and delivery are separate from passport acceptance.',
    'group-charter':'Private rentals require an approved operator and a check of total capacity, boarding and safety.',
    'group-van':'A licensed driver, a suitable rear-facing seat and adequate luggage room are essential.',
    'airport-van':'An airport price may apply only to hotels. Match both endpoints and the seat before relying on it.',
    dock:'No verified near-house match between a rentable ski and a permitted berth.',
    paddle:'The Birch lagoon is separated from the Intracoastal. Other water launches may have passing motorboats.',
    'mini-boat':'Las Olas Boat & Paddle limits trips to sightseeing, with no passenger stops.'
  })[id]
  if(!note)throw Error('Missing portable mode '+id)
  return '<details id="opt-'+id+'"><summary>'+escape(name)+'</summary><p>'+escape(note)+'</p><a href="vendors/?mode='+id+'">Compare all offers ↗</a></details>'
}).join('')+'</div></details>'
const page='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Harbor Beach · Transport decisions</title><style>'+style+'</style></head><body><main class="wrap" id="app">'+portableAnswers.replace('<div class="guide">',nav+'<div class="guide">').replace(/<\/div>\s*$/,()=>options+'</div>')+'</main><dialog id="tool"><button type="button" id="close">← Back to weekend picks</button><iframe title="Trip tools" id="view"></iframe></dialog>'+script('window.tripData='+json({rows:blocks,gear,img:assets,network:data,pages,paths})+';\n'+logic)+'</body></html>'
const entry = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)]
if(entry.length!==1)throw Error('Incomplete portable script or unescaped content')
new Script(entry[0][1],{filename:'portable-guide'})
for (const category of Object.keys(modes))if(!page.includes('id="opt-'+category+'"'))throw Error('Missing mode '+category)
for(const [name,html] of Object.entries(pages)){
  for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1],{filename:name})
  if(/<script\b[^>]*\bsrc=|<link\b[^>]*rel="stylesheet"/i.test(html))throw Error('External app dependency '+name)
}
if(process.argv[2]){
  const out=resolve(process.argv[2])
  if(!out.endsWith('.html')||out.startsWith(fileURLToPath(new URL('../',import.meta.url))))throw Error('Use an .html path outside the checkout')
  writeFileSync(out,page)
}
console.log('Portable guide. '+(Object.keys(assets).length+Object.keys(gear).length)+' photos, '+blocks.length+' records. Maps, date planner and comparison scripts included. '+page.length+' chars.' )
