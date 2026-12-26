const line=(a,b)=>'<div class="line"><span>'+a+'</span><strong>'+b+'</strong></div>'
const svg=(body,box='0 0 320 170')=>'<svg viewBox="'+box+'" aria-hidden="true">'+body+'</svg>'
export function start(slug){
 const el=id=>document.getElementById(id)
 el('play').innerHTML='<div id="scene"></div><div id="inputs"></div><div class="pad" id="pad"></div><output id="report" aria-live="polite"></output>'
 const scene=el('scene')
 function button(text,action){
  const b=document.createElement('button')
  b.textContent=text;b.onclick=action;el('pad').append(b);return b
 }
 function report(text){el('report').textContent=text}
 function hint(text){el('hint').textContent=text}
 if(slug==='usuarios'){
  hint('Agrega o elimina usuarios ficticios para ver los eventos que recibiría una aplicación suscrita.')
  let people=['Alex','Sam'],events=[],seq=1
  function notify(msg){
   if(msg)events.unshift(msg)
   scene.innerHTML=line('Usuarios activos',people.length)+'<p>'+ (people.join(' · ')||'Sin usuarios')+'</p><hr><small>Eventos SSE simulados</small>'+events.slice(0,4).map(x=>'<div>'+x+'</div>').join('')
   remove.disabled=!people.length;report(msg||'A la espera de cambios')
  }
  button('Agregar usuario',()=>{let name='Usuario '+seq++;people.push(name);notify('Alta · '+name)})
  const remove=button('Eliminar último',()=>notify('Baja · '+people.pop()));notify()
 }
 if(slug==='trackpet'){
  hint('Elige dónde viste a Luna y registra un avistamiento en este mapa ficticio. No se solicita tu ubicación.')
  const places=[['Parque',68,48],['Plaza',216,54],['Mercado',138,132]]
  let pins=[]
  function mapPets(){
   scene.innerHTML=svg('<rect width="320" height="170" rx="12" fill="var(--chip)"/><path d="M0 98L320 83M126 0L97 170M254 0L274 170" stroke="var(--panel)" stroke-width="13"/>'+places.map(([name,x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="11" fill="'+(pins[0]===i?'#ed499a':'var(--rim)')+'"/><text y="4" text-anchor="middle" font-size="12" fill="white">'+pins.filter(j=>j===i).length+'</text><text y="28" text-anchor="middle" fill="var(--ink)" font-size="13">'+name+'</text></g>').join(''))
   report(pins.length?'Último reporte · '+places[pins[0]][0]+' · Total '+pins.length:'Sin avistamientos')
  }
  places.forEach(([name],i)=>button(name,()=>{pins.unshift(i);mapPets()}));mapPets()
 }
}
