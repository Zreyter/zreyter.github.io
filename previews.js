// Shared drawing functions. The build only includes primitives used by each group.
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

export function paint(card){
 const {ctx,slug,w,h,time}=card
 const draw=scenes[slug]
 if(!w||!h)return
 c=ctx
 const small=compact.has(slug)&&w/h<1.72
 const W=small?228:360,H=slug==='excavadora'?220:166
 const scale=slug==='trackpet'||slug==='laberinto'?min(w/W,h/H)*1.006:min(w/W,h/H)*.96
 c.setTransform(1,0,0,1,0,0)
 c.clearRect(0,0,w,h)
 c.setTransform(scale,0,0,scale,(w-W*scale)/2,(h-H*scale)/2)
 c.lineJoin='round';c.lineCap='round'
 card.look+=((card.target||0)-card.look)*.13
 try{draw(time,small,card.look)}finally{c=null}
}
