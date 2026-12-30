// Keep each draft in memory. No submission, storage or transfer via a URL.
;(()=>{
 const dialog=el('quote'),form=el('quoteForm'),ready=el('quoteReady')
 const service=el('quoteService'),brief=el('quoteBrief'),when=el('quoteWhen'),budget=el('quoteBudget')
 const message=el('quoteMessage'),status=el('quoteStatus'),copy=el('quoteCopy')
 const hints={
  web:'Quiero mostrar el menú de mi cafetería y recibir pedidos por WhatsApp.',
  python:'Cada viernes junto tres archivos de Excel y calculo el total vendido por producto.',
  errores:'Al confirmar un pedido desde el celular, el botón se queda cargando.',
  soporte:'Necesito actualizar el catálogo de mi sitio una vez al mes.'
 }
 const drafts=new Map()
 let current
 function choose(key,fromForm=false){
  if(current!==key){
   if(current)drafts.set(current,[brief.value,when.value,budget.value,message.value,ready.hidden])
   const [text='',date='',amount='',draft='',editing=true]=drafts.get(key)||[]
   current=key
   brief.value=text
   when.value=date
   budget.value=amount
   message.value=draft
   ready.hidden=fromForm||editing
   form.hidden=!ready.hidden
  }
  service.value=key
  brief.placeholder=hints[key]
  brief.setCustomValidity('')
  status.textContent=''
 }
 el('quoteLink').href=document.querySelector('#contacto a[href*="linkedin.com"]').href
 for(const opener of document.querySelectorAll('[data-quote]')){
  opener.addEventListener('click',()=>{
   choose(opener.dataset.quote)
   dialog.showModal()
   dialog.scrollTop=0
  })
 }
 el('quoteClose').onclick=()=>dialog.close()
 service.onchange=()=>choose(service.value,true)
 brief.oninput=()=>brief.setCustomValidity('')
 form.onsubmit=e=>{
  e.preventDefault()
  if(!brief.value.trim()){
   brief.setCustomValidity('Describe brevemente lo que necesitas.')
   brief.reportValidity()
   return
  }
  const label=service.selectedOptions[0].textContent
  message.value=['Hola, Jose. Me gustaría solicitar una cotización de '+(label.startsWith('Python')?label:label[0].toLowerCase()+label.slice(1))+'.','',
   brief.value.trim(),...(when.value.trim()?['Plazo deseado: '+when.value.trim()]:[]),
   ...(budget.value.trim()?['Presupuesto: '+budget.value.trim()]:[]),'',
   '¿Me podrías indicar el costo y el tiempo de entrega? Gracias.'].join('\n')
  form.hidden=true
  ready.hidden=false
  status.textContent=''
  dialog.scrollTop=0
  copy.focus({preventScroll:true})
 }
 el('quoteEdit').onclick=()=>{
  ready.hidden=true
  form.hidden=false
  dialog.scrollTop=0
  service.focus({preventScroll:true})
 }
 message.oninput=()=>{status.textContent=''}
 copy.onclick=async()=>{
  const text=message.value.trim()
  if(!text){
   status.textContent='Escribe un mensaje antes de copiarlo.'
   message.focus()
   return
  }
  try{
   await navigator.clipboard.writeText(text)
   if(message.value.trim()===text)status.textContent='Mensaje copiado. Pégalo en LinkedIn para enviarlo.'
  }catch{
   if(!dialog.open||ready.hidden)return
   message.focus()
   message.select()
   status.textContent='Copia el texto seleccionado y pégalo en LinkedIn.'
  }
 }
})()
