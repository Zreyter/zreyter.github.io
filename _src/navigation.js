;(()=>{
 const header=document.querySelector('header')
 const menu=document.getElementById('menu')
 const progress=document.getElementById('progress')
 const anchors=[...header.querySelectorAll('nav a[href^="#"]')]
 const sections=[...document.querySelectorAll('main section[id]')]
 const sheet=document.getElementById('caseStudy')
 let last=scrollY,current=null,pending=false,scrollEnd=0
 let dirty=true,maxY=1,positions=[]
 function refresh(){
  pending=false
  const y=Math.max(0,scrollY)
  // Read the section positions together when layout changes. Between resizes,
  // scrolling only moves the progress bar and checks the cached offsets.
  if(dirty){
   maxY=Math.max(1,document.documentElement.scrollHeight-innerHeight)
   positions=sections.map(s=>({top:s.getBoundingClientRect().top+y,id:s.id}))
   dirty=false
  }
  const open=menu.getAttribute('aria-expanded')==='true'
  if(y<105||open||sheet?.open||y<last-6||header.querySelector(':focus-visible')){
   if(header.classList.contains('away'))header.classList.remove('away')
   last=y
  }else if(y>last+14){
   if(!header.classList.contains('away'))header.classList.add('away')
   last=y
  }
  progress.style.transform='scaleX('+Math.min(1,y/maxY)+')'
  let id=''
  const threshold=y+Math.max(110,innerHeight*.26)
  for(const section of positions)if(section.top<=threshold)id=section.id
  if(y>=maxY-3)id=location.hash==='#perfil'&&positions.some(s=>s.id==='perfil'&&s.top>y)?'perfil':'contacto'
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
 function changed(){dirty=true;schedule()}
 function onScroll(){
  if(!scrollEnd)header.classList.add('scrolling')
  clearTimeout(scrollEnd)
  scrollEnd=setTimeout(()=>{scrollEnd=0;header.classList.remove('scrolling')},120)
  schedule()
 }
 header.addEventListener('focusin',()=>header.classList.remove('away'))
 header.addEventListener('click',()=>header.classList.remove('away'))
 addEventListener('scroll',onScroll,{passive:true})
 addEventListener('resize',changed)
 addEventListener('pageshow',changed)
 addEventListener('hashchange',schedule)
 const layout=new ResizeObserver(changed)
 layout.observe(document.body)
 for(const section of document.querySelectorAll('main>section'))layout.observe(section)
 refresh()
 document.querySelector('.techList').addEventListener('pointerup',event=>{
  const item=event.target.closest('li')
  if(!item||event.pointerType==='mouse')return
  item.classList.add('lit')
  setTimeout(()=>item.classList.remove('lit'),1250)
 })
})()
