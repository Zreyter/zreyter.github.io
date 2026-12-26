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

export function drawProjectArt(canvas,slug){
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
