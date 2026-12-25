(()=>{
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const label=(x,y,t,c='#faf7ff',size=12)=>`<text x="${x}" y="${y}" font-family="monospace" fill="${c}" font-size="${size}" text-anchor="middle" stroke="none">${t}</text>`
const dot=(x,y,r=5,c='#b48aff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const box=(x,y,w,h,c='#2c2350',r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const lineArt=(d,c='#ba99ff',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`
const track=`<rect width="147" height="36" rx="18" fill="#171329" stroke="#554a70" stroke-width="5" stroke-dasharray="5 2"/>${box(7,6,133,24,'#3f3855',12)}${repeat(6,i=>dot(18+i*22,18,10,'#19142c')+dot(18+i*22,18,6,'#827990')+dot(18+i*22,18,3,'#363046'))}`
const machine=`<ellipse cx="185" cy="194" rx="169" ry="14" fill="#070516" opacity=".6"/>
<g transform="translate(43 149)">${track}</g>${box(74,135,115,31,'#251d3c')}
<path fill="#b25b14" d="M26 104l24-10 143 27 10 19-15 12H52l-26-12Z"/>
<path fill="#ffb635" d="M26 104h73v28h94v13H44l-18-10Z"/>${box(33,109,53,19,'#372c41',3)}
${repeat(7,i=>lineArt('M'+(40+i*6)+' 112v13','#928398',2))}
<path d="M96 131V61h55l21 70Z" fill="#221c35" stroke="#786b83" stroke-width="3"/>
<path d="M103 69h22v45h-22Zm27 0h17l13 45h-30Z" fill="#ad92ff"/>
<path d="M103 71h22l-22 24Zm27 0h16l3 11-19 20Z" fill="#ded5ff"/>
${box(93,56,62,8,'#ffc34a',2)}${box(101,50,10,6,'#ff8249',2)}
<g transform="translate(56 160)">${track}</g>
<g class="boom">
${lineArt('M175 125 187 64 255 25 299 135','#a75d22',22)}
${lineArt('M179 125 191 64 255 25 303 132','#ffc448',16)}
${lineArt('M187 60 254 20 279 19 302 123','#fff0bf',3)}
${lineArt('M150 125 196 67M262 46l-7 64 43 20','#cec0dc',5)}
${lineArt('M150 125 176 92M262 46l-5 39','#796a8c',9)}
${dot(179,124,10,'#312540')}${dot(179,124,5,'#ffe597')}${dot(255,25,6,'#463549')}
<path d="M290 122l19 4 12 32q-1 29-27 30l-48-6 27-15Z" fill="#665975" stroke="#beb3d0" stroke-width="2"/>
<path d="M295 133l12 22-11 20-50 7 27-15Z" fill="#282139"/>${dot(299,134,4,'#ffce64')}</g>`
const net=(root,nodes)=>`<g stroke-linejoin="round">${nodes.map((t,i)=>{
const x=52+i*128
return lineArt('M180 47V72H'+x+'V106','#795db1',3)+`<path d="M180 47V72H${x}V106" fill="none" stroke="#96f3e0" stroke-width="3" stroke-dasharray="9 31" class="flow"/>`+box(x-42,99,84,34)+label(x,120,t)
}).join('')}${box(128,15,104,34,'#7748d5')}${label(180,36,root)}</g>`
const chart=label(67,39,'24.6 °C','#d2bcff',20)+label(290,39,'55 %','#7ce7d9',20)+lineArt('M20 64H340M20 92H340M20 120H340','#463366',1)+lineArt('M20 116 58 97 91 105 128 69 176 77 205 54 239 71 287 64 336 80','#b990ff',4)+lineArt('M20 93 58 110 91 89 128 99 176 118 205 94 239 104 287 99 336 122','#77e6d8',3)+dot(336,80)+dot(336,122,5,'#77e6d8')
const previews=[machine,
repeat(3,i=>box(51,15+i*43,258,36)+label(133,37+i*43,['Papas fritas','Plátanos fritos','Salchipapas'][i])+label(252,37+i*43,['$40','$35','$60'][i],'#ffd37c')),
'<path d="M0 0H360L220 42H140ZM0 150H360L220 108H140Z" fill="#37295d"/>'+repeat(5,i=>lineArt('M'+i*30+' 0V150M'+(360-i*30)+' 0V150','#7853b3',2))+box(141,42,78,66,'#100c24',0)+dot(180,85,11,'#ffd260'),
net('API · SSE',['Cliente 1','Cliente 2','Cliente 3']),net('AWS · ALB',['EC2 01','EC2 02','EC2 03']),chart,net('Expresión',['2','+','3 × 4']),
repeat(9,i=>box(39+32*i,60,24,24,i===0?'#ff87ab':i===8?'#6ce5b9':'#503b80'))+lineArt('M51 72h253','#f6c8ff',2),
lineArt('M0 55L360 85M76 0L98 150M225 0L180 150M290 0L320 150','#443365',16)+dot(203,70,42,'#9661fb44')+dot(203,70,18)+dot(203,70,7,'#fff'),
repeat(3,i=>box(35,15+43*i,290,34)+dot(57,32+43*i,4,i===1?'#ff91ab':'#6be4cf')+label(103,36+i*43,['DNS','SSH','ICMP'][i])+lineArt('M145 '+(32+i*43)+'h33l7 -9 8 17 10 -26 9 28 9 -10h77',i===1?'#ff91ab':'#6be4cf',2)),
net('OSPF',['VLAN 60','VLAN 70','VLAN 80']),
repeat(3,i=>box(46,19+41*i,265/(1<<i),30,['#7748d5','#573aa1','#3e3067'][i])+label(78,39+41*i,'/'+(25+i))),
box(36,19,288,112)+label(180,51,'GET   /sucursales','#9de8dc',16)+label(180,96,'200 OK','#c4a5ff',22),
net('ISP · /14',['DHCP','DNS','Web']),
repeat(4,i=>lineArt('M18 '+(36+i*30)+('h'+(18<<i)+'v-18h'+(18<<i)+'v18').repeat(9>>i),i%2?'#9beedc':'#c694ff',2))]
function art(i){
 const scene=projectSlug(data[i])
 return `<span class="art art${i}" data-scene="${scene}" aria-hidden="true"><svg viewBox="0 0 360 ${i?150:210}">${previews[i]}</svg></span>`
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
window.updateThemeLinks()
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
el('filters').addEventListener('click',enhance)
function progress(){el('progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'}
addEventListener('scroll',progress,{passive:true})
new ResizeObserver(progress).observe(document.body)
})()
