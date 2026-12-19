// Original, local simulations. No project iframe, account, device or server is accessed.
(() => {
'use strict'
const {PI, sin, cos, abs, floor, min, max, hypot} = Math
const tau = 2*PI
const clamp = v => min(1,max(0,v))
const mix = (a,b,t) => a+(b-a)*t
const ease = t => (t=clamp(t), t*t*(3-2*t))
const lerp = (a,b,t) => [mix(a[0],b[0],t),mix(a[1],b[1],t)]
const violet='#bc98ff', lilac='#e6d9ff', mint='#5af3ce', pink='#ff789d', gold='#ffcc69'
const ink='#101125', white='#f8f6ff', muted='#aaa8cd', edge='#51496f', teal='#53ceff'
const mono='"JetBrains Mono",monospace', sans='Inter,Arial,sans-serif'

// The shared painter works in scene coordinates, independently of display density.
let c
function fill(color){c.fillStyle=color;c.fill()}
function stroke(color,width=1){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
function path(pts){
 c.beginPath(); c.moveTo(...pts[0])
 for(let i=1;i<pts.length;i++) c.lineTo(...pts[i])
}
function poly(pts,color,border,width){
 path(pts);c.closePath();fill(color)
 if(border)stroke(border,width)
}
function line(pts,color,width=1){path(pts);stroke(color,width)}
function rect(x,y,w,h,color,r=0,border){
 if(w<=0||h<=0)return
 if(!r&&!border){c.fillStyle=color;c.fillRect(x,y,w,h);return}
 c.beginPath()
 if(c.roundRect)c.roundRect(x,y,w,h,r)
 else c.rect(x,y,w,h)
 fill(color)
 if(border)stroke(border)
}
function oval(x,y,rx,ry,color,border,w=1){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);fill(color)
 if(border)stroke(border,w)
}
function dot(x,y,r,color,border,w){oval(x,y,r,r,color,border,w)}
function glow(x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 rect(x-r,y-r,2*r,2*r,g)
}
function grad(x,y,u,v,...colors){
 const g=c.createLinearGradient(x,y,u,v)
 colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
 return g
}
function text(s,x,y,size=12,color=white,align='center',font=mono,weight=600){
 c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle'
 c.fillStyle=color;c.fillText(s,x,y)
}
function packet(points,t,color=mint,r=3){
 const n=points.length-1
 function at(t){
  const k=clamp(t)*n, i=min(n-1,floor(k))
  return lerp(points[i],points[i+1],k-i)
 }
 for(let i=5;i>0;i--)dot(...at(t-.016*i),r*(1-.12*i),color+'50')
 const p=at(t)
 glow(...p,r*4,color+'89');dot(...p,r,color);dot(...p,r*.48,white)
}
function ring(x,y,r,color,w=1){dot(x,y,r,'#00000000',color,w)}
function check(x,y,color,s=1){line([[x-5*s,y],[x-1*s,y+4*s],[x+6*s,y-4*s]],color,2*s)}

// Articulated excavator. Local axes are travel, elevation and axle.
// The tracks and rotating upper structure share the turntable origin.
function excavator(t,small,look=0){
 const phase=t*tau/9
 const lift=.5+.5*cos(phase), curl=.5+.5*sin(phase-.35)
 const view=.49+.12*sin(phase)+look*.16, pitch=.30+.035*sin(phase+.8)
 const slew=.24*sin(phase-.45)
 const boomAngle=.60+.31*lift
 const stickAngle=-1.43+.49*curl
 const scoopAngle=-.18+.79*lift-.26*curl
 function along(p,angle,len,off=0){
  return [p[0]+cos(angle)*len-sin(angle)*off,p[1]+sin(angle)*len+cos(angle)*off]
 }
 const pivot=[22,58], elbow=along(pivot,boomAngle,109), wrist=along(elbow,stickAngle,88)
 const cs=cos(pitch), sn=sin(pitch)
 let a=cos(view), b=sin(view)
 const proj=([x,y,z])=>[x*a-z*b,(x*b+z*a)*sn-y*cs]
 const atZ=(p,z)=>proj([p[0],p[1],z])
 const face=(points,color,border,w)=>poly(points.map(proj),color,border,w)
 const flat=(shape,z,color,border,w)=>poly(shape.map(p=>atZ(p,z)),color,border,w)
 // Profiles are counterclockwise in the travel/elevation plane.
 function solid(shape,z0,z1,side,top,end){
  for(let i=0;i<shape.length;i++){
   const p=shape[i],q=shape[(i+1)%shape.length]
   const dx=q[0]-p[0],dy=q[1]-p[1]
   if(dy*b*cs-dx*sn<=0)continue
   face([[...p,z0],[...q,z0],[...q,z1],[...p,z1]],-dx>abs(dy)*.55?top:end,'#180f2728',.35)
  }
  flat(shape,z1,side,'#150f2938',.45)
 }
 function block(x,y,z,w,h,d,...colors){
  solid([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],z,z+d,...colors)
 }
 function disk(x,y,z,r,col){
  flat(Array.from({length:16},(_,i)=>[x+r*cos(i*PI/8),y+r*sin(i*PI/8)]),z,col)
 }
 function rod(p,q,z,r,color){
  const u=atZ(p,z),v=atZ(q,z)
  line([u,v],color,r)
 }
 function piston(p,q,z){
  rod(p,q,z,3.7,'#453543');rod(p,q,z,2.7,'#dbe2f2')
  rod(p,lerp(p,q,.57),z,5.5,'#262131')
  rod(p,lerp(p,q,.54),z,3.3,'#6c6882')
  disk(...p,z+.3,3.4,'#332d42');disk(...p,z+.5,1.9,'#e3e2dd')
 }
 const dark=['#292b41','#67687c','#171a2b'], yellow=['#fda826','#ffe48a','#d56114']
 const steel=['#5d627c','#bfc2d9','#35354e']
 c.save()
 c.translate(143,160)
 // Platform and projected contact shadows.
 const slab=[[-99,-1,-77],[143,-1,-77],[180,-1,-45],[180,-1,48],[149,-1,77],[-89,-1,77],[-112,-1,50],[-112,-1,-54]]
 for(let i=2;i<7;i++){
  const u=slab[i],v=slab[i+1]
  const lower=([x,y,z])=>[x,y-7,z]
  face([u,v,lower(v),lower(u)],i===2?'#302749':'#211931','#66528f',.6)
 }
 face(slab,grad(15,-40,4,63,'#5c4490','#3a3066','#312448'),'#967cda',.9)
 for(let x=-96;x<170;x+=20)line([proj([x,0,-58]),proj([x,0,58])],'#ddbeff21',.6)
 for(let z=-60;z<=60;z+=20)line([proj([-93,0,z]),proj([158,0,z])],'#ddbeff21',.6)
 for(const x of [-72,50,98])line([proj([x,0,74]),proj([x+30,0,74])],'#ccacff',1.3)
 oval(-5,1,91,28,'#100d244b');oval(-5,2,78,21,'#110e2573')
 for(const z of [-33,33])face([[-67,0,z-10],[62,0,z-10],[62,0,z+10],[-67,0,z+10]],'#0c0a1c94')
 function track(z){
  const belt=[[ -51,0],[50,0],[59,3],[65,11],[65,19],[56,28],[-55,28],[-65,19],[-65,9],[-60,4]]
  solid(belt,z-10,z+10,'#18172b','#535267','#302f48')
  for(let x=-50;x<=52;x+=8){
   line([proj([x,28,z-10]),proj([x,28,z+10])],'#25243a',2.1)
   rod([x,27],[x,24],z+10,2.5,'#555066')
   rod([x,3],[x,1],z+10,2.5,'#514b60')
  }
  for(const [x,y] of [[61,6],[65,11],[65,17],[61,23],[56,27]])
   line([proj([x,y,z-10]),proj([x,y,z+10])],'#191a2b',1.8)
  for(let i=-3;i<=3;i++){
   const x=16*i,y=abs(i)===3?14:12,r=abs(i)===3?10:7.5
   disk(x,y,z+10.2,r,'#646780');disk(x,y,z+10.4,r-1.7,'#322f49')
   disk(x,y,z+10.7,r*.53,'#888ca3');disk(x,y,z+11,r*.27,'#25283e')
  }
  block(-36,15,z+10,72,5,1,...steel)
 }
 track(-33)
 block(-49,12,-32,98,21,64,...dark)
 track(33)
 block(-32,28,-23,64,9,46,'#39364a','#a3a2aa','#3c374d')
 a=cos(view+slew);b=sin(view+slew)
 const shadow=proj([wrist[0]-7,0,-6])
 oval(...shadow,24,6,'#130e2c66')
 block(-62,36,-37,110,9,74,...dark)
 block(-62,44,-36,110,11,72,...yellow)
 solid([[-65,49],[-14,49],[-14,76],[-57,76],[-65,68]],-37,37,...yellow)
 block(-60,56,37,35,15,1,...dark)
 for(let x=-57;x<=-29;x+=4)rod([x,58],[x,69],38.2,1.6,'#76768c')
 block(-64,49,37,6,5,1,'#ff593a','#ffb27c','#8e291c')
 block(-51,76,-23,24,2,40,...dark)
 for(let x=-48;x<-27;x+=4)line([proj([x,78,-20]),proj([x,78,14])],'#a6a0ad',1.25)
 block(-32,76,-27,5,18,5,...dark)
 block(-35,91,-27,8,4,5,...steel)
 // Cab with tinted side window, windshield, rails and beacon.
 solid([[-18,54],[29,54],[29,78],[20,111],[-18,111]],6,35,...dark)
 flat([[-14,68],[24,68],[24,78],[16,107],[-14,107]],35.3,grad(-10,-95,24,-55,'#8ed9fb','#5182b6','#222542'))
 flat([[-14,81],[10,107],[-1,107],[-14,94]],35.6,'#cbfcff65')
 face([[28.5,79,9],[28.5,79,32],[20.7,107,32],[20.7,107,9]],'#83c1e4')
 face([[28.7,79,10],[28.7,79,17],[20.8,107,30],[20.8,107,23]],'#daffff63')
 rod([6,67],[6,108],36,2.7,'#242336')
 rod([-10,63],[-4,63],36,1.8,'#d4e4ed')
 block(-21,110,4,44,4,33,...yellow)
 block(-16,114,10,7,4,6,'#ff9b23','#ffdf97','#f36518')
 if(sin(phase*6)>.3)glow(...proj([-13,118,12]),9,'#ffb43894')
 block(20,105,6,4,5,28,...dark)
 for(const z of [9,26])block(24,105,z,1,4,5,'#d9fbff',white,'#eefcff')
 // Twin rams, boom, dipper and bucket rotate about their own joints.
 const boom=(u,v)=>along(pivot,boomAngle,u,v)
 const stick=(u,v)=>along(elbow,stickAngle,u,v)
 const bucket=(u,v)=>along(wrist,scoopAngle,u,v)
 const profile=(fn,pairs)=>pairs.map(p=>fn(...p))
 const knee=boom(53,17)
 piston([41,52],knee,-13)
 solid(profile(boom,[[-5,-7],[49,5],[107,-5],[114,0],[110,6],[51,23],[0,8],[-6,5]]),-12,0,...yellow)
 rod(boom(5,9),boom(51,24),-8,1.6,'#2e2636')
 rod(boom(51,24),boom(103,9),-8,1.6,'#2e2636')
 piston([39,53],knee,2)
 const stickEnd=stick(-17,0)
 solid(profile(stick,[[-20,-4],[84,-5],[92,0],[87,5],[7,9],[-16,6]]),-12,0,...yellow)
 piston(boom(42,21),stickEnd,1)
 const tooth=bucket(-14,-27)
 const scoop=profile(bucket,[[-20,-26],[4,-26],[13,-20],[15,-9],[6,2],[-3,4],[-5,-10]])
 solid(scoop,-23,11,...steel)
 flat(profile(bucket,[[-17,-24],[3,-23],[10,-18],[12,-10],[5,-3],[-2,-6],[-3,-13]]),11.2,'#323349')
 for(let z=-22;z<=8;z+=7)line([atZ(tooth,z),atZ(bucket(-24,-26),z)],'#b7bdd0',2.5)
 piston(stick(9,-8),stick(62,-10),2)
 rod(stick(62,-10),bucket(-4,1),2,3.4,'#bfc1d3')
 for(const p of [pivot,elbow,wrist]){
  const z=p===wrist?11.5:1
  disk(...p,z,4.8,'#3a3241');disk(...p,z+.2,2.6,'#c6c4ce')
 }
 c.restore()
}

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

// Network previews: staged packets and simplified, simulated telemetry.
function server(x,y,color,active){
 for(let i=0;i<2;i++){
  const q=y-i*11
  rect(x-27,q-3,54,12,'#282544',3,'#726298')
  if(i===1)poly([[x-26,q-3],[x-18,q-9],[x+19,q-9],[x+26,q-3]],'#8775c4')
  for(let j=0;j<4;j++)rect(x-21+j*4,q,2,5,'#9993ba')
  dot(x+17,q+2,2,active?color:'#635d85')
  if(active)glow(x+17,q+2,7,color+'77')
 }
}
function house(x,y,lit){
 poly([[x-12,y-1],[x,y-10],[x+11,y-1],[x+11,y+12],[x-12,y+12]],lit?'#baf8ed':'#ccc1fa')
 poly([[x+11,y-1],[x+22,y-6],[x+22,y+6],[x+11,y+12]],'#7962bb')
 poly([[x,y-11],[x+10,y-16],[x+24,y-6],[x+11,y]],lit?'#4bbeb9':'#ab8aff')
 line([[x-14,y-1],[x,y-12],[x+11,y-2]],'#f8e5ff',2)
 rect(x-8,y+2,6,10,'#463a78')
 rect(x+2,y+2,5,5,lit?'#eea431':'#675391')
}
function isp(t,small){
 const w=small?228:360,x=w/2,k=(t+.7)%4.8/1.6,active=floor(k),step=k%1
 const p=[x,80]
 for(let i=0;i<3;i++){
  const xx=x+(i-1)*(small?76:112)
  const way=[[xx,47],[xx,58],[x,65],p]
  line(way,'#8067c2',2)
  if(i===active)packet(way,step,violet,3.7)
  server(xx,33,i===active?mint:violet,true)
  text(['DHCP','DNS','WEB'][i],xx,7,small?12:11,active===i?mint:lilac)
 }
 for(let i=0;i<4;i++){
  const xx=x+(i-1.5)*(small?54:80)
  const way=[p,[x,105],[xx,114],[xx,139]]
  line(way,'#7764b9',2)
  const s=(t*.47+i*.25)%1
  if(s<.75)packet(way,s/.75,mint,3.3)
  house(xx-4,141,s>.59)
 }
 glow(x,81,53,'#b174ff75')
 rect(x-49,70,98,27,'#6040ac',8,'#c5a1ff')
 text('ISP  /14',x,84,14)
}
function telemetry(t,small){
 const w=small?228:360,end=w-17
 const start=17
 const curves=[
  {base:24.8,amp:1.6,y:84,color:'#c99bff',unit:'°C',caption:'TEMP.',v:s=>sin(.84*s)*.55+sin(2*s)*.3+sin(4.2*s)*.15},
  {base:55,amp:5,y:112,color:mint,unit:'%',caption:'HUMEDAD',v:s=>.5*cos(1.1*s)+.36*cos(s*2.5)+.14*sin(4.2*s)}
 ]
 rect(start,53,end-start,97,'#14132977',6)
 for(let y=58;y<151;y+=22)line([[start,y],[end,y]],'#a7a0e62f')
 for(let x=end-(t*20)%32;x>=start;x-=32)line([[x,54],[x,150]],'#a7a0e61c')
 for(const [i,g] of curves.entries()){
  const val=(g.base+g.amp*g.v(t)).toFixed(i?0:1)
  const x=i? w*.7 : w*.24
  dot(x-30,16,3.1,g.color)
  text(g.caption,x+9,16,small?10:11,muted)
  text(val+' '+g.unit,x,37,small?18:21,g.color)
  const points=Array.from({length:85},(_,j)=>[mix(start,end,j/84),g.y-g.v(t-(84-j)*.135)*32])
  poly([...points,[end,150],[start,150]],grad(0,g.y-20,0,150,g.color+'40',g.color+'02'))
  line(points,g.color,2.6)
  const point=points[84]
  glow(...point,10,g.color+'77');dot(...point,4,g.color,white,1.2)
 }
}
function snort(t,small){
 const w=small?228:360,phase=(t+2.5)%6,alarm=phase>1.9&&phase<4.8
 for(let i=0;i<3;i++){
  const y=34+49*i,alert=i===1&&alarm,col=alert?pink:mint
  const l=small?70:93,r=w-(small?48:87)
  rect(9,y-19,w-18,38,alert?'#4b203e':'#211d38',8,alert?pink:'#483b6b')
  dot(23,y,3.4,col);text(['DNS','SSH','ICMP'][i],small?48:58,y,12,lilac)
  const samples=[]
  for(let j=0;j<=64;j++){
   const v=(t*1.4-j/50+i*.3+2)%1
   const peak=v<.28?sin(v*23)*sin(PI*v/.28):0
   samples.push([mix(l,r,j/64),y+(alert?15:8)*peak+.7*sin(20*v)])
  }
  line(samples,col,1.8)
  if(!small)text(alert?'ALERTA':'OK',w-49,y,12,col)
  else if(alert)text('!',w-29,y,19,pink)
  else check(w-29,y,col,.9)
 }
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


const scenes = {
 excavadora:excavator, 'papas-rex':fries, laberinto:corridor, usuarios:updates,
 escalamiento:balance, terrario:telemetry, analizador:parser, persecucion:chase,
 trackpet:pet, snort, redes:routing, subredes:subnet, cine:movies, isp, fpga:scope
}
const compact=new Set([isp,snort,telemetry])

// One clock, with a separate elapsed time for each visible card. The static
// artwork stays in place while assets load, or when Canvas is not supported.
const visible=new Set(), cards=new Map()
const preference=matchMedia('(prefers-reduced-motion: reduce)')
const key='zreyter-preview-motion'
const buttons=document.querySelectorAll('[data-motion]')
let paused=preference.matches||!!navigator.connection?.saveData
try{
 const saved=localStorage.getItem(key)
 if(saved==='off'||(saved==='on'&&!preference.matches))paused=saved==='off'
}catch{}
let frame=0,timer=0
function paint(card){
 const {canvas,ctx,draw,w,h,time}=card
 if(!w||!h)return
 c=ctx
 const small=compact.has(draw)&&w/h<1.72
 const W=small?228:360,H=draw===excavator?220:166
 const scale=draw===pet||draw===corridor?min(w/W,h/H)*1.006:min(w/W,h/H)*.96
 c.setTransform(1,0,0,1,0,0)
 c.clearRect(0,0,w,h)
 c.setTransform(scale,0,0,scale,(w-W*scale)/2,(h-H*scale)/2)
 c.lineJoin='round';c.lineCap='round'
 card.look+=((card.target||0)-card.look)*.13
 draw(time,small,card.look)
 if(!card.ready){
  card.ready=true
  canvas.parentElement.classList.add('painted')
 }
}
function resize(card){
 const node=card.canvas.parentElement
 const ratio=min(devicePixelRatio||1,2,1080/max(node.clientWidth,1))
 const w=Math.round(node.clientWidth*ratio),h=Math.round(node.clientHeight*ratio)
 if(w&&h&&(card.w!==w||card.h!==h)){
  card.w=card.canvas.width=w
  card.h=card.canvas.height=h
  paint(card)
 }
}
function running(){
 return visible.size&&!paused&&!document.hidden&&!document.querySelector('dialog[open]')
}
function queue(){
 if(!frame&&!timer&&running())frame=requestAnimationFrame(tick)
}
function tick(now){
 frame=0
 if(!running())return
 let delay=100
 for(const card of visible){
  const fps=card.active?30:card.fast?22:14
  const interval=1000/fps
  if(!card.last||now-card.last>=interval-3){
   if(card.last)card.time+=min(.15,(now-card.last)/1000)
   card.last=now
   paint(card)
  }
  delay=min(delay,interval-(now-card.last))
 }
 // Avoid polling at a phone's native refresh rate between frames.
 timer=setTimeout(()=>{timer=0;queue()},max(0,delay-12))
}
function restart(){
 clearTimeout(timer);timer=0
 cancelAnimationFrame(frame);frame=0
 for(const card of visible)card.last=0
 queue()
}
function updateButtons(){
 for(const b of buttons){
  b.hidden=false
  b.setAttribute('aria-label',paused?'Reproducir miniaturas':'Pausar miniaturas')
  b.title=b.getAttribute('aria-label')
  b.classList.toggle('stopped',paused)
  b.querySelector('span').textContent=paused?'Reproducir':'Pausar'
 }
 restart()
}
function setVisible(node,on){
 const card=cards.get(node)
 if(!card)return
 if(on){
  visible.add(card);card.last=0;resize(card)
 }else visible.delete(card)
}
// A still frame for the project sheet, even when animations are paused.
window.drawProjectFrame=(canvas,slug)=>{
 const ctx=canvas.getContext('2d')
 if(!ctx||!scenes[slug])return
 paint({canvas,ctx,w:canvas.width,h:canvas.height,time:1.45,look:0,draw:scenes[slug],ready:true})
}
if(!('IntersectionObserver' in window)||!('ResizeObserver' in window))return
const viewport=new IntersectionObserver(entries=>{
 for(const entry of entries)setVisible(entry.target,entry.isIntersecting)
 if(visible.size)queue()
 else restart()
},{threshold:0})
const sizes=new ResizeObserver(entries=>{
 for(const {target} of entries){
  const card=cards.get(target)
  if(visible.has(card))resize(card)
 }
})
function mount(){
 for(const [node,card] of cards){
  if(node.isConnected)continue
  viewport.unobserve(node);sizes.unobserve(node)
  visible.delete(card);cards.delete(node)
 }
 for(const node of document.querySelectorAll('.art[data-scene]')){
  const draw=scenes[node.dataset.scene]
  if(!draw||cards.has(node))continue
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  if(!ctx)continue
  const card={canvas,ctx,draw,time:0,last:0,look:0,active:false,fast:[excavator,corridor,chase].includes(draw)}
  const parent=node.closest('.feature,article')
  const over=()=>{card.active=true}
  const out=()=>{card.active=false;card.target=0}
  if(draw===excavator||draw===corridor){
   parent.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||paused)return
    const box=node.getBoundingClientRect()
    card.target=2*clamp((e.clientX-box.left)/box.width)-1
   })
  }
  parent.addEventListener('pointerenter',over)
  parent.addEventListener('pointerleave',out)
  parent.addEventListener('pointercancel',out)
  parent.addEventListener('focusin',over)
  parent.addEventListener('focusout',out)
  node.append(canvas);cards.set(node,card)
  viewport.observe(node);sizes.observe(node)
 }
}
mount()
if(!cards.size)return
for(const b of buttons)b.addEventListener('click',()=>{
 paused=!paused
 try{localStorage.setItem(key,paused?'off':'on')}catch{}
 updateButtons()
})
updateButtons()
// The portfolio inserts thumbnails in the filter's bubbling click handler.
document.getElementById('filters')?.addEventListener('click',mount)
for(const dialog of document.querySelectorAll('dialog'))new MutationObserver(restart).observe(dialog,{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',restart)
window.addEventListener('pageshow',restart)
preference.addEventListener('change',e=>{
 paused=e.matches||!!navigator.connection?.saveData
 try{if(localStorage.getItem(key)==='off')paused=true}catch{}
 updateButtons()
})
document.fonts?.ready.then(()=>{for(const card of visible)paint(card)})
})()
