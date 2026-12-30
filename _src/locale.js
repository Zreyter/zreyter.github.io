// Remember an explicit choice on both Zreyter hosts. A language-specific URL
// always wins. Only a later visit to the unqualified home uses the saved choice.
;(()=>{
 const key='zreyter-language'
 const shared=['zreyter.com','www.zreyter.com','lab.zreyter.com'].includes(location.hostname)
 const current=new URL(location.href)
 const english=document.documentElement.lang==='en'
 function save(value){
  try{localStorage.setItem(key,value)}catch{}
  if(shared)try{document.cookie=key+'='+value+'; Domain=zreyter.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure'}catch{}
 }
 function preference(){
  try{
   const cookie=shared&&document.cookie.split('; ').find(p=>p.startsWith(key+'='))?.split('=')[1]
   return cookie||localStorage.getItem(key)
  }catch{return null}
 }
 if(current.searchParams.get('lang')==='es'||current.searchParams.get('lang')==='en'){
  const requested=current.searchParams.get('lang')
  current.searchParams.delete('lang')
  save(requested)
  if((requested==='en')!==english){
   current.pathname=new URL(document.querySelector('link[hreflang="'+requested+'"]').href).pathname
   location.replace(current);return
  }
  history.replaceState(history.state,'',current)
 }else if(current.pathname==='/'&&preference()==='en'){
  current.pathname='/en/'
  location.replace(current);return
 }
 function sync(){
  for(const link of document.querySelectorAll('[data-language]')){
   const url=new URL(link.dataset.language,location.origin)
   if(!link.closest('#caseStudy'))url.hash=location.hash
   link.href=url.pathname+url.hash
  }
 }
 document.addEventListener('DOMContentLoaded',sync)
 window.addEventListener('hashchange',sync)
 window.addEventListener('pageshow',sync)
 document.addEventListener('click',event=>{
  const link=event.target.closest?.('[data-language]')
  if(!link||event.defaultPrevented)return
  sync()
  const target=english?'es':'en'
  save(target)
  const url=new URL(link.href)
  // Do not transfer form data, editor content or search parameters.
  const hash=window.labScenarioHash?.()
  if(hash)url.hash=hash
  if(preference()!==target)url.searchParams.set('lang',target)
  link.href=url.pathname+url.search+url.hash
 },true)
})()
