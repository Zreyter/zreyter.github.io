;(()=>{
// Pixel landscapes shared by the thumbnails and interactive previews.
function painter(canvas,top,bottom){
 const c=canvas.getContext('2d'), w=canvas.width,h=canvas.height
 let seed=737
 function rand(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
 function rect(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),a,b)}
 function circle(x,y,r,color){
  for(let i=-r;i<=r;i++){
   const d=Math.round(Math.sqrt(r*r-i*i))
   rect(x-d,y+i,2*d+1,1,color)
  }
 }
 function line(x,y,u,v,size,color){
  const steps=Math.max(Math.abs(u-x),Math.abs(v-y),1)
  for(let i=0;i<=steps;i++)rect(x+(u-x)*i/steps,y+(v-y)*i/steps,size,size,color)
 }
 function stars(n,color){
  for(let i=0;i<n;i++){
   const x=rand(w),y=rand(h)
   rect(x,y,1,1,color)
   if(i%13===0){rect(x-2,y,5,1,color);rect(x,y-2,1,5,color)}
  }
 }
 const gradient=c.createLinearGradient(0,0,0,h)
 gradient.addColorStop(0,top);gradient.addColorStop(1,bottom)
 rect(0,0,w,h,gradient)
 return {c,rect,circle,line,rand,stars}
}
function scene(canvas,type,x=155,angle=.26,rain=false){
 if(type>=4)return moreArt(canvas,type)
 const colors=[['#703f99','#ffa64f'],['#251650','#8447c5'],['#0b3743','#50c99a'],['#0b1c47','#135990']][type]
 const {c,rect:r,circle:o,line:l,rand,stars}=painter(canvas,...colors)
 const ink='#15132b',gold='#ffbc23'
 stars(75,'#ffffff88')
 if(type===0){
  o(244,42,25,'#ffcf74');o(244,42,21,'#fff3b5')
  for(let i=0;i<28;i++)r(rand(320),rand(58),rand(36)+4,rand(3)+1,'#ffc18b77')
  for(let j=0;j<3;j++)for(let a=0;a<320;a+=2){
   const y=49+j*16+Math.floor(10*Math.sin(a/24+j)+6*Math.sin(a/11)+rand(3))
   r(a,y,2,120-y,['#aa5275','#703962','#412545'][j])
  }
  r(0,98,320,22,'#46263d');r(0,98,320,4,'#dd7950')
  for(let i=0;i<100;i++)r(rand(320),102+rand(18),rand(10)+1,2,'#a0524988')
  for(let a of [32,58,282]){
   r(a,74,3,24,ink);r(a-5,81,6,3,ink);r(a-6,76,3,7,ink);r(a,86,8,3,ink);r(a+6,79,3,10,ink)
  }
  r(x-50,98,108,3,'#29152b')
  for(let i=-29;i<=27;i+=7){o(x+i,89,10,ink);o(x+i,89,7,'#686077');o(x+i,89,4,'#282235')}
  r(x-34,76,63,7,ink);r(x-40,59,72,19,ink);r(x-38,61,66,14,gold);r(x-38,71,65,4,'#ec741e')
  for(let i=0;i<5;i++)r(x-34+i*4,64,2,6,ink)
  r(x-14,33,35,39,ink);r(x-11,36,28,24,'#52b9c4');r(x-10,37,26,4,'#bcffff')
  l(x-9,55,x+6,40,3,'#8fe3e2');r(x+2,35,3,26,ink);r(x-16,30,38,4,gold)
  r(x-28,46,4,14,ink);r(x-30,44,6,3,ink)
  const u=x+43,v=21+angle*20,t=x+78-angle*13,b=45+angle*51
  for(const [size,color] of [[12,ink],[8,gold],[3,'#fff085']]){
   const offset=Math.floor((12-size)/2)
   l(x+17+offset,61+offset,u+offset,v+offset,size,color)
   l(u+offset,v+offset,t+offset,b+offset,size,color)
  }
  l(x+32,63,u+10,v+12,3,ink);l(u+10,v+12,t-2,b+3,2,'#fff7bc')
  for(let [a,y] of [[x+23,67],[u+6,v+6],[t+6,b+6]]){o(a,y,5,ink);o(a,y,2,'#ee9958')}
  for(let i=0;i<15;i++)r(t+1-i,b+6+i,12+i,1,ink)
  r(t-19,b+19,29,3,ink);r(t+4,b+9,5,8,'#846072')
 }else if(type===2){
  for(let i=0;i<95;i++){
   let a=rand(320),y=rand(120)
   o(a,y,rand(14)+4,['#053240','#12545a','#298678','#68c582'][rand(4)])
  }
  r(83,10,154,101,ink);r(87,17,146,87,'#14505b');r(92,19,136,78,'#20776b')
  r(99,18,122,4,'#fff6ae');r(89,88,142,15,'#764433')
  for(let i=0;i<45;i++){
   let a=rand(130)+94,y=rand(11)+87
   o(a,y,rand(6)+2,'#342c34');o(a,y-3,rand(5)+2,'#8ccc48')
  }
  for(let a of [110,132,196,213]){
   for(let j=-2;j<=2;j++){
    const u=a+j*9,v=40+rand(35)
    l(a,88,u,v,3,'#163d36')
    for(let k=0;k<9;k++)o(u-j*k*.6,v+k*2,Math.min(k+1,9-k),['#279258','#87d845','#42bc58'][rand(3)])
    l(a,86,u,v,1,'#d1ef6d')
   }
  }
  for(let a of [151,174]){r(a-2,72,5,16,'#ffe3ae');o(a,71,10,'#fa5737');r(a-11,74,24,7,'#20776b');r(a-2,73,5,15,'#ffe3ae');r(a-4,65,4,3,'#fff9cd')}
  r(89,20,3,70,'#b0fff3');r(228,20,3,70,'#8de9d6')
  if(rain)for(let i=0;i<65;i++)r(94+rand(131),23+rand(60),1,6,'#acf9ff')
  r(78,101,164,10,ink);r(191,104,32,4,'#24baa5');o(231,106,2,'#ccff67')
 }else{
  for(let i=0;i<42;i++){
   const a=rand(320),y=rand(120),d=a<160?1:-1
   l(a,y,a+d*24,y,1,'#a5ceff55');l(a+d*24,y,a+d*34,y+10,1,'#a5ceff55')
   o(a,y,2,type===1?'#eb9bfc':'#5afaff')
  }
  if(type===1){
   r(90,13,140,91,ink);r(94,17,132,80,'#492c89');r(98,21,124,72,'#191737')
   r(98,21,124,12,'#6852ae')
   for(let i=0;i<3;i++)o(105+i*8,27,2,['#ff8baf',gold,'#85ffce'][i])
   for(let i=0;i<6;i++){
    let a=111+(i%3)*9
    for(let j=0;j<3;j++){let width=rand(18)+10;r(a,41+i*8,width,4,['#f479ba','#58e9fa','#fac669','#b18afa'][(i+j)%4]);a+=width+5}
   }
   r(79,99,162,8,'#a78bf9');r(84,107,152,4,ink);r(141,99,38,4,'#574493')
  }else{
   for(let i=0;i<88;i++){
    const w=i<14?i*3:i<49?42:Math.round(42*Math.sqrt((88-i)/39))
    for(let [inset,color] of [[0,ink],[4,'#6dffff'],[8,'#258dd5'],[12,'#102d61']])
     if(w>inset)r(160-w+inset,12+i,(w-inset)*2,1,color)
   }
   o(160,49,13,'#c2ffff');o(160,49,8,'#102d61');r(143,48,35,26,'#55f6ff');r(146,51,29,20,'#a9ffff')
   o(160,59,4,ink);r(158,59,5,9,ink)
  }
 }
}
function moreArt(canvas,type){
 const [dark,light]=[['#8a2541','#fd9240'],['#181448','#713eaa'],['#0a233a','#194d63'],['#142154','#3361ac'],['#14274b','#106282'],['#25194d','#6947be'],['#511435','#b64752'],['#122341','#146d80'],['#171837','#543090']][type-4]
 const {rect:r,circle:o,line:l,rand,stars}=painter(canvas,dark,light)
 stars(85,'#ffffff75')
 const gold='#ffcf54',ink='#18162d',mint='#58f3c6'
 function sprite(x,y,color){
  r(x-9,y-6,19,16,ink);r(x-7,y-8,15,15,color)
  r(x-4,y-4,3,5,ink);r(x+3,y-4,3,5,ink)
  r(x-7,y+7,4,5,color);r(x+4,y+7,4,5,color)
 }
 if(type===8){
  for(const x of [65,160,255]){
   l(160,34,x,81,3,mint)
   r(x-26,71,52,30,ink);r(x-22,75,44,22,'#599bfc');r(x-14,102,28,4,ink)
   o((x+160)/2,57,4,gold)
  }
  r(129,15,62,30,ink);r(133,19,54,21,'#9585ee')
  for(let i=0;i<5;i++)r(138+i*10,27,6,6,ink)
 }else if(type===9){
  for(let i=0;i<3;i++){
   const y=20+i*30
   for(let j=0;j<8;j++)r(40+j*30,y,27,21,j<8>>i?[mint,gold,'#fd85c7'][i]:ink)
  }
 }else if(type===10){
  r(70,10,180,100,ink);r(80,20,160,68,'#fdac58')
  o(160,54,26,ink);for(let i=0;i<15;i++)r(153,40+i*2,4+Math.min(i,14-i)*3,2,'white')
  for(let i=0;i<10;i++){r(45+i*25,92,21,22,'#ab2847');r(48+i*25,90,15,16,'#f35065')}
 }else if(type===12){
  r(24,18,272,86,ink);r(29,23,262,76,'#11283d')
  for(let i=0;i<14;i++)r(38+i*14,23,1,76,'#22465b')
  for(let i=0;i<5;i++)r(29,32+i*14,192,1,'#22465b')
  let prev=60
  for(let i=0;i<37;i++){
   const y=60+Math.round(25*Math.sin(i*.44)+6*Math.sin(i*.88))
   const x=35+5*i
   r(x,Math.min(y,prev),2,Math.abs(y-prev)+2,mint);r(x,y,6,2,mint);prev=y
  }
  for(let i=0;i<8;i++){
   r(232,28+i*9,48,5,i%3===0?gold:'#8e7ac2')
   r(222,28+i*9,5,5,i%3===0?gold:'#8e7ac2')
  }
 }else if(type===11){
  for(let x of [55,125,195,265]){
   l(160,34,x,80,3,mint)
   o((x+160)/2,57,4,gold)
   r(x-17,82,34,24,ink);r(x-14,83,28,21,'#deccff')
   for(let j=0;j<16;j++)r(x-j*1.4,67+j,1+j*2.8,2,'#ff8361')
   r(x-9,88,7,16,ink);r(x+3,88,8,8,'#5085ba')
  }
  for(let j=0;j<2;j++){
   r(118,9+j*16,84,16,ink);r(121,11+j*16,78,12,'#8b75dc')
   o(187,17+j*16,3,mint);r(128,15+j*16,28,4,ink)
  }
 }else if(type===4){
  for(let i=0;i<16;i++){
   const x=119+i*5,y=10+rand(24)
   l(x,68,x+(i-8)*2,y,8,'#b74522')
   l(x,68,x+(i-8)*2,y,5,gold)
   l(x,68,x+(i-8)*2,y,2,'#fff1a5')
  }
  for(let i=0;i<54;i++){
   let width=54-Math.floor(i/5)
   r(160-width,52+i,2*width,1,ink)
   if(i<50)r(163-width,52+i,2*width-6,1,i<5?'#ff9380':'#ec3345')
  }
  o(160,78,17,ink);o(160,78,15,gold);sprite(160,77,'#38cf81')
 }else if(type===5){
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){
   const a=160+(x-y)*14,b=11+(x+y)*6
   const wall=['111111111','100010001','111010101','100000101','101101101','101000001','101011101','100010001','111111111'][y][x]==='1'
   for(let i=-14;i<14;i++){
    const depth=Math.round((14-Math.abs(i))*.43)
    r(a+i,b-depth,1,2*depth+1,'#292049')
    if(wall){
     r(a+i,b-depth-8,1,2*depth+9,i>0?'#6635ac':'#492385')
     r(a+i,b-depth-8,1,2*depth+1,'#c697ff')
    }
   }
  }
  o(160,51,6,gold);o(160,51,3,'#fff0a0')
 }else if(type===6){
  for(let i=0;i<320;i+=16)r(i,0,1,120,'#ffffff12')
  for(let i=0;i<120;i+=16)r(0,i,320,1,'#ffffff12')
  for(const [x,y] of [[40,35],[130,90],[210,16],[245,82]]){
   r(x,y,41,16,ink);r(x,y,41,11,'#7786b5');r(x,y,41,3,'#cbc7ff')
  }
  for(let x=100;x<195;x+=10)r(x,61,5,2,mint)
  sprite(197,60,mint);sprite(92,60,'#fa546c');sprite(137,25,'#fa546c');o(254,59,5,gold)
 }else{
  for(let x of [82,160,238]){
   l(160,32,x,71,3,mint)
   for(let y of [61,78,95]){
    r(x-26,y,52,16,ink);r(x-23,y+2,46,11,'#7285e5')
    r(x-20,y+5,22,4,ink);o(x+16,y+7,2,mint)
   }
  }
  for(let [x,y] of [[138,26],[157,20],[178,27]])o(x,y,15,'#ddedff')
  r(139,26,40,17,'#ddedff')
 }
}

window.drawProjectArt=(canvas,slug)=>{
 const index=['excavadora','analizador','terrario','snort','papas-rex','laberinto','persecucion','escalamiento','redes','subredes','cine','isp','fpga'].indexOf(slug)
 if(index>=0)return scene(canvas,index)
 const {rect:r,circle:o,line:l,stars}=painter(canvas,'#1f1750','#5a4193')
 const ink='#1a183e',mint='#77ffd2',gold='#ffbd55',lilac='#d9c2ff'
 stars(78,'#d1c0ff99')
 if(slug==='usuarios'){
  for(const x of [63,160,257]){
   l(160,35,x,79,2,mint)
   o((160+x)/2,57,4,gold)
   o(x,85,24,ink);o(x,85,21,'#8371e4')
   o(x,80,8,lilac);o(x,99,12,lilac);r(x-10,94,21,6,lilac)
   o(x+17,70,8,ink);o(x+17,70,6,mint)
  }
  r(133,9,54,32,ink);r(136,12,48,26,gold)
  l(136,12,160,28,2,ink);l(183,12,160,28,2,ink)
 }else{
  for(let x=-80;x<420;x+=41)l(x,0,x+82,120,4,'#735fa8')
  for(let x=0;x<480;x+=74)l(x,0,x-166,120,4,'#735fa8')
  l(38,119,108,69,5,mint);l(108,69,126,95,5,mint);l(126,95,194,47,5,mint)
  o(108,70,5,ink);o(108,70,3,gold)
  for(let i=0;i<32;i++)r(195-i,46-i,1+2*i,5,ink)
  o(195,40,34,ink);o(195,40,30,gold)
  for(const [dx,dy] of [[-16,-2],[-6,-13],[6,-13],[16,-2]])o(195+dx,40+dy,5,ink)
  o(195,46,8,ink);o(189,51,7,ink);o(201,51,7,ink)
 }
}
})()

;// Full project pages share short, permanent fragments with Zreyter Lab.
(() => {
'use strict'
const cases={
 excavadora:{
  challenge:'¿Cómo saber si una orden enviada desde el teléfono llegó a la excavadora?',
  role:'Integré el panel web, la API y el ESP8266. Separé el envío de cada orden de la confirmación de la placa para poder rastrear los fallos de conexión.',
  tech:'El mando Android y el panel comparten 13 comandos. El mando admite palancas, gestos, inclinación y voz con Java, CameraX y MediaPipe. FastAPI transmite las órdenes por WebSocket y registra el historial en MySQL para repetir secuencias.',
  evidence:'Probé 63 casos locales de la API, los servicios y la comunicación, además de siete pruebas del mando. La secuencia guardada en MySQL tiene ocho movimientos. La demo del Lab mueve un modelo 3D sin conectarse al vehículo.',
  steps:[['Mando','Web o Android'],['FastAPI','Procesa la orden'],['ESP8266','WebSocket'],['Vehículo','Acción física']],
  caption:'El modelo en 3D coordina el brazo, el antebrazo y el cucharón.',
  art:'Excavadora sobre orugas en un paisaje al atardecer.',
  repo:'api-vehiculo-iot'
 },
 'papas-rex':{
  challenge:'¿Cómo conservar el detalle de cada pedido desde el menú hasta el registro de venta?',
  role:'Desarrollé el catálogo, el carrito, el registro de clientes y el panel de administración para un negocio de comida.',
  tech:'La interfaz calcula cantidades y subtotales. PHP valida el pedido y MySQL conserva cada producto asociado a la venta.',
  evidence:'Verifiqué 22 casos de validación y permisos sin conectar las pruebas a producción. La demo permite armar un pedido de práctica en pesos mexicanos.',
  steps:[['Catálogo','Elegir productos'],['Carrito','Calcular el total'],['PHP','Validar el pedido'],['MySQL','Guardar la venta']],
  caption:'El total cambia al agregar productos al carrito.',
  art:'Porción de papas fritas con el emblema de Rex.'
 },
 laberinto:{
  challenge:'¿Cómo generar un escenario distinto en cada partida sin dejar al jugador atrapado?',
  role:'Participé en el desarrollo del juego en equipo y comprobé que el generador conectara la entrada, los pasillos y el centro del mapa.',
  tech:'Una búsqueda en profundidad abre caminos en la cuadrícula. Three.js convierte los muros en geometría y coordina la cámara, las colisiones y la patrulla del enemigo.',
  evidence:'Verifiqué la conectividad en 100 mapas. En la demo puedes guiar al mapache y alternar la cámara de seguimiento con la vista aérea.',
  steps:[['Cuadrícula','Celdas y muros'],['Generador','Recorrido DFS'],['Three.js','Escena y colisiones'],['Partida','Llegar al portal']],
  caption:'Recorrido ilustrativo en primera persona con monedas y minimapa.',
  art:'Vista isométrica de los pasillos y los muros del laberinto.',
  repo:'graf-videojuego-3d'
 },
 usuarios:{
  challenge:'¿Cómo avisar a los clientes cuando cambia un usuario sin consultar continuamente al servidor?',
  role:'Implementé las altas, consultas, ediciones y bajas de usuarios y el canal de notificaciones en tiempo real.',
  tech:'La API en C# procesa las operaciones sobre MySQL. El canal SSE mantiene abierta una conexión HTTP para comunicar los cambios a los clientes suscritos.',
  evidence:'La demo genera altas y bajas con datos ficticios. El prototipo requiere actualizar el almacenamiento de contraseñas antes de un despliegue real.',
  steps:[['Cliente','Alta o baja'],['API en C#','Procesa el cambio'],['MySQL','Actualiza los datos'],['Canal SSE','Notifica al cliente']],
  caption:'Un cambio en la lista de usuarios genera un evento para el suscriptor.',
  art:'Clientes conectados a un flujo de notificaciones.'
 },
 escalamiento:{
  challenge:'¿Qué ocurre con las solicitudes HTTP cuando una instancia deja de responder?',
  role:'Diseñé un laboratorio para comparar un servidor EC2 con tres instancias detrás de un balanceador de carga.',
  tech:'Cada servidor ofrece una ruta que lo identifica y otra para comprobar su disponibilidad. La simulación reparte las solicitudes por turnos entre los nodos activos.',
  evidence:'Probé nueve combinaciones de nodo y ruta en local. Para comparar el rendimiento real todavía hacen falta mediciones en AWS.',
  steps:[['Cliente','Solicitud HTTP'],['Balanceador','AWS ALB'],['Instancias','EC2 disponibles'],['Respuesta','Nodo que atendió']],
  caption:'El balanceador distribuye las solicitudes entre tres servidores.',
  art:'Tres grupos de servidores conectados a la nube.'
 },
 terrario:{
  challenge:'¿Cómo detectar cambios en las condiciones de un terrario y revisar después lo que ocurrió?',
  role:'Programé el STM32 para medir temperatura, humedad, luz y distancia, además de detectar movimiento. Integré la lectura de datos con la interfaz de escritorio.',
  tech:'El microcontrolador transmite las lecturas por UART a 115200 baudios. PyQt5 actualiza las gráficas, comprueba los límites configurados y exporta el historial a CSV.',
  evidence:'La interfaz de escritorio muestra cuatro gráficas. En el Lab las lecturas son simuladas. Puedes bajar el límite de temperatura para ver cuándo se activa una alerta.',
  steps:[['Sensores','Variables del entorno'],['STM32','Adquisición de datos'],['UART','115200 baudios'],['PyQt5','Gráficas y alertas']],
  caption:'Evolución simulada de temperatura y humedad.',
  art:'Terrario con vegetación, iluminación y panel de monitoreo.'
 },
 analizador:{
  challenge:'¿Cómo interpretar una expresión codificada y respetar la prioridad de sus operadores?',
  role:'Reconstruí parte del analizador de lenguaje en Python a partir de las reglas y equivalencias de la práctica.',
  tech:'El analizador léxico reconoce los símbolos y el sintáctico los organiza en un árbol. En la expresión 2 + 3 × 4, la multiplicación queda agrupada antes de la suma.',
  evidence:'Seis pruebas cubren precedencia, agrupación, bloques, texto y errores. La demo permite construir expresiones y localizar fallos por línea y columna.',
  steps:[['Entrada','Símbolos codificados'],['Análisis léxico','Tokens'],['Sintaxis','Reglas y prioridad'],['Resultado','Árbol o diagnóstico']],
  caption:'La raíz del árbol es la suma. Una de sus ramas agrupa la multiplicación.',
  art:'Editor con grupos de símbolos diferenciados por color.',
  repo:'app-ft53',repoLabel:'Código original'
 },
 persecucion:{
  challenge:'¿Cómo logran los enemigos alcanzar al jugador si hay obstáculos entre ellos?',
  role:'Trabajé en la lógica de patrulla y persecución de un juego en Python y Pygame, con enemigos que reaccionan a la distancia del jugador.',
  tech:'Cuando el objetivo entra en el campo de visión, A* busca una ruta sobre la cuadrícula y excluye las casillas ocupadas por rocas.',
  evidence:'En la demo puedes ajustar la cantidad de enemigos y rocas. Cada cinco puntos aparece otro enemigo y cada diez puede llegar un jefe.',
  steps:[['Patrulla','Explorar el mapa'],['Detección','Ubicar al jugador'],['Ruta A*','Evitar las rocas'],['Persecución','Avanzar una casilla']],
  caption:'Los enemigos cambian de dirección al seguir al jugador por el escenario.',
  art:'Jugador, enemigos y obstáculos vistos desde arriba.',
  repo:'app-leng-autom-juego'
 },
 trackpet:{
  challenge:'¿Cómo reunir los avistamientos de una mascota extraviada para facilitar su búsqueda?',
  role:'Participé en la investigación, elaboré el documento base y estructuré la memoria técnica. Otros integrantes desarrollaron el software y la electrónica.',
  tech:'El propietario abre una búsqueda y otras personas registran avistamientos. La propuesta incluye un collar ESP32 con Bluetooth de bajo consumo para detectar su identificador desde Android.',
  evidence:'El equipo comprobó un reporte manual en red local. La detección automática y la autonomía del collar siguen pendientes de validación.',
  steps:[['Propietario','Abre una búsqueda'],['Colaborador','Reporta un lugar'],['Plataforma','Guarda el aviso'],['Mapa privado','Muestra el historial']],
  caption:'Ejemplo de avistamiento manual con una ubicación ficticia.',
  art:'Huella de mascota y punto de encuentro sobre un mapa.'
 },
 snort:{
  challenge:'¿Cómo distinguir una alerta de red de una actividad que está dentro del límite permitido?',
  role:'Trabajé con Snort en Windows y revisé cómo interpretar la actividad de red a partir del protocolo y las condiciones de cada regla.',
  tech:'La práctica compara solicitudes ICMP y destinos DNS con reglas de ejemplo. Para los fallos de autenticación SSH utiliza datos de registro simulados.',
  evidence:'La demo reúne ocho eventos ficticios. Puedes clasificarlos, consultar la explicación de cada decisión y volver a intentar los que fallaste.',
  steps:[['Evento','Tráfico o registro'],['Contexto','Protocolo y origen'],['Regla','Condición o umbral'],['Decisión','Alerta o tráfico normal']],
  caption:'El panel resalta un evento en el canal SSH para su revisión.',
  art:'Escudo y candado sobre un circuito de red.'
 },
 redes:{
  challenge:'¿Cómo comunicar tres VLAN y una sede remota y localizar el enlace que interrumpe el tráfico?',
  role:'Configuré subinterfaces 802.1Q para las VLAN 60, 70 y 80, la asignación de direcciones por DHCP y los anuncios OSPF en el área 0.',
  tech:'El switch transporta las VLAN por un enlace troncal hasta el router. Para alcanzar la otra sede, el router consulta la ruta aprendida por OSPF.',
  evidence:'En la demo puedes retirar la ruta OSPF o desactivar la troncal. Compara los saltos y el historial de entregas para localizar la interrupción.',
  steps:[['Equipo','VLAN de origen'],['Switch','Troncal 802.1Q'],['Router','Ruta OSPF'],['Sede remota','Equipo de destino']],
  caption:'Tráfico entre segmentos de una red con tres VLAN.',
  art:'Equipos conectados a un dispositivo de distribución.'
 },
 subredes:{
  challenge:'¿Cómo repartir una red IPv4 entre áreas con demandas diferentes sin desperdiciar direcciones?',
  role:'Planifiqué el direccionamiento de aulas, laboratorio y oficinas según la cantidad de equipos que necesita conectar cada área.',
  tech:'VLSM ordena los bloques de mayor a menor y reserva las direcciones de red y difusión. A partir de cada prefijo se obtiene el intervalo de hosts utilizables.',
  evidence:'Con 100, 55 y 24 direcciones solicitadas, los bloques /25, /26 y /27 ocupan 224 de las 256 direcciones de la red /24. Quedan 32 libres.',
  steps:[['Demanda','Hosts por área'],['Tamaño','Red y difusión'],['Asignación','De mayor a menor'],['Resultado','Prefijos y rangos']],
  caption:'Distribución de una red /24 en bloques de distinto tamaño.',
  art:'Bloques de direcciones con tamaños decrecientes.'
 },
 cine:{
  challenge:'¿Cómo impedir que una sucursal de cine aparezca dos veces en el catálogo?',
  role:'Participé en el desarrollo en equipo de una API REST en C# para registrar y consultar sucursales.',
  tech:'Un procedimiento de MySQL comprueba si el nombre o la URL ya existen antes del registro. Una vista ordena los resultados para la consulta.',
  evidence:'En la demo puedes registrar una sucursal y repetir el envío. El resultado distingue entre nombre repetido y URL repetida. Los datos se borran al recargar.',
  steps:[['Cliente','GET o POST'],['API REST','ASP.NET Web API'],['MySQL','Validar u ordenar'],['Respuesta','Estado o listado']],
  caption:'Ejemplo ilustrativo de una consulta de sucursales.',
  art:'Sala de cine con pantalla y filas de butacas.'
 },
 isp:{
  challenge:'¿Alcanza un bloque IPv4 /14 para atender a 235,000 hogares y reservar espacio para la infraestructura?',
  role:'Planifiqué el esquema de direcciones del proveedor con una IP por hogar y una reserva de 100 direcciones para sus servicios.',
  tech:'Un bloque /14 contiene 262,144 direcciones. Al descontar red, difusión y la reserva quedan 262,042 para hogares. La demanda inicial deja 27,042 disponibles.',
  evidence:'La simulación usa direcciones privadas. Puedes variar la demanda y comprobar cómo afectan las fallas de DHCP, DNS y del servidor web a cuatro hogares de ejemplo.',
  steps:[['Hogar','Solicita conexión'],['DHCP','Asigna una IP'],['DNS','Resuelve el nombre'],['Servidor web','Entrega el portal']],
  caption:'Los servicios del proveedor permiten el acceso desde cuatro hogares.',
  art:'Red de acceso de un proveedor para viviendas.'
 },
 fpga:{
  challenge:'¿Cómo recorrer muestras de una memoria y comprobar la señal digital de salida?',
  role:'Desarrollé la mayor parte del diseño en VHDL para una Tang Nano. Implementé el divisor de frecuencia y el contador que selecciona las direcciones de la ROM.',
  tech:'Cada avance del contador selecciona una muestra de ocho bits. El divisor determina la frecuencia a la que cambia el valor del bus.',
  evidence:'En equipo observamos la señal con un osciloscopio. No conseguimos reproducir la canción. La demo permite recorrer 256 muestras del código y comparar dos implementaciones.',
  steps:[['Reloj','Divisor de frecuencia'],['Contador','Dirección de memoria'],['ROM','Muestra de 8 bits'],['Osciloscopio','Salidas D7 a D0']],
  caption:'Ocho canales digitales representados con una señal de prueba.',
  art:'Osciloscopio con una señal y un banco de indicadores digitales.'
 }
}
const sheet=el('caseStudy')
const visual=el('caseVisual')
let tabs=[], slides=[]
// Additional material is loaded only when the corresponding case is opened.
const records={
 excavadora:[
  {title:'Prototipo',src:'evidencias/excavadora-970.webp',alt:'Excavadora naranja 970 sobre orugas, con el brazo extendido y el cucharón levantado.',caption:'Foto de la excavadora física que usé como referencia para el modelo 3D del Lab.'},
  {title:'MySQL',src:'evidencias/secuencia-mysql.png',alt:'MySQL Workbench muestra ocho movimientos de la demo, con orden, duración y pausa.',caption:'Captura de MySQL Workbench. El procedimiento devuelve los ocho movimientos de la secuencia, con sus tiempos y pausas.'}
 ],
 isp:[{
  title:'Cálculo',heading:'Plan de direccionamiento IPv4',
  rows:[['Bloque /14','262,144'],['Red y difusión','−2'],['Infraestructura','−100'],['Hogares previstos','−235,000'],['Direcciones libres','27,042']],
  caption:'Cálculo de la práctica de direccionamiento. La capacidad máxima es de 262,042 hogares con una IPv4 por hogar.'
 }],
 escalamiento:[{
  title:'Pruebas',heading:'Respuestas HTTP en local',
  headers:['Ruta','Nodo 1','Nodo 2','Nodo 3'],
  rows:[['/','200','200','200'],['/health','200','200','200'],['/otra','404','404','404']],
  caption:'Las nueve respuestas coincidieron con lo esperado. La ruta /otra no existe y debe devolver 404. La prueba comprueba el servicio en local, sin medir el rendimiento de AWS.'
 }],
 subredes:[{
  title:'Cálculo',heading:'Distribución de una red /24',
  headers:['Hosts','Prefijo','Direcciones'],
  rows:[['100','/25','128'],['55','/26','64'],['24','/27','32'],['Reserva','/27','32']],
  caption:'Ejemplo de la demo. Las tres subredes ocupan 224 direcciones y queda un bloque /27 libre.'
 }]
}
function setGallery(item){
 const extra=records[active]||[]
 const bar=el('caseSlides')
 slides=[...extra,
  {title:extra.length?'Vista':'Vista previa', mode:'preview',caption:item.caption},
  {title:'Arquitectura',mode:'diagram',caption:item.steps.map(s=>s[0]).join(' → ')},
  {title:extra.length?'Arte':'Ilustración',mode:'art',caption:item.art}
 ]
 tabs=slides.map(({title},i)=>{
  const tab=document.createElement('button')
  tab.type='button'
  tab.textContent=title
  tab.onclick=()=>slideTo(i)
  return tab
 })
 bar.classList.toggle('hasMedia',Boolean(extra.length))
 bar.replaceChildren(...tabs)
}
function resultTable(record){
 const table=document.createElement('table')
 table.className='results'
 table.createCaption().textContent=record.heading
 function row(section,values,head=false){
  const tr=section.insertRow()
  values.forEach((value,i)=>{
   const cell=document.createElement(head||!i?'th':'td')
   if(head||!i)cell.scope=head?'col':'row'
   cell.textContent=value
   tr.append(cell)
  })
 }
 if(record.headers)row(table.createTHead(),record.headers,true)
 const body=table.createTBody()
 record.rows.forEach(values=>row(body,values))
 return table
}
const glyphs=[
 'M3 4h18v12H3zM8 20h8M12 16v4',
 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3',
 'M3 4h18v6H3zM3 14h18v6H3zM6 7h.5M6 17h.5M10 7h7M10 17h7',
 'M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0M8 12l3 3 5-6'
]
let active=null,slide=0,trigger=null,startPoint
const bySlug=new Map(data.map((x,i)=>[projectSlug(x),i]))
const pathFor=slug=>'#proyecto/'+slug
function diagram(steps){
 const parts=steps.map(([title,note],i)=>{
  const x=[12,242,242,12][i],y=i<2?10:152
  return `<g transform="translate(${x} ${y})">
   <rect width="196" height="106" rx="14" fill="#211c3c" stroke="#6f559e"/>
   <path d="${glyphs[i]}" transform="translate(13 11) scale(.93)" fill="none" stroke="${i===3?'#6ceace':'#c7a6ff'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
   <text x="178" y="28" text-anchor="end" fill="#b899ee" font-family="monospace" font-size="13">0${i+1}</text>
   <text x="14" y="60" fill="#fff" font-size="18" font-weight="650">${title}</text>
   <text x="14" y="84" fill="#d3cae5" font-size="13">${note}</text>
  </g>`
 }).join('')
 return `<svg class="caseDiagram" role="img" aria-label="${steps.map(s=>s.join(', ')).join('. ')}" viewBox="0 0 450 268">
 ${parts}<path d="M212 63h25l-6 -6m6 6-6 6M340 120v27l-6-6m6 6 6-6M238 205h-25l6-6m-6 6 6 6" stroke="#a985f5" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>`
}
function slideTo(value){
 slide=(value+tabs.length)%tabs.length
 const item=cases[active]
 tabs.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===slide)))
 const record=slides[slide],label=record.caption
 el('caseCaption').textContent=label
 el('caseIndex').textContent=(slide+1)+' / '+tabs.length
 visual.replaceChildren()
 const full=el('caseFull')
 full.hidden=!record.src
 full.removeAttribute('href')
 if(record.src){
  const image=new Image()
  image.alt=record.alt
  image.className='evidenceImg'+(record.title==='Prototipo'?' physical':'')
  image.src=record.src
  full.href=record.src
  visual.append(image)
  return
 }
 if(record.rows){visual.append(resultTable(record));return}
 if(record.mode==='diagram'){visual.innerHTML=diagram(item.steps);return}
 const canvas=document.createElement('canvas')
 canvas.setAttribute('role','img')
 canvas.setAttribute('aria-label',label)
 visual.append(canvas)
 if(record.mode==='preview'){
  canvas.width=1080;canvas.height=660
  if(window.drawProjectFrame)window.drawProjectFrame(canvas,active)
  else {
   const sample=document.querySelector('[data-scene="'+active+'"] svg')
   if(sample)visual.replaceChildren(sample.cloneNode(true))
  }
 }else{
  canvas.width=320;canvas.height=120;canvas.className='pixelArt'
  window.drawProjectArt(canvas,active)
 }
}
function display(slug){
 const item=cases[slug],index=bySlug.get(slug)
 if(!item||index===undefined)return
 const [name,category,stack]=data[index]
 active=slug
 setGallery(item)
 el('caseTitle').textContent=name
 el('caseCategory').textContent=category
 el('caseChallenge').textContent=item.challenge
 el('caseRole').textContent=item.role
 el('caseTech').textContent=item.tech
 el('caseProof').textContent=item.evidence
 el('caseStack').replaceChildren(...stack.split(' · ').map(t=>{
  const chip=document.createElement('i');chip.textContent=t;return chip
 }))
 const repo=el('caseRepo')
 repo.hidden=!item.repo
 if(item.repo){
  repo.href='https://github.com/Zreyter/'+item.repo
  repo.querySelector('span').textContent=item.repoLabel||'Repositorio'
 }else repo.removeAttribute('href')
 const hosted=Boolean(labPages[name])
 const live=el('caseLab')
 live.hidden=!hosted
 el('caseLocal').hidden=hosted
 if(hosted)live.href='https://lab.zreyter.com/'+slug
 else live.removeAttribute('href')
 window.updateThemeLinks()
 slideTo(0)
 if(!sheet.open){
  sheet.showModal()
  document.querySelector('header').classList.remove('away')
 }
 el('caseBody').scrollTop=0
 el('caseClose').focus({preventScroll:true})
}
function route(){
 // An incoming Lab link must not place a native dialog above the intro.
 if(el('introQ'))return
 const slug=location.hash.slice('#proyecto/'.length)
 if(location.hash.startsWith('#proyecto/')&&bySlug.has(slug)){
  if(!sheet.open||active!==slug){
   if(!trigger){
    const selector='#work [href="'+pathFor(slug)+'"]'
    if(!document.querySelector(selector))el('filters').firstElementChild.click()
    trigger=document.querySelector(selector)
    trigger?.scrollIntoView({block:'center',behavior:'instant'})
   }
   display(slug)
  }
 }else if(sheet.open){
  if(modal.open)modal.close()
  sheet.close()
  trigger?.focus({preventScroll:true})
  active=null;trigger=null
 }
}
function dismiss(){
 if(history.state?.inPortfolio)history.back()
 else{
  history.replaceState({filter:history.state?.filter},'','#proyectos')
  route()
 }
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#proyecto/"]')
 if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
 if(!bySlug.has(link.hash.slice('#proyecto/'.length)))return
 e.preventDefault()
 trigger=link
 history.pushState({inPortfolio:true,filter:history.state?.filter},'',link.hash)
 route()
})
el('caseClose').onclick=dismiss
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
sheet.addEventListener('click',e=>{
 if(e.target!==sheet)return
 const box=sheet.getBoundingClientRect()
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dismiss()
})

el('casePrev').onclick=()=>slideTo(slide-1)
el('caseNext').onclick=()=>slideTo(slide+1)
el('caseLocal').onclick=()=>openDemo(bySlug.get(active))
sheet.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();slideTo(slide+(e.key==='ArrowLeft'?-1:1))
  if(tabs.includes(e.target))tabs[slide].focus()
 }
})
visual.addEventListener('pointerdown',e=>{
 if(!e.isPrimary)return
 startPoint=[e.clientX,e.clientY]
 visual.setPointerCapture?.(e.pointerId)
})
visual.addEventListener('pointercancel',()=>{startPoint=null})
visual.addEventListener('pointerup',e=>{
 if(!e.isPrimary||!startPoint)return
 const dx=e.clientX-startPoint[0],dy=e.clientY-startPoint[1]
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)slideTo(slide+(dx<0?1:-1))
 startPoint=null
})
// History also preserves a filtered list when the browser reloads it on Back.
const filters=el('filters')
const selectedFilter=[...filters.children].find(b=>b.textContent===history.state?.filter)
if(selectedFilter){
 selectedFilter.click()
 filters.scrollLeft=Math.max(0,selectedFilter.offsetLeft-filters.offsetLeft-15)
}
filters.addEventListener('click',e=>{
 const option=e.target.closest('button')
 if(option)history.replaceState({...history.state,filter:option.textContent},'')
})
if(el('introQ')){
 const ready=new MutationObserver(()=>{
  if(el('introQ'))return
  ready.disconnect()
  route()
 })
 ready.observe(document.body,{childList:true})
}
window.addEventListener('hashchange',route)
window.addEventListener('popstate',route)
window.addEventListener('pageshow',route)
route()
})()
