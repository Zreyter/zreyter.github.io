(()=>{
 const menu=document.getElementById('menu')
 const links=document.getElementById('links')
 const isOpen=()=>menu.getAttribute('aria-expanded')==='true'
 function setOpen(open){
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')
 }
 menu.addEventListener('click',()=>setOpen(!isOpen()))
 document.addEventListener('click',e=>{
  if(isOpen()&&!menu.contains(e.target)&&(!links.contains(e.target)||e.target.closest('a')))setOpen(false)
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&isOpen()){setOpen(false);menu.focus()}
 })
 document.addEventListener('focusin',e=>{
  if(isOpen()&&!menu.contains(e.target)&&!links.contains(e.target))setOpen(false)
 })
 const mobile=matchMedia('(max-width:820px)')
 mobile.addEventListener('change',()=>setOpen(false))
})()
