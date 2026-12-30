const el=id=>document.getElementById(id)
const data=projects.map(p=>[p.name,p.category,p.stack])
const labPages=Object.fromEntries(projects.filter(p=>p.lab).map(p=>[p.name,p.slug]))
function projectSlug(x){return projects[data.indexOf(x)].slug}
const projectsBySlug=new Map(data.map((x,i)=>[projectSlug(x),i]))
const work=el('work')
const cards=Array.from(work.children)
const filters=el('filters')
for(const label of ['Todos',...new Set(data.map(x=>x[1]))]){
 const b=document.createElement('button')
 b.textContent=label
 el('filters').append(b)
 b.onclick=()=>{
  for(const a of el('filters').children)a.setAttribute('aria-pressed',a===b)
  let count=0
  cards.forEach((card,i)=>{
   card.hidden=label!=='Todos'&&data[i][1]!==label
   if(!card.hidden)count++
  })
  el('count').textContent=count+' de '+cards.length
  history.replaceState({...history.state,filter:label},'')
 }
}
const initialFilter=Array.from(filters.children).find(b=>b.textContent===history.state?.filter)
;(initialFilter||filters.firstElementChild).click()
if(initialFilter)filters.scrollLeft=Math.max(0,initialFilter.offsetLeft-filters.offsetLeft-15)
