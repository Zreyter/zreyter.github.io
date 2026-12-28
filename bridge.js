// Keep navigation native, including downloads, fragments and modified clicks.
// Establish a connection only when someone points to a link to the other site.
;(()=>{
 const origins=new Set(['https://zreyter.com','https://www.zreyter.com','https://lab.zreyter.com','https://zreyter-lab.zralcachofa.chatgpt.site'])
 if(!origins.has(location.origin))return
 const connected=new Set()
 function warm(event){
  const link=event.target.closest?.('a[href^="https://"]')
  if(!link||link.hasAttribute('download')||document.hidden||navigator.connection?.saveData)return
  const other=link.origin
  if(other===location.origin||!origins.has(other)||connected.has(other))return
  connected.add(other)
  const hint=document.createElement('link')
  hint.rel='preconnect'
  hint.href=other
  document.head.append(hint)
 }
 for(const type of ['pointerover','focusin','pointerdown'])document.addEventListener(type,warm,{passive:true})
 addEventListener('pageshow',e=>{if(e.persisted)connected.clear()})
 // The first visit must not wait for storage. Normal browser caching still
 // works in private contexts or on hosts without service worker support.
 function register(){
  try{
   const sw=navigator.serviceWorker
   if(!sw||sw.controller)return
   sw.register('/sw.js',{scope:'/'}).catch(()=>{})
  }catch{}
 }
 if(document.readyState==='complete')register()
 else addEventListener('load',register,{once:true})
})()
