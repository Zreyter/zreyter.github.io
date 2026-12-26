(()=>{
 const header=document.querySelector('header')
 const menu=document.getElementById('menu')
 const anchors=[...header.querySelectorAll('nav a[href^="#"]')]
 const sections=[...document.querySelectorAll('main section[id]')]
 let last=window.scrollY,current=null,pending=false
 function refresh(){
  pending=false
  const y=Math.max(0,window.scrollY)
  const maxY=Math.max(1,document.documentElement.scrollHeight-innerHeight)
  document.getElementById('progress').style.transform='scaleX('+Math.min(1,y/maxY)+')'
  const open=menu.getAttribute('aria-expanded')==='true'
  if(y<105||open||document.getElementById('caseStudy')?.open||y<last-6||header.querySelector(':focus-visible')){
   header.classList.remove('away')
   last=y
  }else if(y>last+14){
   header.classList.add('away')
   last=y
  }
  let id=''
  for(const section of sections){
   if(section.getBoundingClientRect().top<=Math.max(110,innerHeight*.26))id=section.id
  }
  if(y+innerHeight>=document.documentElement.scrollHeight-3)id=location.hash==='#perfil'&&document.getElementById('perfil').getBoundingClientRect().top>0?'perfil':'contacto'
  if(id!==current){
   for(const a of anchors){
    if(a.hash==='#'+id)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
   }
   current=id
  }
 }
 function schedule(){
  if(!pending){pending=true;requestAnimationFrame(refresh)}
 }
 header.addEventListener('focusin',()=>header.classList.remove('away'))
 header.addEventListener('click',()=>header.classList.remove('away'))
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('pageshow',schedule)
 addEventListener('hashchange',schedule)
 new ResizeObserver(schedule).observe(document.body)
 refresh()
 document.querySelector('.techList').addEventListener('pointerup',event=>{
  const item=event.target.closest('li')
  if(!item||event.pointerType==='mouse')return
  item.classList.add('lit')
  setTimeout(()=>item.classList.remove('lit'),1250)
 })
})()
