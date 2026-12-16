const el=id=>document.getElementById(id)
const data=[
['Excavadora IoT','IoT','ESP8266 · FastAPI · WebSocket · MySQL','Integré un panel web con una placa ESP8266 para controlar una excavadora mediante 13 comandos. El sistema registra el historial y permite repetir secuencias.','Separé el envío de órdenes de la confirmación del dispositivo. La versión de portafolio superó 63 pruebas locales de API, servicios y comunicación.'],
['Papas Rex','Web','PHP · JavaScript · MySQL','Desarrollé un sistema de pedidos con catálogo, carrito, registro de clientes y panel de administración. Cada pedido conserva el detalle de los productos seleccionados.','Verifiqué 22 casos de validación y permisos sin conectar el servicio a la base de producción.'],
['Mando para Android','IoT','Java · CameraX · MediaPipe','El mando traduce movimientos de palanca, gestos, inclinación y voz en órdenes para la excavadora. Una zona muerta evita cambios de dirección ante pequeñas variaciones.','Las siete pruebas unitarias de las reglas de control pasaron en la máquina virtual de Java.'],
['Laberinto 3D','Gráficos','Three.js · WebGL · JavaScript','En equipo desarrollamos un juego con un laberinto diferente en cada partida, monedas, colisiones y un enemigo que patrulla el escenario.','La ilustración interactiva de arriba reproduce el principio del generador. La prueba del proyecto comprobó que se podía llegar al centro y a todos los pasillos en 100 mapas.'],
['Usuarios y notificaciones','Web','C# · ASP.NET Web API · MySQL','Implementé operaciones de alta, consulta, edición y baja de usuarios y un canal de eventos SSE que permite recibir notificaciones sin consultar repetidamente el servidor.','Este ejercicio de laboratorio requiere actualizar el almacenamiento de contraseñas antes de un despliegue real.'],
['Escalamiento HTTP','Infraestructura','AWS · EC2 · ALB · Python','Diseñé un laboratorio para comparar una instancia EC2 con tres detrás de un balanceador. Una ruta identifica el servidor que responde y otra comprueba su disponibilidad.','Probé localmente nueve combinaciones de nodo y ruta. Para comparar rendimiento en la nube se requieren mediciones adicionales.'],
['Monitoreo ambiental','IoT','STM32 · C · USART','Programé la lectura de temperatura, humedad y distancia junto con señales de lluvia e infrarrojo. El microcontrolador transmite una trama serial a 115200 baudios.','El proyecto documenta la configuración de pines, los temporizadores y el formato de las lecturas.'],
['Analizador de lenguaje','Software','Python · PLY','Reconstrucción parcial de una práctica de Lenguajes y Autómatas. Convierte símbolos codificados en un árbol que representa declaraciones, expresiones y estructuras de control.','Seis pruebas cubren precedencia, agrupación, bloques, texto y detección de errores.'],
['Persecución 2D','Gráficos','Python · Pygame','Los enemigos cambian de movimiento aleatorio a persecución según la distancia al jugador. El desplazamiento usa vectores y evita los obstáculos.','Tres pruebas verifican el acercamiento, el bloqueo y el caso en que el jugador y un enemigo comparten posición.'],
['TrackPet','Investigación','ESP32 · BLE · Android · PHP','Participé en la investigación y estructuré la memoria técnica de un sistema colaborativo para reportar mascotas extraviadas.','El equipo verificó un avistamiento manual en red local. La detección automática por Bluetooth y la autonomía del collar siguen pendientes de validación.']]
for(const label of ['Todos',...new Set(data.map(x=>x[1]))]){
 const b=document.createElement('button');b.textContent=label;el('filters').append(b)
 b.onclick=()=>{for(const a of el('filters').children)a.setAttribute('aria-pressed',a===b)
 const filtered=data.filter(x=>label==='Todos'||x[1]===label)
 el('count').textContent=filtered.length+' de 10'
 el('work').innerHTML=filtered.map(x=>'<details><summary><span class=num>'+String(data.indexOf(x)+1).padStart(2,'0')+'</span><span class=name>'+x[0]+'</span><span class=stack>'+x[2]+'</span></summary><div class=detail><p>'+x[3]+'</p><p>'+x[4]+'</p></div></details>').join('')}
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
 let s=''
 function tile(x,y,h,top,left,right){
 const u=(x-y)*19,v=(x+y-14)*10+8
 s+='<g transform="translate('+u+' '+v+')" stroke="#23251e" stroke-width="1.25" stroke-linejoin="round"><path fill="'+left+'" d="M-19 0v'+h+'l19 10v-'+h+'Z"/><path fill="'+right+'" d="M19 0v'+h+'l-19 10v-'+h+'Z"/><path fill="'+top+'" d="M0 -10L19 0 0 10 -19 0Z" transform="translate(0 0)"/></g>'
 }
 for(let y=0;y<15;y++)for(let x=0;x<15;x++){
 let wall=grid[y][x],active=show&&path.has(y*15+x)||x===7&&y===7||x===0&&y===1
 s+='<g transform="translate(0 '+(wall?-23:0)+')">'
 tile(x,y,wall?37:14,active?'#ff5c1f':wall?'#faf9f4':'#34362f',wall?'#acafa1':'#353932',wall?'#54584e':'#20221f')
 s+='</g>'}
 el('maze').innerHTML=s
}
el('next').onclick=generate;el('route').onclick=()=>{show=!show;el('route').textContent=show?'Ocultar ruta':'Mostrar ruta';el('route').setAttribute('aria-pressed',show);draw()};generate()
