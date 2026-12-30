// Deep links are complete articles even before the gallery loads.
;(()=>{
 const el=id=>document.getElementById(id)
 const root=el('caseStudy'),slug=root.dataset.slug
 const data=JSON.parse(el('projectData').textContent)
 const modal=el('demo')
 const close=()=>modal.close()
 el('close').onclick=close
 modal.addEventListener('click',event=>{
  if(event.target!==modal)return
  const box=modal.getBoundingClientRect()
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)close()
 })
 async function open(){
  if(!modal.open)modal.showModal()
  el('project').textContent=el('caseTitle').textContent
  el('hint').textContent='Cargando demo…'
  el('play').replaceChildren()
  el('reset').disabled=true
  try{
   const demo=await loadModule('demos')
   if(!modal.open)return
   demo.start(slug)
   el('reset').textContent='↻ Reiniciar'
  }catch{
   el('hint').textContent='No se pudo cargar la demo. Comprueba tu conexión.'
   el('reset').textContent='Reintentar'
  }finally{el('reset').disabled=false}
 }
 el('caseLocal').onclick=el('reset').onclick=open
 loadModule('detail').then(module=>{
  module.display(slug,data,root.dataset.stack,pictures)
  el('caseSlides').parentElement.hidden=false
 }).catch(()=>{el('caseSlides').parentElement.hidden=true})
})()
