const el=id=>document.getElementById(id)
const data=[
 ["Excavadora IoT","IoT","ESP8266 · FastAPI · Android · MySQL"],
 ["Papas Rex","Web","PHP · JavaScript · MySQL"],
 ["Laberinto 3D","Gráficos","Three.js · WebGL · JavaScript"],
 ["Usuarios y notificaciones","Web","C# · ASP.NET Web API · MySQL"],
 ["Escalamiento HTTP","Infraestructura","AWS · EC2 · ALB · Python"],
 ["Terrario STM32","IoT","STM32 · C · PyQt5 · UART"],
 ["Analizador de lenguaje","Software","Python · PLY"],
 ["Persecución 2D","Gráficos","Python · Pygame · A*"],
 ["TrackPet","Investigación","ESP32 · BLE · Android · PHP"],
 ["Snort","Seguridad","Snort · TCP · UDP · ICMP"],
 ["Red empresarial","Redes","Cisco Packet Tracer · OSPF · VLAN · DHCP"],
 ["Subredes con VLSM","Redes","IPv4 · CIDR · VLSM"],
 ["API de cines","Web","C# · ASP.NET Web API · MySQL · AWS"],
 ["Infraestructura ISP","Redes","Cisco Packet Tracer · IPv4 · DHCP · DNS"],
 ["Señales digitales con FPGA","Sistemas embebidos","VHDL · Tang Nano · Gowin · ROM"]
]
const descriptions=[
 "Control de una excavadora con 13 comandos y confirmación de la placa por WebSocket.",
 "Pedidos en línea con carrito y administración de ventas para un negocio de comida.",
 "Un escenario distinto en cada partida, con monedas y un enemigo que patrulla los pasillos.",
 "API que avisa al cliente cuando cambia la información de los usuarios.",
 "Un servidor frente a tres con balanceador de carga. Nueve casos verificados en local.",
 "Cuatro gráficas en tiempo real, alertas de temperatura y exportación a CSV.",
 "De una secuencia de símbolos a un árbol de sintaxis en Python.",
 "Enemigos que detectan al jugador y cambian de rumbo para perseguirlo.",
 "Propuesta colaborativa para localizar mascotas mediante reportes de avistamientos.",
 "Identifica alertas de red con ejemplos de DNS, SSH e ICMP.",
 "Conexión de tres VLAN con una sede remota mediante OSPF y una troncal 802.1Q.",
 "Distribuye una red IPv4 entre aulas, laboratorio y oficinas.",
 "Registra sucursales y comprueba cómo se detectan datos duplicados.",
 "Direccionamiento IPv4 para 235,000 hogares con un bloque /14 y servicios DHCP, DNS y web.",
 "Ajusta el divisor de reloj y examina los ocho bits de salida en un osciloscopio virtual."
]
const icons=[
 "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
 "M2 3h3l3 13h11l3-9H6M9 20h1m7 0h1",
 "M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10",
 "M2 21v-2a7 6 0 0 1 14 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 5q6 3 0 6m1 3q5 1 4 7",
 "M7 19a5 5 0 1 1 0-10 7 7 0 0 1 14 2 4 4 0 0 1-2 8H7z",
 "M2 12h5l3-9 4 18 3-9h5",
 "M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18",
 "M8 6h8q5 0 6 12-1 4-6-2H8q-5 6-6 2Q3 6 8 6zM6 11h4m-2-2v4m7-1h.2m2-2h.2",
 "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
 "M12 2L3 6v6q0 6 9 10 9-4 9-10V6z M8 12l3 3 5-6",
 "M9 3h6v5H9zM12 8v5M5 16v-3h14v3M2 16h6v5H2zM16 16h6v5h-6z",
 "M3 3h18v6H3zM3 12h11v4H3zM3 19h6v3H3z",
 "M3 4h18v16H3zM3 9h18M7 4l3 5m3-5 3 5M10 12v5l5-2.5z",
 "M12 3v18M8 21h8M8 7a6 6 0 0 0 0 8M16 7a6 6 0 0 1 0 8M5 4a10 10 0 0 0 0 14M19 4a10 10 0 0 1 0 14M11 11h2",
 "M5 5h14v14H5zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3M7 14h3v-4h4v4h3"
]
const labPages={
  "Papas Rex": "papas-rex",
  "Laberinto 3D": "laberinto",
  "Persecución 2D": "persecucion",
  "Escalamiento HTTP": "escalamiento",
  "Excavadora IoT": "excavadora",
  "Terrario STM32": "terrario",
  "Analizador de lenguaje": "analizador",
  "Snort": "snort",
  "Red empresarial": "redes",
  "Subredes con VLSM": "subredes",
  "API de cines": "cine",
  "Infraestructura ISP": "isp",
  "Señales digitales con FPGA": "fpga"
}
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
const projectsBySlug=new Map(data.map((x,i)=>[projectSlug(x),i]))
const work=el('work')
work.innerHTML=data.map(card).join('')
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
