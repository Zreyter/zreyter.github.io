// Keep keyboard, modified clicks, downloads and ordinary anchor links native.
;(()=>{
 const root=document.documentElement
 const hosts=new Set(['zreyter.com','www.zreyter.com','lab.zreyter.com','zreyter-lab.zralcachofa.chatgpt.site'])
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const lab=!!document.querySelector('header .brand')
 let timer=0,reset=0
 function restore(){
  clearTimeout(timer);clearTimeout(reset)
  timer=0
  root.classList.remove('leaving')
 }
 addEventListener('pageshow',restore)
 addEventListener('pagehide',restore)
 addEventListener('keydown',e=>{if(e.key==='Escape')restore()})
 document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||reduced.matches)return
  const a=event.target.closest('a[href]')
  if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return
  const url=new URL(a.href)
  if(url.origin===location.origin){
   if(!lab||url.pathname===location.pathname||!/^\/[a-z0-9-]*(\.html)?$/.test(url.pathname))return
  }else if(url.protocol!=='https:'||!hosts.has(url.hostname))return
  event.preventDefault()
  if(timer)return
  root.classList.add('leaving')
  timer=setTimeout(()=>location.assign(url.href),125)
  reset=setTimeout(restore,1600)
 })
})()
