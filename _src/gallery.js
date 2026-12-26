(()=>{
function art(i){
 return '<span class="art art'+i+'" data-scene="'+projectSlug(data[i])+'" aria-hidden="true"></span>'
}
const featuredCopy = {
 excavadora: 'Integré 13 comandos en la web y Android. El panel distingue entre la orden enviada y la confirmación del ESP8266.',
 isp: 'Calculé el espacio para 235,000 hogares en un bloque /14. Quedaron 27,042 direcciones libres.',
 terrario: 'El STM32 envía lecturas por UART a 115,200 baudios. Mi panel las muestra en cuatro gráficas.',
 snort: 'La demo reúne ocho eventos simulados para practicar el análisis de DNS, ICMP y SSH.'
}
el('featured').innerHTML=Object.entries(featuredCopy).map(([slug,description])=>{
 const i=data.findIndex(item=>projectSlug(item)===slug)
 const [title,cat]=data[i]
 const cover=art(i)
 return `<div class="feature">${cover}<div><small>${cat}</small><h3>${title}</h3><p>${description}</p><div class="featureLinks"><a class="inspect" aria-haspopup="dialog" href="#proyecto/${slug}" aria-label="Ver detalles de ${title}">Ver detalles</a><a href="https://lab.zreyter.com/${slug}" aria-label="Probar demo de ${title}">Probar demo</a></div></div></div>`
}).join('')

const logos={Python:"python",FastAPI:"fastapi",Android:"android",MySQL:"mysql",PHP:"php",JavaScript:"javascript",C:"c","C#":"csharp"}
function enhance(){
 for(const summary of document.querySelectorAll('#work .caseOpen')){
 const i=data.findIndex(x=>x[0]===summary.querySelector('.name').textContent)
 if(i<0||summary.querySelector('.art'))continue
 summary.insertAdjacentHTML('afterbegin',art(i))
 for(const chip of summary.querySelectorAll(".tools i")){
 const icon=logos[chip.textContent];if(!icon)continue
 chip.insertAdjacentHTML('afterbegin','<svg width="14" height="14" aria-hidden="true"><use href="assets/stack.svg#'+icon+'"></use></svg>')
 }
 summary.insertAdjacentHTML('beforeend','<span class="more">Ver detalles <span aria-hidden="true">↗</span></span>')
 }
}
enhance()
window.updateThemeLinks()
})()
