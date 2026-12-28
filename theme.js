(()=>{
 const key='zreyter-theme'
 const root=document.documentElement
 const shared=['zreyter.com','www.zreyter.com','lab.zreyter.com'].includes(location.hostname)
 const current=new URL(location.href)
 const requested=current.searchParams.get('theme')
 function valid(value){return value==='light'||value==='dark'}
 function saved(){
  try{
   if(shared){
    const value=document.cookie.split('; ').find(pair=>pair.startsWith(key+'='))?.split('=')[1]
    if(valid(value))return value
   }
   return localStorage.getItem(key)
  }catch{return null}
 }
 function updateLinks(scope=document){
  // Read the cookie at most once per refresh, even with all cards visible.
  let synced=false
  if(shared)try{
   synced=document.cookie.split('; ').includes(key+'='+root.dataset.theme)
  }catch{}
  for(const a of scope.querySelectorAll('a[href^="https://"]')){
   if(a.origin===location.origin||!['zreyter.com','lab.zreyter.com','zreyter-lab.zralcachofa.chatgpt.site'].includes(a.hostname))continue
   const url=new URL(a.href)
   if(synced&&url.hostname.endsWith('zreyter.com'))url.searchParams.delete('theme')
   else url.searchParams.set('theme',root.dataset.theme)
   if(url.href!==a.href)a.href=url.href
  }
 }
 function apply(theme,persist){
  root.dataset.theme=theme
  if(persist){
   try{localStorage.setItem(key,theme)}catch{}
   if(shared)try{document.cookie=key+'='+theme+'; Domain=zreyter.com; Path=/; Max-Age=31536000; Secure; SameSite=Lax'}catch{}
  }
  const light=theme==='light'
  document.querySelector('meta[name=theme-color]').content=light?'#f9f6ff':'#0d0913'
  const button=document.getElementById('theme')
  if(button){
   button.title=light?'Activar modo oscuro':'Activar modo claro'
   button.setAttribute('aria-label',button.title)
  }
  if(document.body)updateLinks()
 }
 const previous=saved()
 const initial=valid(requested)?requested:valid(previous)?previous:matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'
 apply(initial,valid(requested)||valid(previous))
 if(valid(requested)){
  current.searchParams.delete('theme')
  history.replaceState(history.state,'',current)
 }
 window.updateThemeLinks=updateLinks
 document.addEventListener('DOMContentLoaded',()=>{
  apply(root.dataset.theme,false)
  document.getElementById('theme').addEventListener('click',()=>apply(root.dataset.theme==='light'?'dark':'light',true),true)
 })
 function refresh(){
  const theme=saved()
  if(valid(theme)&&theme!==root.dataset.theme)apply(theme,false)
 }
 window.addEventListener('pageshow',refresh)
 window.addEventListener('focus',refresh)
 window.addEventListener('storage',refresh)
})()
