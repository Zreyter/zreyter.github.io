// Resolve lazy resources relative to the versioned entry script, including on deep links.
const assetRoot=new URL('.',document.currentScript.src)
const modules=new Map(),retries=new Map()
function loadModule(name){
 if(!modules.has(name)){
  const url=new URL(bundles[name],assetRoot)
  if(retries.has(name))url.searchParams.set('retry',retries.get(name))
  modules.set(name,import(url.href).catch(error=>{
   modules.delete(name)
   retries.set(name,(retries.get(name)||0)+1)
   throw error
  }))
 }
 return modules.get(name)
}
const afterIntro=new Promise(resolve=>{
 if(!document.getElementById('introQ'))return resolve()
 const observer=new MutationObserver(()=>{
  if(document.getElementById('introQ'))return
  observer.disconnect()
  resolve()
 })
 observer.observe(document.body,{childList:true})
})
// Both the SVG network and the thumbnails share the same suspension rules.
const activity=(()=>{
 const header=document.querySelector('header'),menu=document.getElementById('menu')
 const listeners=new Set()
 const touch=matchMedia('(pointer: coarse), (max-width: 820px)')
 const small=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4
 const state={touch,small,covered:true,scrolling:false,hidden:document.hidden,
  watch(fn){listeners.add(fn)}}
 let ready=false,away=false
 function sync(){
  state.hidden=away||document.hidden
  state.covered=!ready||state.hidden||menu.getAttribute('aria-expanded')==='true'||!!document.querySelector('dialog[open]')
  state.scrolling=header.classList.contains('scrolling')
  for(const fn of listeners)fn()
 }
 const changes=new MutationObserver(sync)
 changes.observe(menu,{attributes:true,attributeFilter:['aria-expanded']})
 changes.observe(header,{attributes:true,attributeFilter:['class']})
 for(const d of document.querySelectorAll('dialog'))changes.observe(d,{attributes:true,attributeFilter:['open']})
 document.addEventListener('visibilitychange',sync)
 addEventListener('pagehide',()=>{away=true;sync()})
 addEventListener('pageshow',()=>{away=false;sync()})
 touch.addEventListener('change',sync)
 if(small)header.classList.add('solid')
 afterIntro.then(()=>{ready=true;sync()})
 return state
})()

const pictures=(()=>{
 const primary=new Set(['excavadora','isp','snort','terrario'])
 const group=slug=>primary.has(slug)?'featured':'catalog'
 const density=()=>Math.min(devicePixelRatio||1,activity.small?1.25:activity.touch.matches?1.5:2)
 async function frame(canvas,slug){
  const {paint}=await loadModule(group(slug))
  if(!canvas.isConnected)return
  // Keep the original 18:11 framing, bounded by the actual dialog width.
  const units=Math.max(30,Math.min(60,Math.ceil(canvas.parentElement.clientWidth*density()/18)))
  canvas.width=18*units;canvas.height=11*units
  paint({ctx:canvas.getContext('2d'),slug,w:canvas.width,h:canvas.height,time:1.45,look:0})
 }
 async function art(canvas,slug){
  const {drawProjectArt}=await loadModule('art')
  if(!canvas.isConnected)return
  canvas.width=320;canvas.height=120;canvas.className='pixelArt'
  drawProjectArt(canvas,slug)
 }
 const visible=new Set(),cards=new Map()
 const preference=matchMedia('(prefers-reduced-motion: reduce)')
 const key='zreyter-preview-motion'
 const buttons=document.querySelectorAll('[data-motion]')
 function initialPause(){
  if(preference.matches)return true
  try{
   const saved=localStorage.getItem(key)
   if(saved==='on'||saved==='off')return saved==='off'
  }catch{}
  return !!navigator.connection?.saveData
 }
 let paused=initialPause()
 function resize(card){
  if(activity.covered||!card.paint||!visible.has(card))return
  const {node,canvas}=card
  const width=node.clientWidth,height=node.clientHeight
  if(!width||!height)return
  const maxPixels=activity.small?150000:activity.touch.matches?230000:450000
  const ratio=Math.min(density(),1080/width,Math.sqrt(maxPixels/(width*height)))
  const w=Math.round(width*ratio),h=Math.round(height*ratio)
  if(card.w===w&&card.h===h)return
  if(card.w!==w)canvas.width=card.w=w
  if(card.h!==h)canvas.height=card.h=h
  card.paint(card)
  card.last=performance.now()
 }
 // Recalculate priorities only on a change of visibility, interaction or load.
 // A repeated project gets one animated view, with a still in other layouts.
 let moving=[],id=0,timer=0,scheduled=false
 let slow=false,strikes=0,stableSince=0
 function replan(){
  if(scheduled)return
  scheduled=true
  queueMicrotask(()=>{
   scheduled=false
   clearTimeout(timer);timer=0
   cancelAnimationFrame(id);id=0
   const previous=moving
   moving=[]
   if(paused||activity.covered||activity.scrolling)return
   const light=activity.small||slow,compact=activity.touch.matches
   const limit=light?2:compact?3:6
   const sorted=Array.from(visible).filter(c=>c.paint&&c.w&&(c.active||c.fraction>=.15))
   sorted.sort((a,b)=>Number(b.active)-Number(a.active)||b.fraction-a.fraction)
   const seen=new Set(),now=performance.now()
   for(const card of sorted){
    if(seen.has(card.slug))continue
    seen.add(card.slug)
    const fps=card.active?(light?20:30):light?(card.fast?12:10):compact?(card.fast?15:12):(card.fast?20:15)
    card.interval=1000/fps
    if(!previous.includes(card))card.last=now
    moving.push(card)
    if(moving.length===limit)break
   }
   if(moving.length)id=requestAnimationFrame(tick)
  })
 }
 function tick(now){
  id=0
  if(paused||activity.covered||activity.scrolling||!moving.length)return
  const start=performance.now()
  let delay=Infinity,draws=0,late=0
  for(const card of moving){
   const elapsed=now-card.last
   if(elapsed>=card.interval-2){
    late=Math.max(late,elapsed-card.interval)
    card.time+=Math.min(.15,elapsed/1000)
    card.last=now
    card.paint(card)
    draws++
   }
   delay=Math.min(delay,card.interval-(now-card.last))
  }
  // Leave time in a 60 Hz frame for input, layout and compositing. Require
  // sustained pressure to downgrade and several stable seconds to recover.
  const cost=performance.now()-start
  if(draws){
   if(cost>7||late>32){
    strikes=Math.min(3,strikes+1);stableSince=0
    if(!slow&&strikes===3){slow=true;replan();return}
   }else{
    strikes=Math.max(0,strikes-1)
    if(!stableSince)stableSince=now
    if(slow&&now-stableSince>4500){slow=false;stableSince=0;replan();return}
   }
  }
  timer=setTimeout(()=>{timer=0;id=requestAnimationFrame(tick)},Math.max(0,delay-cost-12))
 }
 function updateButtons(){
  for(const b of buttons){
   b.hidden=false
   b.setAttribute('aria-label',paused?'Reproducir miniaturas':'Pausar miniaturas')
   b.title=b.getAttribute('aria-label')
   b.classList.toggle('stopped',paused)
   b.querySelector('span').textContent=paused?'Reproducir':'Pausar'
  }
  replan()
 }
 const sizes='ResizeObserver' in window?new ResizeObserver(entries=>{
  for(const {target} of entries)resize(cards.get(target))
 }):null
 function release(card){
  clearTimeout(card.releaseTimer);card.releaseTimer=0
  if(!card.canvas)return
  sizes?.unobserve(card.node)
  card.canvas.remove()
  card.canvas.width=card.canvas.height=0
  card.canvas=card.ctx=card.paint=null
  card.w=card.h=0
 }
 async function activate(card){
  if(activity.covered||!visible.has(card)||card.loading)return
  if(card.paint){resize(card);return}
  card.loading=true
  try{
   const {node,slug}=card
   let renderer
   try{renderer=await loadModule(group(slug))}catch{}
   if(activity.covered||!visible.has(card)||!node.clientWidth)return
   if(!card.canvas){
    const canvas=document.createElement('canvas')
    const ctx=canvas.getContext('2d')
    if(!ctx)return
    card.canvas=canvas;card.ctx=ctx
    node.append(canvas)
   }
   if(!renderer){
    await art(card.canvas,slug)
    return
   }
   card.canvas.className=''
   card.paint=renderer.paint
   resize(card)
   sizes?.observe(node)
   replan()
  }catch{
   release(card)
  }finally{card.loading=false}
 }
 function resume(){
  stableSince=0;strikes=0
  if(activity.hidden)cards.forEach(release)
  else if(!activity.covered&&!activity.scrolling)visible.forEach(activate)
  replan()
 }
 function enter(card,fraction){
  card.fraction=fraction
  if(fraction>0){
   clearTimeout(card.releaseTimer);card.releaseTimer=0
   if(!visible.has(card)){visible.add(card);activate(card)}
  }else if(visible.delete(card)){
   card.active=false;card.target=0
   // A short grace period avoids reallocating a surface on a small scroll reversal.
   if(card.canvas)card.releaseTimer=setTimeout(()=>release(card),activity.small?180:450)
  }
 }
 function mount(){
  const viewport='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const entry of entries)enter(cards.get(entry.target),entry.isIntersecting?(entry.intersectionRatio??1):0)
   replan()
  },{threshold:[0,.01,.15,.5,.85,1]}):null
  const vicinity=viewport&&new IntersectionObserver(entries=>{
   for(const entry of entries){
    const card=cards.get(entry.target)
    if(entry.isIntersecting){
     if(!activity.covered&&!navigator.connection?.saveData)loadModule(group(card.slug)).catch(()=>{})
    }else if(!visible.has(card))release(card)
   }
  },{rootMargin:'160px 0px'})
  for(const node of document.querySelectorAll('.art[data-scene]')){
   const slug=node.dataset.scene
   const card={node,slug,time:0,look:0,active:false,fast:['excavadora','laberinto','persecucion'].includes(slug)}
   cards.set(node,card)
   const parent=node.closest('.feature,article')
   const highlight=()=>{
    const active=!!(card.hover||card.focus)
    if(card.active===active)return
    card.active=active
    if(!active)card.target=0
    replan()
   }
   if(slug==='excavadora'||slug==='laberinto'){
    parent.addEventListener('pointermove',e=>{
     if(e.pointerType==='touch'||paused||activity.scrolling||!visible.has(card))return
     const box=node.getBoundingClientRect()
     card.target=2*Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))-1
    })
   }
   parent.addEventListener('pointerenter',e=>{card.hover=e.pointerType!=='touch';highlight()})
   for(const type of ['pointerleave','pointercancel'])parent.addEventListener(type,()=>{card.hover=false;highlight()})
   parent.addEventListener('focusin',()=>{card.focus=true;highlight()})
   parent.addEventListener('focusout',()=>{card.focus=false;highlight()})
   viewport?.observe(node)
   vicinity?.observe(node)
  }
  if(!viewport){
   const measure=()=>{
    for(const [node,card] of cards){
     const rect=node.getBoundingClientRect()
     enter(card,rect.bottom>0&&rect.top<innerHeight&&rect.width?1:0)
    }
    replan()
   }
   addEventListener('scroll',measure,{passive:true})
   addEventListener('resize',measure)
   document.getElementById('filters')?.addEventListener('click',measure)
   measure()
  }
  addEventListener('resize',()=>{if(!activity.covered)visible.forEach(resize)})
  for(const b of buttons)b.addEventListener('click',()=>{
   paused=!paused
   try{localStorage.setItem(key,paused?'off':'on')}catch{}
   updateButtons()
  })
  updateButtons()
  activity.watch(resume)
  const preferences=()=>{paused=initialPause();updateButtons()}
  preference.addEventListener('change',preferences)
  navigator.connection?.addEventListener?.('change',preferences)
  addEventListener('online',resume)
 }
 afterIntro.then(mount)
 return {art,frame}
})()
