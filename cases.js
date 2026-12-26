// Only the requested case is delivered. The build writes one JSON file per slug.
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
const records={
 excavadora:[
  {title:'MySQL',src:'evidencias/secuencia-mysql.webp',original:'evidencias/secuencia-mysql.png',alt:'MySQL Workbench muestra ocho movimientos de la demo, con orden, duración y pausa.',caption:'Captura de MySQL Workbench. El procedimiento devuelve los ocho movimientos de la secuencia, con sus tiempos y pausas.'}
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
module.exports={cases,records}
