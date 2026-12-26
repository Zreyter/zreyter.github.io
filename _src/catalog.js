// First-person tour: perspective projection of a four-sided route with side passages.
// Wall edges are clipped at the near plane before projecting their vertical corners.
const maze=[
 '###########',
 '#.........#',
 '#.###.###.#',
 '#.#.....#.#',
 '#.#.###.#.#',
 '#...#.#...#',
 '#.#.###.#.#',
 '#.#.....#.#',
 '#.###.###.#',
 '#.........#',
 '###########'
]
const walls=[]
maze.forEach((row,y)=>[...row].forEach((cell,x)=>{
 if(cell!=='.')return
 const corners=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]]
 ;[[0,-1],[1,0],[0,1],[-1,0]].forEach(([dx,dy],i)=>{
  if(maze[y+dy][x+dx]==='#')walls.push([corners[i],corners[(i+1)%4],i])
 })
}))
function corridor(t,small,look=0){
 const phase=(t+.62)/6, turn=floor(phase)%4, u=phase%1
 const corners=[[1.5,1.5],[9.5,1.5],[9.5,9.5],[1.5,9.5]]
 const arc=ease((u-.78)/.22)
 const aim=turn*PI/2+arc*PI/2+look*.2
 const start=corners[turn],end=corners[(turn+1)%4],next=corners[(turn+2)%4]
 const pos=u<.78 ? lerp(start,end,.1+.8*u/.78) :
  lerp(lerp(end,start,.1*(1-arc)),lerp(end,next,.1*arc),arc)
 const a=cos(aim),b=sin(aim),rise=81+1.3*sin(t*6.16)
 function cam([x,y]){return [(y-pos[1])*a-(x-pos[0])*b,(x-pos[0])*a+(y-pos[1])*b]}
 const project=([x,z],h)=>[180+159*x/z,rise+159*(.48-h)/z]
 rect(0,0,360,166,grad(0,0,0,166,'#241d42','#63558e','#121125','#423565'))
 // Moving floor seams increase depth perception even in straight corridors.
 for(let i=0;i<=11;i++){
  for(const endpoints of [[[i,0],[i,11]],[[0,i],[11,i]]]){
   let [p,q]=endpoints.map(cam)
   if(p[1]<.81&&q[1]<.81)continue
   if(p[1]<.81)p=lerp(p,q,(.81-p[1])/(q[1]-p[1]))
   if(q[1]<.81)q=lerp(p,q,(.81-p[1])/(q[1]-p[1]))
   line([project(p,0),project(q,0)],'#c0baff38',.8)
  }
 }
 const surfaces=[]
 for(const [p,q,side] of walls){
  let l=cam(p),r=cam(q)
  if(l[1]<.09&&r[1]<.09)continue
  if(l[1]<.09)l=lerp(l,r,(.09-l[1])/(r[1]-l[1]))
  if(r[1]<.09)r=lerp(l,r,(.09-l[1])/(r[1]-l[1]))
  let left=project(l,0)[0],right=project(r,0)[0]
  if(left>=right||left>362||right< -2)continue
  surfaces.push({z:(l[1]+r[1])/2,l,r,side,lit:(p[0]+p[1])%3===0})
 }
 for(let i=0;i<4;i++)for(let j=2;j<7;j+=1.6){
  const p=cam(lerp(corners[i],corners[(i+1)%4],j/8))
  if(p[1]>.03&&abs(p[0])<p[1]*1.35)surfaces.push({coin:p,z:p[1]})
 }
 surfaces.sort((u,v)=>v.z-u.z)
 for(const {z,l,r,side,lit,coin} of surfaces){
  if(coin){
   const collected=ease((.87-z)/.82)
   const [x,y]=lerp(project(coin,.41+.03*cos(3*t+z)),[27,24],collected)
   const s=mix(15/max(z,.74),7,collected),k=max(.16,abs(cos(2.8*t+.5*z)))
   oval(x,project(coin,.02)[1],s*1.2,s*.27,'#10092190')
   glow(x,y,2*s,'#ffad3f99')
   oval(x,y,s*k+1,s,'#e78625','#fff7ab',1.2)
   oval(x,y,s*k*.75,.82*s,'#ffcc48')
   if(k>.45)line([[x,y-.36*s],[x,y+.36*s]],'#fffad7',max(.8,s*.21))
   continue
  }
  const strip=(lo,hi,color)=>poly([project(l,hi),project(r,hi),project(r,lo),project(l,lo)],color)
  const h=(side%2===0?263:250),f=max(15,46-z*4.7)
  strip(0,1,'hsl('+h+',45%,'+f+'%)')
  strip(.1,.87,grad(0,0,0,166,'#20144960','#c2a1ff28','#100f3566'))
  strip(.05,.075,lit?'#6af1e2':'#ad8dfa')
  strip(.935,.96,lit?'#fc96ff':'#866ac9')
  line([project(l,.03),project(l,.97)],'#120f2e90',max(.6,2/z))
  if(lit)line([project(lerp(l,r,.11),.22),project(lerp(l,r,.11),.78)],'#ded0ff90',max(.7,2/z))
  if(side===turn||side===(turn+2)%4){
   const t0=project(l,0),t1=project(r,0)
   line([t0,t1],'#b692ff',.8)
  }
 }
 rect(10,10,65,28,'#0c091ed9',8,'#cdb7ff55')
 dot(26,24,7,'#f6a928','#fff6a7')
 text(String(turn*4+min(4,floor(.28+4*min(1,u/.78)))).padStart(2,'0'),51,24,14,gold)
 // Compass inset shares the camera's actual world position.
 rect(298,10,52,52,'#0c091ed9',8,'#cdb7ff55')
 maze.forEach((row,y)=>[...row].forEach((cell,x)=>{
  if(cell==='.')rect(302+x*4,14+y*4,4,4,'#9980ce')
 }))
 const x=302+pos[0]*4,y=14+pos[1]*4
 poly([[x+a*5,y+b*5],[x-3*a-3*b,y-3*b+3*a],[x-3*a+3*b,y-3*b-3*a]],mint)
}

function routing(t){
 const s=(t+.6)%5/5, r=s<.5?2:1, q=(s*2)%1, color=r===1?gold:mint
 const way=[[47,118],[47,84],[180,84],[180,34],[180,84],[47+r*133,84],[47+r*133,118]]
 line([[47,118],[47,84],[313,84],[313,118]],'#8973c0',2)
 line([[180,118],[180,36]],'#8973c0',2)
 for(let i=0;i<3;i++){
  const x=47+133*i,col=i===0||i===r?color:muted
  rect(x-23,107,46,26,'#231f42',4,col)
  line([[x,134],[x,138]],col,3);line([[x-10,138],[x+10,138]],col,2)
  rect(x-18,112,36,15,i===r&&q>.82?col:'#493779',2)
  text('VLAN '+(60+i*10),x,152,12,col)
 }
 server(180,82,color,true)
 rect(136,11,88,32,'#6049ac',9,violet)
 text('OSPF',180,27,14)
 text('802.1Q',219,54,10,muted)
 packet(way,q,color,4.6)
}
function balance(t){
 const hits=floor(t*1.4), target=hits%3
 rect(10,68,59,29,'#343150',8,edge);text('HTTP',39,83,13)
 const main=[[70,83],[125,83]]
 line(main,edge,2);packet(main,(t*1.4)%1,teal)
 for(let i=0;i<3;i++){
  const y=34+51*i
  const route=[[159,83],[211,83],[211,y],[260,y]]
  line(route,'#6f5bab',2)
  if(i===target)packet(route,(t*1.4)%1,gold,4)
  server(271,y,gold,i===target)
  text('EC2 '+(i+1),324,y-5,12,i===target?gold:lilac)
 }
 dot(145,83,27,'#382963',violet,1.4)
 text('ALB',145,83,16,gold)
 text('AWS',145,124,12,muted)
}
function subnet(t){
 const k=(t+3.8)%6.5
 text('192.168.1.0/24',21,21,14,lilac,'left')
 text('256 IP',337,21,12,muted,'right')
 const names=['Aulas','Laboratorio','Oficinas','Libre'],colors=[violet,mint,teal,'#71688e']
 let offset=0
 for(let i=0;i<4;i++){
  const size=[128,64,32,32][i],x=20+offset*1.25,w=size*1.25
  const u=ease((k-i*.92)/.68)
  rect(x,40,w-3,44,'#373052',5)
  rect(x,40,(w-3)*u,44,colors[i],5)
  if(u>.9)text(i===3?'32':'/'+(25+i),x+w/2-1,62,13,i===3?white:ink)
  const left=26+(i%2)*160,top=i<2?108:139
  dot(left,top,4,u>.8?colors[i]:edge);text(names[i],left+13,top,13,lilac,'left',sans)
  text(''+size,left+136,top,12,u>.8?colors[i]:muted,'right')
  offset+=size
 }
}

function fries(t){
 const k=(t+1.75)%7
 const items=[['Papas',40],['Plátanos',35],['Salchipapas',60]]
 const qty=min(3,floor(k/1.4)),done=k>5.1
 const total=items.slice(0,qty).reduce((sum,item)=>sum+item[1],0)
 const y=88+2*sin(t*2)
 oval(74,145,48,7,'#0d0d22bb')
 glow(72,83,81,'#ff924239')
 for(let i=0;i<11;i++){
  const v=(i-5)/5,x=73+v*32,h=55+9*sin(i*4.4)+6*sin(i*13.6)
  line([[x,y+8],[x+v*14,y-h]],i%2?gold:'#ffa32c',9)
  line([[x-2,y+5],[x-2+v*14,y-h]],'#ffe491',2)
 }
 poly([[26,y-16],[74,y-9],[119,y-16],[105,y+47],[40,y+47]],'#eb495c','#ff9292')
 poly([[26,y-16],[45,y-12],[55,y+47],[40,y+47]],'#ac2548')
 poly([[119,y-16],[104,y-12],[96,y+47],[105,y+47]],'#d73554')
 dot(74,y+17,20,'#ffdc83');text('REX',74,y+18,15,'#90223f','center',sans,800)
 rect(149,11,196,145,'#201e38',12,'#665488')
 text(done?'Pedido listo':'Carrito',163,31,15,white,'left',sans,700)
 if(done)check(324,30,mint)
 else{dot(324,31,11,violet);text(qty,324,31,12,ink)}
 for(let i=0;i<3;i++){
  const active=i<qty,top=59+22*i
  if(active)check(167,top,mint,.68)
  else ring(167,top,4,edge,1.5)
  text(items[i][0],181,top,12,active?white:muted,'left',sans)
  text('$'+items[i][1],330,top,12,active?gold:muted,'right')
 }
 line([[163,119],[331,119]],edge)
 text('Total',163,136,14,lilac,'left',sans);text('$'+total,330,136,16,mint,'right')
}
function updates(t){
 const step=(t+1.5)%7,adding=step<3.5,stage=step%3.5
 const show=adding?stage>1.25:stage<=1.25,accent=adding?mint:pink
 rect(14,17,127,132,'#241f3d',10,edge)
 text('Usuarios',30,37,14,white,'left',sans)
 for(let i=0;i<3;i++){
  if(i===2&&!show)break
  const y=68+i*29
  dot(37,y,11,[violet,teal,mint][i])
  text('ASL'[i],37,y,12,ink)
  text(['Alex','Sam','Luz'][i],58,y,13,lilac,'left',sans)
 }
 const route=[[141,84],[175,84],[208,84]]
 line(route,edge,2);text('SSE',175,66,11,muted)
 if(stage>=1.25&&stage<=2.25)packet(route,stage-1.25,accent,4)
 const arrived=stage>=2.25
 rect(208,43,140,80,arrived?'#332955':'#211e38',11,arrived?accent:edge)
 text('Eventos',278,65,12,violet)
 text(arrived?(adding?'Alta · Luz':'Baja · Luz'):'En espera',278,94,15,arrived?accent:muted,'center',sans)
}
function parser(t){
 const k=(t+3.4)%6
 const nodes=[['+',179,61],['2',96,103],['×',253,103],['3',210,143],['4',302,143]]
 for(const [i,[symbol,x,y]] of nodes.entries()){
  const col=[gold,teal,pink,mint,violet][i]
  const u=ease((k-.54*i)/.45)
  if(i){
   const [,a,b]=nodes[i<3?0:2]
   const p=[a,b+14],q=[x,y-15]
   line([p,q],'#665395',1.5)
   line([p,lerp(p,q,u)],col,2)
  }
 }
 nodes.forEach(([ch,x,y],i)=>{
  const col=[gold,teal,pink,mint,violet][i]
  const u=ease((k-.54*i)/.45)
  dot(x,y,16,'#272440',u>.1?col:edge,1.4)
  if(u>.1)text(ch,x,y,17,col)
 })
 rect(70,6,220,29,'#15152c',6,edge)
 ;['2','+','3','×','4'].forEach((ch,i)=>{
  text(ch,108+i*36,21,16,[teal,gold,mint,pink,violet][i])
 })
}
function chase(t){
 const route=[[40,31],[320,31],[320,134],[207,134],[207,82],[150,82],[150,134],[40,134]]
 const lengths=route.map((p,i)=>hypot(p[0]-route[(i+1)%8][0],p[1]-route[(i+1)%8][1]))
 const len=lengths.reduce((a,b)=>a+b)
 function at(d){
  let u=(d+len)%len
  for(let i=0;i<8;i++){
   if(u<=lengths[i])return lerp(route[i],route[(i+1)%8],u/lengths[i])
   u-=lengths[i]
  }
  return route[0]
 }
 rect(8,7,344,152,'#171b30',9,'#514782')
 for(let x=20;x<350;x+=16)for(let y=19;y<157;y+=16)dot(x,y,.9,'#63598a77')
 function rock(x,y){
  poly([[x-15,y+11],[x-15,y-7],[x-7,y-14],[x+8,y-14],[x+15,y-5],[x+15,y+11],[x+7,y+15],[x-9,y+15]],'#473968','#8170a5')
  poly([[x-13,y-4],[x-6,y-12],[x+7,y-12],[x+12,y-5],[x+1,y],[x-7,y-1]],'#9284b7')
  poly([[x+1,y],[x+13,y-4],[x+13,y+9],[x+7,y+13]],'#312846')
 }
 for(const x of [91,261])for(const y of [66,98])rock(x,y)
 for(const x of [74,108,244,278])rock(x,82)
 rock(178,126)
 const d=t*88+163
 for(let i=0;i<9;i++)dot(...at(d-i*8),2,'#7cfff280')
 function sprite(s,col,player){
  const [x,y]=at(s),step=floor(t*7)%2
  const [a,b]=at(s+4),dx=(a-x)*.94,dy=(b-y)*.94
  glow(x,y,21,col+'44')
  rect(x-10,y-9,20,17,col,3)
  rect(x-8,y-4,16,7,ink,2)
  for(const sign of [-1,1]){
   rect(x+sign*4-1.5+dx*.35,y-2+dy*.3,3,3,white)
   rect(x+sign*6-2.5,y+6,5,4+sign*(step?2:-2),col)
  }
  if(player)line([[x+dx*2,y+dy*2],[x+dx*4,y+dy*4]],gold,4)
  else{
   rect(x-11,y-13,4,7,col);rect(x+7,y-13,4,7,col)
  }
 }
 sprite(d-135,pink,false);sprite(d-83,'#ff9662',false);sprite(d,mint,true)
}
function pet(t){
 const s=(t+1.5)%9,i=floor(s/3),u=s%3
 rect(0,0,360,166,'#252139')
 for(let x=-30;x<406;x+=67){
  for(let y=-15;y<191;y+=47){
   rect(x,y,58,39,'#352f50',4)
   rect(x+5,y+4,21,14,'#41385c',2)
   rect(x+30,y+15,21,20,'#41385c',2)
  }
 }
 rect(43,36,54,77,'#23544e',6)
 for(let j=0;j<5;j++)dot(60+(j*17)%28,43+j*14,5,'#34796c')
 const river=[[310,-10],[289,43],[299,83],[272,146],[275,175]]
 line(river,'#393169',25);line(river,'#335580',18)
 for(const road of [[[0,133],[110,124],[222,87],[360,69]],[[125,-8],[151,62],[207,180]]]){
  line(road,'#847ba2',10);line(road,'#524c73',7)
 }
 const spots=[[71,72],[185,51],[253,92]]
 const [x,y]=spots[i]
 if(i>0)for(let j=0;j<i;j++)dot(...spots[j],4,lilac)
 ring(x,y,12+(u%1)*30,'rgba(110,251,219,'+(1-u%1)+')',1.5)
 dot(x,y,4,mint)
 const h=y-27-5*(1-ease(u*3))
 poly([[x-11,h+11],[x,h+25],[x+11,h+11]],mint)
 dot(x,h,17,mint)
 oval(x,h+4,7,5,ink)
 for(let a=0;a<4;a++)dot(x-9+a*6,h-(a===0||a===3?2:7),2.7,ink)
 rect(72,127,216,28,'#151229ee',8,edge)
 text('Reporte · '+['Parque','Plaza','Mercado'][i],180,141,14,white,'center',sans)
}
function movies(t){
 const k=(t+1.5)%9,idx=floor(k/3),stage=k%3
 const col=[mint,teal,pink][idx]
 rect(20,16,320,134,'#16152c',11,edge)
 dot(39,32,3,pink);dot(50,32,3,gold);dot(61,32,3,mint)
 text('API · CINES',317,32,11,muted,'right')
 line([[21,48],[338,48]],edge)
 rect(36,60,64,25,'#342e51',6)
 text(idx?'POST':'GET',68,73,14,violet)
 text('/sucursales',116,73,15,lilac,'left')
 line([[37,98],[322,98]],'#473f66',2)
 const u=ease(stage/.9)
 rect(37,97,285*u,2,col)
 dot(37+285*u,98,3,col)
 text(u===1?['200   Consulta correcta','201   Sucursal creada','409   Sucursal duplicada'][idx]:'Enviando…',38,123,13,u===1?col:muted,'left')
}
function scope(t){
 const start=floor(t*22)
 const sample=j=>Math.round(127.5+112*sin((j+start)*tau/64))
 rect(13,8,334,150,'#101526',9,'#514779')
 for(let i=0;i<17;i++)line([[53+i*17,18],[53+i*17,149]],'#a586fd1e')
 const x=189+109*sin(t*.74)
 for(let j=0;j<8;j++){
  const y=23+j*17,col=j<4?mint:violet
  text('D'+(7-j),34,y,10,muted)
  line([[53,y+7],[325,y+7]],'#97b2e422')
  const points=[]
  for(let i=0;i<=68;i++){
   const py=y+((sample(i)>>(7-j))&1?-5:5)
   if(i&&points[points.length-1][1]!==py)points.push([53+4*i,points[points.length-1][1]])
   points.push([53+4*i,py])
  }
  line(points,col,1.55)
 }
 line([[x,17],[x,149]],gold,1.3)
 poly([[x-4,11],[x+4,11],[x,18]],gold)
}


const scenes={'papas-rex':fries,laberinto:corridor,usuarios:updates,escalamiento:balance,analizador:parser,persecucion:chase,trackpet:pet,redes:routing,subredes:subnet,cine:movies,fpga:scope}
const compact=new Set()
