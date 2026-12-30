;(()=>{
 const sheet=el('caseStudy'),modal=el('demo')
 const requests=new Map()
 let active,trigger,detail,selected
 function request(slug){
  if(!requests.has(slug)){
   const url=new URL('cases/'+slug+caseSuffix+'.json?v='+caseVersions[slug],assetRoot)
   const item=fetch(url).then(response=>{
    if(!response.ok)throw Error('HTTP '+response.status)
    return response.json()
   }).catch(error=>{requests.delete(slug);throw error})
   requests.set(slug,item)
  }
  return requests.get(slug)
 }
 async function display(slug){
  const ticket=active={slug}
  const alternate=sheet.querySelector('[data-language]')
  alternate.href=alternate.dataset.language=otherRoot+slug+'/'
  const i=projectsBySlug.get(slug)
  const [name,category,stack]=data[i]
  // Direct links can download the selected case during the intro.
  const content=Promise.all([loadModule('detail'),request(slug)]).catch(()=>null)
  await afterIntro
  if(active!==ticket)return
  if(!trigger){
   if(cards[i].hidden)filters.firstElementChild.click()
   trigger=cards[i].querySelector('.caseOpen')
   trigger.scrollIntoView({block:'center',behavior:'instant'})
  }
  detail?.clear()
  el('caseTitle').textContent=name
  el('caseCategory').textContent=category
  el('caseRepo').hidden=el('caseBody').hidden=el('caseRetry').hidden=true
  el('caseStatus').hidden=false
  el('caseNotice').textContent='Cargando ficha…'
  const live=el('caseLab')
  live.hidden=!labPages[name]
  el('caseLocal').hidden=!live.hidden
  if(!live.hidden)live.href=labRoot+slug
  else live.removeAttribute('href')
  window.updateThemeLinks(sheet)
  if(!sheet.open)sheet.showModal()
  document.querySelector('header').classList.remove('away')
  el('caseClose').focus({preventScroll:true})
  const result=await content
  if(active!==ticket||!sheet.open)return
  if(!result){
   el('caseNotice').textContent='No se pudo cargar la ficha. Comprueba tu conexión.'
   el('caseRetry').hidden=false
   return
  }
  detail=result[0]
  el('caseStatus').hidden=true
  el('caseBody').hidden=false
  detail.display(slug,result[1],stack,pictures)
 }
 function route(){
  const slug=location.pathname.startsWith(caseRoot)?location.pathname.slice(caseRoot.length).split('/')[0]:
   location.hash.startsWith('#proyecto/')&&location.hash.slice(10)
  if(projectsBySlug.has(slug)){
   if(active?.slug!==slug){
    if(active)trigger=null
    display(slug)
   }
  }else if(active){
   active=null
   if(modal.open)modal.close()
   if(sheet.open)sheet.close()
   detail?.clear()
   trigger?.focus({preventScroll:true})
   trigger=null
  }
 }
 function dismiss(){
  if(history.state?.inPortfolio)history.back()
  else{
   history.replaceState({filter:history.state?.filter},'',home+'#proyectos')
   route()
  }
 }
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[data-slug]')
  if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
  if(!projectsBySlug.has(link.dataset.slug))return
  e.preventDefault()
  trigger=link
  history.pushState({inPortfolio:true,filter:history.state?.filter},'',link.pathname)
  route()
 })
 el('caseClose').onclick=dismiss
 el('caseRetry').onclick=()=>display(active.slug)
 sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
 for(const dialog of [sheet,modal])dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const box=dialog.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom){
   if(dialog===sheet)dismiss()
   else modal.close()
  }
 })
 async function openDemo(slug){
  selected=slug
  el('project').textContent=data[projectsBySlug.get(slug)][0]
  el('hint').textContent='Cargando demo…'
  el('play').replaceChildren()
  el('reset').disabled=true
  if(!modal.open)modal.showModal()
  try{
   const demo=await loadModule('demos')
   if(!modal.open||slug!==selected)return
   demo.start(slug)
   el('reset').textContent='↻ Reiniciar'
  }catch{
   el('hint').textContent='No se pudo cargar la demo. Comprueba tu conexión.'
   el('reset').textContent='Reintentar'
  }finally{
   el('reset').disabled=false
  }
 }
 work.addEventListener('click',e=>{
  const b=e.target.closest('[data-demo]')
  if(b)openDemo(projectSlug(data[Number(b.dataset.demo)]))
 })
 el('caseLocal').onclick=()=>openDemo(active.slug)
 el('close').onclick=()=>modal.close()
 el('reset').onclick=()=>openDemo(selected).then(()=>{if(modal.open)el('reset').focus()})
 for(const type of ['popstate','hashchange','pageshow'])window.addEventListener(type,route)
 route()
})()
