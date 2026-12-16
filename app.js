const el=id=>document.getElementById(id)
const data=[
['Excavadora IoT','IoT','ESP8266 · FastAPI · Android · MySQL','Integré un panel web con una placa ESP8266 para controlar una excavadora mediante 13 comandos. El sistema registra el historial y permite repetir secuencias.','El mando Android usa Java, CameraX y MediaPipe para controlar la excavadora con palancas, gestos, inclinación o voz. Una zona muerta filtra los movimientos involuntarios. Verifiqué 63 casos locales de la API, los servicios y la comunicación por WebSocket, además de siete pruebas de las reglas del mando.'],
['Papas Rex','Web','PHP · JavaScript · MySQL','Desarrollé un sistema de pedidos con catálogo, carrito, registro de clientes y panel de administración. Cada pedido conserva el detalle de los productos seleccionados.','Verifiqué 22 casos de validación y permisos sin conectar el servicio a la base de producción.'],
['Laberinto 3D','Gráficos','Three.js · WebGL · JavaScript','En equipo desarrollamos un juego con un laberinto diferente en cada partida, monedas, colisiones y un enemigo que patrulla el escenario.','La ilustración interactiva de arriba reproduce el principio del generador. La prueba del proyecto comprobó que se podía llegar al centro y a todos los pasillos en 100 mapas.'],
['Usuarios y notificaciones','Web','C# · ASP.NET Web API · MySQL','Implementé operaciones de alta, consulta, edición y baja de usuarios y un canal de eventos SSE que permite recibir notificaciones sin consultar repetidamente el servidor.','Este prototipo requiere actualizar el almacenamiento de contraseñas antes de un despliegue real.'],
['Escalamiento HTTP','Infraestructura','AWS · EC2 · ALB · Python','Diseñé un laboratorio para comparar una instancia EC2 con tres detrás de un balanceador. Una ruta identifica el servidor que responde y otra comprueba su disponibilidad.','Probé localmente nueve combinaciones de nodo y ruta. Para comparar rendimiento en la nube se requieren mediciones adicionales.'],
['Monitoreo ambiental','IoT','STM32 · C · USART','Programé la lectura de temperatura, humedad y distancia junto con señales de lluvia e infrarrojo. El microcontrolador transmite una trama serial a 115200 baudios.','El proyecto documenta la configuración de pines, los temporizadores y el formato de las lecturas.'],
['Analizador de lenguaje','Software','Python · PLY','Reconstruí parte de un analizador sintáctico con PLY. Convierte símbolos codificados en un árbol que representa declaraciones, expresiones y estructuras de control.','Seis pruebas cubren precedencia, agrupación, bloques, texto y detección de errores.'],
['Persecución 2D','Gráficos','Python · Pygame','Los enemigos cambian de movimiento aleatorio a persecución según la distancia al jugador. El desplazamiento usa vectores y evita los obstáculos.','Tres pruebas verifican el acercamiento, el bloqueo y el caso en que el jugador y un enemigo comparten posición.'],
['TrackPet','Investigación','ESP32 · BLE · Android · PHP','Participé en la investigación y estructuré la memoria técnica de un sistema colaborativo para reportar mascotas extraviadas.','El equipo verificó un avistamiento manual en red local. La detección automática por Bluetooth y la autonomía del collar siguen pendientes de validación.']]
const descriptions=[
'Control remoto de una excavadora desde el navegador y un mando Android.',
'Pedidos en línea con carrito y administración de ventas para un negocio de comida.',
'Un escenario distinto en cada partida, con monedas y un enemigo que patrulla los pasillos.',
'API que avisa al cliente cuando cambia la información de los usuarios.',
'Comparación de servidores en AWS con y sin balanceador de carga.',
'Lectura de sensores ambientales y transmisión de datos por puerto serial.',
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
function card(x){
 const i=data.indexOf(x)
 return '<details><summary><span class="num"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'+x[1]+'</span><span class="name">'+x[0]+'</span><span class="desc">'+descriptions[i]+'</span><span class="tools">'+x[2].split(' · ').map(t=>'<i>'+t+'</i>').join('')+'</span></summary><div class="detail"><p>'+x[3]+'</p><p>'+x[4]+'</p></div></details>'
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
 let s='<defs><linearGradient id="ice" x2="0.8" y2="1"><stop stop-color="#abdbff"/><stop offset="1" stop-color="#528de4"/></linearGradient></defs><path d="M0 -141 285 8v19L0 177-285 27V8Z" fill="#112648" stroke="#549bff" stroke-width="1.4"/>'
 function tile(x,y,h,top,left,right){
 const u=(x-y)*19,v=(x+y-14)*10+8
 s+='<g transform="translate('+u+' '+v+')" stroke=" #132c52" stroke-width="0.8" stroke-linejoin="round"><path fill="'+left+'" d="M-19 0v'+h+'l19 10v-'+h+'Z"/><path fill="'+right+'" d="M19 0v'+h+'l-19 10v-'+h+'Z"/><path fill="'+top+'" d="M0 -10L19 0 0 10 -19 0Z" transform="translate(0 0)"/></g>'
 }
 for(let y=0;y<15;y++)for(let x=0;x<15;x++){
 let wall=grid[y][x],active=show&&path.has(y*15+x)||x===7&&y===7||x===0&&y===1
 s+='<g transform="translate(0 '+(wall?-23:0)+')">'
 tile(x,y,wall?37:14,active?'#61ffce':wall?'url(#ice)':'#0e2039',wall?'#3767ae':'#18345b',wall?'#1b4076':'#112442')
 s+='</g>'}
 el('maze').setAttribute('aria-label','Laberinto isométrico con ruta '+(show?'visible':'oculta')+' hasta el centro')
 el('maze').innerHTML=s+'<g stroke="#75ffdc" fill="#61f5d0"><path d="M0 8v-39" stroke-width="2"/><circle cy="-31" r="13" opacity=".2"/><circle cy="-31" r="6" stroke="#e8fffb" stroke-width="2"/></g>'
}
el('next').onclick=generate;el('route').onclick=()=>{show=!show;el('route').textContent=show?'Ocultar ruta':'Mostrar ruta';el('route').setAttribute('aria-pressed',show);draw()};generate()
