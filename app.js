const el=id=>document.getElementById(id)
const data=[
['Excavadora IoT','IoT','ESP8266 · FastAPI · Android · MySQL','Integré un panel web con una placa ESP8266 para controlar una excavadora mediante 13 comandos. El sistema registra el historial y permite repetir secuencias.','El mando Android usa Java, CameraX y MediaPipe para controlar la excavadora con palancas, gestos, inclinación o voz. Una zona muerta filtra los movimientos involuntarios. Verifiqué 63 casos locales de la API, los servicios y la comunicación por WebSocket, además de siete pruebas de las reglas del mando.'],
['Papas Rex','Web','PHP · JavaScript · MySQL','Desarrollé un sistema de pedidos con catálogo, carrito, registro de clientes y panel de administración. Cada pedido conserva el detalle de los productos seleccionados.','Verifiqué 22 casos de validación y permisos sin conectar el servicio a la base de producción.'],
['Laberinto 3D','Gráficos','Three.js · WebGL · JavaScript','En equipo desarrollamos un juego con un laberinto diferente en cada partida, monedas, colisiones y un enemigo que patrulla el escenario.','Guía al mapache con la cámara de seguimiento o cambia a la vista aérea. En 100 mapas generados comprobé que la entrada conecta con el centro y todos los pasillos.'],
['Usuarios y notificaciones','Web','C# · ASP.NET Web API · MySQL','Implementé operaciones de alta, consulta, edición y baja de usuarios y un canal de eventos SSE que permite recibir notificaciones sin consultar repetidamente el servidor.','Este prototipo requiere actualizar el almacenamiento de contraseñas antes de un despliegue real.'],
['Escalamiento HTTP','Infraestructura','AWS · EC2 · ALB · Python','Diseñé un laboratorio para comparar una instancia EC2 con tres detrás de un balanceador. Una ruta identifica el servidor que responde y otra comprueba su disponibilidad.','Probé localmente nueve combinaciones de nodo y ruta. Para comparar rendimiento en la nube se requieren mediciones adicionales.'],
['Terrario STM32','IoT','STM32 · C · PyQt5 · UART','Programé un STM32 para medir temperatura, humedad, luz y distancia y detectar movimiento. El microcontrolador envía las lecturas por puerto serial a 115200 baudios.','La aplicación de escritorio grafica los datos, permite configurar alertas y exporta el historial a CSV. La demo simula cuatro sensores y permite ajustar el límite de temperatura.'],
['Analizador de lenguaje','Software','Python · PLY','Reconstruí parte de un analizador sintáctico con PLY. Convierte símbolos codificados en un árbol que representa declaraciones, expresiones y estructuras de control.','Seis pruebas cubren precedencia, agrupación, bloques, texto y detección de errores.'],
['Persecución 2D','Gráficos','Python · Pygame · A*','Los enemigos patrullan el mapa y usan el algoritmo A* para rodear obstáculos cuando detectan al jugador.','En la demo puedes ajustar el número de enemigos y rocas. Apunta al moverte y pulsa Espacio para atacar. Cada diez puntos puede aparecer un jefe.'],
['TrackPet','Investigación','ESP32 · BLE · Android · PHP','Participé en la investigación y estructuré la memoria técnica de un sistema colaborativo para reportar mascotas extraviadas.','El equipo verificó un avistamiento manual en red local. La detección automática por Bluetooth y la autonomía del collar siguen pendientes de validación.']]
const descriptions=[
'Control remoto de una excavadora desde el navegador y un mando Android.',
'Pedidos en línea con carrito y administración de ventas para un negocio de comida.',
'Un escenario distinto en cada partida, con monedas y un enemigo que patrulla los pasillos.',
'API que avisa al cliente cuando cambia la información de los usuarios.',
'Comparación de servidores en AWS con y sin balanceador de carga.',
'Gráficas en tiempo real, alertas de temperatura y exportación a CSV.',
'De una secuencia de símbolos a un árbol de sintaxis en Python.',
'Enemigos que detectan al jugador y cambian de rumbo para perseguirlo.',
'Propuesta colaborativa para localizar mascotas mediante reportes de avistamientos.']
const icons=[
'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
'M2 3h3l3 13h11l3-9H6M9 20h1m7 0h1',
'M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10',
'M2 21v-2a7 6 0 0 1 14 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 5q6 3 0 6m1 3q5 1 4 7',
'M7 19a5 5 0 1 1 0-10 7 7 0 0 1 14 2 4 4 0 0 1-2 8H7z',
'M2 12h5l3-9 4 18 3-9h5',
'M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18',
'M8 6h8q5 0 6 12-1 4-6-2H8q-5 6-6 2Q3 6 8 6zM6 11h4m-2-2v4m7-1h.2m2-2h.2',
'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0']
data.push(['Snort','Seguridad','Snort · TCP · UDP · ICMP','La demo presenta ocho registros ficticios de tráfico de red y acceso a servicios.','Clasifica los eventos de DNS, ICMP y autenticación SSH. Compara tu decisión con cada regla y repite los casos que fallaste.'])
descriptions.push('Identifica alertas de red con ejemplos de DNS, SSH e ICMP.')
icons.push('M12 2L3 6v6q0 6 9 10 9-4 9-10V6z M8 12l3 3 5-6')
const labPages={
 'Papas Rex':'papas-rex',
 'Laberinto 3D':'laberinto',
 'Persecución 2D':'persecucion',
 'Escalamiento HTTP':'escalamiento',

 'Excavadora IoT':'excavadora',
 'Terrario STM32':'terrario',
 'Analizador de lenguaje':'analizador',
 'Snort':'snort'
}
function addProject(slug,project,description,icon){
 data.push(project)
 descriptions.push(description)
 icons.push(icon)
 labPages[project[0]]=slug
}
addProject('redes',['Red empresarial','Redes','Cisco Packet Tracer · OSPF · VLAN · DHCP','Configuré subinterfaces 802.1Q para las VLAN 60, 70 y 80, con asignación de direcciones por DHCP y anuncios OSPF en el área 0.','Sigue el paquete etapa por etapa y compara el historial de entregas antes y después de desactivar la troncal o retirar la ruta OSPF.'],'Explora cómo viaja un paquete entre VLAN y hacia otra sede.','M9 3h6v5H9zM12 8v5M5 16v-3h14v3M2 16h6v5H2zM16 16h6v5h-6z')
addProject('subredes',['Subredes con VLSM','Redes','IPv4 · CIDR · VLSM','Planifiqué el direccionamiento IPv4 por áreas de un edificio a partir de sus necesidades de hosts.','La calculadora interactiva asigna primero las subredes más grandes y muestra los rangos utilizables y la dirección de broadcast de cada área.'],'Distribuye una red IPv4 entre aulas, laboratorio y oficinas.','M3 3h18v6H3zM3 12h11v4H3zM3 19h6v3H3z')
addProject('cine',['API de cines','Web','C# · ASP.NET Web API · MySQL · AWS','En equipo desarrollamos una API REST para registrar y consultar sucursales de cine. Una vista ordena los resultados y un procedimiento almacenado detecta duplicados por nombre o URL.','La demo reproduce las operaciones GET y POST con datos ficticios y muestra los códigos que devuelve el procedimiento.'],'Registra sucursales y comprueba cómo se detectan datos duplicados.','M3 4h18v16H3zM3 9h18M7 4l3 5m3-5 3 5M10 12v5l5-2.5z')
addProject('isp',['Infraestructura ISP','Redes','Cisco Packet Tracer · IPv4 · DHCP · DNS','Planifiqué el direccionamiento de un proveedor de internet para 235,000 hogares. Con una IP por hogar y 100 reservadas para infraestructura, el bloque /14 deja 27,042 direcciones útiles libres.','La demo usa direcciones privadas. Cambia la demanda y comprueba cómo afectan las fallas de DHCP, DNS y del servidor web a cuatro hogares de ejemplo.'],'Calcula la capacidad de un proveedor y prueba el acceso de sus clientes.','M12 3v18M8 21h8M8 7a6 6 0 0 0 0 8M16 7a6 6 0 0 1 0 8M5 4a10 10 0 0 0 0 14M19 4a10 10 0 0 1 0 14M11 11h2')
addProject('fpga',['Señales digitales con FPGA','Sistemas embebidos','VHDL · Tang Nano · Gowin · ROM','Desarrollé la mayor parte del diseño en VHDL para recorrer una ROM de muestras de audio de 8 bits. Implementé el divisor de frecuencia y el contador de direcciones en una Tang Nano.','En equipo observamos las señales de salida con un osciloscopio. No conseguimos reproducir la canción. La demo simula las ocho salidas con 256 muestras del código y compara los recursos de dos versiones.'],'Ajusta el divisor de reloj y examina los ocho bits de salida en un osciloscopio virtual.','M5 5h14v14H5zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3M7 14h3v-4h4v4h3')
function projectSlug(x){
 return labPages[x[0]]||({'Usuarios y notificaciones':'usuarios',TrackPet:'trackpet'})[x[0]]
}
function card(x){
 const page=labPages[x[0]]
 const action=page ? '<a href="https://lab.zreyter.com/'+page+'"' : '<button data-demo="'+data.indexOf(x)+'"'
 const end=page ? '</a>' : '</button>'
 const i=data.indexOf(x)
 return '<article><a class="caseOpen" aria-haspopup="dialog" href="#proyecto/'+projectSlug(x)+'"><span class="num"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'+x[1]+'</span><span class="name">'+x[0]+'</span><span class="desc">'+descriptions[i]+'</span><span class="tools">'+x[2].split(' · ').map(t=>'<i>'+t+'</i>').join('')+'</span></a>'+action+' class="demoBtn" aria-label="Probar demo de '+x[0]+'"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1L15 8 3 15Z"/></svg>Probar demo'+end+'</article>'
}
for(const label of ['Todos',...new Set(data.map(x=>x[1]))]){
 const b=document.createElement('button')
 b.textContent=label
 el('filters').append(b)
 b.onclick=()=>{
  for(const a of el('filters').children)a.setAttribute('aria-pressed',a===b)
  const filtered=data.filter(x=>label==='Todos'||x[1]===label)
  el('count').textContent=filtered.length+' de '+data.length
  el('work').innerHTML=filtered.map(card).join('')
  window.updateThemeLinks()
 }
}
el('filters').firstChild.click()
let grid,path,show=true
function generate(){
 grid=Array.from({length:15},()=>Array(15).fill(1));path=new Set()
 function visit(x,y,trace){
 grid[y][x]=0;trace=trace.concat(y*15+x)
 if(x===7&&y===7)path=new Set([15,...trace])
 const dirs=[[1,0],[-1,0],[0,1],[0,-1]]
 while(dirs.length){const [a,b]=dirs.splice(Math.floor(Math.random()*dirs.length),1)[0],X=x+a*2,Y=y+b*2
 if(grid[Y]?.[X]===1){grid[y+b][x+a]=0;visit(X,Y,trace.concat((y+b)*15+x+a))}}
 }
 visit(1,1,[]);grid[1][0]=0;draw()
}
function draw(){
 let s='<defs><linearGradient id="ice" x2="0.8" y2="1"><stop stop-color="#e5caff"/><stop offset="1" stop-color="#914ce5"/></linearGradient></defs><path d="M0 -141 285 8v19L0 177-285 27V8Z" fill="#261440" stroke="#b470ff" stroke-width="1.4"/>'
 function tile(x,y,h,top,left,right){
 const u=(x-y)*19,v=(x+y-14)*10+8
 s+='<g transform="translate('+u+' '+v+')" stroke=" #2c1048" stroke-width="0.8" stroke-linejoin="round"><path fill="'+left+'" d="M-19 0v'+h+'l19 10v-'+h+'Z"/><path fill="'+right+'" d="M19 0v'+h+'l-19 10v-'+h+'Z"/><path fill="'+top+'" d="M0 -10L19 0 0 10 -19 0Z" transform="translate(0 0)"/></g>'
 }
 for(let y=0;y<15;y++)for(let x=0;x<15;x++){
 let wall=grid[y][x],active=show&&path.has(y*15+x)||x===7&&y===7||x===0&&y===1
 s+='<g transform="translate(0 '+(wall?-23:0)+')">'
 tile(x,y,wall?37:14,active?'#ffaffc':wall?'url(#ice)':'#170d25',wall?'#6d36b0':'#381658',wall?'#43206c':'#210e37')
 s+='</g>'}
 el('maze').setAttribute('aria-label','Laberinto isométrico con ruta '+(show?'visible':'oculta')+' hasta el centro')
 el('maze').innerHTML=s+'<g stroke="#ffbafa" fill="#ff86f7"><path d="M0 8v-39" stroke-width="2"/><circle cy="-31" r="13" opacity=".2"/><circle cy="-31" r="6" stroke="#e8fffb" stroke-width="2"/></g>'
}
el('next').onclick=generate;el('route').onclick=()=>{show=!show;el('route').textContent=show?'Ocultar ruta':'Mostrar ruta';el('route').setAttribute('aria-pressed',show);draw()};generate()

const modal=el('demo')
let selected=0
el('work').addEventListener('click',e=>{
 const button=e.target.closest('[data-demo]')
 if(!button)return
 openDemo(Number(button.dataset.demo))
})
function openDemo(index){
 selected=index
 start()
 modal.showModal()
}
el('close').onclick=()=>modal.close()
el('reset').onclick=()=>{start();el('reset').focus()}
modal.addEventListener('click',e=>{
 const r=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
})
const line=(a,b)=>'<div class="line"><span>'+a+'</span><strong>'+b+'</strong></div>'
const svg=(body,box='0 0 320 170')=>'<svg viewBox="'+box+'" aria-hidden="true">'+body+'</svg>'
const bar=n=>'<div class="bar"><div style="width:'+n+'%"></div></div>'
function start(){
 el('project').textContent=data[selected][0]
 el('play').innerHTML='<div id="scene"></div><div id="inputs"></div><div class="pad" id="pad"></div><output id="report" aria-live="polite"></output>'
 const scene=el('scene'),inputs=el('inputs')
 function button(text,action){
  const b=document.createElement('button')
  const direction={'↑':'Arriba','↓':'Abajo','←':'Izquierda','→':'Derecha'}[text]
  if(direction)b.setAttribute('aria-label',direction)
  b.textContent=text;b.onclick=action;el('pad').append(b);return b
 }
 function report(text){el('report').textContent=text}
 function hint(text){el('hint').textContent=text}
 function arrows(move){
  for(const [label,x,y] of [['←',-1,0],['↑',0,-1],['↓',0,1],['→',1,0]])button(label,()=>move(x,y))
  modal.onkeydown=e=>{
   const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key]
   if(v){e.preventDefault();move(...v)}
  }
 }
 modal.onkeydown=null
 if(selected===0){
  hint('Mueve la excavadora y ajusta el brazo. Cada pulsación envía una orden simulada.')
  let x=0,a=0,n=0
  function excavate(cmd,dx,da){
   x=Math.min(72,Math.max(-48,x+dx));a=Math.min(30,Math.max(-30,a+da))
   scene.innerHTML=svg(`<path stroke="var(--rim)" d="M0 150H320"/><g transform="translate(${x} 0)">
   <rect x="52" y="119" width="105" height="29" rx="15" fill="#241735" stroke="#c599ff" stroke-width="2"/>
   ${[68,92,116,140].map(cx=>'<circle cx="'+cx+'" cy="133" r="8" fill="#9864d8"/>').join('')}
   <path d="M54 115V88H78V54H118L134 94V115Z" fill="#ad71fb"/>
   <path d="M86 62H113L124 89H86Z" fill="#26113c"/>
   <g transform="rotate(${a} 133 95)"><path d="M133 95L178 42L210 99" stroke="#d4acff" stroke-width="14" stroke-linejoin="round" fill="none"/>
   <path d="M210 91Q232 128 183 117L198 107Z" fill="#9761db" stroke="#441e72"/></g></g>`)
   report(cmd?'Orden '+(++n)+' · '+cmd+' · Posición '+x+' · Brazo '+(-a)+'°':'Mando listo')
  }
  for(const [name,dx,da] of [['← Atrás',-12,0],['Adelante →',12,0],['Subir brazo',0,-10],['Bajar brazo',0,10]])button(name,()=>excavate(name,dx,da))
  excavate('',0,0)
 }
 if(selected===1){
  hint('Arma un pedido y comprueba cómo cambia el total en pesos mexicanos.')
  const items=[['Papas',40],['Salchipapas',60],['Waffles',35]],cart=[],order=button('Confirmar pedido',()=>{
   const total=sum();cart.length=0;drawCart();report('Pedido registrado en la demo · $'+total+' MXN')
  })
  const sum=()=>cart.reduce((n,i)=>n+items[i][1],0)
  function drawCart(){
   scene.innerHTML=items.map(([name,price],i)=>line(name+' × '+cart.filter(j=>j===i).length,'$'+price*cart.filter(j=>j===i).length)).join('')+line('Total','$'+sum()+' MXN')
   order.disabled=undo.disabled=!cart.length;report('')
  }
  items.forEach(([name,price],i)=>button('+ '+name+' $'+price,()=>{cart.push(i);drawCart()}))
  const undo=button('Deshacer',()=>{cart.pop();drawCart()})
  el('pad').append(order);drawCart()
 }
 if(selected===2){
  hint('Lleva el punto rosa hasta el centro con los botones o las flechas del teclado.')
  let x=0,y=1,n=0,help=false
  function map(){
   let s=''
   grid.forEach((row,j)=>row.forEach((wall,i)=>{
    if(wall||help&&path.has(j*15+i))s+='<rect x="'+i+'" y="'+j+'" width="1" height="1" rx=".08" fill="'+(wall?'var(--rim)':'#eda0ea')+'"/>'
   }))
   scene.innerHTML=svg(s+'<rect x="7.1" y="7.1" width=".8" height=".8" fill="var(--mint)"/><circle cx="'+(x+.5)+'" cy="'+(y+.5)+'" r=".46" fill="#fa459e"/>','0 0 15 15')
   report((x===7&&y===7?'¡Llegaste! · ':'')+n+' pasos')
  }
  arrows((dx,dy)=>{if(x===7&&y===7)return;if(grid[y+dy]?.[x+dx]===0){x+=dx;y+=dy;n++;map()}else report('Hay un muro · '+n+' pasos')})
  const guide=button('Ver ruta',()=>{help=!help;guide.textContent=help?'Ocultar ruta':'Ver ruta';map()})
  button('Nuevo mapa',()=>{generate();x=0;y=1;n=0;map()});map()
 }
 if(selected===3){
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
 if(selected===4){
  hint('Envía solicitudes a tres servidores por turnos. Desconecta uno y observa cómo se reparte el tráfico.')
  let hits=[0,0,0],cursor=0,up=true
  function send(n){
   for(let i=0;i<n;i++){if(cursor===1&&!up)cursor=2;hits[cursor]++;cursor=(cursor+1)%3}
   const total=hits.reduce((a,b)=>a+b,0)
   scene.innerHTML=hits.map((v,i)=>line('EC2 · 0'+(i+1)+(i===1&&!up?' (fuera de servicio)':''),v)+bar(100*v/(total||1))).join('')
   report(total+' solicitudes distribuidas · '+(up?3:2)+' servidores activos')
  }
  button('Enviar 1',()=>send(1));button('Enviar 12',()=>send(12))
  const switcher=button('Desconectar 02',()=>{up=!up;switcher.textContent=up?'Desconectar 02':'Conectar 02';send(0)});send(0)
 }

 if(selected===5){
  hint('Ajusta los sensores para ver cómo cambian la lectura y el mensaje de ejemplo por puerto serial.')
  inputs.innerHTML='<label>Temperatura<input id="temp" type="range" min="0" max="50" value="24"></label><label>Humedad<input id="hum" type="range" min="0" max="100" value="55"></label>'
  function sample(){
   let t=el('temp').value,h=el('hum').value
   scene.innerHTML=line('Temperatura',t+' °C')+bar(t*2)+line('Humedad',h+' %')+bar(h)
   report('USART · 115200 baudios · T='+t+';H='+h)
  }
  el('temp').oninput=el('hum').oninput=sample;sample()
 }
 if(selected===6){
  hint('Escribe una expresión con enteros, paréntesis y los operadores +, −, * o /. Observa qué operación se agrupa primero.')
  inputs.innerHTML='<label>Expresión<input id="expr" maxlength="54" value="2 + 3 * 4" autocomplete="off"></label>'
  function parse(){
   const tokens=el('expr').value.replaceAll('−','-').match(/[0-9]+|\S/g)||[]
   let i=0
   function expr(min=0){
    const t=tokens[i++]
    let node
    if(t==='('){node=expr();if(tokens[i++]!==')')throw Error('Falta cerrar un paréntesis')}
    else if(/^\d+$/.test(t))node={t}
    else throw Error('Se esperaba un número o un paréntesis de apertura')
    while(i<tokens.length){
     const op=tokens[i],rank={'+':1,'-':1,'*':2,'/':2}[op]||0
     if(rank<=min)break
     i++;node={t:op,left:node,right:expr(rank)}
    }
    return node
   }
   function tree(node,prefix='',branch=''){
    const child=prefix+(branch==='├─ '?'│  ':branch?'   ':'')
    return prefix+branch+node.t+(node.left?'\n'+tree(node.left,child,'├─ ')+'\n'+tree(node.right,child,'└─ '):'')
   }
   scene.innerHTML='<pre></pre>'
   try{
    const ast=expr()
    if(i!==tokens.length)throw Error('Revisa el símbolo en la posición '+(i+1))
    scene.firstChild.textContent=tree(ast);report('Sintaxis válida · Analizador reducido en JavaScript')
   }catch(e){scene.firstChild.textContent='Expresión incompleta o inválida';report(e.message)}
  }
  el('expr').oninput=parse
  for(const value of ['(2 + 3) * 4','2 + 3 * 4','2 + * 4'])button(value,()=>{el('expr').value=value;parse()})
  parse()
 }
 if(selected===7){
  hint('Lleva el punto violeta a la meta verde. El rival rosa avanza cada dos turnos. Usa las flechas o los botones.')
  let x=0,y=5,a=7,b=1,n=0,finished=false
  const walls=[[2,1],[2,2],[2,3],[4,3],[5,3],[6,3]]
  const free=(i,j)=>i>=0&&i<9&&j>=0&&j<6&&!walls.some(([u,v])=>u===i&&v===j)
  function frame(){
   let s=''
   for(let j=0;j<6;j++)for(let i=0;i<9;i++)s+='<rect x="'+i+'" y="'+j+'" width=".96" height=".96" rx=".1" fill="'+(free(i,j)?'var(--chip)':'var(--rim)')+'"/>'
   scene.innerHTML=svg(s+'<rect x="8.13" y=".13" width=".7" height=".7" rx=".1" fill="#0fb986"/><circle cx="'+(x+.48)+'" cy="'+(y+.48)+'" r=".37" fill="var(--mint)"/><circle cx="'+(a+.48)+'" cy="'+(b+.48)+'" r=".32" fill="#f74787"/>','0 0 9 6')
   finished=x===a&&y===b||x===8&&y===0
   report(x===a&&y===b?'Te atrapó. Pulsa Reiniciar.':finished?'¡Llegaste en '+n+' turnos!':'Turno '+n+' · '+(Math.hypot(x-a,y-b)<5?'En persecución':'En patrulla'))
  }
  arrows((dx,dy)=>{
   if(finished||!free(x+dx,y+dy))return
   x+=dx;y+=dy;n++
   if(n%2===0&&(x!==a||y!==b)){
    const opts=[[a+1,b],[a-1,b],[a,b+1],[a,b-1]].filter(v=>free(...v))
    const d=([i,j])=>Math.hypot(i-x,j-y)
    ;[a,b]=d([a,b])<5?opts.sort((v,w)=>d(v)-d(w))[0]:opts[Math.floor(Math.random()*opts.length)]
   }
   frame()
  });frame()
 }
 if(selected===8){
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
