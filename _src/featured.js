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
const scenes={excavadora:excavator,isp,terrario:telemetry,snort}
const compact=new Set(['isp','snort','terrario'])
