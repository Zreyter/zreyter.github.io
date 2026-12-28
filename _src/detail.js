const el=id=>document.getElementById(id)
const sheet=el('caseStudy'),modal=el('demo'),visual=el('caseVisual')
let tabs=[],slides=[],active=null,current=null,pictures,slide=0,startPoint
function clearVisual(){
 const canvas=visual.querySelector('canvas')
 if(canvas)canvas.width=canvas.height=0
 visual.replaceChildren()
}
export function clear(){
 active=null
 startPoint=null
 clearVisual()
}
export {display}
function setGallery(item,extra){
 const bar=el('caseSlides')
 const preview={title:extra.length?'Vista':'Vista previa', mode:'preview',caption:item.caption}
 slides=[...(active==='excavadora'?[preview,...extra]:[...extra,preview]),
  {title:'Arquitectura',mode:'diagram',caption:item.steps.map(s=>s[0]).join(' → ')},
  {title:extra.length?'Arte':'Ilustración',mode:'art',caption:item.art}
 ]
 tabs=slides.map(({title},i)=>{
  const tab=document.createElement('button')
  tab.type='button'
  tab.textContent=title
  tab.onclick=()=>{if(i!==slide)slideTo(i)}
  return tab
 })
 bar.classList.toggle('hasMedia',Boolean(extra.length))
 bar.replaceChildren(...tabs)
}
function resultTable(record){
 const table=document.createElement('table')
 table.className='results'
 table.createCaption().textContent=record.heading
 function row(section,values,head=false){
  const tr=section.insertRow()
  values.forEach((value,i)=>{
   const cell=document.createElement(head||!i?'th':'td')
   if(head||!i)cell.scope=head?'col':'row'
   cell.textContent=value
   tr.append(cell)
  })
 }
 if(record.headers)row(table.createTHead(),record.headers,true)
 const body=table.createTBody()
 record.rows.forEach(values=>row(body,values))
 return table
}
const glyphs=[
 'M3 4h18v12H3zM8 20h8M12 16v4',
 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3',
 'M3 4h18v6H3zM3 14h18v6H3zM6 7h.5M6 17h.5M10 7h7M10 17h7',
 'M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0M8 12l3 3 5-6'
]
function diagram(steps){
 const parts=steps.map(([title,note],i)=>{
  const x=[12,242,242,12][i],y=i<2?10:152
  return `<g transform="translate(${x} ${y})">
   <rect width="196" height="106" rx="14" fill="#211c3c" stroke="#6f559e"/>
   <path d="${glyphs[i]}" transform="translate(13 11) scale(.93)" fill="none" stroke="${i===3?'#6ceace':'#c7a6ff'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
   <text x="178" y="28" text-anchor="end" fill="#b899ee" font-family="monospace" font-size="13">0${i+1}</text>
   <text x="14" y="60" fill="#fff" font-size="18" font-weight="650">${title}</text>
   <text x="14" y="84" fill="#d3cae5" font-size="13">${note}</text>
  </g>`
 }).join('')
 return `<svg class="caseDiagram" role="img" aria-label="${steps.map(s=>s.join(', ')).join('. ')}" viewBox="0 0 450 268">
 ${parts}<path d="M212 63h25l-6 -6m6 6-6 6M340 120v27l-6-6m6 6 6-6M238 205h-25l6-6m-6 6 6 6" stroke="#a985f5" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>`
}
function slideTo(value){
 slide=(value+tabs.length)%tabs.length
 const item=current
 tabs.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===slide)))
 const record=slides[slide],label=record.caption
 el('caseCaption').textContent=label
 el('caseIndex').textContent=(slide+1)+' / '+tabs.length
 clearVisual()
 const full=el('caseFull')
 full.hidden=!record.src
 full.removeAttribute('href')
 if(record.src){
  const image=new Image()
  image.alt=record.alt
  image.className='evidenceImg'
  image.decoding='async'
  image.src=record.src
  full.href=record.original||record.src
  visual.append(image)
  return
 }
 if(record.rows){visual.append(resultTable(record));return}
 if(record.mode==='diagram'){visual.innerHTML=diagram(item.steps);return}
 const slug=active
 const canvas=document.createElement('canvas')
 canvas.setAttribute('role','img')
 canvas.setAttribute('aria-label',label)
 visual.append(canvas)
 const preview=record.mode==='preview'
 const loading=document.createElement('span')
 loading.textContent='Cargando vista…'
 loading.setAttribute('role','status')
 visual.append(loading)
 const render=preview ? pictures.frame : pictures.art
 render(canvas,slug).then(()=>loading.remove()).catch(()=>{
  if(!canvas.isConnected)return
  canvas.remove()
  loading.textContent='No se pudo cargar la imagen. '
  const retry=document.createElement('button')
  retry.type='button'
  retry.textContent='Reintentar'
  retry.onclick=()=>slideTo(slide)
  loading.append(retry)
 })
}
function display(slug,item,stack,media){
 current=item
 active=slug
 pictures=media
 startPoint=null
 setGallery(item,item.records||[])
 el('caseChallenge').textContent=item.challenge
 el('caseRole').textContent=item.role
 el('caseTech').textContent=item.tech
 el('caseProof').textContent=item.evidence
 el('caseStack').replaceChildren(...stack.split(' · ').map(t=>{
  const chip=document.createElement('i');chip.textContent=t;return chip
 }))
 const repo=el('caseRepo')
 repo.hidden=!item.repo
 if(item.repo){
  repo.href='https://github.com/Zreyter/'+item.repo
  repo.querySelector('span').textContent=item.repoLabel||'Repositorio'
 }else repo.removeAttribute('href')
 slideTo(0)
 el('caseBody').scrollTop=0
}
el('casePrev').onclick=()=>slideTo(slide-1)
el('caseNext').onclick=()=>slideTo(slide+1)
sheet.addEventListener('keydown',e=>{
 if(!active||modal.open||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();slideTo(slide+(e.key==='ArrowLeft'?-1:1))
  if(tabs.includes(e.target))tabs[slide].focus()
 }
})
visual.addEventListener('pointerdown',e=>{
 if(!active||!e.isPrimary)return
 startPoint=[e.clientX,e.clientY]
 visual.setPointerCapture?.(e.pointerId)
})
visual.addEventListener('pointercancel',()=>{startPoint=null})
visual.addEventListener('pointerup',e=>{
 if(!e.isPrimary||!startPoint)return
 const dx=e.clientX-startPoint[0],dy=e.clientY-startPoint[1]
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)slideTo(slide+(dx<0?1:-1))
 startPoint=null
})
