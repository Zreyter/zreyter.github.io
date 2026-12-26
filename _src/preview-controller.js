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
const pictures=(()=>{
 const primary=new Set(['excavadora','isp','snort','terrario'])
 const group=slug=>primary.has(slug)?'featured':'catalog'
 async function frame(canvas,slug){
  const {paint}=await loadModule(group(slug))
  if(!canvas.isConnected)return
  canvas.width=1080;canvas.height=660
  paint({ctx:canvas.getContext('2d'),slug,w:1080,h:660,time:1.45,look:0})
 }
 async function art(canvas,slug){
  const {drawProjectArt}=await loadModule('art')
  if(!canvas.isConnected)return
  canvas.width=320;canvas.height=120;canvas.className='pixelArt'
  drawProjectArt(canvas,slug)
 }
 const visible=new Set(),near=new Set(),cards=new Map()
 const preference=matchMedia('(prefers-reduced-motion: reduce)')
 const key='zreyter-preview-motion'
 const buttons=document.querySelectorAll('[data-motion]')
 let paused=preference.matches||!!navigator.connection?.saveData
 try{
  const saved=localStorage.getItem(key)
  if(saved==='off'||(saved==='on'&&!preference.matches))paused=saved==='off'
 }catch{}
 let id=0,timer=0
 const blocked=()=>document.hidden||document.querySelector('dialog[open]')
 function resize(card){
  const {node,canvas}=card
  const ratio=Math.min(devicePixelRatio||1,2,1080/Math.max(node.clientWidth,1))
  const w=Math.round(node.clientWidth*ratio),h=Math.round(node.clientHeight*ratio)
  if(w&&h&&(card.w!==w||card.h!==h)){
   card.w=canvas.width=w;card.h=canvas.height=h
   card.paint(card)
  }
 }
 function queue(){
  if(!id&&!timer&&visible.size&&!paused&&!blocked())id=requestAnimationFrame(tick)
 }
 function tick(now){
  id=0
  if(paused||blocked()||!visible.size)return
  let delay=100
  for(const card of visible){
   const interval=1000/(card.active?30:card.fast?22:14)
   if(!card.last||now-card.last>=interval-3){
    if(card.last)card.time+=Math.min(.15,(now-card.last)/1000)
    card.last=now
    card.paint(card)
   }
   delay=Math.min(delay,interval-(now-card.last))
  }
  timer=setTimeout(()=>{timer=0;queue()},Math.max(0,delay-12))
 }
 function restart(){
  clearTimeout(timer);timer=0
  cancelAnimationFrame(id);id=0
  for(const card of visible)card.last=0
  queue()
 }
 function updateButtons(){
  for(const b of buttons){
   b.hidden=false
   b.setAttribute('aria-label',paused?'Reproducir miniaturas':'Pausar miniaturas')
   b.title=b.getAttribute('aria-label')
   b.classList.toggle('stopped',paused)
   b.querySelector('span').textContent=paused?'Reproducir':'Pausar'
  }
  restart()
 }
 const sizes='ResizeObserver' in window?new ResizeObserver(entries=>{
  for(const {target} of entries){
   const card=cards.get(target)
   if(visible.has(card))resize(card)
  }
 }):null
 function release(card){
  visible.delete(card)
  sizes?.unobserve(card.node)
  if(card.canvas){
   card.canvas.remove()
   card.canvas.width=card.canvas.height=0
   card.canvas=card.ctx=null
   card.w=card.h=0
  }
 }
 // Import once per group just before it enters the viewport. Allocate a drawing
 // surface only for visible cards. Recheck visibility after an asynchronous load.
 async function activate(card){
  if(blocked()||!card.inside||visible.has(card)||card.loading)return
  card.loading=true
  try{
   const {node,slug}=card
   let renderer
   try{renderer=await loadModule(group(slug))}catch{}
   if(!card.inside||blocked()||!node.clientWidth)return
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
   card.last=0
   resize(card)
   visible.add(card)
   sizes?.observe(node)
   queue()
  }catch{
   release(card)
  }finally{card.loading=false}
 }
 function resume(){
  if(!blocked())for(const card of near)activate(card)
  restart()
 }
 function mount(){
  const viewport='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const entry of entries){
    const card=cards.get(entry.target)
    card.inside=entry.isIntersecting
    if(card.inside)activate(card)
    else visible.delete(card)
   }
   if(!visible.size)restart()
  }):null
  const vicinity=viewport&&new IntersectionObserver(entries=>{
   for(const entry of entries){
    const card=cards.get(entry.target)
    if(entry.isIntersecting){
     near.add(card)
     if(!blocked()&&!navigator.connection?.saveData)loadModule(group(card.slug)).catch(()=>{})
    }else{
     near.delete(card)
     card.inside=false
     release(card)
    }
   }
  },{rootMargin:'160px 0px'})
  for(const node of document.querySelectorAll('.art[data-scene]')){
   const slug=node.dataset.scene
   const card={node,slug,time:0,look:0,fast:['excavadora','laberinto','persecucion'].includes(slug)}
   cards.set(node,card)
   const parent=node.closest('.feature,article')
   const over=()=>{card.active=true}
   const out=()=>{card.active=false;card.target=0}
   if(slug==='excavadora'||slug==='laberinto'){
    parent.addEventListener('pointermove',e=>{
     if(e.pointerType==='touch'||paused)return
     const box=node.getBoundingClientRect()
     card.target=2*Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))-1
    })
   }
   for(const type of ['pointerenter','focusin'])parent.addEventListener(type,over)
   for(const type of ['pointerleave','pointercancel','focusout'])parent.addEventListener(type,out)
   if(viewport){
    viewport.observe(node)
    vicinity.observe(node)
   }else{
    near.add(card);card.inside=true;activate(card)
   }
  }
  if(!sizes)window.addEventListener('resize',()=>visible.forEach(resize))
  for(const b of buttons)b.addEventListener('click',()=>{
   paused=!paused
   try{localStorage.setItem(key,paused?'off':'on')}catch{}
   updateButtons()
  })
  updateButtons()
  for(const dialog of document.querySelectorAll('dialog'))new MutationObserver(resume).observe(dialog,{attributes:true,attributeFilter:['open']})
  document.addEventListener('visibilitychange',resume)
  window.addEventListener('pageshow',resume)
  preference.addEventListener('change',e=>{
   paused=e.matches||!!navigator.connection?.saveData
   try{if(localStorage.getItem(key)==='off')paused=true}catch{}
   updateButtons()
  })
 }
 afterIntro.then(mount)
 return {art,frame}
})()
