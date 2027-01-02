'use strict';

(() => {
  const bone = '#f3ead7';
  const copper = '#e9b98c';
  const ink = '#17231e';
  const shadow = '#334538';
  const skin = '#d8ae89';

  function shape(ctx, geometry, fill, stroke, width = 1.5) {
    const path = new Path2D(geometry);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
  }

  const grain = Array.from({ length: 105 }, (_, i) => [
    (i * 139 + 67) % 600,
    (i * 89 + 19) % 300,
    1 + i % 3
  ]);

  function backdrop(ctx, ground = false) {
    const wash = ctx.createRadialGradient(294, 139, 18, 302, 151, 305);
    wash.addColorStop(0, '#26382f');
    wash.addColorStop(1, ink);
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 600, 300);
    ctx.fillStyle = '#e9b98c18';
    grain.forEach(([x, y, size]) => ctx.fillRect(x, y, size, 1));
    if (ground) {
      shape(ctx, 'M104 249 Q217 246 307 248 T489 249', null, '#e9b98c39');
      shape(ctx, 'M133 254 L214 254 M229 257 L282 257 M326 255 L390 254 M403 258 L450 256', null, '#e9b98c23', 1);
    }
  }

  function ellipse(ctx, x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function settle(t, end) {
    const progress = Math.min(1, Math.max(0, t / end));
    return 1 - (1 - progress) ** 3;
  }

  function gainShell(ctx,t,scenery=true){
    const q=settle(Math.max(0,t-.6),1.3),lift=settle(Math.max(0,t-1.8),1.3),x=295+36*lift,y=225-112*lift;
    if(scenery){backdrop(ctx,true);shape(ctx,'M40 259 Q195 223 340 255 T580 254',null,'#c6ad85',2.5);shape(ctx,'M55 279 Q220 241 385 277 T568 270',null,'#96886a',1.5);for(let j=0;j<9;j++)ellipse(ctx,81+j*52,256+Math.sin(j)*5,5,2,'#a28e69');}
    function cowrie(cx,cy){ctx.save();ctx.translate(cx,cy);ctx.rotate(-.35);ellipse(ctx,0,0,40,26,'#d2ba97');ellipse(ctx,0,-3,35,21,'#e1cfaa');shape(ctx,'M-29 -1 Q0 -9 29 -1 Q0 9 -29 -1 Z','#6f5b45');for(let j=0;j<11;j++){const a=-23+j*4.6;shape(ctx,`M${a} -7 l2 6 m-2 5 l2 -5`,null,'#eee1c2',1.8);}ctx.restore();}
    cowrie(x,y);const hx=x+118*(1-q)+27,hy=y-50*(1-q)-5;
    // Forearm ends in a cupped hand; the thumb and fingers bracket the shell before lifting it.
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';const arm=`M555 38 Q485 91 ${hx+25} ${hy-6}`;shape(ctx,arm,null,ink,31);shape(ctx,arm,null,skin,27);ctx.restore();
    shape(ctx,`M${hx+28} ${hy-20} Q${hx+7} ${hy-21} ${hx-10} ${hy-7} L${hx-21} ${hy+2} Q${hx-26} ${hy+8} ${hx-16} ${hy+10} L${hx+5} ${hy+4} Q${hx+1} ${hy+17} ${hx+11} ${hy+16} L${hx+36} ${hy+1} Z`,skin,ink,1.7);

    if(q>.7){shape(ctx,`M${x+11} ${y+5} Q${x+22} ${y+17} ${x+41} ${y+13}`,null,'#b88f69',9);shape(ctx,`M${x+11} ${y+5} Q${x+22} ${y+17} ${x+41} ${y+13}`,null,'#e9c4a1',3);}
  }
  function offerLamb(ctx,t,scenery=true){
    const q=settle(t,2.7),x=168+81*q,dy=Math.sin(t*5)*(1-q)*3;
    if(scenery){backdrop(ctx,true);ellipse(ctx,300,266,194,9,'#10191477');shape(ctx,'M385 213 H499 L511 227 H371 Z','#af9064','#d9c49b',1.8);shape(ctx,'M375 227 H504 V240 H375 Z M388 237 H398 L395 266 H385 Z M479 237 H490 L494 266 H483 Z','#8d7450','#c7a579',1.2);}
    ctx.save();ctx.translate(x,dy);
    const stride=Math.sin(t*5)*(1-q),l=-31+stride*17,r=29-stride*17,lf=259-Math.max(0,stride)*10,rf=259-Math.max(0,-stride)*10;
    shape(ctx,`M-13 194 L-18 222 L${l} ${lf}`,null,'#b79c7f',18);shape(ctx,`M19 194 L18 225 L${r} ${rf}`,null,'#ceb28e',18);
    shape(ctx,`M${l-6} ${lf} h17 M${r-6} ${rf} h17`,null,'#554c3e',9);
    shape(ctx,'M-35 111 Q-16 91 24 113 L48 180 L37 204 Q-5 219 -40 198 L-37 155 Z','#9ba18a','#d8c7a4',2);
    shape(ctx,'M-24 110 L3 139 L17 109 M-40 188 Q4 200 39 188',null,'#d2c098',2.5);
    profileHead(ctx,2,85,1.1);
    // Lamb rests horizontally across both supporting forearms, four legs dangle naturally.
    const bx=63,by=136;shape(ctx,`M${bx-39} ${by+1} Q${bx-49} ${by-19} ${bx-26} ${by-24} Q${bx-14} ${by-34} ${bx+2} ${by-25} Q${bx+26} ${by-34} ${bx+37} ${by-14} Q${bx+49} ${by+5} ${bx+35} ${by+17} Q${bx+7} ${by+27} ${bx-20} ${by+18} Q${bx-42} ${by+18} ${bx-39} ${by+1} Z`,'#d9d3b8','#9d987f',1.6);
    for(let j=0;j<4;j++){let lx=bx-27+j*17;shape(ctx,`M${lx} ${by+14} l-3 19 10 10`,null,'#9d8c70',5);shape(ctx,`M${lx+6} ${by+42} l5 1`,null,'#534e42',5);}
    shape(ctx,`M${bx+34} ${by-18} Q${bx+47} ${by-26} ${bx+52} ${by-12} L${bx+61} ${by+3} Q${bx+60} ${by+17} ${bx+48} ${by+15} L${bx+35} ${by} Z`,'#baa98a',ink,1.5);
    ellipse(ctx,bx+50,by-5,2.3,2.3,ink);shape(ctx,`M${bx+45} ${by-21} q-7 -11 -13 -3`,null,'#a28a6b',4);
    for(let j=0;j<7;j++)shape(ctx,`M${bx-31+j*9} ${by-7} q-5 -8 3 -10 q8 0 4 8`,null,'#9c987c',1.2);
    shape(ctx,'M-21 117 Q-40 148 -19 172 L43 179 L48 167 L1 151 L12 124 Z','#bec3a9',ink,2);ellipse(ctx,49,171,12,8,skin);
    shape(ctx,'M22 119 Q33 125 39 150 L91 165 L91 176 L26 164 L7 135 Z','#8e9a82',ink,1.8);ellipse(ctx,94,173,11,7,skin);ctx.restore();
  }
  function waterMirror(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);ellipse(ctx,307,267,190,8,'#10191477');shape(ctx,'M132 244 L463 244 L477 264 L118 264 Z','#8d7755','#d0b38d',2);}
    const q=settle(t,2.2),hx=252+40*q,hy=103+42*q;
    // A kneeling observer leans over a low bronze basin; reflection mirrors face position.
    shape(ctx,'M116 208 Q109 240 143 251 L206 252 L216 239 L180 230 L173 206 Z','#b59876',ink,1.7);
    shape(ctx,`M132 137 Q169 115 ${hx-33} ${hy-5} L${hx-7} ${hy+25} L188 211 Q152 240 113 215 L105 175 Z`,'#a3ab93',ink,2);
    shape(ctx,`M145 134 L185 161 L${hx-28} ${hy+3}`,null,'#e0d2ae',2.5);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(.35+.24*q);profileHead(ctx,0,0,1.2);ctx.restore();
    shape(ctx,`M186 144 Q207 156 228 182 L263 205 L257 218 L216 203 L164 166 Z`,'#c8c7ae',ink,1.8);ellipse(ctx,265,211,12,8,skin);
    shape(ctx,'M281 211 Q296 249 334 254 L414 254 Q452 247 465 211 Z','#687e69','#d3b889',2.2);
    ellipse(ctx,373,211,92,23,'#c7b78d');ellipse(ctx,373,211,83,17,'#4d8587');
    ctx.save();ctx.beginPath();ctx.ellipse(373,211,81,16,0,0,Math.PI*2);ctx.clip();
    if(q>.25){ctx.globalAlpha=.48+.45*q;ctx.translate(342+q*15,211);ctx.scale(1.02,-.47);profileHead(ctx,0,0,1.25);}ctx.restore();
    for(let j=0;j<3;j++){const rr=10+(t*24+j*12)%54;ctx.beginPath();ctx.ellipse(365,212,rr,rr*.13,0,0,Math.PI*2);ctx.strokeStyle='#c4e2d79e';ctx.lineWidth=1.2;ctx.stroke();}
    shape(ctx,'M293 226 Q371 249 453 226 M316 247 Q373 256 430 247',null,'#e0cba1',1.5);
  }
  function headHair(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);ellipse(ctx,305,270,120,7,'#10191477');}
    // Head in profile with hair swept backwards; neck and shoulders distinguish face from a mask.
    shape(ctx,'M248 190 Q255 213 245 238 Q206 247 192 270 L420 270 Q407 242 344 233 L340 179 Z','#bba183',ink,2);
    shape(ctx,'M245 238 Q287 256 340 232 L359 246 L301 267 L226 247 Z','#d5c3a4',ink,1.8);
    shape(ctx,'M225 117 C225 64 278 47 327 65 Q371 82 373 122 L372 145 L400 163 Q405 170 379 178 L375 190 L370 197 L369 211 Q348 233 323 217 Q300 213 292 200 L262 206 Q230 183 225 117 Z',skin,'#e4c6a1',2);
    shape(ctx,'M227 149 Q207 111 224 80 Q252 30 310 49 Q357 50 375 89 L375 119 Q356 116 340 104 Q310 122 295 145 L287 172 L281 191 L256 203 Q225 189 227 149 Z','#40473a','#c5baa0',2);
    const wave=Math.sin(t*2);
    for(let k=0;k<8;k++)shape(ctx,`M${236+k*14} ${84-Math.sin(k)*10} Q${219+k*21+wave*11} 112 ${246+k*6} ${184-k*6}`,null,'#707261',2);
    ellipse(ctx,307,165,17,24,skin);shape(ctx,'M310 150 Q294 161 306 179 Q322 178 313 167',null,'#9c7654',2.4);
    shape(ctx,'M352 138 L368 135 M354 148 l10 0 M379 189 L388 189 M374 201 L383 200',null,'#70563e',2.7);
    if(scenery){
      const q=settle(t,2.5),cx=316-66*q,cy=70+70*q;
      shape(ctx,`M${cx-8} ${cy-14} Q${cx-28} ${cy-31} 152 30 L127 45 Q188 71 ${cx-19} ${cy+3} Z`,'#d1b294',ink,1.7);ellipse(ctx,cx-7,cy-8,11,8,skin);
      ctx.save();ctx.translate(cx,cy);ctx.rotate(-.64);shape(ctx,'M-23 -7 H20 V5 H-23 Z','#d0a96d','#eddbad',1);for(let j=0;j<8;j++)shape(ctx,`M${-20+j*5} 5 v12`,null,'#d5bd93',2.1);ctx.restore();
    }
  }
  function nightLodging(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);
      shape(ctx,'M98 128 L300 35 L502 128 L481 132 L300 61 L119 132 Z','#ad9872','#d8c49d',2);
      shape(ctx,'M128 126 V258 H472 V126 M143 124 H458',null,'#ab9477',6);
      for(let j=0;j<9;j++)shape(ctx,`M${145+j*38} 133 V256`,null,'#c5b28c35',1.3);
      ellipse(ctx,449,70,17,17,'#e8d7ad');ellipse(ctx,456,65,17,17,'#283a30');
    }
    shape(ctx,'M150 214 L424 214 L449 254 L133 254 Z','#b69d69','#e1c89b',2);
    for(let k=0;k<12;k++)shape(ctx,`M${152+k*23} 216 l${-13+k*2} 36`,null,'#816c48',1.2);
    for(let k=0;k<5;k++)shape(ctx,`M${150-4*k} ${219+7*k} L${427+5*k} ${219+7*k}`,null,'#d0b98d',1.3);
    const q=settle(t,2.4),hx=226-45*q,hy=158+57*q;
    // Body lowers toward a pillow; legs remain resting on the woven mat.
    shape(ctx,`M${hx+27} ${hy+5} Q276 ${166+42*q} 320 204 L416 232 Q421 244 402 246 L293 240 Q258 238 ${hx+14} ${hy+25} Z`,'#879780',ink,2);
    shape(ctx,`M307 211 Q354 222 387 232 M292 216 Q341 235 386 238`,null,'#b5bda0',2);
    ellipse(ctx,179,230,37,10,'#d7bd8e');ellipse(ctx,hx,hy,24,24,skin);
    shape(ctx,`M${hx-23} ${hy+9} Q${hx-34} ${hy-18} ${hx-3} ${hy-25} Q${hx+19} ${hy-24} ${hx+20} ${hy-10} Q${hx-4} ${hy-13} ${hx-23} ${hy+9} Z`,'#3e4c3a',ink,1.3);
    shape(ctx,`M${hx+9} ${hy-3} q8 4 11 0 M${hx+21} ${hy+10} l-8 0`,null,'#8e6248',1.7);
    shape(ctx,`M${hx+31} ${hy+7} Q${hx+42} ${hy+18} ${hx+20} ${hy+22}`,null,skin,10);
    ellipse(ctx,418,235,15,7,'#b99c80'); 
  }
  function thunderstorm(ctx,t,scenery=true){
    const pulse=Math.pow(Math.max(0,Math.sin(t*3.6)),5),r=24+(t*68)%150;
    if(scenery){backdrop(ctx,true);shape(ctx,'M0 253 Q58 204 126 248 L199 192 L272 256 L425 213 L510 251 L600 214 V300 H0 Z','#405748','#857f63',2);for(let k=0;k<37;k++){const x=(k*97+27)%600,y=119+(k*31+t*90)%129;shape(ctx,`M${x} ${y} l-7 17`,null,'#9ab3b17d',1.5);}}
    // Layered rain cloud is the actual setting; a bolt briefly illuminates the cloud.
    for(const [x,y,rx,ry]of [[153,79,75,39],[219,55,77,48],[304,65,84,44],[380,83,82,42],[444,102,55,32],[243,105,100,39],[330,109,102,40]])ellipse(ctx,x,y,rx,ry,pulse>.25?(y<80?'#b0bdb7':'#82928c'):(y<80?'#73837e':'#52665f'));
    ctx.save();if(pulse>.1){ctx.shadowColor='#e4eaba';ctx.shadowBlur=12;} const bolt='M321 101 L305 119 L322 133 L285 157 L302 168 L273 202';shape(ctx,bolt,null,pulse>.1?'#fff3c0':'#c4d3bf',4.4);shape(ctx,'M305 119 L283 128 L268 123 L245 133 M285 157 L256 167 L248 186 M302 168 L333 181 L340 197',null,pulse>.1?'#f4e6b3':'#9eb6a8',2.1);ctx.restore();
    // Ring pressure waves visually convey thunder sound, not extra lightning branches.
    ctx.save();ctx.globalAlpha=.66;for(let j=0;j<3;j++){const rr=43+(r+j*35)%142;ctx.beginPath();ctx.ellipse(306,158,rr,rr*.52,0,Math.PI*.09,Math.PI*.91);ctx.strokeStyle='#e1ddbd';ctx.lineWidth=2.1;ctx.stroke();}ctx.restore();
  }
  function liddedHu(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);ellipse(ctx,300,260,132,9,'#10191477');shape(ctx,'M159 254 H441 L462 268 H138 Z','#806d4a','#bfa67e',1.4);}
    const g=ctx.createLinearGradient(204,0,395,0);g.addColorStop(0,'#526858');g.addColorStop(.4,'#acb79a');g.addColorStop(.65,'#7e9b83');g.addColorStop(1,'#425c4f');
    shape(ctx,'M260 137 Q242 133 212 147 Q189 169 210 191 L230 177 Q214 172 223 157 Q238 145 263 151 Z M340 137 Q358 133 388 147 Q411 169 390 191 L370 177 Q386 172 377 157 Q362 145 337 151 Z',g,'#d7c59b',2.4);
    shape(ctx,'M264 94 L336 94 Q331 134 359 157 Q398 187 379 217 Q371 239 334 243 L343 258 H257 L266 243 Q229 238 221 217 Q202 187 241 157 Q269 134 264 94 Z',g,'#e0c9a0',2.2);
    ellipse(ctx,300,94,37,11,'#d5c59f');ellipse(ctx,300,94,29,6,'#283e39');ellipse(ctx,300,94,24,4,'#79a6a4');
    shape(ctx,'M266 110 Q300 121 334 110 M235 165 Q300 185 365 165 M220 196 Q300 221 380 196 M258 255 Q300 263 342 255',null,'#e1bf91',2);
    for(let k=0;k<10;k++){const x=239+k*12.2;shape(ctx,`M${x} 177 l5 7 -5 7 -5 -7 Z`,null,'#d4b88e',1.6);}
    const q=settle(t,2.3),cy=89-50*q;
    shape(ctx,`M260 ${cy} Q274 ${cy-16} 293 ${cy-16} L296 ${cy-25} Q301 ${cy-29} 305 ${cy-25} L307 ${cy-16} Q329 ${cy-15} 340 ${cy} Q300 ${cy+12} 260 ${cy} Z`,g,'#d9c49d',2.3);
    if(scenery){shape(ctx,`M${300} ${cy-25} Q294 ${cy-39} 366 13 L390 28 Q350 40 312 ${cy-17} Z`,'#d6b89a',ink,1.7);ellipse(ctx,303,cy-24,10,7,skin);}
  }
  function blackSheep(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);shape(ctx,'M60 246 Q192 238 316 246 T542 245',null,'#c6ad85',2);for(let k=0;k<18;k++)shape(ctx,`M${65+k*27} 255 l-4 -9 m4 9 l5 -11`,null,'#8f947169',1.5);}
    function lamb(x,y,black,phase){
      ctx.save();ctx.translate(x,y);const step=Math.sin(t*3+phase),wool=black?'#383a36':'#e0d7bc',woolStroke=black?'#979687':'#8e8b74',face=black?'#45453c':'#b8a790';
      if(scenery)ellipse(ctx,5,59,82,8,'#10191477');
      for(let j=0;j<4;j++){let lx=-42+j*30,dy=Math.sin(t*3+phase+j*2)*6;shape(ctx,`M${lx} 21 L${lx-4+step*4} ${48-dy} L${lx+7} ${58-dy} L${lx+13} ${57-dy}`,null,woolStroke,7);shape(ctx,`M${lx+9} ${57-dy} l9 1`,null,'#383a36',8);}
      shape(ctx,'M-63 -4 Q-77 -28 -54 -30 Q-49 -55 -18 -48 Q2 -58 19 -48 Q43 -58 57 -40 Q79 -31 72 -4 Q87 27 57 37 Q33 48 18 35 Q-4 50 -32 37 Q-58 46 -66 25 Q-84 16 -63 -4 Z',wool,woolStroke,2);
      for(let j=0;j<14;j++){let px=-52+(j%7)*16,py=-30+Math.floor(j/7)*34+Math.sin(j)*5;shape(ctx,`M${px} ${py} q-8 -12 4 -15 q12 1 6 10`,null,woolStroke,1.5);}
      shape(ctx,'M-60 -9 Q-79 -19 -88 0 Q-76 8 -60 0 Z',wool,woolStroke,1.4);
      ctx.save();ctx.translate(65,-5+Math.sin(t*1.9+phase)*4);shape(ctx,'M-4 -23 Q13 -37 27 -15 L33 4 Q34 22 19 26 L3 23 Q-5 7 -4 -23 Z',face,woolStroke,2);shape(ctx,'M4 -21 Q-10 -33 -17 -20 Q-16 -4 -2 -5 Z',face,woolStroke,1.5);ellipse(ctx,19,-7,3,3,black?'#dfd3b8':'#30382b');shape(ctx,'M30 8 l-5 -1 M18 20 l10 -2',null,black?'#d4cbb4':'#5c4b3e',1.7);ctx.restore();ctx.restore();
    }
    if(scenery)lamb(153+t*5,184,false,1.7);lamb(380+t*5,184,true,0);
  }
  function ritualDance(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);ellipse(ctx,300,262,166,10,'#10191477');shape(ctx,'M125 268 L475 268',null,'#b49a7250',2);}
    const a=Math.sin(t*2.6),b=Math.cos(t*2.6),x=300+13*a,y=146;
    ctx.save();ctx.translate(x,y);
    // Shift weight between the planted left and right feet.
    const left=-35-22*a,right=34-22*a,lh=15*Math.max(0,a),rh=15*Math.max(0,-a);
    shape(ctx,`M-24 36 L-44 75 L${left} ${111-lh} L${left+16} ${114-lh} L-25 74 L1 42 Z`,'#bea489',ink,1.5);
    shape(ctx,`M14 37 L17 78 L${right} ${111-rh} L${right+17} ${114-rh} L40 74 L33 39 Z`,'#d4b695',ink,1.5);
    function shoe(sx,sy,dir){shape(ctx,`M${sx-4} ${sy-3} l${dir*15} -3 q${dir*12} 4 ${dir*8} 10 l${-dir*23} 3 Z`,'#514637','#cab797',1.3);}
    shoe(left+7,111-lh,-1);shoe(right+7,111-rh,1);
    // Robe wraps around the torso and flares with the change of stance.
    shape(ctx,`M-26 -38 Q0 -45 28 -38 L28 1 Q${44+17*b} 28 ${47+12*b} 46 Q0 57 ${-46+12*b} 46 L-26 1 Z`,'#ad8d65',ink,2);
    shape(ctx,'M-20 -35 L5 -4 L22 -33 M-26 3 Q0 10 28 3',null,'#e0c79f',2.7);
    for(let n=0;n<4;n++)shape(ctx,`M${-20+n*13} 13 Q${-28+n*15+9*b} 34 ${-31+n*19+11*b} 47`,null,'#d1b38c',1.6);
    ellipse(ctx,0,-53,23,27,skin);shape(ctx,'M-23 -58 Q-26 -84 2 -86 Q24 -85 23 -57 L19 -57 Q17 -64 11 -69 Q-6 -61 -23 -58 Z','#3c4b3c',ink,1.5);ellipse(ctx,1,-88,12,10,'#3c4b3c');shape(ctx,'M-10 -55 l5 0 m14 0 l5 0 M-5 -41 Q1 -37 7 -41',null,'#815e44',1.5);
    function arm(dir,wave){
      const hx=dir*106,hy=-35+wave*27,ex=dir*62,ey=-8+wave*16;
      ctx.save();ctx.lineJoin='round';ctx.lineCap='round';let p=`M${dir*20} -30 L${ex} ${ey} L${hx} ${hy}`;shape(ctx,p,null,ink,25);shape(ctx,p,null,'#d5bd9c',21);ctx.restore();ellipse(ctx,hx,hy,9,9,skin);
      // Tail ornaments have short handles and distinct curved, freely hanging hair.
      shape(ctx,`M${hx-dir*4} ${hy+7} l${dir*15} -11`,null,'#e8cba3',4);
      const tx=hx+dir*11,ty=hy-4,stroke=dir*(24+wave*13);
      shape(ctx,`M${tx} ${ty} Q${tx+stroke} ${ty+18} ${tx+stroke*1.6} ${ty+56} Q${tx+stroke*1.4} ${ty+73} ${tx+stroke*.65} ${ty+64} Q${tx+stroke*.8} ${ty+26} ${tx} ${ty} Z`,'#c9b28e','#f3ddad',1.2);
      for(let k=0;k<5;k++)shape(ctx,`M${tx} ${ty} Q${tx+stroke} ${ty+23} ${tx+stroke*(.65+k*.22)} ${ty+63+k*1.8}`,null,'#9b805f',1.2);
    }
    arm(-1,a);arm(1,-a);ctx.restore();
  }
  function eatingFood(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);ellipse(ctx,295,263,180,8,'#10191477');shape(ctx,'M122 254 L469 254 L480 265 L111 265 Z','#7b694b','#bbab85',1.5);}
    // Enlarged meal, with the side profile above and a gripping hand carrying a spoon.
    ctx.save();ctx.translate(245,199);ctx.scale(1.55,1.2);mealVessel28(ctx,0,0,true);ctx.restore();
    const q=settle(Math.max(0,t-.45),1.8);
    shape(ctx,'M384 135 Q419 128 450 151 L464 255 L357 255 L359 187 Z','#cbb898',ink,2);
    shape(ctx,'M390 139 L414 188 L430 150 M372 234 L455 235',null,'#a88b68',2.6);
    ctx.save();ctx.translate(387,95+6*q);ctx.scale(-1.55,1.55);profileHead(ctx,0,0,1);ctx.restore();
    const hx=277+122*q,hy=179-59*q,ex=391+48*q,ey=184+7*q;
    ctx.save();ctx.lineJoin='round';ctx.lineCap='round';const arm=`M411 173 Q420 185 ${ex} 211 L${hx} ${hy}`;shape(ctx,arm,null,ink,24);shape(ctx,arm,null,'#decdb0',20);ctx.restore();
    ellipse(ctx,hx,hy,11,8,skin);shape(ctx,`M${hx-3} ${hy+1} l8 -3 m-7 7 l8 -3`,null,'#9e7756',1.4);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(-.05+.05*q);shape(ctx,'M8 0 L-39 0',null,'#be9566',4);ellipse(ctx,-45,0,12,6,'#b9976d');ellipse(ctx,-45,-1,8,3,'#e9c78b');ctx.restore();
    if(q<.8){for(let i=0;i<3;i++)ellipse(ctx,hx-49+i*4,hy-2,2.2,1.6,'#e0c48c');}
  }
  function auspiciousRam(ctx,t,scenery=true) {
    const q=settle(t,2.35), lowered=settle(Math.max(0,t-.35),1.8);
    if(scenery){
      backdrop(ctx,true);
      ellipse(ctx,294,261,220,10,'#10191477');
      shape(ctx,'M77 246 Q213 235 284 244 T520 246',null,'#ac9d7e88',2.2);
      for(let j=0;j<8;j++)shape(ctx,`M${90+j*21} 254 l-4 -10 m4 10 l6 -13`,null,'#a6a481',1.2);
    }
    // A living ram approaches the offering stand, takes a small step, then raises its head.
    ctx.save();ctx.translate(156+30*q,181);
    const phase=t*5,step=Math.sin(phase)*(1-q);
    for(let j=0;j<4;j++){
      const x=-48+j*31,s=(j%2?1:-1)*step,foot=66-Math.max(0,s)*8;
      shape(ctx,`M${x} 20 L${x+s*9} 46 L${x+s*12+5} ${foot}`,null,'#b6a68b',9);
      shape(ctx,`M${x+s*12+2} ${foot} l11 0`,null,'#463e32',8);
    }
    shape(ctx,'M-74 -11 Q-84 -35 -63 -39 Q-53 -59 -27 -48 Q-8 -59 14 -48 Q41 -58 61 -36 Q83 -33 81 -8 Q93 14 64 33 Q39 49 12 35 Q-14 53 -40 34 Q-73 43 -78 20 Q-89 7 -74 -11 Z','#e7ddbe','#9a9c80',2);
    for(let j=0;j<16;j++){let x=-60+(j%8)*17,y=-30+Math.floor(j/8)*40+4*Math.sin(j);shape(ctx,`M${x} ${y} q-10 -8 2 -14 q13 -3 10 11`,null,'#b1a88c',1.4);}
    shape(ctx,'M-77 -17 q-27 -13 -27 5 q8 17 29 10 Z','#ded2ad','#9a9c80',2);
    ctx.save();ctx.translate(66,-20-14*q);ctx.rotate(.24*(1-q)-.12*q);
    shape(ctx,'M-7 -23 Q11 -40 31 -22 L37 4 Q32 22 14 24 L-4 14 Z','#bdab90',ink,1.8);
    shape(ctx,'M3 -24 Q-13 -40 -33 -25 Q-43 -10 -30 0 Q-13 10 -5 -4 Q-1 -14 -10 -18 Q-18 -23 -23 -15 Q-26 -7 -19 -3',null,'#a17d52',8);
    shape(ctx,'M2 -21 Q-15 -33 -33 -20 Q-33 -7 -24 -3',null,'#e8cfa3',2.5);
    shape(ctx,'M-7 -9 l-18 -10 2 12 15 6 Z','#dbbf93',ink,1.4);ellipse(ctx,24,-8,2.8,2.8,ink);
    shape(ctx,'M31 13 l-7 -2',null,'#655742',1.8);ctx.restore();ctx.restore();
    // Bronze vessel lowered with both hands onto a ritual stand, stable support at the final pose.
    shape(ctx,'M303 198 H408 L424 214 H289 Z','#bfa47b','#ddcca8',2);
    shape(ctx,'M294 214 H418 V226 H294 Z M308 226 H321 L315 262 H303 Z M389 226 H402 L405 262 H393 Z','#8d7552','#cbb28c',1.8);
    const y=96+86*lowered, cx=355;
    ellipse(ctx,cx,y,43,10,'#d7c79e');
    shape(ctx,`M${cx-39} ${y+2} Q${cx-30} ${y+18} ${cx} ${y+17} Q${cx+31} ${y+18} ${cx+39} ${y+2} L${cx+32} ${y+1} L${cx-32} ${y+1} Z`,'#718579','#c5b486',2);
    ellipse(ctx,cx,y-2,34,6,'#b9a46a');for(let j=0;j<8;j++)ellipse(ctx,cx-22+j*6,y-3+(j%2)*2,3,2,'#e6ce93');
    // Figure bends to lower the vessel, with hands gripping both sides of its rim.
    const py=103+17*lowered;
    shape(ctx,'M451 183 Q447 209 440 244 L453 258 H473 L478 214 L493 255 H514 L512 211 L496 184 Z','#c0a98a',ink,1.7);
    shape(ctx,'M440 252 l-10 7 q7 9 38 4 l4 -9 Z M491 252 l-2 12 h30 l-5 -11 Z','#504c3d','#d5c3a5',1.5);
    shape(ctx,`M462 ${py-6} Q481 ${py-14} 497 ${py+6} L511 192 Q481 212 441 191 L442 147 Z`,'#a4ab93',ink,2);
    shape(ctx,`M463 ${py+2} L480 ${py+24} L486 ${py+7} M447 185 Q474 193 505 185`,null,'#d7c4a0',2.3);
    ctx.save();ctx.translate(455,py-20);ctx.scale(-.95,.95);profileHead(ctx,0,0,1);ctx.restore();
    // Back arm reaches around the bowl, nearer arm supports its side; both contacts move with the vessel.
    shape(ctx,`M485 ${py+11} Q473 ${py+40} 449 ${py+35} L${cx+39} ${y+2} L${cx+34} ${y-10} L441 ${py+17} L460 ${py+1} Z`,'#bdc4ac',ink,1.6);
    ellipse(ctx,cx+37,y-3,12,7,skin);
    shape(ctx,`M451 ${py+8} L425 ${py+20} L${cx-33} ${y+8} L${cx-36} ${y-3} L410 ${py+6} L439 ${py-6} Z`,'#879280',ink,1.5);
    ellipse(ctx,cx-33,y+2,11,7,skin);
  }

  function distinctAppearance(ctx,t,scenery=true){
    const q=settle(t,2.5);
    if(scenery){backdrop(ctx,true);ellipse(ctx,300,265,198,12,'#10191477');}
    function figure(x,y,s,marked,raise){
      ctx.save();ctx.translate(x,y);ctx.scale(s,s);
      const coat=marked?'#b59b71':'#939f88', trim=marked?'#efc997':'#d3c3a6';
      shape(ctx,'M-20 36 L-31 81 L-46 124 L-31 133 L2 85 L10 43 Z','#bca78e',ink,1.7);
      shape(ctx,'M11 38 L19 84 L29 126 L44 128 L43 82 L37 41 Z','#d0ba9a',ink,1.7);
      shape(ctx,'M-46 125 Q-60 129 -56 137 L-27 137 L-28 127 Z M27 126 Q43 122 50 135 L45 140 H27 Z','#4e493c',trim,1.35);
      shape(ctx,'M-20 -68 Q0 -79 21 -68 L40 25 Q18 49 -35 27 L-38 -17 Z',coat,ink,2);
      shape(ctx,'M-17 -68 L0 -40 L18 -68 M-34 20 Q4 31 38 20',null,trim,2.1);
      const faceY=-97, headW=marked?32:23;
      // A tall, ornamented face in front view, not a hat being held or worn.
      shape(ctx,`M${-headW} ${faceY+4} Q${-headW-5} ${faceY-30} 0 ${faceY-33} Q${headW+5} ${faceY-31} ${headW} ${faceY+5} Q${headW+2} ${faceY+28} 0 ${faceY+31} Q${-headW-3} ${faceY+24} ${-headW} ${faceY+4} Z`,marked?'#d3b081':'#c9a483',ink,2.2);
      shape(ctx,`M${-headW} ${faceY-3} Q${-headW+2} ${faceY-24} 0 ${faceY-25} Q${headW-2} ${faceY-24} ${headW} ${faceY-3} L${headW-3} ${faceY-16} Q0 ${faceY-43} ${-headW+2} ${faceY-15} Z`,'#39483b',ink,1.5);
      if(marked){
        shape(ctx,`M-22 ${faceY-10} Q-13 ${faceY-17} -4 ${faceY-9} M4 ${faceY-9} Q13 ${faceY-17} 22 ${faceY-10} M-21 ${faceY+8} l11 4 m31 -4 l-11 4`,null,'#925c46',3.1);
        shape(ctx,`M0 ${faceY-20} L0 ${faceY+1} M-7 ${faceY+20} Q0 ${faceY+23} 7 ${faceY+20}`,null,'#925c46',2.3);
      }
      ellipse(ctx,-headW*.42,faceY-3,3.1,2.3,ink);ellipse(ctx,headW*.42,faceY-3,3.1,2.3,ink);
      shape(ctx,`M0 ${faceY} L-3 ${faceY+8} L3 ${faceY+9} M-8 ${faceY+15} Q0 ${faceY+18} 8 ${faceY+15}`,null,'#765449',1.4);
      for(const sign of [-1,1]){
        const wristX=sign*(48+18*raise),wristY=-2-116*raise, elbowX=sign*(48+12*raise),elbowY=4-57*raise;
        const arm=`M${sign*25} -58 Q${sign*35} -37 ${elbowX} ${elbowY} L${wristX} ${wristY}`;
        shape(ctx,arm,null,ink,20);shape(ctx,arm,null,coat,16);
        ctx.save();ctx.translate(wristX,wristY);ctx.rotate(sign*(.1-.35*raise));
        ellipse(ctx,0,-3,9,11,skin);for(let j=0;j<4;j++)shape(ctx,`M${-6+j*4} -8 l${j<2?-1:1} -8`,null,skin,3.4);
        ctx.restore();
      }
      ctx.restore();
    }
    if(scenery){figure(145,145,.83,false,0);figure(455,145,.83,false,0);}
    figure(300,146,.93,true,q);
  }

  function silkUnroll(ctx,t,scenery=true) {
    const q=settle(Math.max(0,t-.25),2.1), lift=settle(Math.max(0,t-1.65),1.45);
    const endX=290+145*q, endY=176-53*lift, startX=190,startY=170;
    if(scenery){
      backdrop(ctx);
      shape(ctx,'M100 194 L474 194 539 252 55 252 Z','#6d5a42','#c5ae83',2);
      shape(ctx,'M55 252 H539 V266 H55 Z M76 266 H95 L92 296 H77 Z M503 266 H522 L521 296 H506 Z','#594c37','#a99170',1.5);
      for(let k=0;k<4;k++)shape(ctx,`M${111-k*11} ${204+k*11} L${481+k*11} ${204+k*11}`,null,'#ab956555',1.3);
      ellipse(ctx,305,210,179,18,'#10191448');
    }
    // The roll's far cylinder face remains anchored; the loose sheet unfurls and lifts.
    const grad=ctx.createLinearGradient(startX,134,endX,231);grad.addColorStop(0,'#a98f68');grad.addColorStop(.26,'#eee2c4');grad.addColorStop(.57,'#c7b28b');grad.addColorStop(.82,'#f4e8cd');grad.addColorStop(1,'#d1b789');
    const topY=endY-25, bottomY=endY+46;
    const fabric=`M${startX} 137 C${startX+63} 143 ${endX-73} ${topY+52} ${endX} ${topY} L${endX+9} ${bottomY} C${endX-63} ${bottomY+39} ${startX+66} 214 ${startX} 218 Z`;
    shape(ctx,fabric,grad,'#a8916d',2);
    ctx.save();ctx.clip(new Path2D(fabric));
    for(let k=0;k<12;k++){
      const f=k/11;
      shape(ctx,`M${startX-2} ${139+77*f} C${startX+62} ${145+69*f} ${endX-75} ${topY+53+86*f} ${endX+9*f} ${topY+71*f}`,null,k%2?'#b29a732c':'#fffae374',1.5);
    }
    for(let k=0;k<23;k++){const f=k/22,x=startX+(endX-startX)*f;shape(ctx,`M${x} ${128+(topY-128)*f+40*Math.sin(Math.PI*f)} q-2 40 7 94`,null,'#9d89673b',.9);}
    ctx.restore();
    shape(ctx,`M${startX} 218 C${startX+66} 214 ${endX-63} ${bottomY+39} ${endX+9} ${bottomY}`,null,'#f7e6bd',2.8);
    const roll=ctx.createLinearGradient(157,140,211,208);roll.addColorStop(0,'#cab792');roll.addColorStop(.55,'#f7e9cb');roll.addColorStop(1,'#a68b68');
    shape(ctx,'M169 131 L206 119 Q224 141 225 192 L190 219 Q168 225 158 204 L147 154 Z',roll,'#988663',2);
    ellipse(ctx,172,183,22,36,'#cdbb96');ellipse(ctx,172,183,16,28,'#8f7759');ellipse(ctx,172,183,11,19,'#e4d5b1');ellipse(ctx,172,183,5,9,'#927858');
    shape(ctx,'M171 155 Q194 166 182 198 M185 140 L215 130 M185 213 L221 188',null,'#fff1d3',1.8);
    // Sleeves and visible fingers hold the roll and the lifted silk edge.
    shape(ctx,'M28 71 Q86 71 118 98 L169 133 150 156 103 135 29 118 Z','#9ca58a',ink,2.3);
    shape(ctx,'M127 106 L149 117 133 141 113 131 Z','#c5b08a',ink,1.5);
    shape(ctx,'M143 119 Q161 117 173 126 L191 141 Q193 149 185 151 L173 143 Q180 153 175 157 Q168 161 159 150 L150 145 Q141 146 135 138 Z',skin,'#896c51',1.7);
    shape(ctx,'M168 130 L183 141 M160 137 L176 149',null,'#946e52',1.5);
    const hx=endX+5,hy=topY+15;
    shape(ctx,`M568 44 Q516 52 484 82 L${hx+21} ${hy-7} L${hx+24} ${hy+18} L500 111 580 92Z`,'#aa8e6e',ink,2.1);
    shape(ctx,`M${hx+28} ${hy-14} L${hx+47} ${hy-27} L${hx+63} ${hy-5} L${hx+41} ${hy+12} Z`,'#d1ba93',ink,1.5);
    shape(ctx,`M${hx+31} ${hy-10} Q${hx+12} ${hy-14} ${hx-1} ${hy-2} L${hx-13} ${hy+9} Q${hx-14} ${hy+16} ${hx-5} ${hy+17} L${hx+9} ${hy+6} Q${hx+6} ${hy+17} ${hx+12} ${hy+21} L${hx+35} ${hy+12} Z`,skin,'#886d53',1.7);
    shape(ctx,`M${hx+3} ${hy+4} Q${hx+11} ${hy-5} ${hx+19} ${hy-2} M${hx+13} ${hy+11} L${hx+24} ${hy+6}`,null,'#946f54',1.5);
  }

  function hollowTripod(ctx,t,scenery=true) {
    const q=settle(t,2.1), heat=settle(Math.max(0,t-.55),2.2);
    if(scenery){
      backdrop(ctx,true);ellipse(ctx,300,267,155,11,'#10191488');
      shape(ctx,'M172 258 Q287 245 429 258 L443 275 H154 Z','#74644b','#af9870',1.5);
      for(let k=0;k<6;k++)ellipse(ctx,193+k*38,266+Math.sin(k*2)*4,9,3,'#c3a680');
    }
    // Three bag-shaped hollow legs are continuous with the clay vessel belly.
    const y=15*(1-q);
    ctx.save();ctx.translate(0,y);
    const clay=ctx.createLinearGradient(196,85,399,217);
    clay.addColorStop(0,'#a8815b');clay.addColorStop(.38,'#d0ac80');clay.addColorStop(.72,'#ba9266');clay.addColorStop(1,'#826348');
    // Rear hollow leg is visible behind the two nearer lobes.
    shape(ctx,'M270 165 Q282 215 301 244 Q320 231 337 169 Z','#9a7655','#513f30',2.2);
    shape(ctx,'M208 99 Q205 121 185 145 Q175 169 197 194 Q203 223 229 251 Q249 246 259 207 Q274 218 300 210 Q326 218 341 205 Q349 239 373 253 Q401 218 410 190 Q430 165 412 143 Q394 118 392 99 Z',clay,'#584533',2.7);
    // The swollen leg shapes flow from the body rather than being attached tripod rods.
    shape(ctx,'M208 131 Q222 156 214 178 Q205 209 229 246 M281 159 Q281 190 259 207 M319 159 Q320 192 341 205 M393 130 Q376 161 391 179 Q400 205 373 246',null,'#795d44',2.4);
    shape(ctx,'M221 141 Q213 156 223 170 M202 198 Q209 221 222 236 M382 146 Q389 163 383 176 M381 208 Q378 225 369 238',null,'#e2c391',2);
    for(let k=0;k<8;k++)shape(ctx,`M${207+k*23} 146 q2 15 5 22`,null,'#745c426a',1.4);
    // Flared rim, open mouth and porridge surface.
    ellipse(ctx,300,103,96,22,'#745840');ellipse(ctx,300,103,85,15,'#433a2e');ellipse(ctx,300,105,72,10,'#b6a078');
    shape(ctx,'M204 100 Q300 124 396 100 L396 109 Q300 134 204 109 Z','#caa477','#654c37',2);
    shape(ctx,'M210 94 Q300 76 390 94',null,'#e1c39c',2.3);
    for(let k=0;k<8;k++){const x=247+k*14;ellipse(ctx,x,104+Math.sin(k*2)*3,2.6,1.4,'#ecdbb0');}
    // Near the end, a gentle cutaway-like translucent highlight follows the cavity.
    if(heat>.55){
      ctx.save();ctx.globalAlpha=Math.min(1,(heat-.55)*2.2);
      // A section through the near-right lobe exposes its continuous interior.
      shape(ctx,'M350 127 Q381 128 391 150 Q401 165 387 192 L374 232 Q363 212 359 189 Q352 171 335 157 Z','#6f5842','#e5c28e',2.6);
      shape(ctx,'M352 139 Q376 135 384 153 Q392 164 381 187 L373 218 Q370 200 366 185 Q358 164 348 153 Z','#c3a77a',null);
      shape(ctx,'M353 140 Q370 140 378 151',null,'#f0d6a4',1.6);ctx.restore();
    }
    ctx.restore();
    // Flames between the hollow feet heat the body; the vessel remains steady on its supports.
    for(let k=0;k<5;k++){
      const x=265+k*18,h=15+heat*18+Math.sin(t*5+k*1.6)*6;
      shape(ctx,`M${x-11} 259 Q${x-17} ${259-h*.55} ${x} ${259-h} Q${x+3} ${259-h*.5} ${x+9} ${259-h*.30} Q${x+16} 255 ${x+10} 259 Z`,'#b96c45',null);
      shape(ctx,`M${x-4} 258 Q${x-6} 247 ${x+1} ${259-h*.64} Q${x+9} 250 ${x+5} 259 Z`,'#edba79');
    }
    shape(ctx,'M252 261 L348 258 M265 266 L338 266',null,'#5b4533',7);
    if(scenery)for(let k=0;k<3;k++){const x=273+k*27,dy=(t*13+k*11)%22;ctx.save();ctx.globalAlpha=heat*.45;shape(ctx,`M${x} ${76-dy} q-10 -12 3 -23 t-3 -22`,null,'#efe7c6',3);ctx.restore();}
  }

  function childStudy(ctx,t,scenery=true) {
    const q=settle(t,1.5), turn=settle(Math.max(0,t-1.4),1.6);
    if(scenery){
      backdrop(ctx,true);shape(ctx,'M92 240 Q300 228 515 240 L553 271 H48 Z','#716c50','#b7a47c',1.6);
      for(let j=0;j<9;j++)shape(ctx,`M${94+j*48} 245 l-9 23`,null,'#b29d7166',1.3);
    }
    // A seated young pupil with a high forehead and short body, an elder beside him.
    shape(ctx,'M168 214 Q134 218 125 241 Q151 253 197 248 L214 233 L190 212Z','#9b967b',ink,2);
    shape(ctx,'M380 208 Q406 213 427 240 Q403 252 345 246 L331 232 Z','#969576',ink,2);
    const hx=168+13*q,hy=114+6*q;
    shape(ctx,`M${hx-24} ${hy+32} Q${hx} ${hy+26} ${hx+24} ${hy+39} L210 213 Q166 236 138 204 L140 172Z`,'#bfa889',ink,2);
    shape(ctx,`M${hx-15} ${hy+35} L${hx+11} ${hy+69} L${hx+25} ${hy+44} M140 194 Q174 204 203 197`,null,'#e1c9a0',2.2);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(.1+.19*q);profileHead(ctx,0,0,1.03);ellipse(ctx,-8,-26,10,8,'#514c3b');ctx.restore();
    // Adult teacher seated on the far side, bending slightly toward the slips.
    ctx.save();ctx.translate(415,73);ctx.scale(-1,1);profileHead(ctx,0,0,1.32);ctx.restore();
    shape(ctx,'M390 108 Q422 103 445 124 L459 214 Q413 233 376 210 L375 144Z','#81947c',ink,2.2);
    shape(ctx,'M391 113 L418 154 L442 122 M379 194 Q418 205 450 196',null,'#d0c39b',2.2);
    shape(ctx,'M202 189 H380 L410 214 H176Z','#b18f5d','#5d4c37',2);
    shape(ctx,'M176 214 H410 V227 H176 Z M190 227 H201 L197 255 H186 Z M384 227 H395 L402 255 H391 Z','#89704c','#c4a977',1.5);
    // Open bamboo document, ties and writing columns remain fixed under the pupil's brush.
    for(let k=0;k<10;k++){
      const x=232+k*12, yy=190+(k%2)*.6;
      shape(ctx,`M${x} ${yy} l10 0 7 18 -11 0Z`,'#e0c79a','#8f7757',.8);
      if(k<Math.floor(3+5*turn))shape(ctx,`M${x+5} 194 l2 4 -1 2 m-2 -3 h4`,null,'#514737',1.1);
    }
    shape(ctx,'M235 194 L353 195 M240 204 L358 205',null,'#92785c',1.2);
    const wx=247+27*turn,wy=191+2*Math.sin(t*3);
    shape(ctx,`M${hx+12} ${hy+46} Q213 168 ${wx-8} ${wy-18}`,null,ink,24);
    shape(ctx,`M${hx+12} ${hy+46} Q213 168 ${wx-8} ${wy-18}`,null,'#cab393',19);
    ellipse(ctx,wx-7,wy-15,9,6,skin);
    shape(ctx,`M${wx-12} ${wy-31} L${wx+2} ${wy+2}`,null,'#6e5840',3.2);
    shape(ctx,`M${wx+2} ${wy+2} l2 6`,null,ink,2.4);
    const tx=338-17*q,ty=183;
    shape(ctx,`M393 125 Q379 163 ${tx+16} ${ty-5}`,null,ink,26);
    shape(ctx,`M393 125 Q379 163 ${tx+16} ${ty-5}`,null,'#91a387',21);
    shape(ctx,`M${tx+16} ${ty-12} Q${tx+3} ${ty-14} ${tx-9} ${ty+5} Q${tx-10} ${ty+9} ${tx-4} ${ty+9} L${tx+7} ${ty-1} Q${tx+12} ${ty+3} ${tx+19} ${ty-1}Z`,skin,'#80634e',1.4);
  }

  function leatherStretch(ctx,t,scenery=true) {
    const q=settle(t,2.6),width=90+38*q,height=74+14*q;
    const cx=303,cy=142;
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M113 253 H492 M130 260 H475',null,'#c4a26d66',2);
      ellipse(ctx,300,268,168,9,'#10191488');
    }
    // Curved stretched hide on a pegged wooden rack. No skin-removal scene.
    shape(ctx,'M170 31 H432 V45 H170 Z M164 43 H178 V240 H164 Z M425 43 H439 V240 H425 Z M170 235 H432 V249 H170 Z','#9d794e','#d3b682',2.2);
    shape(ctx,'M163 248 H182 L153 270 H140 Z M423 248 H441 L467 270 H451 Z','#8b6945','#c8a16f',1.8);
    for(const [x,y] of [[183,53],[419,53],[183,232],[419,232],[176,143],[432,143]])ellipse(ctx,x,y,4.5,4.5,'#654a33');
    ctx.save();ctx.translate(cx,cy);
    const s=width/112,v=height/82;ctx.scale(s,v);
    const d='M-35 -81 Q-60 -76 -73 -60 L-105 -62 -101 -46 -83 -34 Q-111 -18 -105 8 L-90 27 -112 58 -95 68 -70 51 Q-42 77 -8 75 Q0 88 16 75 Q44 74 70 51 L94 69 109 57 91 26 Q108 7 102 -14 L82 -34 104 -50 99 -61 68 -59 Q49 -77 29 -81 Q0 -72 -35 -81 Z';
    const fill=ctx.createRadialGradient(-14,-22,10,0,0,130);fill.addColorStop(0,'#d2a16b');fill.addColorStop(.56,'#c18b57');fill.addColorStop(1,'#956840');
    shape(ctx,d,fill,'#553b28',2.6);
    ctx.save();ctx.clip(new Path2D(d));for(let k=0;k<80;k++){const x=(k*47%205)-102,y=(k*71%150)-75;ellipse(ctx,x,y,1.0+k%3*.45,.8,'#76513538');}
    for(let k=0;k<8;k++)shape(ctx,`M${-80+k*23} -71 q${Math.sin(k)*14} 70 ${Math.sin(k)*8} 141`,null,'#f6d3a52b',1.5);
    ctx.restore();
    for(const [x,y] of [[-82,-48],[81,-48],[-95,48],[94,48],[-76,-2],[86,-2],[-14,-75],[14,75]])ellipse(ctx,x,y,3.3,3.3,'#735138');
    ctx.restore();
    // Lacing stays anchored as the workpiece tightens; hands pull the lateral cords.
    const lx=cx-76*s,rx=cx+86*s,by=cy+48*v,ty=cy-48*v;
    for(const d of [
      `M183 53 L${cx-82*s} ${ty} L183 96`,`M419 53 L${cx+81*s} ${ty} L419 96`,
      `M183 232 L${cx-95*s} ${by} L176 195`,`M419 232 L${cx+94*s} ${by} L432 195`,
      `M303 45 L${cx-14*s} ${cy-75*v}`,`M303 235 L${cx+14*s} ${cy+75*v}`
    ])shape(ctx,d,null,'#d6bc8f',2.4);
    const lh=159-42*q,rh=449+38*q;shape(ctx,`M${lx} 141 L${lh} 141 M${rx} 141 L${rh} 141`,null,'#e8cc99',3.4);
    shape(ctx,`M31 95 Q82 104 ${lh-12} 130 L${lh-11} 153 76 150 29 135Z`,'#98a58b',ink,2);
    shape(ctx,`M${lh-18} 126 Q${lh+5} 124 ${lh+12} 136 L${lh+10} 148 Q${lh+5} 156 ${lh-15} 149 Z`,skin,'#80654c',1.8);
    shape(ctx,`M${lh+5} 132 v15 M${lh-1} 131 v16 M${lh-7} 132 v16`,null,'#9b7354',1.3);
    shape(ctx,`M572 97 Q529 103 ${rh+12} 130 L${rh+11} 153 526 150 573 135Z`,'#b29b79',ink,2);
    shape(ctx,`M${rh+18} 126 Q${rh-5} 124 ${rh-12} 136 L${rh-10} 148 Q${rh-5} 156 ${rh+15} 149 Z`,skin,'#80654c',1.8);
    shape(ctx,`M${rh-5} 132 v15 M${rh+1} 131 v16 M${rh+7} 132 v16`,null,'#9b7354',1.3);
  }

  function jadePlay(ctx,t,scenery=true) {
    const q=settle(t,2.6),angle=-.19+.36*q+.045*Math.sin(t*3);
    if(scenery){backdrop(ctx,true);shape(ctx,'M45 244 Q300 231 555 244 L568 285 H32 Z','#796c50','#b6a37e',1.4);ellipse(ctx,300,260,156,11,'#202b2166');}
    // Hands hold and turn a long polished jade pendant; the central jade follows their motion.
    ctx.save();ctx.translate(300,148);ctx.rotate(angle);
    const jade=ctx.createLinearGradient(-50,-90,70,90);jade.addColorStop(0,'#c8d4ac');jade.addColorStop(.48,'#8aa88c');jade.addColorStop(1,'#547c6b');
    shape(ctx,'M-39 -91 Q-44 -108 -25 -111 H25 Q45 -108 40 -91 L43 89 Q44 106 26 110 H-25 Q-43 107 -43 89Z',jade,'#dbe1ba',2.7);
    shape(ctx,'M-29 -91 L-28 93 M-10 -102 Q-16 -35 -6 29 T-3 103 M24 -99 Q16 -31 26 25 T22 99',null,'#d5e0bd77',2.1);
    ellipse(ctx,0,-79,8.5,7.5,'#384f46');ellipse(ctx,0,-80,5.5,5,'#1c342b');
    shape(ctx,'M-25 91 L25 91 M-25 -92 H25',null,'#668e79',1.4);
    // Open palms cradle the two sides; fingers curl over the jade, not through it.
    const hx=-58,hy=18;
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      shape(ctx,'M-264 57 Q-192 41 -92 29 L-81 67 Q-159 98 -256 101 Z',side===1?'#a1ac92':'#bca588',ink,2.1);
      shape(ctx,'M-100 30 Q-81 14 -58 17 L-40 5 Q-34 3 -30 11 Q-28 18 -42 27 L-47 31 L-32 37 Q-25 43 -33 50 L-48 52 Q-24 55 -34 65 L-51 63 Q-30 72 -42 79 Q-64 86 -86 70 L-96 65 Z',skin,'#86674f',2);
      shape(ctx,'M-59 35 Q-48 39 -43 40 M-64 49 Q-53 52 -47 53 M-65 62 Q-55 65 -50 66',null,'#a38262',1.4);
      shape(ctx,'M-102 31 L-88 70',null,'#e1ca9b',2.3);ctx.restore();
    }
    ctx.restore();
  }


  function jadeQiDisplay(ctx,t,scenery=true) {
    const q=settle(t,2.5), x=300+170*q;
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M74 210 Q300 200 526 210 L548 272 H52 Z','#7e6d50','#b8a17d',2);
      shape(ctx,'M136 211 H464 L480 256 H120 Z','#a57d60','#e0c199',2);
      ellipse(ctx,300,246,144,10,'#17251b55');
    }
    // A museum-like ceremonial jade exhibit rests on a padded stand.
    if(scenery)shape(ctx,'M205 222 Q300 205 395 222 L410 250 Q300 266 190 250 Z','#8f5b49','#dfbf98',2);
    const jade=ctx.createLinearGradient(230,65,359,222);
    jade.addColorStop(0,'#d3dec1');jade.addColorStop(.5,'#97b39d');jade.addColorStop(1,'#65897a');
    shape(ctx,'M232 80 Q300 59 368 80 L358 117 Q371 128 355 139 Q367 151 351 164 Q360 175 346 185 L349 209 Q300 226 251 209 L254 185 Q240 175 249 164 Q233 151 245 139 Q229 128 242 117 Z',jade,'#dbe0bd',3);
    ellipse(ctx,300,141,25,23,'#8d715e');ellipse(ctx,300,140,19,17,'#655b4f');
    shape(ctx,'M260 92 Q276 142 258 200 M316 83 Q337 113 329 137 M327 164 Q325 189 336 207',null,'#e5eed077',2);
    shape(ctx,'M267 86 Q298 81 334 85 M270 196 Q300 203 330 197',null,'#d7e4c4a0',1.5);
    // A hand slides a folded display cloth away, revealing the inert piece.
    if(scenery) {
    shape(ctx,`M${x-94} 85 Q${x-42} 67 ${x+13} 95 L${x+66} 204 Q${x+4} 227 ${x-65} 207 Z`,'#b6a07e','#e1cd9c',2);
    shape(ctx,`M${x-80} 94 Q${x-41} 128 ${x-54} 203 M${x-44} 89 Q${x-9} 120 ${x+3} 211 M${x-7} 96 Q${x+18} 131 ${x+43} 207`,null,'#8e775b',1.8);
    shape(ctx,`M${x+16} 92 Q${x+47} 69 ${x+76} 75 L${x+83} 101 Q${x+49} 111 ${x+24} 111 Q${x+6} 114 ${x+6} 104 Z`,skin,'#856c53',2);
    shape(ctx,`M${x+74} 73 Q${x+99} 67 ${x+118} 59 L${x+132} 98 Q${x+100} 112 ${x+79} 102 Z`,'#a9b69d',ink,2);
    shape(ctx,`M${x+18} 96 L${x+32} 90 M${x+22} 104 L${x+38} 100`,null,'#89674f',1.5);
    }
  }


  function fieldPassage(ctx,t,scenery=true) {
    if(scenery) {
      backdrop(ctx,true);
      shape(ctx,'M70 248 Q290 226 530 248 L556 273 H44 Z','#746c48','#b7a074',2);
      shape(ctx,'M230 244 Q282 232 336 241 L364 268 H203 Z','#b09b73','#d4c19a',1.3);
      for(const x of [70,125,475,530])grainPlantPm(ctx,x,250,.55,5*Math.sin(t*1.6+x),'#8c8752');
    }
    grainPlantPm(ctx,171,249,.87,5*Math.sin(t*2),'#ba9457');
    grainPlantPm(ctx,436,249,.88,5*Math.sin(t*2+1),'#c5a068');
    // The original articulated walk, facing left in the space between two plants.
    ctx.save();ctx.translate(-7,28);ctx.scale(.94,.9);person(ctx,t,false);ctx.restore();
  }


  function grainCase(ctx,t,scenery=true) {
    const q=settle(t,2.45);
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M64 101 L300 35 L536 101 M92 95 V252 M508 95 V252 M70 251 H532',null,'#ad9875',7);
      shape(ctx,'M91 103 H508 M98 246 H502',null,'#806e52',2);
      ellipse(ctx,300,254,203,9,'#111e1766');
    }
    // The resident presents an empty woven grain basket; the official records the complaint.
    ctx.save();ctx.translate(170,159);walkingLeg(ctx,.08,0,'#a99270');ctx.save();ctx.translate(-11,0);walkingLeg(ctx,-.1,0,'#bba688');ctx.restore();
    shape(ctx,'M-23 -65 Q-1 -73 18 -58 L29 13 L-29 13 Z','#c7b28c',ink,2);
    shape(ctx,'M-23 -16 L26 -15 L26 -8 L-24 -8 Z','#987553',ink,1.1);
    profileHead(ctx,-2,-91,.94);
    shape(ctx,'M8 -103 Q13 -106 19 -102 M9 -79 Q14 -83 20 -81',null,'#5f4535',1.8);
    ctx.restore();
    ctx.save();ctx.translate(434,159);ctx.scale(-1,1);walkingLeg(ctx,.08,0,'#9f987b');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.1,0,'#b7b196');ctx.restore();
    shape(ctx,'M-25 -65 Q0 -73 22 -58 L30 14 L-30 13 Z','#a9b49b',ink,2);
    shape(ctx,'M-25 -15 L26 -15 L26 -8 L-25 -8 Z','#7a886c',ink,1.2);
    profileHead(ctx,0,-92,.94,true);ctx.restore();
    const bx=234+24*q,by=149-10*q;
    shape(ctx,`M180 104 Q207 116 ${bx-24} ${by+4} M168 126 Q199 151 ${bx+24} ${by+12}`,null,'#a68d6b',20);
    shape(ctx,`M180 104 Q207 116 ${bx-24} ${by+4} M168 126 Q199 151 ${bx+24} ${by+12}`,null,'#c7b28c',15);
    ellipse(ctx,bx-24,by+4,8,7,skin);ellipse(ctx,bx+23,by+12,8,7,skin);
    shape(ctx,`M${bx-40} ${by} L${bx-30} ${by+46} Q${bx} ${by+55} ${bx+30} ${by+46} L${bx+40} ${by} Z`,'#ad8757','#dec392',2.4);
    ellipse(ctx,bx,by,40,13,'#e1c99a','#e1c99a');ellipse(ctx,bx,by,34,9,'#514b38'); 
    for(let i=0;i<3;i++)ellipse(ctx,bx-9+i*8,by+3+(i%2),3.6,1.6,'#d7b56d');
    for(let n=-28;n<=28;n+=8)shape(ctx,`M${bx+n} ${by+12} L${bx+n*.76} ${by+43}`,null,'#765b3f',1.2);
    for(let n=16;n<45;n+=8)shape(ctx,`M${bx-29} ${by+n} Q${bx} ${by+n+6} ${bx+29} ${by+n}`,null,'#d8b47b',1.1);
    shape(ctx,'M374 169 L465 169 L484 189 H355 Z','#a8825d','#d6b891',2);
    shape(ctx,'M365 189 L376 189 L374 248 H363 Z M463 189 H474 L477 248 H465 Z','#9d7955',ink,1.7);
    shape(ctx,'M380 169 L440 169 L451 183 H375 Z','#d4bf94','#8a7152',1.3);
    for(let i=0;i<7;i++)shape(ctx,`M${384+i*9} 170 l-4 12`,null,'#9a8060',1);
    const penX=415-22*q,penY=172+2*Math.sin(t*8);
    shape(ctx,`M415 105 Q391 124 ${penX} ${penY-15}`,null,'#a9b49b',17);
    ellipse(ctx,penX,penY-15,8,9,skin);shape(ctx,`M${penX+7} ${penY-35} L${penX-3} ${penY+2}`,null,'#5d4733',3.2);
    for(let i=0;i<Math.floor(5*q);i++)shape(ctx,`M${393+i*7} 175 v5`,null,'#3c3a2b',1.1);
  }

  function riverEdgeWalk(ctx,t,scenery=true) {
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M16 85 Q142 65 250 89 T584 74 L584 188 Q434 161 308 184 Q166 212 16 180 Z','#527e7c','#9cbbb0',2);
      for(let i=0;i<12;i++){let x=24+i*48,y=104+(i%3)*19;shape(ctx,`M${x+8*Math.sin(t*1.5+i)} ${y} q17 -8 33 0`,null,'#a6c6b8',1.8);}
      shape(ctx,'M16 181 Q166 212 308 184 Q434 161 584 188 L584 271 H16 Z','#9a8c62','#c9b17e',2);
      shape(ctx,'M16 185 Q165 216 310 188 Q434 165 584 192',null,'#ecd2a0',3.7);
      for(const [x,y] of [[60,208],[126,216],[467,193],[530,202]]){ellipse(ctx,x,y,17,5,'#596d5b');shape(ctx,`M${x} ${y} q-10 -20 -14 -26 M${x} ${y} q2 -22 11 -25 M${x} ${y} q14 -15 23 -22`,null,'#aab380',2);}
    }
    // A short length of bank remains the subject when the scene aggregates into the glyph.
    if(!scenery){shape(ctx,'M82 183 Q170 210 306 185 Q406 168 520 187 L520 235 Q410 216 306 234 Q166 260 82 230 Z','#7aab9e','#d0c29e',2);shape(ctx,'M82 230 Q166 260 306 234 Q410 216 520 235',null,'#d1b57d',4);}
    ctx.save();ctx.translate(42,24);ctx.scale(.84,.96);person(ctx,t,false);ctx.restore();
  }

  function formalRespect(ctx,t,scenery=true) {
    const q=settle(t,1.25),r=settle(Math.max(0,t-.55),1.28);
    const rising=settle(Math.max(0,t-1.82),1.1);
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M62 89 L300 37 L538 89 M89 88 V253 M511 88 V253 M67 251 H533',null,'#ac9875',6);
      shape(ctx,'M90 90 H510 M92 245 H508',null,'#806e52',2);
      ellipse(ctx,300,253,185,8,'#111e1761');
      shape(ctx,'M100 237 H500',null,'#8e7c5e',1.3);
    }
    function greeter(x,mirror,progress,robe,hem,elder) {
      ctx.save();ctx.translate(x,227);ctx.scale(mirror,1);
      // Robes trail downward while the torso bows from the waist.
      ellipse(ctx,-11,16,41,5,'#171f17');
      shape(ctx,'M-24 -75 Q-35 -34 -39 8 L30 8 Q25 -23 16 -75 Z',robe,ink,2);
      shape(ctx,'M-39 3 H30 V9 H-39 Z',hem,ink,1.3);
      shape(ctx,'M-27 7 L-29 14 L-6 14 L-3 8 M12 8 L11 14 L34 14 L29 7',hem,ink,1.7);
      shape(ctx,'M-15 -64 L-18 -3 M6 -57 L18 -4',null,'#d5c4a0',1.2);
      ctx.translate(-7,-75);ctx.rotate(.42*progress);
      shape(ctx,'M-25 -55 Q-5 -68 18 -60 Q31 -45 30 -7 L22 8 Q0 13 -28 2 Z',robe,ink,2);
      shape(ctx,'M-27 -6 Q0 0 26 -7 L27 2 Q0 8 -27 3 Z',hem,ink,1.5);
      shape(ctx,'M-21 -55 L6 -30 L18 -56 M6 -30 L17 -13',null,'#d8c6a0',2.1);
      profileHead(ctx,-3,-88,.93,elder);
      shape(ctx,'M-22 -102 Q-28 -112 -12 -116 Q-1 -121 3 -111 L-7 -108 Z',hem,ink,1.5);
      const hx=37+13*progress,hy=-25-29*progress;
      shape(ctx,`M-11 -47 Q4 -15 ${hx-6} ${hy+7} L${hx-7} ${hy-10} Q13 -42 10 -52 Z`,robe,ink,1.8);
      shape(ctx,`M11 -48 Q26 -43 ${hx+5} ${hy-4} L${hx+5} ${hy+10} Q20 -13 2 -29 Z`,hem,ink,1.6);
      ellipse(ctx,hx+5,hy-3,9,7,skin,ink,1.5);
      ellipse(ctx,hx+1,hy+2,7,6,skin,ink,1.2);
      shape(ctx,`M${hx-4} ${hy+2} q7 -5 12 0`,null,'#69513e',1.1);
      ctx.restore();
    }
    greeter(211,1,q*(1-.7*rising),'#c5ab82','#82664d',false);
    greeter(389,-1,r*(1-.7*rising),'#9aa999','#667d71',true);
  }

  function beardStroke(ctx,t,scenery=true) {
    const lift=settle(t,1.05),draw=settle(Math.max(0,t-1.04),1.6);
    const hx=365-29*lift+8*draw,hy=215-75*lift+65*draw;
    if(scenery){
      backdrop(ctx,false);
      ellipse(ctx,277,154,107,116,'#31483f');
      shape(ctx,'M78 251 Q188 247 279 252 T520 250',null,'#b99c763f',2);
      shape(ctx,'M126 56 Q188 37 249 53 M126 63 Q186 46 234 62',null,'#b8a07b55',1.5);
    }
    // A close side profile: the three tapered locks hang from the chin.
    shape(ctx,'M181 257 Q180 204 223 180 L253 173 L301 173 Q339 190 358 257 Z','#97836b',ink,2.7);
    shape(ctx,'M180 253 Q229 221 247 177 L270 182 L284 226 L310 258 Z','#c5af86',ink,2);
    shape(ctx,'M227 180 L250 172 L250 146 L291 149 L290 177 L279 196 Z',skin,ink,2);
    shape(ctx,'M230 58 Q252 30 291 45 Q314 57 318 84 L317 98 L338 110 Q343 117 332 120 L322 121 L321 136 Q320 153 304 160 Q268 175 247 163 L221 139 Q205 111 211 85 Z',skin,ink,2.5);
    shape(ctx,'M213 128 Q199 105 210 75 Q223 39 251 37 Q288 27 313 58 L317 78 Q295 65 278 66 Q263 84 234 94 L232 129 Z','#41463e',ink,2.3);
    shape(ctx,'M215 79 Q205 50 228 39 Q241 20 261 28 Q277 35 269 43 Z','#3a3d35',ink,2);
    shape(ctx,'M224 85 Q250 51 287 52 M224 91 Q266 68 284 65',null,'#7c7761',2);
    shape(ctx,'M302 91 Q310 86 317 90 M305 97 L312 99 M251 104 Q240 97 238 112 Q239 127 250 123',null,'#654f3c',2.2);
    shape(ctx,'M310 122 Q320 116 330 123 Q317 129 308 128 Z','#514d40',ink,1);
    // Overlapping pointed strands are attached at jaw and cheek, not floating.
    shape(ctx,'M279 140 Q296 145 318 132 Q324 159 313 177 Q309 198 324 228 Q298 218 287 203 Q287 229 275 252 Q265 214 261 190 Q253 163 263 151 Z','#504d40',ink,2.2);
    shape(ctx,'M268 148 Q275 168 274 196 Q276 222 275 245 M282 150 Q292 177 288 204 M300 147 Q308 169 303 192 Q308 213 319 221',null,'#ad9a77',2);
    shape(ctx,'M273 156 Q278 180 279 200 M293 156 Q299 170 295 189 M286 207 Q287 225 279 246',null,'#d0b58d',1.1);
    // Right hand comes up and gently draws downward along the beard.
    shape(ctx,'M314 188 Q344 192 365 218 L390 240 Q381 252 361 253 L323 224 Z','#a18a6b',ink,2.4);
    const path=`M370 239 Q391 223 ${hx+16} ${hy+11}`;
    shape(ctx,path,null,ink,41);shape(ctx,path,null,'#ac9877',35);
    shape(ctx,`M${hx+14} ${hy-9} Q${hx+4} ${hy-22} ${hx-7} ${hy-17} L${hx-23} ${hy-7} Q${hx-31} ${hy+1} ${hx-20} ${hy+5} L${hx-9} ${hy-2} L${hx-5} ${hy+13} Q${hx+7} ${hy+17} ${hx+19} ${hy+7} Z`,skin,ink,1.8);
    shape(ctx,`M${hx-18} ${hy+1} L${hx-7} ${hy-7} M${hx-9} ${hy-2} L${hx-2} ${hy+2} M${hx-6} ${hy+5} L${hx+1} ${hy+8}`,null,'#907051',1.2);
  }

  function coveredVesselHai(ctx,t,scenery=true) {
    const q=settle(t,2.6),ly=65+78*q;
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M79 239 L523 239 L551 268 L51 268 Z','#79694b','#c6ad80',2);
      shape(ctx,'M59 268 L543 268 V284 H59 Z','#6f5c46',ink,2);
      ellipse(ctx,300,247,153,13,'#242d23');
    }
    // Ceramic/bronze vessel with a clearly visible lip and fitted lid.
    shape(ctx,'M193 157 Q190 195 220 222 Q253 243 300 243 Q347 243 380 222 Q410 196 407 157 Z','#819b86',ink,3);
    shape(ctx,'M209 171 Q212 204 240 222 Q270 237 299 237 Q328 237 349 228 Q382 209 389 171 Z','#6b8878','#c6ba91',1.4);
    shape(ctx,'M189 165 Q158 155 151 181 Q151 202 188 208 L201 194 L189 191 Q168 195 167 181 Q170 171 190 178 Z','#879a84',ink,2);
    shape(ctx,'M409 165 Q442 155 449 181 Q449 202 412 208 L399 194 L411 191 Q432 195 433 181 Q430 171 410 178 Z','#879a84',ink,2);
    shape(ctx,'M256 235 L252 250 H348 L344 235 Z','#6f8879',ink,2);
    ellipse(ctx,300,157,107,19,'#b0b49a');ellipse(ctx,300,157,93,12,'#263a30');shape(ctx,'M200 162 Q300 191 400 162',null,'#d0c29d',1.8);
    for(let i=0;i<7;i++){const x=226+i*22;shape(ctx,`M${x} 193 l10 -7 10 7 -10 7 Z`,null,'#b2ad8e',1.4);}
    // Cover lowered along the central axis. Its brim precisely meets the body.
    ctx.save();ctx.translate(0,ly);
    shape(ctx,'M193 12 Q209 -2 244 -8 Q300 -26 356 -8 Q391 -2 407 12 L407 17 Q300 34 193 17 Z','#a0b19a',ink,2.4);
    shape(ctx,'M193 12 Q300 23 407 12',null,'#d1c39b',2.4);
    shape(ctx,'M262 -13 Q281 -16 282 -27 Q285 -38 300 -38 Q315 -38 318 -27 Q319 -16 338 -13 Z','#a1b096',ink,2);
    ellipse(ctx,300,-35,14,5,'#c4c9a8');
    for(let i=0;i<6;i++){let x=228+i*28;shape(ctx,`M${x} 2 q14 -9 28 0`,null,'#687e70',1.5);}
    ctx.restore();
    const hy=ly-35;
    const handArm=`M604 -15 Q467 24 376 ${hy-5} L326 ${hy-3}`;
    shape(ctx,handArm,null,ink,36);shape(ctx,handArm,null,'#ae9976',31);
    shape(ctx,`M326 ${hy-14} Q311 ${hy-16} 295 ${hy-8} Q285 ${hy-3} 293 ${hy+4} L306 ${hy+3} Q303 ${hy+16} 311 ${hy+18} Q325 ${hy+18} 338 ${hy-3} Z`,skin,ink,1.8);
    shape(ctx,`M297 ${hy+3} L307 ${hy-7} M305 ${hy+6} L315 ${hy-3}`,null,'#967555',1.3);
  }

  function fearDream(ctx,t,scenery=true) {
    const appear=settle(Math.max(0,t-.12),.9),startle=settle(Math.max(0,t-1.05),.85);
    const settleBack=settle(Math.max(0,t-2.15),1.1),r=startle-.12*settleBack;
    if(scenery){
      backdrop(ctx,false);
      ellipse(ctx,98,65,23,23,'#b9b89d');
      ellipse(ctx,108,57,22,22,'#26382f');
      for(const [x,y] of [[401,32],[492,31],[523,69],[378,53]]){shape(ctx,`M${x-4} ${y}h8M${x} ${y-4}v8`,null,'#e1ca8c',1.5);}
      shape(ctx,'M65 245 Q266 254 540 249',null,'#d5b48b45',2);
      shape(ctx,'M91 230 L364 230 L406 247 L112 247 Z','#a58a64',ink,2.5);
      shape(ctx,'M112 247 H406 V259 H112 Z','#806d53',ink,2);
      for(let x=124;x<391;x+=13)shape(ctx,`M${x} 247 l-34 -17 m34 18 v9`,null,'#d9c098',1.1);
      shape(ctx,'M110 222 Q102 203 133 197 L178 199 Q195 201 198 222 Z','#c2ae88',ink,2);
    }
    // A symbolic nightmare, rendered as a distinct ghostlike apparition.
    if(appear>0){
      ctx.save();ctx.globalAlpha=appear*.88;
      ctx.translate(425,102-8*appear);
      ellipse(ctx,1,0,87,73,'#406454');
      shape(ctx,'M-79 10 Q-96 -42 -55 -64 Q0 -90 56 -61 Q94 -42 79 8 Q85 53 51 70 Q19 88 -21 69 Q-62 84 -80 45 Q-87 25 -79 10 Z',null,'#b1bfa0',2.6);
      shape(ctx,'M-42 21 Q-68 34 -59 63 L-34 54 L-20 77 L-4 60 L12 79 L28 56 L55 65 Q67 38 41 22 Z','#718b77',ink,2.5);
      shape(ctx,'M-46 -22 Q-61 -51 -43 -54 L-22 -35 Q0 -45 22 -35 L43 -54 Q61 -52 46 -22 L50 -1 Q46 28 24 43 L-24 43 Q-49 26 -50 -1 Z','#c3c9ae',ink,3);
      shape(ctx,'M-39 -14 Q-20 -14 -8 0 Q-23 7 -38 0 Z M39 -14 Q20 -14 8 0 Q23 7 38 0 Z','#35483d',ink,1.5);
      ellipse(ctx,-22,-1,4,6,'#e5d4a5');ellipse(ctx,22,-1,4,6,'#e5d4a5');
      shape(ctx,'M0 0 L-6 15 L6 15 Z','#5b7463',ink,1.5);
      shape(ctx,'M-22 25 Q0 18 22 25 L16 36 H-16 Z','#3d5245',ink,1.5);
      shape(ctx,'M-10 25 v7 M0 24 v10 M10 25 v7',null,'#dad6b9',2.8);
      ctx.restore();
      if(scenery){for(let k=0;k<3;k++)ellipse(ctx,329-k*17,149+k*14,5-k,4-k*.5,'#a6b99a');}
    }
    // The legs stay planted on the mat while the upper body sits upright.
    shape(ctx,'M269 211 Q292 194 324 209 L352 225 L391 224 Q405 224 406 237 L344 240 L279 235 Z','#8a9f88',ink,2.7);
    shape(ctx,'M264 222 Q292 214 322 224 L349 234 L385 233 Q395 235 395 242 L336 245 L266 239 Z','#aeb9a0',ink,2.3);
    shape(ctx,'M387 224 Q399 221 405 225 L421 232 Q425 240 411 241 L395 237 Z',skin,ink,1.8);
    ctx.save();ctx.translate(267,227);ctx.rotate(-1.22+1.04*r);
    shape(ctx,'M-26 -75 Q-45 -60 -39 -21 L-27 8 Q4 18 29 1 L24 -54 Q23 -76 9 -80 Z','#aa9678',ink,2.6);
    shape(ctx,'M-27 -75 L-12 -56 L16 -70 L19 -42 L-3 -18 L-16 4 L-28 2 Z','#c6b18f',ink,1.8);
    shape(ctx,'M-15 -82 L-15 -67 L11 -65 L15 -88 Z',skin,ink,1.8);
    shape(ctx,'M-28 -125 Q-12 -143 13 -133 Q30 -128 30 -108 L38 -100 Q42 -95 31 -92 L30 -82 Q27 -70 10 -72 L-11 -78 Q-26 -79 -31 -98 Z',skin,ink,2.5);
    shape(ctx,'M-31 -96 Q-45 -110 -35 -131 Q-23 -149 1 -145 Q22 -145 32 -125 Q13 -132 6 -122 L-16 -108 L-20 -94 Z','#484b40',ink,2.2);
    ellipse(ctx,-21,-145,11,9,'#484b40');
    shape(ctx,'M-20 -106 Q-28 -107 -27 -98 Q-25 -91 -20 -94',null,'#80583d',1.8);
    if(r<.35){shape(ctx,'M19 -105 Q23 -102 28 -105 M24 -85 L29 -85',null,'#6f503b',1.8);}
    else {shape(ctx,'M17 -110 Q23 -116 28 -111',null,'#5d4737',2.3);ellipse(ctx,24,-104,6,4.8,'#f5e7c8');ellipse(ctx,27,-103,2.7,3.5,ink);ellipse(ctx,25,-85,5,6,'#704b38');}
    const hx=27+38*r,hy=-30-57*r,ex=29+15*r,ey=-23-12*r;
    shape(ctx,`M12 -57 Q${ex} ${ey} ${hx-6} ${hy+13}`,null,ink,27);
    shape(ctx,`M12 -57 Q${ex} ${ey} ${hx-6} ${hy+13}`,null,'#b5a082',22);
    shape(ctx,`M${hx-12} ${hy+12} Q${hx-20} ${hy-2} ${hx-11} ${hy-6} L${hx-7} ${hy+1} L${hx-3} ${hy-15} Q${hx+2} ${hy-19} ${hx+3} ${hy-12} L${hx+3} ${hy-4} L${hx+10} ${hy-13} Q${hx+15} ${hy-15} ${hx+13} ${hy-8} L${hx+10} ${hy+4} Q${hx+15} ${hy+15} ${hx+2} ${hy+18} Z`,skin,ink,1.7);
    // Other hand braces the mat as he recoils.
    const bx=4-51*r,by=-28+31*r,beX=-9-47*r,beY=-40+11*r;
    shape(ctx,`M-24 -56 Q${beX} ${beY} ${bx} ${by}`,null,ink,22);
    shape(ctx,`M-24 -56 Q${beX} ${beY} ${bx} ${by}`,null,'#b3a083',17);
    shape(ctx,`M${bx-6} ${by-5} Q${bx-19} ${by+3} ${bx-16} ${by+8} L${bx+6} ${by+10} Q${bx+13} ${by+3} ${bx+5} ${by-5} Z`,skin,ink,1.6);
    ctx.restore();
  }

  function jadeBiOffering(ctx,t,scenery=true) {
    const q=settle(Math.max(0,t-.25),2.2),y=189-53*q,ry=44+35*q;
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M106 224 Q300 208 494 224 L516 250 L84 250 Z','#887757','#c4ab7c',2);
      shape(ctx,'M93 250 H507 V271 H93 Z','#716148',ink,2.4);
      shape(ctx,'M182 233 L418 233 L435 247 H165 Z','#ad9774',ink,1.8);
      ellipse(ctx,300,237,92,12,'#343d2d70');
    }
    // The disc tilts upright as the hands lift it, keeping a real open central hole.
    ctx.save();ctx.translate(300,y);ctx.scale(1,ry/79);
    const ring=new Path2D('M0 -80 A80 80 0 1 1 0 80 A80 80 0 1 1 0 -80 Z M0 -24 A24 24 0 1 0 0 24 A24 24 0 1 0 0 -24 Z');
    ctx.save();ctx.translate(0,7);ctx.fillStyle='#527565';ctx.fill(ring,'evenodd');ctx.strokeStyle=ink;ctx.lineWidth=2.4;ctx.stroke(ring);ctx.restore();
    const jade=ctx.createLinearGradient(-70,-65,65,69);jade.addColorStop(0,'#d3dec1');jade.addColorStop(.42,'#9cb8a1');jade.addColorStop(1,'#648e79');
    ctx.fillStyle=jade;ctx.fill(ring,'evenodd');ctx.strokeStyle='#d8e0be';ctx.lineWidth=2.2;ctx.stroke(ring);
    // Incised concentric rings and delicate stone striations leave the hole open.
    for(let r of [32,67,73]){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.strokeStyle=r===32?'#e3e5bd88':'#537d6d88';ctx.lineWidth=1.3;ctx.stroke();}
    ctx.save();ctx.clip(ring,'evenodd');shape(ctx,'M-76 -19 Q-43 -36 -17 -24 T55 -38 M-68 28 Q-39 17 -21 30 T74 26 M-54 53 Q-12 39 14 54 T65 38',null,'#e3edcc55',2.1);ctx.restore();
    ctx.restore();
    // Both hands support the rim from below, thumbs lying on the outer face.
    for(const side of [-1,1]){
      ctx.save();ctx.translate(300,y+ry*.52);ctx.scale(side,1);
      shape(ctx,'M-296 42 Q-189 11 -100 -9 L-85 32 Q-159 65 -282 94 Z',side===1?'#9cac92':'#b4a184',ink,2.5);
      shape(ctx,'M-108 -10 Q-89 -20 -77 -6 L-65 -22 Q-57 -30 -51 -23 Q-46 -17 -53 -10 L-64 3 L-59 11 Q-47 17 -49 24 Q-51 30 -67 23 Q-52 34 -60 40 Q-67 44 -83 34 L-102 22 Z',skin,ink,1.8);
      shape(ctx,'M-74 3 L-65 7 M-76 14 L-65 18 M-80 25 L-70 29',null,'#9c7658',1.3);
      shape(ctx,'M-112 -8 L-99 31',null,'#dbca9e',2);
      ctx.restore();
    }
  }

  function scene(render) {
    function paint(ctx, t, showContext) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      render(ctx, t, showContext);
      ctx.restore();
    }

    return {
      draw: (ctx, t) => paint(ctx, t, true),
      drawSubject: (ctx, t) => paint(ctx, t, false)
    };
  }

  function walkingLeg(ctx, swing, bend, color) {
    ctx.save();
    ctx.rotate(swing);
    shape(ctx, 'M-15 0 Q-4 8 12 1 L10 33 Q9 43 0 45 L-9 40 Z', color, ink);
    ctx.translate(0, 41);
    ctx.rotate(bend);
    shape(ctx, 'M-9 -4 Q-2 1 9 -5 L6 25 Q6 30 10 32 L22 35 Q27 39 21 41 L-9 41 Q-12 37 -7 28 Z', color, ink);
    shape(ctx, 'M-8 33 Q4 34 12 35 L22 37 Q25 39 21 41 L-8 41 Z', shadow, ink);
    shape(ctx, 'M-3 1 Q-2 18 -6 32', null, '#8a765c', .9);
    ctx.restore();
  }

  function walkingArm(ctx, swing, color, shoulder = -12) {
    ctx.save();
    ctx.translate(shoulder, -53);
    ctx.rotate(swing);
    shape(ctx, 'M-9 -8 Q0 -12 8 -4 L8 24 Q8 31 10 39 L4 46 L-4 43 L-7 28 L-11 17 Z', color, ink);
    shape(ctx, 'M-4 35 L9 34 L11 42 Q8 53 1 53 Q-7 48 -4 35 Z', skin, ink);
    shape(ctx, 'M-6 5 Q-3 14 -3 25', null, '#8b745e', 1.05);
    ctx.restore();
  }

  function person(ctx, t, showContext) {
    const step = t * 5.7 + .44;
    const braking = Math.min(1, Math.max(0, (t - 2.12) / 1.08));
    const stopping = braking * braking * (3 - 2 * braking);
    const stride = 1 - stopping;
    const x = 404 - (Math.min(t, 2.12) + 1.08 * (braking - braking * braking / 2)) * 38;
    const bob = Math.abs(Math.sin(step)) * 4 * stride;
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, x - 2, 250, 45, 5, '#0f191566');
    }
    ctx.save();
    ctx.translate(x, 164 - bob);
    ctx.scale(-1, 1);
    walkingLeg(ctx, -.39 * Math.sin(step) * stride + .045 * stopping, .55 * Math.max(0, Math.cos(step)) * stride, '#a99270');
    walkingArm(ctx, .40 * Math.sin(step) * stride, '#9d886b');
    walkingLeg(ctx, .39 * Math.sin(step) * stride - .045 * stopping, .55 * Math.max(0, -Math.cos(step)) * stride, '#d5c4a4');
    shape(ctx, 'M-9 -68 L7 -67 L11 -56 L-15 -55 Z', skin, ink);
    shape(ctx, 'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z', bone, ink);
    shape(ctx, 'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z', copper, ink, 1);
    shape(ctx, 'M7 -56 Q0 -44 9 -24 M-13 -15 Q-14 1 -18 6 M-3 -13 L-1 12 M10 -14 Q14 -3 15 11', null, '#99886d', 1.3);
    walkingArm(ctx, -.47 * Math.sin(step) * stride - .53 * stopping, bone, -12 + 17 * stopping);
    shape(ctx, 'M-17 -92 Q-18 -111 -5 -115 Q13 -119 18 -103 L18 -94 L24 -86 L19 -84 L18 -75 Q13 -68 3 -72 L-4 -67 L-12 -73 Q-17 -80 -17 -92 Z', skin, ink);
    shape(ctx, 'M-16 -86 Q-22 -90 -20 -101 Q-22 -114 -9 -117 Q8 -123 18 -105 Q12 -106 7 -106 Q0 -102 0 -92 Q-10 -96 -13 -86 Z', shadow, ink);
    shape(ctx, 'M10 -94 L15 -94 M12 -81 L17 -80 M-7 -95 Q-11 -89 -6 -86', null, ink, 1.15);
    ctx.restore();
  }

  function frontArm(ctx, sign, spread, color) {
    ctx.save();
    ctx.translate(sign * 26, -64);
    ctx.rotate(-sign * spread);
    shape(ctx, 'M-10 -6 Q-1 -12 10 -4 L9 24 L7 48 Q0 52 -8 48 L-10 25 Z', color, ink);
    shape(ctx, 'M-7 46 L7 46 L8 56 L3 63 L-4 61 Q-8 58 -8 53 Z', skin, ink, 1.2);
    shape(ctx, 'M-5 3 L-3 24 L-4 45 M3 25 L4 43', null, '#99886d', 1);
    ctx.restore();
  }

  function frontFigure(ctx, x, y, scale, spread, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    shape(ctx, 'M-21 1 L20 1 L21 39 L25 74 L33 78 L33 84 L8 84 L3 65 L1 32 L-1 32 L-5 63 L-10 84 L-34 84 L-33 78 L-25 74 L-24 43 Z', '#b29a78', ink);
    shape(ctx, 'M-17 23 Q-15 47 -18 67 M16 23 Q14 44 18 67', null, '#8a7358', 1.1);
    frontArm(ctx, -1, Array.isArray(spread) ? spread[0] : spread, color);
    frontArm(ctx, 1, Array.isArray(spread) ? spread[1] : spread, color);
    shape(ctx, 'M-9 -82 L9 -82 L12 -69 L-12 -69 Z', skin, ink);
    shape(ctx, 'M-13 -72 Q-25 -71 -34 -61 L-26 -9 L-29 13 Q0 18 29 13 L26 -9 L34 -61 Q25 -71 13 -72 L0 -57 Z', color, ink);
    shape(ctx, 'M-27 -16 Q0 -11 27 -16 L28 -9 Q0 -3 -28 -9 Z', copper, ink, 1);
    shape(ctx, 'M-13 -71 Q-6 -53 5 -37 M-18 -7 L-19 11 M11 -6 L16 11', null, '#99886d', 1.1);
    shape(ctx, 'M-17 -100 Q-16 -120 0 -122 Q16 -122 18 -102 L17 -91 Q14 -78 1 -76 Q-13 -78 -17 -91 Z', skin, ink);
    shape(ctx, 'M-17 -98 Q-21 -108 -15 -118 Q-7 -125 4 -124 Q16 -124 18 -113 L18 -99 Q15 -113 10 -113 Q4 -109 -9 -110 Z', shadow, ink);
    shape(ctx, 'M-10 -100 L-5 -100 M5 -100 L10 -100 M-3 -85 Q1 -83 4 -85', null, ink, 1.15);
    ctx.restore();
  }

  function large(ctx, t, showContext) {
    const open = .20 + 1.01 * settle(t, 1.15);
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, 242, 250, 43, 4.5, '#0f191566');
      ellipse(ctx, 411, 250, 26, 3.4, '#0f191566');
      frontFigure(ctx, 411, 198, .58, .30, '#c3b99f');
    }
    frontFigure(ctx, 242, 164, .98, open, bone);
  }

  function finger(ctx, x, y, length, angle, width) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const r = width / 2;
    shape(ctx, `M${-r} 8 L${-r} ${-length + r} Q${-r} ${-length} 0 ${-length} Q${r} ${-length} ${r} ${-length + r} L${r} 8 Z`, bone, '#775b46', 1.5);
    shape(ctx, `M${-r + 4} ${-length + 17} Q0 ${-length + 12} ${r - 4} ${-length + 17} M${-r + 4} ${-length * .46} L${r - 4} ${-length * .46 - 1}`, null, '#a8896e', .95);
    ctx.restore();
  }

  function hand(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const spread = .38 * settle(t, .9) + .04 * Math.sin(t * 3);
    ctx.save();
    ctx.translate(301, 181);
    ctx.rotate(-.13 + .04 * Math.sin(t * 2));
    finger(ctx, -37, -50, 51, -spread * .82, 20);
    finger(ctx, -13, -61, 72, -spread * .23, 22);
    finger(ctx, 12, -62, 81, spread * .25, 23);
    finger(ctx, 33, -56, 66, spread, 20);
    finger(ctx, -47, -14, 47, -.88 - spread * .65, 26);
    shape(ctx, 'M-32 78 L-33 38 Q-39 24 -52 6 Q-65 -9 -58 -25 Q-53 -33 -44 -25 L-34 -11 L-43 -52 Q-43 -61 -31 -60 L-13 -64 Q0 -69 12 -65 L31 -60 Q42 -62 45 -47 Q51 -19 45 4 Q40 22 27 37 L26 78 Z', bone, '#775b46', 1.5);
    shape(ctx, 'M-33 -7 Q-22 2 -22 24 M-23 -27 Q-4 -38 19 -27 M-17 -11 Q0 -17 21 -9 M-8 16 Q12 10 32 -5 M-22 40 Q0 44 23 37 M-21 46 Q1 49 22 43', null, '#a8896e', 1.35);
    shape(ctx, 'M-26 66 L-25 57 M-19 68 L-19 59 M18 67 L18 57 M23 64 L23 55', null, '#a8896e', .9);
    ctx.restore();
  }

  function mouth(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const change = .54 + .43 * Math.sin(t * 3.2 - .6);
    const height = 12 + change * 22;
    ctx.save();
    ctx.translate(300, 150);
    if (showContext) {
      shape(ctx, 'M-93 -54 Q-94 -119 0 -124 Q94 -119 93 -54 L90 8 Q78 75 37 104 L33 121 L-33 121 L-37 104 Q-78 75 -90 8 Z', '#947e65', '#ceb596', 1.7);
      shape(ctx, 'M-91 -44 Q-110 -54 -111 -30 Q-113 -13 -91 1 M91 -44 Q110 -54 111 -30 Q113 -13 91 1', null, '#b9a084', 2);
      shape(ctx, 'M-77 -68 Q-57 -78 -27 -67 M27 -67 Q57 -78 77 -68 M-67 -49 Q-51 -59 -30 -47 M30 -47 Q51 -59 67 -49 M-8 -53 Q-11 -27 -18 -12 Q0 2 17 -12', null, '#e6caab', 2.2);
      ellipse(ctx, -48, -49, 3.4, 4.1, ink);
      ellipse(ctx, 48, -49, 3.4, 4.1, ink);
    }
    shape(ctx, `M-61 30 Q-31 9 -6 17 Q0 22 6 17 Q31 9 61 30 Q36 ${40 + height} 0 ${43 + height} Q-36 ${40 + height} -61 30 Z`, copper, '#3c2d23', 2.2);
    shape(ctx, `M-49 31 Q-29 23 -9 23 Q0 26 9 23 Q29 23 49 31 Q31 ${37 + height * .72} 0 ${37 + height * .83} Q-31 ${37 + height * .72} -49 31 Z`, '#30251f');
    shape(ctx, 'M-36 29 Q-18 24 0 26 Q18 24 36 29 Q26 34 0 35 Q-26 34 -36 29 Z', bone);
    shape(ctx, `M-23 ${37 + height * .66} Q0 ${32 + height * .71} 23 ${37 + height * .66} Q7 ${37 + height * .83} -7 ${37 + height * .83} Z`, '#b77562');
    if (showContext) shape(ctx, `M-31 ${53 + height} Q0 ${62 + height} 31 ${53 + height}`, null, '#d0ae8a', 1.7);
    ctx.restore();
  }

  function tongue(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const extension = 27 + 22 * Math.sin(t * 1.5);
    ctx.save();
    ctx.translate(300, 132);
    if (showContext) shape(ctx, 'M-127 -9 Q-65 -70 0 -47 Q65 -70 127 -9 Q78 79 0 88 Q-78 79 -127 -9 Z', '#c19478', bone, 2);
    shape(ctx, 'M-113 -7 Q-62 -53 0 -31 Q62 -53 113 -7 Q70 65 0 71 Q-70 65 -113 -7 Z', '#30251f', copper, 2);
    shape(ctx, 'M-84 -8 Q0 -35 84 -8 Q66 10 0 13 Q-66 10 -84 -8 Z', bone);
    shape(ctx, `M-55 18 Q0 0 55 18 Q58 ${62+extension} 30 ${77+extension} Q0 ${94+extension} -30 ${77+extension} Q-58 ${62+extension} -55 18 Z`, '#c17a6b', '#f1c1a6', 2.5);
    shape(ctx, `M0 14 Q-5 49 0 ${79+extension}`, null, '#91554c', 2.2);
    ctx.restore();
  }

  function eye(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const blink = Math.exp(-((t - 2.72) ** 2) / .017);
    const open = Math.max(.08, 1 - blink);
    const width = 127;
    const upper = 82 * open;
    const lower = 63 * open;
    const gaze = 29 * Math.sin(t * 1.52 - .45);
    ctx.save();
    ctx.translate(300, 147);
    if (showContext) shape(ctx, 'M-145 -81 Q-94 -127 -31 -111 Q40 -96 117 -70 Q42 -83 -32 -92 Q-100 -104 -145 -81 Z', '#baa282');
    const lid = new Path2D(`M${-width} 8 Q-66 ${-upper} 0 ${-upper * .86} Q70 ${-upper * .70} ${width} 9 Q65 ${lower} 0 ${lower * .82} Q-67 ${lower * .62} ${-width} 8 Z`);
    ctx.fillStyle = bone;
    ctx.fill(lid);
    ctx.save();
    ctx.clip(lid);
    ellipse(ctx, gaze, 2, 50, 50, '#a47452');
    ellipse(ctx, gaze, 2, 44, 44, '#d0a06e');
    for (let i = 0; i < 25; i++) {
      const angle = i * Math.PI * 2 / 25;
      const r = 25 + (i % 4) * 2;
      shape(ctx, `M${gaze + Math.cos(angle) * r} ${2 + Math.sin(angle) * r} L${gaze + 42 * Math.cos(angle)} ${2 + 42 * Math.sin(angle)}`, null, '#846449', 1);
    }
    ellipse(ctx, gaze, 2, 22, 22, ink);
    ellipse(ctx, gaze - 13, -16, 7, 7, '#fff5e2');
    ellipse(ctx, gaze - 1, -8, 3, 3, '#fff5e2');
    ctx.restore();
    ctx.strokeStyle = copper;
    ctx.lineWidth = 4;
    ctx.stroke(lid);
    shape(ctx, `M-116 -6 Q-51 ${-upper - 18} 5 ${-upper - 11} Q72 ${-upper * .64 - 15} 119 -5`, null, '#b99f7f', 2);
    shape(ctx, `M-110 31 Q-49 ${lower + 10} 5 ${lower + 8} Q73 ${lower * .82 + 8} 109 40`, null, '#9d8366', 1.7);
    ctx.restore();
  }

  function ear(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    ctx.save();
    ctx.translate(337, 141);
    shape(ctx, 'M-55 -61 Q-48 -105 -12 -109 Q35 -113 61 -74 Q75 -42 65 -2 Q57 22 38 47 Q27 62 22 88 Q15 112 -7 114 Q-31 113 -30 91 Q-30 76 -16 60 Q-4 40 -14 22 Q-21 10 -34 21 Q-46 26 -49 11 Q-49 1 -39 -12 Q-30 -25 -43 -37 Q-54 -43 -55 -61 Z', '#d3b08c', '#f3ead7', 2.4);
    shape(ctx, 'M-37 -60 Q-27 -90 3 -88 Q45 -86 49 -48 Q52 -12 34 11 Q20 28 15 56 Q12 77 0 87 M-17 -39 Q0 -56 17 -41 Q27 -33 23 -12 Q15 8 5 18 Q-4 33 2 48 M-32 -17 Q-22 -10 -23 4 Q-20 11 -8 10 M7 19 Q14 32 9 56', null, '#755741', 4.4);
    shape(ctx, 'M-30 -66 Q-13 -90 19 -77 M31 -67 Q43 -60 43 -42 M22 72 L14 89 M2 100 Q-4 104 -14 100', null, '#f6d8b3', 1.65);
    ctx.restore();
    if (!showContext) return;
    for (let i = 0; i < 3; i++) {
      const phase = (t * .63 + i / 3) % 1;
      const x = 159 + 120 * phase;
      const span = 25 + 16 * phase;
      ctx.globalAlpha = Math.sin(Math.PI * phase) * .83;
      shape(ctx, `M${x} ${140 - span} Q${x + 20} 139 ${x} ${140 + span}`, null, copper, 2.7);
    }
    ctx.globalAlpha = 1;
  }

  function heart(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const phase = (t * 1.07 + .2) % 1;
    const pulse = .075 * Math.exp(-((phase - .20) ** 2) / .006) + .031 * Math.exp(-((phase - .41) ** 2) / .0038);
    ctx.save();
    ctx.translate(298, 153);
    ctx.scale(1 + pulse, 1 + pulse);
    shape(ctx, 'M-54 -49 Q-78 -59 -73 -90 L-67 -108 L-45 -106 L-47 -78 Q-36 -70 -21 -72 L-15 -98 Q-13 -112 6 -116 Q28 -121 41 -103 L53 -98 L48 -79 L31 -83 Q17 -99 6 -96 L2 -69 L26 -56 Z', '#936d58', bone, 2);
    shape(ctx, 'M-58 -54 Q-48 -76 -17 -71 Q14 -69 48 -45 Q75 -25 75 8 Q74 43 53 68 Q38 89 23 110 Q14 119 5 107 L-14 86 Q-45 67 -61 44 Q-86 9 -77 -24 Q-73 -42 -58 -54 Z', '#b77e6f', bone, 2.6);
    shape(ctx, 'M-61 -38 Q-39 -47 -18 -34 Q1 -24 10 -3 Q-2 22 -3 41 Q-4 66 15 97 Q-25 70 -52 51 Q-75 27 -74 0 Q-72 -24 -61 -38 Z', '#d09581');
    shape(ctx, 'M-32 -65 Q-1 -61 13 -37 Q24 -21 18 6 Q10 26 9 48 Q8 75 25 104 M-2 -4 Q-15 7 -31 8 Q-50 9 -62 28 M13 18 Q35 14 44 2 L56 -21 M9 48 Q38 50 45 70', null, '#f1c093', 3.2);
    shape(ctx, 'M-60 -18 L-49 -25 M-66 -8 L-55 -13 M-56 44 L-44 42 M38 83 L43 76 M56 45 L61 32 M58 13 L63 2', null, '#e9b98c', 1.2);
    ctx.restore();
  }

  function foot(ctx, t, showContext) {
    const phase = (t * .65) % 1;
    const lift = Math.sin(phase * Math.PI);
    const x = 249 + 53 * settle(t, 3.8) + lift * 21;
    const y = 235 - 28 * lift;
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, x + 24, 250, 91 - 19 * lift, 4, '#0f191566');
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-.28 * lift + .23 * Math.sin(Math.PI * 2 * phase));
    shape(ctx, 'M-39 -127 Q-24 -136 6 -125 Q20 -105 16 -76 Q12 -54 26 -40 Q46 -23 76 -19 Q97 -17 105 -9 Q112 0 100 6 Q74 12 41 7 L19 2 Q8 1 -11 8 Q-26 13 -41 9 Q-55 4 -50 -12 Q-42 -39 -45 -65 Q-49 -99 -39 -127 Z', '#d4b291', bone, 2.5);
    shape(ctx, 'M-42 -107 Q-15 -114 16 -103 M-45 -95 Q-17 -102 17 -91 M-33 -61 Q-22 -38 -26 -23 Q-32 -9 -44 -6 M3 -37 Q29 -13 61 -10 M40 -22 L65 -12 M77 -17 L81 -7 M88 -15 L93 -6 M98 -12 L102 -5', null, '#8f6b52', 1.6);
    ctx.restore();
  }

  const trayBowl = 'M-128 -7 Q-126 -42 -66 -56 Q-22 -63 34 -49 L126 -25 Q145 -20 132 -8 L82 43 Q71 52 45 52 L-67 46 Q-116 37 -128 -7 Z';

  function winnow(ctx, t, showContext) {
    const rock = Math.sin(t * 4.7 - .34);
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, 291, 250, 139, 8, '#0f191566');
    }
    ctx.save();
    ctx.translate(292, 177 + 8 * rock);
    ctx.rotate(.11 * rock - .08);
    shape(ctx, 'M-129 -8 Q-133 44 -70 58 L44 62 Q75 62 90 47 L132 -8 L88 16 L-96 14 Z', '#ab764d', '#f0c799', 1.7);
    shape(ctx, trayBowl, '#d0a371');
    ctx.save();
    ctx.clip(new Path2D(trayBowl));
    for (let i = -14; i <= 14; i++) {
      const x = i * 13;
      shape(ctx, `M${x-75} 75 Q${x-14} 12 ${x+71} -68`, null, '#885f40', 1.55);
      shape(ctx, `M${x-79} 70 Q${x-18} 9 ${x+67} -71`, null, '#ebc593', 1.4);
      shape(ctx, `M${x-86} -73 Q${x-10} -4 ${x+91} 68`, null, '#9f714b', 1.5);
      shape(ctx, `M${x-81} -77 Q${x-5} -9 ${x+96} 63`, null, '#f3d3a2', 1.5);
    }
    ctx.restore();
    shape(ctx, trayBowl, null, '#f3ddb3', 3.3);
    shape(ctx, 'M-125 -10 Q-128 -45 -67 -57 Q-24 -66 35 -51 L123 -28 M-120 -28 Q-109 -51 -67 -60 Q-29 -68 23 -57', null, '#8d6042', 4.6);
    shape(ctx, 'M-117 28 Q-96 49 -69 53 L46 58 Q73 56 85 45', null, '#f1cc9c', 1.5);
    if (showContext) {
      for (let i = 0; i < 34; i++) {
        const phase = (t * .75 + .55 + (i % 7) * .035) % 1;
        const fall = Math.sin(phase * Math.PI);
        const chaff = i > 24;
        const x = -81 + (i * 37) % 133 + phase * (chaff ? 143 : 18);
        const y = -8 + (i * 29) % 27 - fall * (39 + (i * 13) % 42) - (chaff ? phase * 35 : 0);
        ctx.globalAlpha = chaff ? Math.min(.82, (1 - phase) * 2.2) : 1;
        ellipse(ctx, x, y, chaff ? 2.2 : 3.2, chaff ? 1.15 : 2, chaff ? bone : '#edc88b');
      }
    }
    ctx.restore();
  }

  function mound(ctx, t) {
    const growth = settle(t, 1.6);
    backdrop(ctx, true);
    ctx.save();
    ctx.translate(300, 244);
    ctx.scale(1, .52 + .48 * growth);
    shape(ctx, 'M-131 1 Q-110 -7 -78 -34 Q-59 -49 -36 -48 Q-19 -74 4 -88 Q21 -98 43 -78 L68 -47 Q98 -35 127 -1 Q58 8 -6 9 Q-78 7 -131 1 Z', '#ac7654', '#e9b98c', 2.3);
    shape(ctx, 'M-131 1 Q-99 -16 -78 -34 Q-58 -48 -36 -48 Q-19 -74 4 -88 Q21 -98 43 -78 Q16 -76 1 -47 Q-5 -16 -39 4 Z', '#d6a06e');
    shape(ctx, 'M-102 -7 Q-72 -13 -55 -28 M-31 -33 Q-25 -48 -10 -60 M-15 -7 Q0 -14 7 -32 M38 -53 Q53 -45 58 -35 M74 -24 Q94 -17 108 -8', null, '#f2c493', 1.4);
    shape(ctx, 'M-45 0 L-32 -7 M6 -2 L13 -10 M28 -36 L36 -24 M71 -15 L81 -10 M-73 -16 L-64 -22', null, '#855b46', 1.6);
    for (let i = 0; i < 25; i++) {
      const x = -79 + (i * 41) % 154;
      const y = -4 - (i * 13) % Math.max(7, 48 - Math.abs(x) * .44);
      ellipse(ctx, x, y, 1.2 + (i % 4) * .35, .9, i % 2 ? '#885940' : '#eeb683');
    }
    ctx.restore();
  }

  // These openers retain the established palette and subject-only particle source;
  // the painted subject isolates a recognizable pictorial clue before glyph assembly.
  function brow(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    eye(ctx,t,false);
    const lift=6*Math.sin(t*2);
    ctx.save();ctx.translate(0,-lift);
    shape(ctx,'M177 61 Q231 24 284 31 Q341 36 407 72 Q350 51 306 52 Q239 47 184 73 Z', '#725c44',copper,1.4);
    for(let i=0;i<23;i++){const x=185+i*9.4;const y=42+Math.abs(x-279)*.20;
      shape(ctx,`M${x} ${y+16} q5 -6 8 -8`,null,'#ba9872',1.1);}
    ctx.restore();
  }

  function profileHead(ctx,x,y,scale,oldHair=false) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    shape(ctx,'M-13 17 L-13 30 L9 30 L10 15 Z',skin,ink);
    shape(ctx,'M-20 -10 Q-21 -31 1 -34 Q20 -34 22 -12 L21 -4 L28 4 L22 7 Q22 17 13 22 Q1 26 -8 20 L-17 13 Z',skin,ink);
    shape(ctx,'M-20 -6 Q-29 -20 -17 -34 Q-4 -46 13 -36 Q23 -32 24 -16 Q15 -18 7 -25 Q0 -14 -14 -8 L-16 5 Z',oldHair?'#d8d2ba':shadow,ink);
    shape(ctx,'M12 -8 L18 -8 M15 13 L21 13 M-12 -5 Q-17 -6 -14 4 Q-10 10 -7 4',null,ink,1.4);
    if(oldHair) {
      shape(ctx,'M18 9 Q26 23 13 38 Q8 25 6 19 M-18 -27 Q-7 -35 11 -30', '#d8d2ba',ink,1);
      shape(ctx,'M10 -17 L18 -14 M13 -4 L18 -2',null,'#88745b',1);
    }
    ctx.restore();
  }

  function body(ctx,t,showContext) {
    const breathe=1.8*Math.sin(t*2.7), touch=settle(t,1.25);
    if(showContext){backdrop(ctx,true);ellipse(ctx,301,250,48,4,'#0f191566');}
    ctx.save();ctx.translate(300,164);
    walkingLeg(ctx,.04,0,'#ad9576');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.10,0,'#d5c4a4');ctx.restore();
    shape(ctx,`M-18 -63 Q-4 -70 12 -58 Q30 -45 ${33+breathe} -15 Q${37+breathe} 4 26 15 Q0 21 -27 9 L-27 -35 Z`,bone,ink,1.6);
    shape(ctx,'M-24 -17 Q-1 -11 28 -18 L29 -10 Q4 -4 -25 -10 Z',copper,ink);
    shape(ctx,'M-16 -60 L9 -29 M-16 -9 L-19 10 M8 -7 L10 12',null,'#99886d',1.25);
    profileHead(ctx,-4,-89,.83);
    // Bent elbow and wrist physically meet the abdomen, not a detached mark.
    const hx=14+16*touch,hy=-23+9*touch;
    shape(ctx,`M-22 -50 Q-34 -40 -25 -23 L-6 -6 L${hx} ${hy+1} L${hx-4} ${hy-9} L-9 -22 L-11 -47 Z`, '#d4c5a6',ink);
    ellipse(ctx,hx,hy-4,7,5,skin);
    shape(ctx,`M${hx-2} ${hy-1} l5 -2`,null,'#97755e',1);
    if(showContext){ctx.strokeStyle='#f1bf85aa';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(26,-15,20+3*Math.sin(t*2),27,0,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
  }

  function footprint(ctx,x,y,ang,color='#bba383') {
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);
    shape(ctx,'M-12 30 Q-24 20 -17 5 Q-13 -7 -18 -20 Q-20 -38 -4 -44 Q14 -47 20 -31 Q23 -20 12 -4 Q4 10 8 21 Q14 37 -1 39 Q-9 39 -12 30 Z',color);
    for(let i=0;i<5;i++){const r=7-i*.85;ellipse(ctx,-13+i*7,-51+i*1.5,r,r*.95,color);}
    ctx.restore();
  }
  function step(ctx,t,showContext) {
    // Both footprints remain present in the subject-only phase, in staggered order.
    if(showContext){
      backdrop(ctx,true);person(ctx,t,false);
      const progress=settle(t,2.3);
      ctx.save();ctx.globalAlpha=.82;ctx.translate(520,228);ctx.scale(.62,.36);
      footprint(ctx,-80,-10,-.9,'#bfa985');
      ctx.globalAlpha=.32+.50*progress;footprint(ctx,-176,21,-.9,'#bfa985');ctx.restore();
    }else{
      footprint(ctx,265,101,-.14,bone);footprint(ctx,335,201,.14,copper);
    }
  }

  function kneelingFigure(ctx,t,withInfant=false) {
    const lower=settle(t,1.15), lift=3*Math.sin(t*2)* (withInfant?1:0);
    ctx.save();ctx.translate(285,204+10*lower);
    // Bent lower leg, foot, and knee remain legible under the overlapping robe.
    shape(ctx,'M-14 5 Q5 16 37 7 Q63 5 74 22 L72 32 L18 34 Q-10 30 -18 19 Z','#b9ab8c',ink);
    shape(ctx,'M-9 20 Q-20 21 -29 29 Q-33 35 -22 38 L15 37 L24 32 L13 24 Z','#8f795d',ink);
    shape(ctx,'M-15 -65 Q2 -72 21 -47 L35 -3 Q58 7 62 18 Q40 32 7 25 Q-12 23 -22 11 Q-11 -4 -24 -27 Z',bone,ink,1.7);
    shape(ctx,'M-17 -60 Q-8 -42 11 -24 M-18 0 Q11 12 26 10 M4 -5 Q15 9 17 17',null,'#a29376',1.2);
    shape(ctx,'M-20 -10 Q3 -1 28 -9 L31 -2 Q7 10 -17 -2 Z',copper,ink);
    profileHead(ctx,-11,-91,.86);
    ellipse(ctx,-31,-119,13,13,shadow);
    if(withInfant) {
      // The swaddle overlaps the mother's arms, with head and facial features visible.
      ctx.save();ctx.translate(27,-43+lift);ctx.rotate(-.18);
      shape(ctx,'M-2 -6 Q20 -15 39 2 Q53 17 39 27 Q15 38 0 24 Z','#d4b59b',ink,1.4);
      shape(ctx,'M3 0 L37 25 M0 12 L26 31',null,'#a18468',1.1);
      ellipse(ctx,-14,3,17,18,skin);
      shape(ctx,'M-30 0 Q-26 -17 -10 -15 Q1 -11 2 0 Q-7 -8 -12 -2 Q-24 -4 -30 0 Z',shadow,ink);
      shape(ctx,'M-9 3 L-5 3 M-6 11 L-2 11',null,ink,1);
      ctx.restore();
      shape(ctx,`M-12 -57 Q-24 -51 -14 -30 L16 -15 L43 ${-24+lift} L41 ${-32+lift} L17 -26 L1 -41 L-1 -53 Z`,'#d4c5a6',ink);
      ellipse(ctx,43,-28+lift,7,4.8,skin);
      shape(ctx,`M22 -48 L31 -37 L17 ${-35+lift} L10 ${-40+lift}`,null,skin,6);
    }else{
      const reach=6*lower;
      shape(ctx,`M-16 -58 Q-26 -53 -16 -29 L5 -18 L${24+reach} -17 L${28+reach} -24 L11 -29 L1 -47 L-1 -59 Z`,'#d4c5a6',ink,1.3);
      shape(ctx,`M19 -51 Q29 -44 31 -31 L19 -24 L${9+reach} -29 L16 -39 Z`,bone,ink);
      ellipse(ctx,27+reach,-21,7,4.8,skin);ellipse(ctx,12+reach,-28,7,4.2,skin);
      shape(ctx,`M${27+reach} -19 l5 -1`,null,'#967358',1);
    }
    ctx.restore();
  }
  function woman(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,312,250,71,5,'#0f191566');}
    kneelingFigure(ctx,t);
  }
  function child(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,249,48,4,'#0f191566');}
    const raise=.19+.32*settle(t,1.1)+.14*Math.sin(t*3);
    ctx.save();ctx.translate(300,162);
    shape(ctx,'M-31 26 Q-37 41 -25 69 L-37 78 Q-39 86 -23 87 L-9 82 L-5 55 L4 55 L9 81 L22 87 Q38 88 37 79 L25 69 Q37 39 31 26 Z','#d0ae90',ink);
    for(const sign of [-1,1]){
      ctx.save();ctx.translate(sign*30,-17);ctx.rotate(-sign*raise);
      shape(ctx,`M${sign*-4} -9 Q${sign*17} -12 ${sign*26} -3 L${sign*46} -17 Q${sign*54} -19 ${sign*55} -10 Q${sign*52} -2 ${sign*47} 0 L${sign*18} 14 L0 11 Z`,skin,ink);
      shape(ctx,`M${sign*38} -10 l${sign*6} 4`,null,'#a18062',1);ctx.restore();
    }
    shape(ctx,'M-14 -36 Q0 -28 14 -36 L29 -20 Q40 7 32 28 Q0 38 -33 28 Q-40 8 -28 -20 Z',bone,ink);
    shape(ctx,'M-14 -32 Q-1 -18 13 -32 M-7 -13 Q0 0 8 9 M-23 24 Q0 29 23 24',null,'#ac987a',1.4);
    ellipse(ctx,0,-67,37,42,skin);
    shape(ctx,'M-35 -62 Q-44 -96 -15 -107 Q0 -113 17 -105 Q39 -100 37 -76 Q29 -85 17 -87 L7 -94 Q-11 -82 -32 -78 Z',shadow,ink);
    ellipse(ctx,-14,-64,3,4,ink);ellipse(ctx,14,-64,3,4,ink);
    shape(ctx,'M-9 -48 Q0 -42 9 -48 M0 -62 L-2 -53 L3 -52',null,'#76543f',1.5);
    ctx.restore();
  }
  function mother(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,312,250,71,5,'#0f191566');}
    kneelingFigure(ctx,t,true);
  }

  function father(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    const tilt=.17-.34*settle(t,1.6);
    ctx.save();ctx.translate(300,151);ctx.rotate(tilt);
    shape(ctx,'M-13 -124 Q-1 -130 12 -123 L12 123 Q0 130 -13 123 Z','#87603b',copper,2);
    shape(ctx,'M-5 -118 Q3 -75 -3 -35 M5 50 L6 118',null,'#bc986b',1.5);
    // Knuckles overlap the shaft: fingers are curled around it, with thumb opposing.
    shape(ctx,'M-125 10 L-69 -21 Q-58 -29 -44 -19 L-24 -38 Q-13 -48 7 -44 L14 -21 L14 49 Q-20 56 -50 32 L-76 31 L-124 51 Z',skin,ink,1.8);
    for(let i=0;i<4;i++){
      let y=-38+i*22;
      shape(ctx,`M-32 ${y} Q-8 ${y-15} 22 ${y-6} Q36 ${y-1} 28 ${y+12} Q18 ${y+21} -3 ${y+13} L-26 ${y+10} Z`,bone,'#775b46',1.25);
      shape(ctx,`M11 ${y-5} Q17 ${y+2} 15 ${y+10}`,null,'#aa8d6d',1.2);
    }
    shape(ctx,'M-56 -17 Q-35 -41 -7 -15 L15 7 Q25 24 9 29 Q1 31 -9 21 L-23 9 Q-44 16 -57 4 Z',skin,'#775b46',1.8);
    shape(ctx,'M-8 -10 Q-4 2 5 12 M-45 8 Q-36 21 -19 27',null,'#aa8d6d',1.2);
    ctx.restore();
  }

  function friendHands(ctx,t) {
    const near=settle(Math.max(0,t-1.7),1.2);
    // The two same-oriented hands remain distinct and touch at their sides.
    ctx.save();ctx.translate(-77+41*near,13);ctx.scale(.84,.84);hand(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(110-41*near,13);ctx.scale(.84,.84);hand(ctx,t,false);ctx.restore();
  }
  function friend(ctx,t,showContext) {
    if(!showContext){friendHands(ctx,t);return;}
    backdrop(ctx,true);
    // First show two companions moving together and clasping hands. Then the
    // close-up singles out the two same-oriented hand forms of the old character.
    const outRaw=Math.max(0,Math.min(1,(t-1.85)/.55));
    const inRaw=Math.max(0,Math.min(1,(t-2.15)/.70));
    const contextAlpha=1-outRaw*outRaw*(3-2*outRaw);
    const focus=inRaw*inRaw*(3-2*inRaw);
    if(contextAlpha>0) {
      const meet=settle(t,1.4);
      const left=211+11*meet, right=389-11*meet;
      const reach=.24+.92*meet;
      ctx.save();ctx.globalAlpha=contextAlpha;
      ellipse(ctx,left,250,40,4,'#0f191566');ellipse(ctx,right,250,40,4,'#0f191566');
      frontFigure(ctx,left,168,.96,[.08,reach],bone);
      frontFigure(ctx,right,170,.94,[reach,.08],'#aeb997');
      // Distinct clothes and hair ties establish two people, not mirrored hands.
      shape(ctx,`M${right-12} 61 Q${right} 53 ${right+12} 61 L${right+10} 66 Q${right} 62 ${right-10} 67 Z`,'#be9d69',ink,1);
      if(meet>.76) {
        ctx.save();ctx.globalAlpha*=Math.min(1,(meet-.76)/.20);
        shape(ctx,'M293 123 Q299 120 305 124 L309 129 Q310 133 305 135 L298 133 L291 129 Q289 126 293 123 Z',skin,ink,1.1);
        shape(ctx,'M296 126 L303 129 M295 129 L301 132',null,'#987759',.9);ctx.restore();
      }
      ctx.restore();
    }
    if(focus>0){
      ctx.save();ctx.globalAlpha=focus;friendHands(ctx,t);ctx.restore();
    }
  }
  function rest(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,345,251,94,5,'#0f191566');}
    // Forked trunk and clustered leaf masses; shoulder visibly reaches the trunk.
    shape(ctx,'M319 251 Q330 216 331 153 L322 89 L338 76 L350 135 L377 104 L384 116 L354 156 Q354 214 368 249 L351 253 L340 246 Z','#81664c',copper,1.5);
    shape(ctx,'M341 236 Q339 190 343 163 M343 142 L332 104 M352 144 L376 115',null,'#bc9469',1.5);
    const sway=Math.sin(t*1.6)*3;
    for(const [x,y,rx,ry,c] of [[281,91,61,32,'#4d674e'],[319,60,59,37,'#627c58'],[368,56,63,40,'#536d50'],[405,91,51,35,'#6f865e'],[347,102,65,30,'#627c58']]) {
      ellipse(ctx,x+sway,y,rx,ry,c);
    }
    shape(ctx,'M288 99 Q311 80 334 88 M373 80 Q390 68 416 90 M307 66 Q321 49 345 57',null,'#a3af7a',1.4);
    const lean=.06+.18*settle(t,1.6);
    ctx.save();ctx.translate(307,178);ctx.rotate(lean);
    frontFigure(ctx,0,0,.84,.11,bone);ctx.restore();
  }

  function elderBrother(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,280,250,100,4,'#0f191566');}
    if(showContext)frontFigure(ctx,363,200,.62,.08,'#c3b99f');
    frontFigure(ctx,267,166,1,.17+.08*Math.sin(t*3),bone);
    ellipse(ctx,267,81,4.8,1.7+1.7*Math.sin(t*3.4)**2,ink);
  }
  function youngerBrother(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    ctx.save();ctx.translate(300,150);ctx.rotate(.10);
    shape(ctx,'M-18 -123 Q0 -130 18 -123 L18 123 Q0 128 -18 123 Z','#947047',copper,2);
    const amount=1+6*settle(t,1.45);
    for(let i=0;i<7;i++){
      const a=Math.max(0,Math.min(1,amount-i));if(!a)continue;
      ctx.save();ctx.globalAlpha=a;
      const y=-96+i*28;
      // Far arc is visible beyond the edges; front diagonal joins the next loop.
      shape(ctx,`M26 ${y+5} C43 ${y-11} -37 ${y-21} -26 ${y-7}`,null,'#90775b',6);
      shape(ctx,`M-26 ${y-7} Q-15 ${y+3} 26 ${y+5}`,null,'#e2c39a',9);
      shape(ctx,`M-18 ${y-4} Q2 ${y+4} 20 ${y+4}`,null,bone,2);
      ctx.restore();
    }
    ctx.restore();
  }
  function old(ctx,t,showContext) {
    const bob=1.4*Math.sin(t*2.8);
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,68,4,'#0f191566');}
    ctx.save();ctx.translate(291,166+bob);
    walkingLeg(ctx,-.13,.15,'#a99578');ctx.save();ctx.translate(-9,0);walkingLeg(ctx,.12,.08,'#c9b89b');ctx.restore();
    shape(ctx,'M-20 -55 Q-27 -77 -4 -76 Q14 -73 25 -49 Q38 -16 23 10 L-25 8 Q-25 -15 -20 -39 Z','#c6b498',ink,1.8);
    shape(ctx,'M-17 -62 Q-5 -46 16 -36 M-20 -10 Q4 -3 25 -8 M-7 1 L-8 8',null,'#928169',1.4);
    profileHead(ctx,20,-87,.78,true);
    // Staff base remains planted at the floor throughout the body sway.
    shape(ctx,`M60 ${84-bob} L64 -28 Q64 -43 54 -44 Q45 -45 44 -36`,null,'#9c744c',8);
    shape(ctx,'M-7 -53 Q-19 -43 -8 -28 L36 -23 L56 -30 L53 -39 L31 -35 L5 -45 L4 -53 Z',bone,ink,1.5);
    ellipse(ctx,55,-35,8,6.4,skin);shape(ctx,'M53 -31 L60 -33 M52 -35 L61 -36',null,'#8b6d53',1);
    ctx.restore();
  }
  function seeing(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,312,250,70,5,'#0f191566');}
    kneelingFigure(ctx,t);
    // A modest, prominent eye inset uses a single callout line rather than becoming
    // an extra head. In full context a bird-like target gives the gaze a direction.
    ctx.save();ctx.translate(0,-2);
    if(showContext)ellipse(ctx,392,85,53,37,'#334538');
    shape(ctx,'M351 86 Q390 49 435 86 Q394 118 351 86 Z',bone,copper,1.8);
    ellipse(ctx,400,85,17,17,'#b48a5e');ellipse(ctx,402,85,8.5,9,ink);ellipse(ctx,398,81,3,3,bone);
    if(showContext)shape(ctx,'M350 103 L303 115',null,'#d5b28a',1.6);ctx.restore();
    if(showContext){
      shape(ctx,'M470 129 Q495 123 530 128',null,'#a58c66',4);
      shape(ctx,'M489 120 Q470 105 474 100 L493 109 Q499 95 514 104 Q519 108 518 118 Q511 128 498 125 Z','#b1a583',copper,1.3);
      ellipse(ctx,514,104,9,9,'#c6b18a');
      shape(ctx,'M522 103 L533 107 L522 110 Z',copper,ink,1);ellipse(ctx,516,102,1.8,1.8,ink);
      shape(ctx,'M496 113 Q504 105 511 115 Q503 119 497 122 M503 124 L501 129 M509 124 L508 129',null,'#6d624b',1.4);
    }
  }
  function speech(ctx,t,showContext) {
    mouth(ctx,t,showContext);
    for(let i=0;i<3;i++) {
      const x=418+i*25+8*Math.sin(t*4+i);
      shape(ctx,`M${x} ${124-i*16} Q${x+12} 150 ${x} ${176+i*16}`,null,copper,3.2);
    }
  }

  function transferBook(ctx,x,y,tilt) {
    ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
    const pages=ctx.createLinearGradient(-54,-28,53,28);pages.addColorStop(0,'#d5bc86');pages.addColorStop(.5,'#efdbab');pages.addColorStop(1,'#b58a59');
    shape(ctx,'M-53 -28 L48 -28 L56 -21 L56 29 L-47 32 L-54 23 Z',pages,'#715a3f',1.6);
    for(let i=0;i<8;i++)shape(ctx,`M${-43+i*12} -26 l2 55`,null,'#9a744f',1.1);
    shape(ctx,'M-54 -12 Q0 -10 55 -12 M-54 13 Q0 15 55 12',null,'#7d684d',3);
    shape(ctx,'M-38 -18 l0 -4 M-15 -20 l0 4 M9 -18 l1 -5 M33 -20 l0 4',null,'#7e6345',1.2);
    ctx.restore();
  }
  function lowerTransferHand(ctx,x,y,closed=true) {
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-132 24 L-79 -1 L-59 19 L-66 35 L-128 55 Z','#c8b18a',ink,1.6);
    shape(ctx,'M-74 4 L-64 -3 L-52 17 L-62 29 Z',copper,ink,1.1);
    shape(ctx,'M-62 0 Q-54 -6 -40 -4 L-8 -9 Q4 -10 10 0 Q12 12 2 18 L-32 24 Q-46 25 -59 14 Z',skin,'#775b46',1.5);
    // Two front fingertips support the lower edge, the other fingers stay behind the document.
    if(closed){shape(ctx,'M-2 -2 Q10 -8 13 0 Q14 6 7 8 L-3 10 M-12 7 Q1 3 6 10 Q7 15 -4 17',null,'#98745d',1.3);}
    else{shape(ctx,'M-31 -4 Q-9 -13 12 -8 Q19 -4 12 0 L-8 3 Q15 1 17 6 Q19 10 12 12 L-3 14 Q8 14 9 19 Q5 23 -9 24 L-31 23 Z',skin,'#98745d',1.1);}
    shape(ctx,'M-56 4 Q-39 0 -30 9 M-39 17 L-28 20',null,'#98745d',1.1);
    ctx.restore();
  }
  function upperTransferHand(ctx,x,y,closed=true) {
    ctx.save();ctx.translate(x,y);ctx.scale(-1,-1);
    shape(ctx,'M-132 24 L-79 -1 L-59 19 L-66 35 L-128 55 Z','#99a787',ink,1.6);
    shape(ctx,'M-74 4 L-64 -3 L-52 17 L-62 29 Z','#c1a579',ink,1.1);
    shape(ctx,'M-62 0 Q-54 -6 -40 -4 L-8 -9 Q4 -10 10 0 Q12 12 2 18 L-32 24 Q-46 25 -59 14 Z','#d2a481','#775b46',1.5);
    if(closed){shape(ctx,'M-2 -2 Q10 -8 13 0 Q14 6 7 8 L-3 10 M-12 7 Q1 3 6 10 Q7 15 -4 17',null,'#98745d',1.3);}
    else{shape(ctx,'M-31 -4 Q-9 -13 12 -8 Q19 -4 12 0 L-8 3 Q15 1 17 6 Q19 10 12 12 L-3 14 Q8 14 9 19 Q5 23 -9 24 L-31 23 Z',skin,'#98745d',1.1);}
    shape(ctx,'M-56 4 Q-39 0 -30 9 M-39 17 L-28 20',null,'#98745d',1.1);
    ctx.restore();
  }
  function receive(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    const q=Math.max(0,Math.min(1,(t-.3)/2.1));
    const pass=q*q*(3-2*q), release=settle(Math.max(0,t-1.55),1.1);
    const x=242+106*pass,y=155-10*Math.sin(Math.PI*pass);
    const lowerX=x-32-59*release,upperX=x+33+108*(1-settle(Math.max(0,t-.30),1.22));
    lowerTransferHand(ctx,lowerX,y+28,release<.55);
    upperTransferHand(ctx,upperX,y-26,t>1.20);
    transferBook(ctx,x,y,.07-.12*pass);
    // Front contact points are separate from the palm contours so ownership of
    // a single carried object reads during the hand-over, not as a handshake.
    if(release<.66){ctx.save();ctx.globalAlpha=Math.min(1,(.66-release)*8);shape(ctx,`M${lowerX-1} ${y+28} q12 -14 23 -13 q8 2 4 8 l-16 10 Z`,skin,'#775b46',1.1);ctx.restore();}
    if(t>1.10){ctx.save();ctx.globalAlpha=Math.min(1,(t-1.10)*6);shape(ctx,`M${upperX+2} ${y-27} q-19 4 -23 13 q1 7 9 4 l19 -9 Z`,'#d2a481','#775b46',1.1);ctx.restore();}
  }

  function sideBySide(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);shape(ctx,'M112 202 Q288 198 507 205 M106 217 Q287 214 521 221 M124 251 Q290 246 520 252 M122 270 Q292 265 535 272',null,'#a58d6255',1.2);}
    // The same right-facing orientation and two distinct parallel paths remain
    // present without decorative context, matching the two person shapes.
    ctx.save();ctx.translate(510,18);ctx.scale(-.72,.72);person(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(590,63);ctx.scale(-.72,.72);person(ctx,t+.12,false);ctx.restore();
  }

  function tiptoe(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,251,52,4,'#101c1680');shape(ctx,'M415 218 L456 181 L477 202 L510 164 L551 217',null,'#83947360',1.8);}
    const rise=settle(t,1.55), lift=14*rise, sway=1.5*Math.sin(t*2);
    // The toes are the fixed pivot, while heels rise. The lower-leg contour
    // follows each lifted ankle instead of sliding through the floor.
    for(const [dx,dy,color] of [[-12,-2,'#a99675'],[4,0,'#d7c3a1']]){
      const toeX=306+dx,toeY=250+dy,theta=.05+.48*rise;
      const ax=toeX-31*Math.cos(theta), ay=toeY-31*Math.sin(theta);
      shape(ctx,`M${284+dx} ${165-lift} l22 -2 Q${ax+13} ${ay-22} ${ax+8} ${ay-7} L${ax-8} ${ay-7} Q${ax-12} ${ay-29} ${284+dx} ${165-lift} Z`,color,ink,1.5);
      ctx.save();ctx.translate(toeX,toeY);ctx.rotate(theta);
      shape(ctx,'M-8 -4 Q-20 -9 -29 -15 Q-39 -16 -39 -6 L-41 1 Q-36 7 -13 6 L3 4 Q8 0 2 -3 Z','#655849',ink);
      shape(ctx,'M-38 1 L1 3',null,'#d7c39f',1.1);ctx.restore();
    }
    ctx.save();ctx.translate(287+sway,165-lift);
    shape(ctx,'M-19 -60 Q-8 -72 14 -61 L22 7 Q1 16 -25 7 L-29 -35 Z',bone,ink,1.6);
    shape(ctx,'M-25 -20 Q0 -12 19 -21 L20 -13 Q1 -5 -24 -12 Z',copper,ink);
    shape(ctx,'M-15 -57 L13 -28 M-15 -9 L-17 4 M7 -8 L10 8',null,'#9c8868',1.3);
    profileHead(ctx,-3,-89,.83);
    // One arm bends toward the brow to look into the distance.
    const handY=-48-34*rise;
    shape(ctx,`M5 -56 Q17 -58 24 -47 L34 ${handY+14} L48 ${handY+2} L42 ${handY-7} L26 ${handY+1} L15 -42 Z`,'#c7b897',ink,1.5);
    ellipse(ctx,47,handY-1,7,5,skin);
    ctx.restore();
  }

  function commandSubject(ctx,t) {
    ctx.save();ctx.translate(163,-34);ctx.scale(.46,.46);mouth(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(30,0);kneelingFigure(ctx,t);ctx.restore();
  }
  function command(ctx,t,showContext) {
    if(!showContext){commandSubject(ctx,t);return;}
    backdrop(ctx,true);
    const rise=settle(t,1.2), talk=.6+.35*Math.sin(t*5);
    const out=Math.max(0,Math.min(1,(t-1.95)/.55)),inValue=Math.max(0,Math.min(1,(t-2.26)/.65));
    const contextAlpha=1-out*out*(3-2*out),focus=inValue*inValue*(3-2*inValue);
    if(contextAlpha>0) {
      ctx.save();ctx.globalAlpha=contextAlpha;ellipse(ctx,169,249,56,4,'#0f191577');ellipse(ctx,419,250,72,4,'#0f191577');
      // Same figure anatomy as the original person scene, with a distinct
      // official garment, open speaking mouth and a raised arm.
      ctx.save();ctx.translate(174,164);
      walkingLeg(ctx,.08,0,'#a49271');ctx.save();ctx.translate(-13,1);walkingLeg(ctx,-.10,0,'#c6b597');ctx.restore();
      shape(ctx,'M-20 -62 Q-4 -69 15 -59 L25 11 Q0 21 -27 11 L-28 -35 Z','#b8b99a',ink,1.5);
      shape(ctx,'M-27 -24 Q1 -17 20 -24 L23 -16 Q0 -9 -26 -16 Z',copper,ink,1.3);
      shape(ctx,'M-16 -57 Q-4 -37 20 -18 M-20 -11 L-18 8 M5 -10 L9 13',null,'#8e9277',1.4);
      profileHead(ctx,-4,-92,.9);
      const dx=25+17*rise;
      shape(ctx,`M-12 -50 Q-23 -44 -12 -26 L14 -20 L${dx} -37 L${dx-5} -46 L10 -34 L0 -50 Z`,bone,ink,1.3);
      ellipse(ctx,dx,-41,7,5,skin);
      ellipse(ctx,14,-81,2.8,1.3+talk*1.7,ink);
      ctx.restore();
      ctx.save();ctx.translate(711,0);ctx.scale(-1,1);kneelingFigure(ctx,t);ctx.restore();
      // Sound arcs emanate from the speaker's real mouth and terminate before the listener.
      ctx.save();ctx.globalAlpha=.56+.34*talk;
      for(let i=0;i<3;i++){let x=217+i*17;shape(ctx,`M${x} ${79-i*7} Q${x+11} 94 ${x} ${110+i*7}`,null,copper,1.8);}
      ctx.restore();ctx.restore();
    }
    if(focus>0){ctx.save();ctx.globalAlpha=focus;commandSubject(ctx,t);ctx.restore();}
  }

  function protect(ctx,t,showContext) {
    const phase=t*3.5, bob=2*Math.sin(phase), step=.16*Math.sin(phase);
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,94,5,'#0f191566');}
    ctx.save();ctx.translate(312,164-bob);
    walkingLeg(ctx,step,.06,'#a89476');ctx.save();ctx.translate(-11,0);walkingLeg(ctx,-step,.12,'#d2bda1');ctx.restore();
    // Child appears behind the adult's shoulder, in a cloth carrier.
    shape(ctx,'M-76 -53 Q-73 -72 -54 -72 Q-35 -65 -25 -46 L-33 -15 Q-49 1 -68 -12 L-76 -31 Z','#b6bfa0',ink,1.7);
    shape(ctx,'M-75 -32 Q-58 -11 -35 -18 M-66 -57 L-50 -32 M-54 -18 L-47 -6',null,'#79856c',1.5);
    profileHead(ctx,-61,-78,.60);
    // Adult body naturally occludes the child carrier's front edge.
    shape(ctx,'M-20 -63 Q-8 -72 12 -61 Q21 -44 27 9 Q0 18 -27 9 L-29 -34 Z',bone,ink,1.6);
    shape(ctx,'M-27 -23 Q0 -18 23 -25 L24 -15 Q0 -7 -27 -15 Z',copper,ink,1.4);
    shape(ctx,'M-16 -59 Q-5 -43 13 -26 M-14 -7 L-17 9 M9 -9 L11 13',null,'#9c8a6c',1.3);
    // Carrier ties visibly follow the shoulder and chest, not a detached infant.
    shape(ctx,'M-39 -49 Q-13 -64 14 -48 L24 -31 L18 -23 L6 -38 Q-16 -56 -39 -42 Z','#879773',ink,1.2);
    shape(ctx,'M-53 -19 L-27 -16 L-13 -40',null,'#9cab82',7);
    profileHead(ctx,-4,-91,.85);
    const up=2.5*Math.sin(t*3.2);
    // Caregiver's arm reaches behind and supports the carrier from below.
    shape(ctx,`M-13 -52 Q-26 -58 -28 -43 L-32 -22 L-52 ${-10+up} L-59 ${-15+up} L-53 ${-23+up} L-41 -27 L-40 -46 Z`,'#c6b99b',ink,1.4);
    ellipse(ctx,-56,-18+up,8,5,skin);
    shape(ctx,`M-58 ${-16+up} l7 -2`,null,'#97755e',1);
    ctx.restore();
  }

  function reverse(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M81 267 L123 252 L141 257 L180 246 L216 269',null,'#97a17b57',2);}
    const rock=ctx.createLinearGradient(110,55,310,255);rock.addColorStop(0,'#9d967d');rock.addColorStop(.6,'#756d58');rock.addColorStop(1,'#514f43');
    // A physical cliff/ledge, not a drawn historical glyph.
    shape(ctx,'M119 256 L108 135 L151 89 L161 43 L233 33 L286 57 L310 90 L292 112 L328 123 L311 147 L283 150 L274 196 L239 216 L232 255 Z',rock,'#c7b899',1.8);
    shape(ctx,'M161 43 L186 81 L151 89 M186 81 L232 68 L286 57 M232 68 L253 101 L292 112 M151 89 L184 135 L145 167 L169 212 L119 256 M184 135 L231 119 L253 101 M231 119 L252 162 L283 150 M231 119 L207 183 L239 216 M169 212 L207 183',null,'#575748',1.7);
    shape(ctx,'M233 34 L286 57 L310 90 L292 112 L328 123',null,'#e7d9b3',2.2);
    const grip=settle(t,1.25), dx=53*(1-grip),dy=40*(1-grip);
    ctx.save();ctx.translate(306+dx,133+dy);
    // Sleeve and hand come diagonally up from below. Fingers bend over the
    // protruding edge as the wrist reaches it.
    shape(ctx,'M28 36 L109 82 L130 62 L56 10 L42 10 Z','#b8aa8b',ink,1.5);
    shape(ctx,'M33 34 L46 8 L58 14 L45 39 Z',copper,ink);
    shape(ctx,'M43 9 Q34 0 20 -1 L5 -7 Q-10 -15 -18 -8 Q-25 -3 -19 4 L-4 12 Q-16 18 -13 27 Q-11 34 2 31 L28 27 Z',skin,'#775b46',1.6);
    if(grip>.72){
      // Fingers curl down over the edge, forming actual contact at the ledge.
      for(let i=0;i<3;i++)shape(ctx,`M${-19+i*9} -7 q-2 -12 4 -16 q6 -3 8 4 l-1 10 Z`, '#d7af8b','#775b46',1.1);
    }else{
      shape(ctx,'M-14 -9 L-28 -16 Q-34 -14 -31 -8 L-20 2 M-8 -9 L-18 -21 Q-24 -22 -25 -17 L-16 -5',skin,'#775b46',1.1);
    }
    shape(ctx,'M4 12 Q13 8 23 20 M-6 18 Q1 27 12 24',null,'#a78269',1.1);
    ctx.restore();
  }

  function copperPiece(ctx,x,y,angle=0) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    const metal=ctx.createLinearGradient(-24,-13,27,15);metal.addColorStop(0,'#aa8e5b');metal.addColorStop(.45,'#e2c89b');metal.addColorStop(1,'#9a754b');
    shape(ctx,'M-29 -13 L17 -16 L30 -6 L20 10 L-24 12 L-32 1 Z',metal,'#6d563a',1.5);
    shape(ctx,'M-32 1 L-24 12 L20 10 L30 -6 L26 4 L20 17 L-24 19 L-32 10 Z','#917247','#6d563a',1.1);
    shape(ctx,'M-22 -6 L16 -10 M-17 1 L11 -4 M-20 15 L15 13',null,'#f1d4a074',1.4);
    ctx.restore();
  }
  function take(ctx,t,showContext) {
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M135 216 L458 216 L483 238 L458 250 L135 250 L112 238 Z','#7b6246',copper,1.4);
      ellipse(ctx,296,192,139,33,'#9a7f54');
      ellipse(ctx,296,189,127,25,'#494b36');
      copperPiece(ctx,216,184,-.18);copperPiece(ctx,276,191,.15);copperPiece(ctx,371,185,-.1);
    }
    const approach=settle(t,1.15),lift=settle(Math.max(0,t-1.17),1.55);
    const itemX=320+82*lift,itemY=181-90*lift;
    const hx=320+72*(1-approach)+82*lift,hy=164-60*(1-approach)-90*lift;
    // Arm and palm approach from above/right. Only this single piece moves;
    // the fingers are painted in front of its edge at the instant of contact.
    ctx.save();ctx.translate(hx,hy);
    shape(ctx,'M42 -32 L131 -57 L146 -34 L56 -9 L46 7 Z','#a5ad87',ink,1.5);
    shape(ctx,'M42 -32 L55 -35 L62 -10 L48 -6 Z',copper,ink);
    shape(ctx,'M45 -31 Q25 -32 11 -30 L-5 -29 Q-15 -34 -21 -28 Q-26 -20 -13 -16 L3 -12 L23 4 Q39 14 50 -10 Z',skin,'#765842',1.5);
    shape(ctx,'M-6 -17 L11 -13 M18 -24 Q28 -17 36 -17 M30 -4 L41 -12',null,'#a88163',1.2);
    ctx.restore();
    if(showContext || lift>.05)copperPiece(ctx,itemX,itemY,.08-.15*lift);
    if(!showContext && lift<=.05)copperPiece(ctx,itemX,itemY,.08);
    ctx.save();ctx.translate(hx,hy);
    if(approach>.72){
      shape(ctx,'M7 -17 Q-7 -8 -4 2 Q-2 15 6 16 Q13 15 13 6 L10 -3 L19 -6 Q28 -3 29 4 Q34 16 41 9 L39 -8 L28 -19 Z',skin,'#765842',1.4);
      shape(ctx,'M4 9 Q8 11 11 8 M35 5 L39 4',null,'#a88163',1.1);
    }else{
      shape(ctx,'M9 -20 L-13 -13 Q-21 -10 -17 -3 Q-13 1 -5 -6 L15 -9 M19 -16 L-2 -5 Q-9 1 -3 5 Q2 7 12 -1 L29 -5',skin,'#765842',1.3);
    }
    ctx.restore();
  }

  function poseLimb(ctx,a,b,c,width,color) {
    const p=`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;
    shape(ctx,p,null,ink,width+2.3);shape(ctx,p,null,color,width);
  }
  function prostrateDog(ctx,t) {
    const lower=settle(t,1.45), y=202+16*lower, breath=1.5*Math.sin(t*2.8);
    // Tail, far paws and body overlap rather than float independently.
    shape(ctx,`M477 ${y-6} Q502 ${y-19} 514 ${y-5} Q518 ${y+5} 508 ${y+8}`,null,'#a68b66',8);
    shape(ctx,`M402 ${y+8} Q390 237 370 241 L394 245 L430 240 L452 244 L482 244 Q491 240 478 234 Z`,'#907b59',ink,1.5);
    shape(ctx,`M397 ${y-5} Q420 ${y-28-breath} 452 ${y-19} Q481 ${y-17} 486 ${y+1} Q493 ${y+19} 469 239 L414 240 Q392 233 388 ${y+8} Z`,'#b89b73',ink,1.6);
    shape(ctx,`M463 ${y-11} Q446 ${y-1} 457 226 L476 237 Q460 245 446 236 L439 222`, '#c7ad83','#6c5c45',1.2);
    shape(ctx,`M405 ${y+5} Q387 217 386 234 L365 240 Q359 246 383 246 L409 238 L422 218 Z`,'#cbb38e',ink,1.3);
    const hy=y+2;
    shape(ctx,`M398 ${hy-15} Q386 ${hy-28} 374 ${hy-18} L361 ${hy-3} L341 ${hy+2} L344 ${hy+12} Q366 ${hy+19} 389 ${hy+13} Z`,'#cbad86',ink,1.5);
    shape(ctx,`M381 ${hy-18} L392 ${hy-34} Q405 ${hy-19} 399 ${hy-4} Z`,'#9b795a',ink,1.3);
    ellipse(ctx,345,hy+4,6,4,ink);ellipse(ctx,370,hy-5,3,3.3,ink);
    shape(ctx,`M349 ${hy+11} Q361 ${hy+14} 369 ${hy+10} M384 ${hy+8} L392 ${hy+9}`,null,'#80664b',1.1);
  }
  function prostrate(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,206,251,118,5,'#0f191566');ellipse(ctx,429,250,91,4,'#0f191566');}
    const b=settle(t,1.55),hx=180-48*b,hy=116+85*b, sx=207-41*b,sy=145+76*b, px=233+31*b,py=190+33*b;
    // Interpolate landmarks of an actually connected torso, knees and arms.
    poseLimb(ctx,[px+4,py],[px+17,235],[294,243],19,'#ad9878');
    poseLimb(ctx,[px-5,py+4],[247+7*b,238],[281,244],21,'#d0be9c');
    shape(ctx,'M276 241 Q291 236 299 242 L302 248 L277 250 Z','#71604b',ink);
    shape(ctx,`M${hx+4} ${hy+12} L${sx-8} ${sy-11} L${sx-11} ${sy+2} L${hx+2} ${hy+23} Z`,skin,ink,1.4);
    shape(ctx,`M${sx-10} ${sy-17} Q${sx+11} ${sy-23} ${px+21} ${py-11} L${px+19} ${py+13} Q${sx+2} ${sy+20} ${sx-19} ${sy+8} Z`,bone,ink,1.8);
    shape(ctx,`M${px-6} ${py-15} L${px-14} ${py+13} L${px-6} ${py+16} L${px+1} ${py-12} Z`,copper,ink,1);
    shape(ctx,`M${sx-7} ${sy-12} Q${sx+17} ${sy-6} ${px-14} ${py-5}`,null,'#a08b69',1.2);
    poseLimb(ctx,[sx-3,sy+3],[sx-8,231],[110-7*b,242],15,'#c3b496');
    ellipse(ctx,104-7*b,243,12,5,skin);
    shape(ctx,`M${99-7*b} 241 l-8 1 M${99-7*b} 244 l-7 1`,null,'#92735a',1);
    poseLimb(ctx,[sx-4,sy+7],[sx-27,235],[130-9*b,246],16,bone);
    ellipse(ctx,126-9*b,246,13,5,skin);
    shape(ctx,`M${122-9*b} 244 l-8 1 M${122-9*b} 247 l-7 1`,null,'#92735a',1);
    ctx.save();ctx.translate(hx,hy);ctx.scale(-1,1);ctx.rotate(-.14*b);profileHead(ctx,0,0,.73);ctx.restore();
    prostrateDog(ctx,t);
  }

  function crossedLeg(ctx,hip,knee,foot,color,shade) {
    const [hx,hy]=hip,[kx,ky]=knee,[fx,fy]=foot;
    shape(ctx,`M${hx-10} ${hy} Q${kx-9} ${ky-7} ${kx-8} ${ky+9} L${fx-8} ${fy-9} L${fx+8} ${fy-10} Q${kx+9} ${ky+8} ${kx+12} ${ky} L${hx+13} ${hy} Z`,color,ink,1.6);
    shape(ctx,`M${fx-8} ${fy-12} Q${fx-1} ${fy-14} ${fx+8} ${fy-11} L${fx+20} ${fy-4} Q${fx+22} ${fy+2} ${fx+12} ${fy+3} L${fx-10} ${fy+1} Z`,shade,ink,1.2);
    shape(ctx,`M${hx-5} ${hy+7} Q${kx} ${ky} ${fx-3} ${fy-15}`,null,'#aa926e',1.15);
  }
  function crossLegs(ctx,t,showContext) {
    const f=settle(t,1.75), sway=1.4*Math.sin(t*2);
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,250,65,5,'#0d1a144d');}
    const hipY=164;
    const l=260+70*f,r=331-57*f;
    crossedLeg(ctx,[285,hipY],[278+40*f,211],[l,247],'#aa9578','#71644e');
    crossedLeg(ctx,[315,hipY],[322-45*f,210],[r,247],'#d3c1a1','#8a765a');
    ctx.save();ctx.beginPath();ctx.rect(0,0,600,180);ctx.clip();frontFigure(ctx,300+sway,166,1,.4+.72*f,bone);ctx.restore();
  }
  function flank(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,143,4,'#101c1680');}
    const meet=settle(t,1.4), sway=Math.sin(t*2)*1.1;
    const left=192+12*meet,right=408-12*meet;
    // The left and right companions approach and support the central figure.
    // Each inner hand has its own continuous shoulder-to-hand contour.
    frontFigure(ctx,left,183,.80,[.10,.35+1.08*meet],'#aeb997');
    frontFigure(ctx,right,183,.80,[.35+1.08*meet,.10],'#d0b59a');
    frontFigure(ctx,300+sway,166,1.03,[.11,.11],bone);
    if(meet>.76){
      // The central robe occludes the inner arms; repaint only their grasp points.
      const a=Math.min(1,(meet-.76)*4.2);
      ctx.save();ctx.globalAlpha=a;
      shape(ctx,'M258 131 Q266 125 271 128 L277 137 Q273 142 268 140 L258 138 Z',skin,ink,1.15);
      shape(ctx,'M342 131 Q334 125 329 128 L323 137 Q327 142 332 140 L342 138 Z',skin,ink,1.15);
      shape(ctx,'M264 132 L270 136 M336 132 L330 136',null,'#99755c',1);
      ctx.restore();
    }
  }
  function sprintFootprint(ctx,x,y,opacity) {
    ctx.save();ctx.globalAlpha*=opacity;
    // A horizontal impression has a distinct heel, sole, ball and five toes.
    ctx.translate(x,y);
    const print='#c6ad87';
    ellipse(ctx,-11,0,5.2,3.6,print);
    shape(ctx,'M-9 -3 Q-2 -2 2 -4 Q8 -7 11 -3 Q13 1 8 4 Q3 6 -1 2 Q-6 1 -9 3 Z',print);
    for(let i=0;i<5;i++)ellipse(ctx,11+(i===0?4:3-i*.4),-4+i*2,1.85-i*.13,1.35-i*.09,print);
    ctx.restore();
  }
  function sprintLeg(ctx,hipX,hipY,bodyX,t,offset,color,far) {
    const cycle=.8, pace=74, stride=pace*cycle, stance=.58;
    const phase=((t/cycle+offset)%1+1)%1;
    let relativeX, rise=0;
    if(phase<stance){
      // Foot location is fixed in world space during contact:
      // d(bodyX)/dt equals stride/cycle while d(relativeX)/dt is its negative.
      relativeX=stride*(.31-phase);
    }else{
      const swing=(phase-stance)/(1-stance);
      relativeX=stride*(.31-stance)+stride*stance*(swing*swing*(3-2*swing));
      rise=29*Math.sin(Math.PI*swing);
    }
    const floor=251+(far?-2:0), toeX=bodyX+relativeX+11, soleY=floor-rise;
    const ax=toeX-15,ay=soleY-11;
    const dx=ax-hipX,dy=ay-hipY,dist=Math.max(1,Math.hypot(dx,dy));
    const bend=Math.sqrt(Math.max(0,42*42-Math.min(84,dist)**2*.25));
    const kx=(hipX+ax)*.5+dy/dist*bend,ky=(hipY+ay)*.5-dx/dist*bend;
    // Real knee/ankle linkage, with distinct thigh and calf garments.
    shape(ctx,`M${hipX-9} ${hipY-3} Q${kx-10} ${ky-9} ${kx-9} ${ky+9} L${kx+9} ${ky+12} Q${kx+15} ${ky+2} ${hipX+10} ${hipY-2} Z`,color,ink,1.5);
    shape(ctx,`M${kx-9} ${ky+6} Q${ax-8} ${ay-15} ${ax-8} ${ay+2} L${ax+7} ${ay+3} Q${ax+13} ${ay-17} ${kx+9} ${ky+8} Z`,far?'#a79270':'#d9c7a6',ink,1.4);
    shape(ctx,`M${kx-4} ${ky+9} L${ax-3} ${ay-4}`,null,'#9b8766',1.1);
    // The complete sole lies horizontally on the contact plane.
    shape(ctx,`M${ax-8} ${ay-7} Q${ax+1} ${ay-11} ${ax+8} ${ay-2} L${toeX+4} ${soleY-6} Q${toeX+8} ${soleY-2} ${toeX+3} ${soleY} L${ax-10} ${soleY} Z`,'#655849',ink,1.3);
    shape(ctx,`M${ax-8} ${soleY-2} L${toeX+3} ${soleY-2}`,null,'#c8ae84',1);
  }
  function sprint(ctx,t,showContext) {
    const cycle=.8,pace=74,stride=pace*cycle,phase=t/cycle*Math.PI*2;
    const x=166+pace*t,bob=2+3*Math.sin(phase*2)**2,hipY=170-bob;
    if(showContext){backdrop(ctx,true);ellipse(ctx,x,251,50,5,'#101c1680');}
    // Landing times determine absolute imprint locations; the older footprints
    // never move with the runner. Keep the latest three completed footfalls.
    let tracks=[];
    for(let k=0;k<12;k++)for(const offset of [0,.5]){
      const land=(k-offset)*cycle;
      if(land<=t-.18 && land>=-.8){
        const toe=166+pace*land+stride*.31+11;
        if(toe<x-13&&toe>37)tracks.push({toe,land,offset});
      }
    }
    tracks.sort((a,b)=>a.land-b.land);
    for(const p of tracks.slice(-3))sprintFootprint(ctx,p.toe-12,251+(p.offset?6:-5),.64);
    sprintLeg(ctx,x-7,hipY,x,t,.5,'#a99270',true);
    sprintLeg(ctx,x+1,hipY,x,t,0,'#d5c4a4',false);
    ctx.save();ctx.translate(x,hipY);ctx.rotate(.18);
    walkingArm(ctx,.85*Math.sin(phase),'#9d886b',-12);
    shape(ctx,'M-9 -68 L7 -67 L11 -56 L-15 -55 Z',skin,ink);
    shape(ctx,'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z',bone,ink);
    shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1);
    shape(ctx,'M7 -56 Q0 -44 9 -24 M-13 -15 Q-14 1 -18 6 M10 -14 Q14 -3 15 11',null,'#99886d',1.3);
    ctx.save();ctx.translate(7,-51);ctx.rotate(-.9*Math.sin(phase));
    shape(ctx,'M-8 -8 Q0 -14 9 -8 L12 23 L35 9 L41 17 L19 34 Q8 39 0 30 L-7 15 Z',bone,ink,1.4);
    ellipse(ctx,39,14,7,6,skin);shape(ctx,'M35 13 L41 16',null,'#96745d',1);ctx.restore();
    profileHead(ctx,-3,-92,.82);
    ctx.restore();
  }

  function extend(ctx,t,showContext) {
    if(showContext){
      backdrop(ctx);shape(ctx,'M30 200 Q117 108 190 140 Q270 62 349 125 Q434 40 554 122 L600 190 L600 300 L0 300 Z','#485c49');
      shape(ctx,'M59 209 Q138 119 190 147 Q263 88 338 143 Q411 78 528 142',null,'#7c8e6b60',1.8);
    }
    // Curving, continuous road in the hills narrows towards the far end.
    const road=ctx.createLinearGradient(0,280,450,115);road.addColorStop(0,'#ad9873');road.addColorStop(1,'#847557');
    shape(ctx,'M95 286 Q81 243 166 221 Q270 195 235 170 Q212 150 278 139 Q344 128 402 96 L427 100 Q364 150 292 156 Q264 163 298 187 Q353 226 245 242 Q180 252 203 286 Q150 299 95 286 Z',road,'#c8b38a',1.5);
    shape(ctx,'M141 286 Q138 251 202 237 Q309 215 269 179 Q245 157 283 148 Q354 137 414 98',null,'#eed5a76c',1.1);
    const r=Math.min(1,t/3.35),q=settle(t,3.35);
    let x,y,sc;
    if(q<.45){const u=q/.45;x=146+98*u;y=276-45*u;sc=.68-.12*u;}
    else if(q<.76){const u=(q-.45)/.31;x=244+20*Math.sin(Math.PI*u);y=231-52*u;sc=.56-.17*u;}
    else{const u=(q-.76)/.24;x=244+111*u;y=179-48*u;sc=.46-.06*u;}
    // Maintain the same walking cycle, with decreasing scale as the road recedes.
    const tt=t%2.12;
    const internal=404-tt*38;
    ctx.save();ctx.translate(x+internal*sc,y-246*sc);ctx.scale(-sc,sc);person(ctx,tt,false);ctx.restore();
  }
  function peril(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M354 221 L414 161 L454 202 L512 147 L581 221 L600 239 L600 300 L354 300 Z','#475747');shape(ctx,'M365 229 L430 186 L457 215 L514 170 L580 231',null,'#80917670',2);}
    const rock=ctx.createLinearGradient(75,115,350,295);rock.addColorStop(0,'#a79b7f');rock.addColorStop(1,'#545044');
    shape(ctx,'M39 169 L104 143 L161 147 L222 131 L315 142 L354 151 L342 188 L312 197 L292 237 L277 252 L261 300 L39 300 Z',rock,'#c8b79a',1.6);
    shape(ctx,'M104 143 L134 194 L108 212 L132 246 L99 299 M161 147 L180 182 L222 169 L222 131 M180 182 L194 231 L229 238 L261 299 M222 169 L284 176 L315 142 M284 176 L262 207 L292 237 M312 197 L287 191',null,'#665d4f',1.65);
    shape(ctx,'M42 169 L104 143 L161 147 L222 131 L315 142 L354 151',null,'#ded0a8',2);
    const approach=settle(t,1.1), recoil=settle(Math.max(0,t-1.6),.8);
    const x=268+44*approach-12*recoil, floor=145+(x-268)*.12;
    if(showContext)ellipse(ctx,x,floor+4,25,3,'#26322c66');
    ctx.save();ctx.translate(x,floor-48);ctx.rotate(.12*approach-.18*recoil);
    ctx.scale(.62,.62);
    walkingLeg(ctx,.06+.08*Math.sin(t*4)*(1-approach),.04,'#ac9875');ctx.save();ctx.translate(-9,0);walkingLeg(ctx,-.12,.04,'#d3c2a1');ctx.restore();
    shape(ctx,'M-18 -62 Q-4 -69 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z',bone,ink,1.5);
    shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1);
    ctx.save();ctx.translate(-2,-88);ctx.rotate(.18*approach-.08*recoil);profileHead(ctx,0,0,.84);ctx.restore();
    const ay=-56-13*approach+20*recoil;
    shape(ctx,`M-6 -55 Q-15 -47 -8 -26 L17 -14 L29 ${ay+11} L23 ${ay+3} L12 -28 L1 -44 Z`,'#c6b593',ink,1.5);
    ellipse(ctx,27,ay+8,7,5,skin);
    ctx.restore();
    // A very clear visible drop, without an invented fall.
    if(showContext)shape(ctx,'M339 190 L326 219 L302 255',null,'#191f1b80',1.6);
  }
  function groupBow(ctx,x,y,bow,color,detail=0) {
    ctx.save();ctx.translate(x,y);ctx.scale(.79,.79);
    walkingLeg(ctx,.04,0,'#ad9576');ctx.save();ctx.translate(-11,0);walkingLeg(ctx,-.08,0,'#cdb89a');ctx.restore();
    ctx.save();ctx.rotate(.46*bow);
    shape(ctx,'M-21 -64 Q-6 -71 13 -57 L25 10 Q0 19 -28 10 L-28 -34 Z',color,ink,1.6);
    shape(ctx,'M-25 -23 Q0 -16 22 -23 L23 -15 Q0 -8 -26 -15 Z',copper,ink,1.2);
    shape(ctx,'M-17 -58 Q-2 -42 16 -28 M-12 -8 L-16 7',null,'#948869',1.2);
    profileHead(ctx,-3,-92,.85);
    if(detail)shape(ctx,'M-22 -111 Q-5 -123 13 -110 L16 -104 Q-3 -110 -22 -103 Z',detail,ink,1.1);
    // Both hands remain joined as the torso bends in the greeting.
    shape(ctx,'M-13 -51 Q-27 -46 -13 -31 L17 -23 L40 -33 L34 -42 L16 -37 L2 -45 Z',bone,ink,1.5);
    ellipse(ctx,39,-37,7.8,5.8,skin);ellipse(ctx,32,-40,6.4,4.7,skin);
    shape(ctx,'M34 -38 L42 -35',null,'#8f7053',1);
    ctx.restore();ctx.restore();
  }
  function allTogether(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,268,249,172,5,'#101c164d');}
    const rise=settle(t,.85),bow=rise*(.72+.22*Math.sin(t*2.4));
    // Three distinct guests bow together in response to the host; the group
    // action, not a speculative original character form, illustrates "all".
    groupBow(ctx,133,183,bow,'#b8b99d','#987b50');
    groupBow(ctx,247,183,bow,'#dfceb0');
    groupBow(ctx,361,183,bow,'#bda58d','#b4a078');
    if(showContext){
      ctx.save();ctx.translate(950,0);ctx.scale(-1,1);groupBow(ctx,463,183,.12,'#9aab8a');ctx.restore();
    }
  }

  function woodFigure(ctx,x,y,rotation) {
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);
    const wood=ctx.createLinearGradient(-18,-80,28,82);wood.addColorStop(0,'#b99365');wood.addColorStop(.5,'#debb8d');wood.addColorStop(1,'#966f4b');
    shape(ctx,'M-13 8 L-17 38 L-28 76 L-9 80 L7 47 L13 16 L19 41 L23 79 L40 80 L36 42 L27 7 Z',wood,'#7c563b',1.5);
    shape(ctx,'M-13 -53 Q0 -65 13 -56 L25 -23 L42 -5 Q46 2 40 7 L34 7 L14 -11 L9 13 Q-8 17 -23 8 L-19 -29 Z',wood,'#7c563b',1.6);
    shape(ctx,'M-7 -78 Q-9 -96 6 -99 Q22 -100 26 -84 L26 -77 L34 -69 L25 -66 Q24 -53 12 -53 L1 -59 L-6 -68 Z',wood,'#7c563b',1.6);
    shape(ctx,'M14 -83 L23 -83 M16 -61 L23 -63 M-2 -72 Q-7 -79 -3 -83 M-10 -47 Q4 -34 13 -13 M-11 -5 L13 -2 M-14 26 L-16 52 M26 24 L29 57',null,'#876445',1.5);
    shape(ctx,'M-1 -92 Q12 -96 22 -89 M-2 -43 Q9 -36 12 -22 M-18 62 L-24 75 M24 68 L35 76',null,'#f0d3a38c',1.8);
    ctx.restore();
  }
  function transformFigure(ctx,t,showContext) {
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M149 247 L450 247 L474 257 L450 269 L149 269 L127 257 Z','#937451',copper,1.5);
      shape(ctx,'M149 254 L450 254 M172 261 L426 261',null,'#bda17b80',1.2);
    }
    const turn=Math.PI*settle(Math.max(0,t-.25),1.8);
    const y=165-18*Math.sin(turn*.5);
    woodFigure(ctx,238,167,0);
    // The small model—not a real ancient scene—is turned in the hand.
    woodFigure(ctx,365,y,turn);
    if(showContext){
      ctx.save();ctx.translate(365,y);
      shape(ctx,'M37 -28 L132 -57 L148 -34 L50 -5 L41 12 Z','#b4a788',ink,1.5);
      shape(ctx,'M39 -27 L52 -32 L62 -7 L48 -4 Z',copper,ink);
      shape(ctx,'M44 -22 Q30 -29 17 -16 L2 -9 Q-7 -3 2 5 L16 4 Q20 23 32 26 L45 17 Z',skin,'#775b46',1.5);
      shape(ctx,'M6 -8 L18 -7 M20 6 Q24 14 32 16',null,'#9e795b',1.2);
      ctx.restore();
    }
  }

  function toddler(ctx,x,y,t) {
    const stride=.24*Math.sin(t*5.2),lift=Math.max(0,Math.sin(t*5.2))*5;
    ctx.save();ctx.translate(x,y-lift);
    // First small steps: feet remain broad and anatomically linked to the legs.
    for(let k of [-1,1]){
      ctx.save();ctx.translate(k*13,17);ctx.rotate(stride*k);
      shape(ctx,'M-9 -4 Q0 -8 9 -4 L9 29 Q13 35 17 35 Q20 42 11 43 L-9 41 Q-14 37 -9 31 Z',skin,ink,1.2);
      ctx.restore();
    }
    shape(ctx,'M-12 -28 Q1 -35 13 -28 L24 -11 Q29 4 22 24 Q0 31 -23 24 Q-29 6 -24 -11 Z',bone,ink,1.6);
    shape(ctx,'M-10 -28 Q0 -17 13 -28 M-16 15 Q0 22 18 14',null,'#a39173',1.2);
    // Child's left hand connects to caregiver's hand at the same location.
    shape(ctx,'M-17 -17 Q-27 -26 -39 -21 L-50 -32 Q-54 -36 -58 -31 Q-61 -26 -54 -19 L-39 -8 L-23 -7 Z',skin,ink,1.4);
    shape(ctx,'M19 -17 Q36 -22 46 -34 Q53 -41 58 -36 Q62 -31 53 -24 L33 -11 L23 -6 Z',skin,ink,1.4);
    ellipse(ctx,-4,-52,27,31,skin);
    shape(ctx,'M-29 -49 Q-36 -74 -13 -81 Q11 -87 23 -69 L23 -57 Q12 -68 2 -67 Q-10 -57 -28 -58 Z',shadow,ink,1.2);
    ellipse(ctx,-15,-51,2.6,3.2,ink);ellipse(ctx,5,-51,2.6,3.2,ink);
    shape(ctx,'M-9 -39 Q-1 -35 6 -39 M-6 -49 L-8 -43 L-4 -43',null,'#8d6951',1.2);
    ctx.restore();
  }
  function nurture(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,296,250,116,5,'#0f191566');}
    const pace=settle(t,2.1), childX=357+17*pace, childY=190;
    // Caregiver kneels on the floor and extends both hands to steady a toddler.
    ctx.save();ctx.translate(233,210);
    shape(ctx,'M-12 7 Q4 17 36 8 Q58 10 73 23 L71 33 L17 35 Q-8 33 -20 19 Z','#b5a286',ink,1.5);
    shape(ctx,'M-13 23 Q-27 22 -32 29 Q-37 37 -21 40 L14 39 L21 33 Z','#8a7659',ink,1.2);
    shape(ctx,'M-16 -65 Q0 -75 21 -48 L36 -2 Q58 6 59 20 Q35 35 7 27 Q-14 24 -24 12 L-22 -34 Z',bone,ink,1.6);
    shape(ctx,'M-21 -10 Q5 -1 26 -10 L30 -3 Q7 10 -19 -3 Z',copper,ink,1.2);
    profileHead(ctx,-9,-92,.88);
    const handX=childX-233-54, handY=childY-210-30-5*Math.max(0,Math.sin(t*5.2));
    shape(ctx,`M-13 -53 Q-26 -47 -13 -30 L24 -25 L${handX} ${handY+3} L${handX-4} ${handY-7} L28 -38 L3 -49 Z`,'#d5c6a7',ink,1.5);
    ellipse(ctx,handX,handY-2,7.5,5.3,skin);
    shape(ctx,`M${handX-6} ${handY-5} l7 3`,null,'#96715a',1);
    ctx.restore();
    toddler(ctx,childX,childY,t);
  }

  function catchWalker(ctx,x,phase,color,reach=0) {
    const stride=.46*(1-reach),bob=4*Math.abs(Math.sin(phase))*(1-reach);
    ctx.save();ctx.translate(x,164-bob);
    walkingLeg(ctx,-stride*Math.sin(phase),.65*Math.max(0,Math.cos(phase))*(1-reach),'#a99270');
    walkingArm(ctx,.45*Math.sin(phase)*(1-reach),'#a19172');
    walkingLeg(ctx,stride*Math.sin(phase),.65*Math.max(0,-Math.cos(phase))*(1-reach),'#d5c4a4');
    shape(ctx,'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z',color,ink,1.6);
    shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1.2);
    shape(ctx,'M7 -56 Q0 -44 9 -24 M-13 -15 L-18 6 M8 -13 L12 10',null,'#99886d',1.3);
    profileHead(ctx,-2,-90,.85);
    if(reach>.04){
      const hx=11+38*reach,hy=-18-33*reach;
      shape(ctx,`M-12 -58 Q-23 -51 -10 -38 L12 -26 L${hx} ${hy+3} L${hx-3} ${hy-7} L17 -39 L1 -56 Z`,bone,ink,1.5);
      ellipse(ctx,hx,hy-2,7.5,5.6,skin);shape(ctx,`M${hx-3} ${hy} l6 -2`,null,'#98745b',1);
    }else walkingArm(ctx,-.47*Math.sin(phase),color,-3);
    ctx.restore();
  }
  function catchUp(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);shape(ctx,'M105 258 Q313 251 506 257',null,'#c5a67d33',1.2);}
    const pursuit=settle(t,3.1), touch=settle(Math.max(0,t-1.75),1.3);
    const aheadX=294+88*pursuit, behindX=129+189*pursuit;
    if(showContext){ellipse(ctx,aheadX,251,45,4,'#0f191555');ellipse(ctx,behindX,251,45,4,'#0f191555');}
    catchWalker(ctx,aheadX,t*5.1,'#adbb9a',0);
    catchWalker(ctx,behindX,t*8.4,bone,touch);
  }

  function supportLift(ctx,t,showContext) {
    const lift=settle(Math.max(0,t-.30),1.55),adultY=178-14*lift,childY=198-44*lift;
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,79,4,'#0f191566');}
    // Adult's knees extend as the small person is lifted.  Draw the body first.
    crossedLeg(ctx,[281,adultY],[271,218],[273,247],'#a99375','#71644e');
    crossedLeg(ctx,[320,adultY],[328,218],[330,247],'#d4c1a1','#807058');
    ctx.save();ctx.translate(300,adultY);
    shape(ctx,'M-9 -82 L9 -82 L13 -69 L-13 -69 Z',skin,ink);
    shape(ctx,'M-15 -73 Q-29 -71 -35 -61 L-27 2 L-29 15 Q0 21 29 15 L27 2 L35 -61 Q26 -71 15 -73 L0 -57 Z',bone,ink,1.8);
    shape(ctx,'M-29 -14 Q0 -6 28 -14 L29 -5 Q0 3 -28 -5 Z',copper,ink);
    shape(ctx,'M-13 -69 L13 -35 M-20 -4 L-16 11 M15 -4 L19 12',null,'#aa9677',1.4);
    shape(ctx,'M-17 -100 Q-16 -120 0 -122 Q16 -122 18 -102 L17 -91 Q14 -78 1 -76 Q-13 -78 -17 -91 Z',skin,ink);
    shape(ctx,'M-17 -98 Q-21 -108 -15 -118 Q-7 -125 4 -124 Q16 -124 18 -113 L18 -99 Q15 -113 10 -113 Q4 -109 -9 -110 Z',shadow,ink);
    shape(ctx,'M-10 -100 L-5 -100 M5 -100 L10 -100 M-3 -85 Q1 -83 4 -85',null,ink,1.15);
    ctx.restore();
    // Child is moved independently of the caregiver, its upper body supported.
    ctx.save();ctx.translate(300-300*.63,childY-162*.63);ctx.scale(.63,.63);child(ctx,t,false);ctx.restore();
    for(const side of [-1,1]){
      const sy=adultY-62,hy=childY-12,hx=300+side*26,ex=300+side*(47+10*(1-lift)),ey=(sy+hy)/2+19;
      shape(ctx,`M${300+side*25} ${sy-8} Q${ex} ${ey-20} ${ex} ${ey} Q${ex} ${ey+13} ${hx} ${hy+6} L${hx-side*4} ${hy-5} Q${ex-side*14} ${ey} ${ex-side*13} ${ey-5} L${300+side*16} ${sy+5} Z`,'#c6b89a',ink,1.5);
      ellipse(ctx,hx,hy,8,6,skin);
      shape(ctx,`M${hx-side*2} ${hy-3} l${side*6} 3 M${hx-side*2} ${hy} l${side*5} 3`,null,'#a27e61',1);
    }
  }

  function airFeather(ctx,x,y,angle) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,'M-3 34 Q-13 22 -14 13 L-10 13 L-16 -1 L-11 0 L-15 -14 L-11 -15 L-12 -28 Q-9 -44 5 -63 Q14 -48 15 -36 L12 -26 L17 -27 L18 -13 L14 -10 L18 -11 Q17 5 11 15 L15 14 Q6 28 -3 34 Z','#e6d4b1','#bba382',1.2);
    shape(ctx,'M-6 49 Q-1 4 5 -60',null,'#9d8362',1.8);
    for(let i=0;i<13;i++){const py=-45+i*5.3,xx=4-i*.47;shape(ctx,`M${xx} ${py+9} L${xx-12} ${py-1} M${xx} ${py+8} L${xx+12} ${py-1}`,null,'#af967390',.8);}
    ctx.restore();
  }
  function blowAir(ctx,t,showContext) {
    const air=settle(Math.max(0,t-.42),1.8), puff=.55+.4*Math.sin(t*7);
    if(showContext)backdrop(ctx);
    // Full profile with a clear pursed mouth, not a separate face icon.
    ctx.save();ctx.translate(179,132);ctx.scale(1.7,1.7);
    shape(ctx,'M-24 19 Q-7 24 12 22 L26 78 L-27 78 Z','#bdab8a',ink,1.6);
    profileHead(ctx,0,-3,1.4);
    shape(ctx,`M28 9 Q32 ${6-puff} 35 8 Q36 11 32 12 L28 11 Z`,skin,'#8c6953',1.1);
    ctx.restore();
    if(showContext){
      // The feather starts in an open palm.
      lowerTransferHand(ctx,317,219,false);
    }
    const fx=324+127*air,fy=174-71*air;
    airFeather(ctx,fx,fy,-.25-.88*air+.18*Math.sin(t*3));
    if(showContext&&air>.04){
      ctx.save();ctx.globalAlpha=.40+.32*puff;
      for(let i=0;i<3;i++){
        const x=243+i*26+8*Math.sin(t*5+i), y=146-i*12;
        shape(ctx,`M${x} ${y} Q${x+18} ${y-11} ${x+42} ${y-3}`,null,copper,1.6);
      }
      ctx.restore();
    }
  }

  function crossroads(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M17 196 L583 196 L600 300 L0 300 Z','#41543f');}
    // Four actual roadway arms and the central meeting place, not a generic cross icon.
    const road=ctx.createLinearGradient(80,267,520,91);road.addColorStop(0,'#b29b76');road.addColorStop(1,'#8b785b');
    shape(ctx,'M59 238 L112 274 L337 176 L533 113 L505 91 L285 146 Z',road,'#c5b28d',1.7);
    shape(ctx,'M76 109 L116 91 L344 151 L546 238 L492 272 L270 182 Z',road,'#c5b28d',1.7);
    // Joined junction interior uses the same color to keep the roads continuous.
    shape(ctx,'M243 147 L297 133 L359 151 L341 177 L289 196 L247 179 Z','#a28d6c');
    shape(ctx,'M90 255 L255 181 M346 147 L518 103 M99 102 L251 148 M346 179 L520 253',null,'#e1cd9f83',1.2);
    if(showContext){
      shape(ctx,'M47 130 l9 -12 M129 130 l11 -14 M480 210 l8 -13 M553 220 l6 -12 M199 245 l9 -10 M414 116 l10 -10',null,'#81966c',1.5);
    }
    const meet=settle(t,2.45), ax=164+100*meet,ay=218-43*meet,bx=447-105*meet,by=211-37*meet;
    const tt=Math.min(t,3.35), internal=404-(Math.min(tt,2.12)+1.08*(Math.min(1,Math.max(0,(tt-2.12)/1.08))-Math.min(1,Math.max(0,(tt-2.12)/1.08))**2/2))*38;
    ctx.save();ctx.translate(ax+internal*.60,ay-246*.60);ctx.scale(-.60,.60);person(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(bx-internal*.60,by-246*.60);ctx.scale(.60,.60);person(ctx,t,false);ctx.restore();
  }

  // Hand back faces the viewer; all four fingers curl toward the same object.
  function palmDown(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M146 238 H455 M181 245 H420',null,'#e9b98c38',1.2);}
    const close=Math.min(1,Math.max(0,(t-.64)/.8)), grasp=close*close*(3-2*close);
    const approach=Math.min(1,t/.85),rise=settle(Math.max(0,t-1.62),1.08);
    const fy=227-25*rise,hy=fy-111-23*(1-approach);
    if(showContext)ellipse(ctx,300,235,51,8,'#0f19155a');
    // Rounded fruit, skin sheen, stem, cup-shaped calyx.
    const fruit=ctx.createRadialGradient(288,fy-12,4,300,fy,30);fruit.addColorStop(0,'#d6aa6c');fruit.addColorStop(.6,'#bb8b4e');fruit.addColorStop(1,'#825b3e');
    ellipse(ctx,300,fy,30,26,fruit);
    shape(ctx,`M300 ${fy-23} q-3 -13 7 -15 M302 ${fy-31} q17 -14 22 2 q-15 6 -22 1`, '#789365','#645838',1.6);
    shape(ctx,`M280 ${fy-5} q-4 -11 9 -16`,null,'#e7c68c99',2.4);
    ctx.save();ctx.translate(300,hy);ctx.scale(.9,.9);
    shape(ctx,'M-31 -55 L31 -55 L28 3 L-29 3 Z','#a69a7c',ink,1.8);
    shape(ctx,'M-33 -8 L32 -8 L30 5 L-32 5 Z','#bfae8b','#806e56',1.2);
    const fingers=[[-35,50,35],[-11,60,46],[14,58,44],[37,49,29]];
    for(const [x,len,tip] of fingers){
      const shift=(x<0?1:-1)*grasp*5;
      const yy=63+len-20*grasp;
      const p=`M${x-10} 52 Q${x-11} 80 ${x-8+shift} ${yy} Q${x+shift} ${yy+13} ${x+10+shift} ${yy} L${x+11} 52 Z`;
      shape(ctx,p,skin,'#83664d',1.5);
      shape(ctx,`M${x-6} ${yy-13} Q${x+shift} ${yy-18} ${x+7} ${yy-13} M${x-5} ${yy-6} Q${x+shift} ${yy-10} ${x+6} ${yy-5}`,null,'#956f55',1);
      shape(ctx,`M${x-5+shift} ${yy-1} Q${x+shift} ${yy-6} ${x+6+shift} ${yy-1} L${x+6+shift} ${yy+5} Q${x+shift} ${yy+10} ${x-5+shift} ${yy+4} Z`,'#ecceae','#a17e60',.9);
    }
    shape(ctx,'M-28 3 Q-35 14 -40 28 L-44 58 Q-22 70 0 62 Q25 71 43 57 L36 28 Q34 13 27 3 Z',skin,'#775b46',1.8);
    const tx=-68+27*grasp,ty=100+11*grasp;
    shape(ctx,`M-36 34 Q-57 35 -68 61 L${tx-9} ${ty} Q${tx-10} ${ty+12} ${tx+1} ${ty+13} Q${tx+12} ${ty+7} ${tx+10} ${ty-2} L-37 56 Z`,skin,'#775b46',1.7);
    shape(ctx,`M-25 10 Q-30 34 -34 49 M-7 9 L-11 53 M12 8 L13 54 M22 12 L31 51 M${tx-6} ${ty-5} l10 -4`,null,'#a67e60',1.3);
    ctx.restore();
  }

  function cutFruitHalf(ctx,x,y,side,angle,open) {
    ctx.save();ctx.translate(x,y);ctx.scale(side,1);ctx.rotate(angle);
    shape(ctx,'M0 -39 C-38 -49 -66 -13 -60 19 Q-42 51 0 38 Z','#84956a','#445630',2);
    shape(ctx,'M0 -35 C-33 -40 -57 -14 -53 17 Q-38 43 0 33 Z','#f0c99b','#bda16e',1.3);
    shape(ctx,'M0 -33 C-32 -38 -52 -12 -49 15 Q-35 36 0 29 Z','#c78a72','#b37a61',1.1);
    if(open)for(const [a,b] of [[-12,-23],[-29,-15],[-39,1],[-25,13],[-12,21],[-10,2]]){shape(ctx,`M${a} ${b} q-3 3 -1 8 q6 -3 1 -8 Z`,'#5d4d3d');}
    shape(ctx,'M-56 5 Q-49 25 -29 34',null,'#d5c182',1.2);
    ctx.restore();
  }
  function cutDivide(ctx,t,showContext) {
    if(showContext){backdrop(ctx);}
    if(showContext){
      shape(ctx,'M135 193 L466 193 L492 241 L107 241 Z','#a8875f','#cebc94',2);
      shape(ctx,'M107 241 L492 241 L490 253 L108 253 Z','#735e44','#af956c',1.3);
      for(let i=0;i<6;i++)shape(ctx,`M${128+i*8} ${201+i*6} Q300 ${197+i*6} ${472+i*2} ${204+i*6}`,null,'#dec49768',1.1);
    }
    const cut=settle(Math.max(0,t-.48),1.05),separate=settle(Math.max(0,t-1.48),1.2),lift=settle(Math.max(0,t-1.7),1.08);
    const dx=33*separate;
    if(cut<.92){
      const g=ctx.createRadialGradient(281,166,10,300,178,71);g.addColorStop(0,'#a5ad77');g.addColorStop(.53,'#768c58');g.addColorStop(1,'#485b3b');
      ellipse(ctx,300,178,65,43,g);
      for(let j=-2;j<=2;j++)shape(ctx,`M${300+j*21} 137 Q${295+j*29} 174 ${300+j*23} 219`,null,'#425b3b99',4.5);
      shape(ctx,'M298 135 q4 -16 17 -8 q-2 12 -17 8',null,'#9e9561',3);
    }else{
      cutFruitHalf(ctx,300-dx,179,1,-.07*separate,true);cutFruitHalf(ctx,300+dx,179,-1,.07*separate,true);
      // Separate exposed cut surfaces face out, with the central cut gap clear.
      shape(ctx,`M${300-dx} 144 L${300-dx} 212 M${300+dx} 144 L${300+dx} 212`,null,'#eecda6',1.8);
    }
    const ky=74+93*cut-78*lift;
    ctx.save();ctx.translate(300,ky);ctx.rotate(.12-.12*cut+.30*lift);
    // Broad single-edged fruit-cutting blade and a wooden grip.
    shape(ctx,'M-8 -44 L10 -44 L12 4 L0 8 L-10 2 Z','#977555','#564634',1.6);
    shape(ctx,'M-13 4 Q9 2 17 9 L8 70 Q-8 58 -16 44 L-18 9 Z','#c6cec0','#6b817a',1.8);
    shape(ctx,'M-13 8 L-11 42 Q-1 55 8 67',null,'#edf1df',1.8);
    if(showContext){
      shape(ctx,'M30 -62 L68 -69 L100 -47 L62 -40 L35 -31 Z','#b4a487',ink,1.5);
      shape(ctx,'M12 -60 Q38 -63 46 -42 Q45 -29 24 -24 L8 -20 L-3 -28 L-5 -43 Z',skin,'#83664d',1.8);
      for(let i=0;i<3;i++)shape(ctx,`M18 ${-49+i*7} q-10 3 -18 3`,null,'#987055',1.1);
    }
    ctx.restore();
    // Hands from either side gently slide the halves apart.
    if(showContext&&separate>.05){
      for(const sign of [-1,1]){
        ctx.save();ctx.translate(300+sign*(53+dx),177);ctx.scale(sign,1);
        shape(ctx,'M104 12 L48 1 L18 -4 Q1 -3 0 8 Q5 17 19 19 L45 24 L98 39 Z',skin,'#83664d',1.6);
        shape(ctx,'M68 11 L105 15 L103 40 L66 31 Z','#b7a58a',ink,1.3);shape(ctx,'M15 2 L38 6 M12 8 L32 12 M13 14 L28 17',null,'#96735b',1.1);ctx.restore();
      }
    }
  }

  function farmMan(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    // Rectangular tilled plot, partitions and alternating furrows.
    shape(ctx,'M86 208 L245 151 L502 202 L387 273 Z','#8f7451','#c4a57b',2);
    shape(ctx,'M86 208 L387 273 L502 202 M164 225 L320 167 M241 241 L398 181 M310 257 L467 195 M165 180 L455 233',null,'#ddbb885e',2);
    for(let i=0;i<10;i++){
      const x=145+i*26,y=211+i*5;
      shape(ctx,`M${x} ${y} l8 -4 l6 6 q-6 1 -12 1 Z`,'#705940','#a38a65',.7);
    }
    const cycle=Math.min(1,t/2.4),press=.5-.5*Math.cos(Math.PI*Math.min(1,cycle*2.1)),tilt=-.22+press*.28;
    const footY=203-21*(1-press),footX=342-4*press;
    // Single farmer, torso leans with the effort. Raised right knee and bare ground foot.
    ctx.save();ctx.translate(275,143+5*press);
    shape(ctx,'M-31 -1 L-9 1 L-10 36 L-20 74 L-43 78 L-49 72 L-35 65 L-30 31 Z','#9f896a',ink,1.8);
    shape(ctx,`M0 0 L24 -3 L47 34 L${footX-275} ${footY-143-5*press} L${footX-263} ${footY-136-5*press} L${footX-289} ${footY-136-5*press} L24 46 L7 24 Z`, '#c6b69a',ink,1.8);
    shape(ctx,'M-17 -55 Q-3 -64 13 -48 L25 -10 L22 7 L-30 4 Q-33 -26 -29 -43 Z','#dbccad',ink,2);
    shape(ctx,'M-29 -7 L23 -9 L24 -1 L-30 2 Z',copper,'#8f6f52',1.1);
    profileHead(ctx,1,-82,.81);
    // Traditional digging stick with broad wooden foot and step shoulder.
    ctx.restore();
    const hx=344+7*press,hy=70+6*press,baseX=338,baseY=229+4*press;
    shape(ctx,`M${hx-7} ${hy} Q${hx+5} ${hy+75} ${baseX+5} ${baseY-11} L${baseX-3} ${baseY-10} Q${hx-7} ${hy+72} ${hx-14} ${hy} Z`,'#ac8558','#5e4b37',1.6);
    shape(ctx,`M${baseX-12} ${baseY-19} L${baseX+18} ${baseY-18} L${baseX+18} ${baseY-12} L${baseX-10} ${baseY-12} Z`,'#b99462','#6e593e',1.4);
    shape(ctx,`M${baseX-3} ${baseY-15} L${baseX+12} ${baseY-12} L${baseX+17} ${baseY+8} Q${baseX+3} ${baseY+21} ${baseX-7} ${baseY+7} Z`,'#b3905e','#66503a',1.7);
    // Arms meet the handle at two distinctly different heights.
    for(const [a,b,ex,ey] of [[280,99+7*press,hx-4,hy+20],[258,105+6*press,hx-2,hy+43]]){
      shape(ctx,`M${a-8} ${b} Q${a+10} ${b-7} ${a+24} ${b+9} L${ex-5} ${ey-7} L${ex+3} ${ey+1} Q${a+24} ${b+22} ${a+15} ${b+16} L${a-11} ${b+14} Z`,'#d8c8aa',ink,1.3);
      ellipse(ctx,ex,ey,8,6,skin);shape(ctx,`M${ex-3} ${ey+2} l6 -3`,null,'#97755e',1);
    }
    // The tool is pressed down into a visible mound of broken earth.
    if(press>.15){
      const p=settle(Math.max(0,t-.5),1.8);
      shape(ctx,`M${baseX-17} 237 q12 ${-13*p} 19 -3 q17 ${-17*p} 25 4 q-17 10 -44 2 Z`,'#755938','#b3976b',1.3);
      for(let k=0;k<6;k++)ellipse(ctx,baseX-22+k*9,240-(k%2)*4,2.8,1.8,'#c0a07a');
    }
  }

  // 聲音, questioning, and hearing are separate visual actions. Each geometry
  // carries a recognizable person and the key mouth or ear in its subject.
  function dialogueHead(ctx,x,y,s,flip,talk,earFocus) {
    ctx.save();ctx.translate(x,y);ctx.scale(s*flip,s);
    shape(ctx,'M-11 17 L-13 33 L13 32 L11 16 Z',skin,ink);
    const face=ctx.createLinearGradient(-22,-30,22,24);face.addColorStop(0,'#b68967');face.addColorStop(.6,skin);face.addColorStop(1,'#e8c39d');
    shape(ctx,'M-24 -10 Q-25 -34 -2 -38 Q17 -39 25 -16 L24 -6 L31 4 L24 7 L25 12 Q25 21 16 27 Q1 30 -13 21 L-22 12 Z',face,ink,1.4);
    shape(ctx,'M-24 -5 Q-34 -20 -20 -36 Q-7 -49 12 -41 Q27 -37 28 -20 Q18 -23 9 -30 Q1 -19 -17 -13 L-18 3 Z',shadow,ink,1.3);
    shape(ctx,'M10 -11 Q16 -14 22 -10 M13 -6 L20 -6',null,ink,1.2);
    ellipse(ctx,18,-6,2,2,ink);
    shape(ctx,'M24 9 Q20 7 16 10',null,'#93674f',.8);
    ellipse(ctx,21.4,13,4.8,1.2+2.8*talk,ink);
    if(talk>.35)shape(ctx,'M18 13 L24 13',null,'#e6c2a2',.8);
    const f=earFocus?1.33:1;
    ctx.save();ctx.translate(-13,-2);ctx.scale(f,f);
    ellipse(ctx,0,0,7,10,'#d69f78');
    shape(ctx,'M-5 -6 Q1 -11 5 -4 Q8 1 2 5 Q0 10 -4 6 M-2 -4 Q4 -5 3 0 Q-1 1 0 4',null,'#895c45',1.2);
    if(earFocus){ctx.strokeStyle='#ecca96';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,0,7.8,10.8,0,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
    ctx.restore();
  }
  function discussionPerson(ctx,x,y,s,flip,t,opts={}) {
    ctx.save();ctx.translate(x,y);ctx.scale(s*flip,s);
    const r=opts.listen? -3*Math.sin(t*1.45):0;
    const hand=opts.gesture? settlesSpeech(t):0;
    // Bent knees and heels bear weight on the floor; connected arm rests at knee.
    shape(ctx,'M-23 31 Q-8 24 4 30 Q25 33 47 27 Q65 28 70 41 Q55 53 25 49 L-11 45 Z', '#a29173',ink,1.5);
    shape(ctx,'M-21 39 Q-38 38 -44 49 Q-38 55 -17 55 L8 48 L3 39 Z','#786650',ink);
    shape(ctx,'M-21 -40 Q-4 -51 14 -36 Q21 -18 29 15 L52 33 Q30 47 4 38 Q-19 36 -25 22 Q-19 5 -30 -9 Z',opts.color||bone,ink,1.6);
    shape(ctx,'M-17 -38 L12 -14 M-23 13 Q3 27 26 21 M3 30 L27 30',null,'#99866b',1.25);
    shape(ctx,'M-24 7 Q1 17 29 9 L31 15 Q4 26 -22 15 Z','#b6a475',ink,1);
    dialogueHead(ctx,-4,-77+r,.94,1,opts.talk||0,opts.listen);
    if(opts.behind){
      shape(ctx,'M-21 -26 Q-35 -13 -35 3 L-28 20 L-19 17 L-23 0 L-12 -14 Z','#c4bda4',ink);
      ellipse(ctx,-26,20,6.5,5.3,skin);
      shape(ctx,'M17 -28 Q24 -15 25 8 L36 21 L32 27 L19 17 L12 -6 Z',bone,ink,1.3);
      ellipse(ctx,34,25,5.5,4.5,skin);
    } else {
      const gx=22+30*hand,gy=12-21*hand;
      shape(ctx,`M-19 -27 Q-30 -11 -12 6 L5 15 L${gx} ${gy} L${gx-2} ${gy-10} L3 1 L-8 -19 Z`,opts.color||'#d4c5a6',ink,1.5);
      ellipse(ctx,gx+2,gy-4,7,4.7,skin);shape(ctx,`M${gx} ${gy-6} l7 -1 m-5 3 l6 -1`,null,'#a77657',.9);
    }
    ctx.restore();
  }
  function settlesSpeech(t){const x=Math.max(0,Math.min(1,(t-.15)/1.05));return x*x*(3-2*x);}
  function speechWaves(ctx,x,y,t,d=1,extent=90,alpha=1){
    ctx.save();ctx.translate(x,y);ctx.scale(d,1);ctx.globalAlpha=alpha;ctx.strokeStyle='#e6bc86';ctx.lineWidth=1.4;
    for(let j=0;j<3;j++){const u=(t*.9+j/3)%1;const a=.22+.65*Math.sin(Math.PI*u);ctx.globalAlpha=a*alpha;const q=12+u*extent,h=9+u*17;shape(ctx,`M${q} ${-h} Q${q+9} 0 ${q} ${h}`,null,'#f0cc96',1.8);}
    ctx.restore();
  }
  function inquire(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,174,250,111,8,'#101b155c');ellipse(ctx,442,251,103,8,'#101b155c');}
    // The seated answerer retains a natural kneeling posture, without a restraint.
    const asks=t<1.65||t>2.95,beat=.5+.45*Math.sin(t*10);
    discussionPerson(ctx,160,174,1.37,1,t,{color:'#b0b7a0',talk:asks?beat:0,gesture:asks});
    discussionPerson(ctx,449,174,1.37,-1,t,{color:bone,talk:asks?0:beat,behind:true});
    if(asks)speechWaves(ctx,200,88,t,1,142,.8);
    else speechWaves(ctx,409,88,t,-1,142,.8);
  }
  function sageListen(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,160,242,125,7,'#14201a70');ellipse(ctx,422,244,98,7,'#14201a70');}
    // Face-to-face speaker, then listener turns his ear toward the speaker.
    const turn=settlesSpeech(t),s=2.12;
    ctx.save();ctx.translate(180,159);
    shape(ctx,'M-61 75 Q-69 14 -31 -19 L-16 -26 L25 -22 Q64 -4 60 75 Z','#b3bd9e',ink,1.6);
    shape(ctx,'M-28 -16 L17 25 L33 -14 M-40 61 L42 61',null,'#8e977d',1.4);
    dialogueHead(ctx,0,-52,s,1,.65+.3*Math.sin(t*8),false);ctx.restore();
    ctx.save();ctx.translate(419,161);
    shape(ctx,'M-61 75 Q-67 19 -31 -18 L-19 -24 L20 -25 Q62 -7 61 75 Z',bone,ink,1.6);
    shape(ctx,'M-25 -16 L23 30 L38 -12 M-31 61 L44 61',null,'#9c876c',1.4);
    ctx.save();ctx.rotate(-.07*turn);dialogueHead(ctx,0,-50,s,-1,0,true);ctx.restore();
    // Hand cups ear, elbow connects to the shoulder.
    const ux=31,uy=-43-19*turn;
    shape(ctx,`M43 13 Q66 -9 54 -27 L${ux+12} ${uy+8} L${ux} ${uy+11} L39 -16 L23 -5 Z`,'#d4c5a6',ink,1.5);
    shape(ctx,`M${ux+8} ${uy+14} q-8 -14 -5 -23 q4 -8 7 -8 q4 0 2 7 l0 12 q4 -16 8 -16 q5 1 2 8 l-2 17 Z`,skin,'#8b6247',1.1);
    ctx.restore();
    speechWaves(ctx,250,131,t,1,78,.9);
  }
  function softstepForBell(t){const p=(t+.10)%1.5;return Math.max(0,1-Math.abs(p-.65)/.65);}
  function hearSound(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,201,257,122,7,'#15251b66');}
    const u=settlesSpeech(t);
    // Suspended bronze bell, a clearly visible clapper swings and the bell rings.
    ctx.save();ctx.translate(453,122);
    if(showContext){shape(ctx,'M-70 117 L-64 -88 L65 -88 L71 117 M-79 -87 L81 -87',null,'#947b52',7);}
    shape(ctx,'M0 -88 L0 -66',null,'#c7af79',4);
    ctx.rotate(.025*Math.sin(t*10)*Math.exp(-Math.max(0,t-.65)*.7));
    const brass=ctx.createLinearGradient(-40,-60,45,55);brass.addColorStop(0,'#557b70');brass.addColorStop(.55,'#95ad86');brass.addColorStop(1,'#49695c');
    shape(ctx,'M-8 -70 L8 -70 L11 -53 Q36 -42 31 -9 L42 47 Q0 66 -42 47 L-31 -9 Q-36 -42 -11 -53 Z',brass,'#cfb68a',1.8);
    ellipse(ctx,0,47,42,10,'#435a49');ellipse(ctx,0,46,33,6,'#23382f');
    for(let j=0;j<4;j++)for(let k=0;k<2;k++)ellipse(ctx,-18+36*k,-28+j*15,3.8,3.8,'#c9bd8b');ctx.restore();
    if(showContext){
      // A player strikes the exterior of the bronze bell with a wooden mallet.
      const reach=softstepForBell(t),mx=527-32*reach,my=157;
      shape(ctx,`M585 197 L${mx+35} ${my+10} L${mx+30} ${my+25} L580 218 Z`,'#afae91',ink,1.4);
      ellipse(ctx,mx+34,my+16,8,6,skin);
      shape(ctx,`M${mx+34} ${my+15} L${mx} ${my}`,null,'#bb9561',5);
      ctx.save();ctx.translate(mx,my);ctx.rotate(-.18);shape(ctx,'M-12 -7 Q-15 0 -12 7 L12 7 Q15 0 12 -7 Z','#b49262','#e0c394',1.2);ctx.restore();
    }
    // A side-facing figure lifts a hand to the lips and listens quietly.
    ctx.save();ctx.translate(218,173);ctx.scale(-1.58,1.58);
    shape(ctx,'M-32 52 Q-44 2 -30 -21 L-18 -33 L17 -33 Q45 -3 42 52 Z','#cdbfa0',ink,1.4);
    shape(ctx,'M-24 -24 L22 7 M-29 32 L32 32',null,'#97876c',1.3);
    dialogueHead(ctx,-3,-50,1.22,1,0,true);
    const hx=27,hy=-6-28*u;
    shape(ctx,`M-22 -18 Q-29 -1 -8 20 L7 23 L${hx} ${hy+11} L${hx-8} ${hy+3} L2 4 L-10 -12 Z`,'#c5b697',ink,1.4);
    shape(ctx,`M${hx-7} ${hy+9} q-3 -7 3 -12 l7 -9 q4 -3 6 1 l-3 10 q8 -5 10 -1 l-7 10 q-2 5 -11 8 Z`,skin,'#986a4c',1.1);
    ctx.restore();
    speechWaves(ctx,403,120,t,-1,113,.86);
  }

  function dorsalHand(ctx,x,y,mirror,angle,bright){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(mirror,1);
    const shade=bright?'#d8ae89':'#a08c72',edge=bright?'#805e45':'#716452',nail=bright?'#ead0b2':'#b8a88e';
    // Fingers towards top of the image; thumb of left dorsal hand on right.
    for(const [a,l,rot] of [[-39,54,-.14],[-15,84,-.05],[12,92,.035],[38,66,.13]]){
      ctx.save();ctx.translate(a,-34);ctx.rotate(rot);
      shape(ctx,`M-10 7 L-11 ${-l+10} Q-10 ${-l-5} 0 ${-l-5} Q11 ${-l-2} 10 ${-l+10} L11 7 Z`,shade,edge,1.5);
      shape(ctx,`M-7 ${-l+3} Q0 ${-l-4} 7 ${-l+3} L7 ${-l+17} Q0 ${-l+22} -7 ${-l+17} Z`,nail,edge,.8);
      shape(ctx,`M-7 ${-l*.58} Q0 ${-l*.60} 8 ${-l*.58} M-6 ${-l*.24} L6 ${-l*.24}`,null,edge,1);
      ctx.restore();
    }
    shape(ctx,'M-27 75 L-29 29 Q-43 15 -47 -13 L-46 -39 Q-20 -49 0 -43 Q26 -49 48 -37 L47 -12 Q41 11 25 28 L26 75 Z',shade,edge,1.9);
    shape(ctx,'M40 -8 Q42 -21 58 -32 L74 -63 Q80 -72 88 -66 Q96 -59 91 -49 L74 -13 Q63 11 43 19 Z',shade,edge,1.6);
    shape(ctx,'M77 -58 L84 -62 Q89 -59 87 -48 L78 -47 Z',nail,edge,.9);
    shape(ctx,'M-39 -24 L-32 15 M-15 -34 L-11 24 M12 -34 L9 26 M37 -28 L22 19 M48 9 Q55 -1 61 -18',null,edge,1.1);
    shape(ctx,'M-30 51 L27 51 L30 88 L-32 88 Z','#b6a586',edge,1.5);
    shape(ctx,'M-30 50 L27 50 L28 59 L-31 59 Z','#e2caa1',edge,1.1);
    ctx.restore();
  }
  function leftHand(ctx,t,showContext){
    const raise=settle(t,1.6);
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M71 30 H529 L559 276 H41 Z','#75684c','#ab9773',1.8);
      for(let i=0;i<10;i++)shape(ctx,`M${82+i*46} 34 L${63+i*49} 272`,null,'#b59e7063',.9);
      // Both wrists extend toward the observer's body (bottom of shot).
      ctx.save();ctx.translate(408,175);ctx.scale(.82,.82);dorsalHand(ctx,0,0,-1,.07,false);ctx.restore();
      ellipse(ctx,198,210,52,8+8*raise,'#17231e55');
      ctx.save();ctx.translate(197-10*raise,185-34*raise);ctx.scale(.83,.83);dorsalHand(ctx,0,0,1,-.08-.24*raise,true);ctx.restore();
    }else{
      ctx.save();ctx.translate(300,167);ctx.scale(.96,.96);dorsalHand(ctx,0,0,1,-.08-.24*raise,true);ctx.restore();
    }
  }
  function caveOutline(ctx){
    // Layered rock with a plainly open entrance, floor continuous to outdoors.
    // Side cutaway: rock is behind, above, and left of the walker, never
    // across the right-hand mouth. The same floor leads into open air.
    const inside=ctx.createLinearGradient(165,165,322,165);inside.addColorStop(0,'#202923');inside.addColorStop(.62,'#202923');inside.addColorStop(1,'#20292300');
    shape(ctx,'M83 244 L85 143 L106 111 L135 84 L161 82 L199 96 L231 114 L265 137 L317 151 L318 244 Z',inside);
    shape(ctx,'M70 245 L68 134 Q77 88 104 64 L143 35 L194 29 L245 47 L279 70 L303 111 L327 142 L317 155 L289 149 L263 137 L230 117 L199 97 L161 84 L135 88 L106 113 L88 146 L88 245 Z','#85795f','#b4a27f',2);
    shape(ctx,'M72 142 L93 96 L130 74 L147 39 M197 32 L218 64 L257 78 L291 114 M250 111 L276 121 L303 141 M79 211 L86 174',null,'#c0aa7e8f',1.9);
  }
  function leaveCave(ctx,t,showContext){
    const p=Math.min(1,Math.max(0,t/2.85)),travel=p*p*(3-2*p),x=157+249*travel;
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M318 182 L406 134 L478 164 L548 108 L600 144 V245 H309 Z','#476554','#90a483',1.3);
      ellipse(ctx,520,70,24,24,'#dfca93');
      shape(ctx,'M72 245 L297 217 L540 252 L600 270 L600 300 L0 300 L0 248 Z','#917f5c','#c3ae83',1.8);
      for(let i=0;i<14;i++){const g=330+i*16,yy=217+(i%4)*11;shape(ctx,`M${g} ${yy} l-3 -8 m3 8 l5 -11`,null,'#87966c',1.5);}
    }
    caveOutline(ctx);
    for(let n=0;n<5;n++){
      const xp=181+n*44;
      if(x>xp+8){
        ctx.save();ctx.translate(xp,249+n*.25);ctx.scale(.16,.085);footprint(ctx,0,0,Math.PI*.5, '#d9be91');ctx.restore();
      }
    }
    // Existing walk cycle, mirrored to move out toward sunlight; local translation
    // cancels its internal x motion so the companion path above stays correct.
    const tt=Math.min(t,3.35),bb=Math.min(1,Math.max(0,(tt-2.12)/1.08));
    const internal=404-(Math.min(tt,2.12)+1.08*(bb-bb**2/2))*38;
    ctx.save();ctx.translate(x-internal*.63,249-246*.63);ctx.scale(.63,.63);person(ctx,t,false);ctx.restore();
    if(showContext)shape(ctx,'M92 245 L317 245 L320 255 L78 255 Z','#75664a');
  }
  function sweepingWoman(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M131 248 H474',null,'#d0b18b55',1.5);}
    const move=settle(Math.max(0,t-.2),2.5),osc=Math.sin(t*2.3)*.14,tipx=418-89*move+13*Math.sin(t*4)*(1-move),tipy=239;
    const hx=316+6*Math.sin(t*2.3),hy=102+5*Math.sin(t*2.3);
    const angle=Math.atan2(tipx-hx,tipy-hy);
    // Knees softly flex as she leans into the sweeping stroke.
    ctx.save();ctx.translate(253,160+2*Math.sin(t*2.3));ctx.rotate(-.08+.07*move);
    shape(ctx,'M-23 6 L19 6 L22 59 L33 83 L9 87 L-1 70 L-8 87 L-30 84 L-24 56 Z','#a99475',ink,1.5);
    shape(ctx,'M-16 -65 Q0 -72 22 -50 L32 -7 L42 59 Q10 77 -38 62 L-29 -10 L-33 -38 Z','#aab09a',ink,1.8);
    shape(ctx,'M-28 -9 Q0 -4 31 -11 L35 -1 Q0 9 -28 1 Z','#e1bd8e','#876f51',1.2);
    shape(ctx,'M-19 -54 L11 -27 M-13 9 Q-17 29 -22 53 M0 9 L4 60 M14 9 L22 55',null,'#78866f',1.3);
    profileHead(ctx,0,-90,.84);
    ellipse(ctx,-20,-110,13,12,shadow);
    ctx.restore();
    // Vector shaft and flared bundled rushes, the binding stays physically connected.
    ctx.save();ctx.translate(hx,hy);ctx.rotate(-angle);
    const len=Math.hypot(tipx-hx,tipy-hy)-22;
    shape(ctx,`M-4 -17 L5 -17 L6 ${len} L-5 ${len} Z`,'#ae8b60','#66533e',1.4);
    shape(ctx,`M-10 ${len-7} L11 ${len-7} L31 ${len+22} Q0 ${len+31} -31 ${len+22} Z`,'#c0a576','#7d6447',1.4);
    shape(ctx,`M-10 ${len-3} L12 ${len-3} M-13 ${len+3} L16 ${len+3}`,null,'#8b6346',3);
    for(let i=-4;i<=4;i++)shape(ctx,`M${i*2.3} ${len+4} L${i*6.6} ${len+24}`,null,'#e3c595',1.2);
    ctx.restore();
    for(const [ax,ay,k] of [[259,111,0],[268,123,.29]]){
      const ex=hx+(tipx-hx)*k,ey=hy+(tipy-hy)*k;
      shape(ctx,`M${ax-7} ${ay-4} Q${ax+7} ${ay-10} ${ax+22} ${ay+10} L${ex-4} ${ey-7} L${ex+5} ${ey+4} L${ax+17} ${ay+27} Q${ax-8} ${ay+21} ${ax-15} ${ay+5} Z`,'#c9cbb5',ink,1.4);
      ellipse(ctx,ex,ey,8,6,skin);
      shape(ctx,`M${ex-4} ${ey+1} l6 -3`,null,'#a07855',1.1);
    }
    if(showContext){
      // Distinct small fallen leaves, converge in the swept strip.
      for(let i=0;i<10;i++){
        const xx=420+(i%4)*19-(102+i%4*11)*move,yy=241+(i%3)*5-3*move;
        shape(ctx,`M${xx-5} ${yy} Q${xx-1} ${yy-7} ${xx+5} ${yy-3} Q${xx+3} ${yy+4} ${xx-5} ${yy} Z`,'#c4a36a','#96855e',.8);
      }
    }
  }

  function softstepSpeech(t,a,b){const q=Math.max(0,Math.min(1,(t-a)/(b-a)));return q*q*(3-2*q);}
  function tallyRod(ctx,x,y,a,len=79){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    const mat=ctx.createLinearGradient(0,-5,0,5);mat.addColorStop(0,'#9b7950');mat.addColorStop(.4,'#dcc18e');mat.addColorStop(1,'#b78d5d');
    shape(ctx,`M${-len/2} -4 Q${-len/2-2} 0 ${-len/2} 4 L${len/2} 4 Q${len/2+2} 0 ${len/2} -4 Z`,mat,'#815c39',1.15);
    shape(ctx,`M${-len/2+6} -1 L${len/2-6} -1`,null,'#eedbb4',.8);ctx.restore();
  }
  function rodGrip(ctx,x,y,mirror,ang,color){
    ctx.save();ctx.translate(x,y);ctx.scale(mirror,1);ctx.rotate(ang);
    shape(ctx,'M-142 -25 L-52 -18 L-42 14 L-140 31 Z',color,ink,1.6);
    shape(ctx,'M-57 -19 L-40 -16 L-35 11 L-49 17 Z','#bca374',ink,1.1);
    shape(ctx,'M-42 -16 Q-22 -20 -12 -14 L9 -11 Q15 -7 10 -3 L-8 -3 Q1 0 5 4 L8 13 Q3 18 -2 13 L-13 9 Q-14 17 -26 13 L-41 6 Z',skin,'#865b42',1.35);
    shape(ctx,'M-29 -12 Q-19 -8 -16 0 M-9 3 L-14 9 M-4 7 L-7 11',null,'#9f7457',.9);
    ctx.restore();
  }
  function learnRods(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      const wood=ctx.createLinearGradient(0,43,0,271);wood.addColorStop(0,'#5e543c');wood.addColorStop(.5,'#776748');wood.addColorStop(1,'#534838');
      shape(ctx,'M94 38 Q299 29 505 38 L531 254 Q305 275 69 254 Z',wood,'#9b8157',1.5);
      for(let i=0;i<8;i++){const y=55+i*25;shape(ctx,`M${89-i*2} ${y} Q292 ${y+5} ${508+i*2} ${y-2}`,null,'#aa8e5c55',1.2);}
      shape(ctx,'M71 254 Q305 275 531 254 L527 265 Q302 283 74 265 Z','#514432','#9f855d',1);
      // Two separated study spaces: a model arrangement, then a learner's working area.
      shape(ctx,'M237 45 L363 45 L373 121 L227 121 Z','#aa946260','#c4ae7c',1.25);
      shape(ctx,'M125 130 L475 130',null,'#c7b58a80',1.5);
      shape(ctx,'M235 145 L365 145 L379 244 L221 244 Z','#aa946252','#c4ae7c',1.25);
    }
    // The existing model is clearly visible and unchanged. The two hands
    // arrange the loose lower pair to match the same slant and angle.
    tallyRod(ctx,300,83,.70,80);tallyRod(ctx,300,83,-.70,80);
    const q=softstepSpeech(t,.35,1.65),r=softstepSpeech(t,1.45,2.85);
    const lx=216+84*q,ly=170+26*q,rx=382-82*r,ry=221-25*r;
    const a=-.04+.74*q,b=.08-.78*r;
    tallyRod(ctx,lx,ly,a,80);tallyRod(ctx,rx,ry,b,80);
    const gripA={x:lx-Math.cos(a)*27,y:ly-Math.sin(a)*27},gripB={x:rx+Math.cos(b)*27,y:ry+Math.sin(b)*27};
    const slip=softstepSpeech(t,2.9,3.35);
    // Both smaller hands release the copied pair so the finished model and
    // finished practice arrangement can be compared at a glance.
    ctx.save();ctx.translate(gripA.x-26*slip,gripA.y+4*slip);ctx.scale(.79,.79);rodGrip(ctx,0,0,1,.19,'#a3aa8d');ctx.restore();
    ctx.save();ctx.translate(gripB.x+26*slip,gripB.y+3*slip);ctx.scale(.79,.79);rodGrip(ctx,0,0,-1,-.14,'#cdbd9b');ctx.restore();
    if(slip<.15){ellipse(ctx,gripA.x+3,gripA.y,4.8,3.8,skin);ellipse(ctx,gripB.x-3,gripB.y,4.8,3.8,skin);}
  }
  function teachRods(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M83 238 L516 238',null,'#c8ae7844',1.2);
      shape(ctx,'M105 239 L105 75 L128 57 L472 57 L495 75 L495 239',null,'#b9a47c39',4);
      shape(ctx,'M127 57 L300 32 L472 57',null,'#b9a47c39',3);
      ellipse(ctx,154,248,84,7,'#13221b77');ellipse(ctx,447,248,69,6,'#13221b77');
    }
    discussionPerson(ctx,145,166,1.29,1,t,{color:'#a8b49a',talk:.3+.4*Math.sin(t*7),gesture:false});
    discussionPerson(ctx,457,196,.90,-1,t,{color:'#d7c4a3',listen:false,talk:0,gesture:false});
    const table=ctx.createLinearGradient(0,149,0,232);table.addColorStop(0,'#917b57');table.addColorStop(1,'#544631');
    shape(ctx,'M200 164 L400 164 L433 194 L167 194 Z',table,'#d5b789',1.6);
    shape(ctx,'M172 195 L428 195 L422 207 L178 207 Z','#63533d', '#aa8b60');
    shape(ctx,'M187 207 L193 240 L205 240 L205 207 M396 207 L396 240 L408 240 L414 207', '#746144','#c2a77a',1.3);
    // Teacher points to two crossed rods, not to the child; student arranges the equivalent pair.
    tallyRod(ctx,249,179,-.24,51);tallyRod(ctx,249,179,.24,51);
    const v=softstepSpeech(t,.7,2.35);tallyRod(ctx,358,179,.30,51);tallyRod(ctx,372-14*v,184-5*v,-.69+.40*v,51);
    // Both arms join real shoulders, elbows and hands visibly touch teaching stick and rod.
    const tipY=174-5*Math.sin(t*3),px=220+8*Math.sin(t*2);
    shape(ctx,`M153 125 Q173 120 181 138 L${px} ${tipY-29} L${px-4} ${tipY-17} L172 154 L144 142 Z`,'#a8b49a',ink,1.4);
    ellipse(ctx,px,tipY-24,8,5,skin);
    shape(ctx,`M${px} ${tipY-24} L248 ${tipY}`,null,'#c5a772',4);
    const hx=374-14*v,hy=176-5*v;
    shape(ctx,`M449 160 Q430 154 420 165 L${hx+4} ${hy-7} L${hx} ${hy+2} L417 177 L454 171 Z`,'#d7c4a3',ink,1.3);
    ellipse(ctx,hx+1,hy-2,6,4,skin);
  }
  function visitorStanding(ctx,x,y,fl,t,variant){
    ctx.save();ctx.translate(x,y);ctx.scale(fl,1);
    const motion=softstepSpeech(t,.3,1.6);
    walkingLeg(ctx,.08,0,'#ac9877');ctx.save();ctx.translate(-15,0);walkingLeg(ctx,-.10,0,'#c5b28f');ctx.restore();
    shape(ctx,'M-20 -64 Q-5 -73 17 -60 L30 12 Q5 22 -32 10 L-31 -32 Z',variant?'#b7bda0':bone,ink,1.6);
    shape(ctx,'M-30 -20 Q0 -13 24 -21 L26 -12 Q0 -5 -28 -13 Z',copper,ink,1.2);
    shape(ctx,'M-19 -58 L14 -20 M-18 -9 L-18 11 M11 -8 L15 12',null,'#a39172',1.25);
    dialogueHead(ctx,-1,-92,.98,1,variant?.6+.35*Math.sin(t*10):0,false);
    const hx=variant?17-14*motion:30,hy=variant?-17-34*motion:-24;
    shape(ctx,`M-20 -51 Q-34 -37 -19 -17 L-3 -11 L${hx} ${hy+4} L${hx-3} ${hy-5} L-5 -24 L-9 -45 Z`,variant?'#aab499':'#d2c3a4',ink,1.5);
    ellipse(ctx,hx+1,hy,8,5,skin);
    ctx.restore();
  }
  function selfName(ctx,t,showContext){
    if(showContext){
      const sky=ctx.createLinearGradient(0,0,0,300);sky.addColorStop(0,'#132626');sky.addColorStop(1,'#22342f');ctx.fillStyle=sky;ctx.fillRect(0,0,600,300);
      for(let i=0;i<30;i++)ellipse(ctx,(i*113+28)%600,(i*47+16)%124, .8+(i%3)*.25,.8+(i%3)*.25,'#c0bf9b80');
      shape(ctx,'M0 230 Q121 195 300 232 T600 218 L600 300 L0 300Z','#182620');
      shape(ctx,'M100 252 Q304 242 506 252',null,'#b29b6660',2);
    }
    // Crescent is the evening component, retained in the isolated subject.
    ctx.save();ctx.translate(300,40);ctx.scale(.77,.77);ctx.rotate(-.37);
    shape(ctx,'M18 -32 A34 34 0 1 0 16 32 Q-7 7 18 -32Z','#e7d7a4','#f4dfac',1.2);ctx.restore();
    const x=190+17*softstepSpeech(t,0,1.05),y=410-17*softstepSpeech(t,0,1.05);
    if(showContext){ellipse(ctx,x,251,47,6,'#101b166f');ellipse(ctx,y,251,44,6,'#101b166f');}
    visitorStanding(ctx,x,165,1,t,true);visitorStanding(ctx,y,165,-1,t,false);
    speechWaves(ctx,x+38,89,t,1,81,.8);
  }
  function reportDeer(ctx,x,y,s,t) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    ellipse(ctx,0,-17,31,15,'#af936a');
    shape(ctx,'M18 -17 Q24 -38 27 -43 L38 -40 L43 -32 L37 -28 Q32 -26 27 -28 L24 -11 Z','#c4a375','#77694d',1.25);
    shape(ctx,'M26 -43 L22 -54 L23 -61 M30 -52 L17 -58 M34 -43 L39 -56 L39 -63 M39 -54 L47 -59',null,'#d5c39c',2.2);
    shape(ctx,'M26 -42 L17 -48 L23 -37 M36 -40 L43 -46 L41 -37', '#c4a375','#77694d',1);
    ellipse(ctx,38,-36,2,2,ink);
    for(const [dx,dy] of [[-20,0],[-9,3],[15,2],[24,0]])shape(ctx,`M${dx} -7 L${dx+2} ${24+dy} L${dx+6} ${25+dy}`,null,'#ab926b',4.3);
    shape(ctx,'M-28 -22 Q-42 -31 -40 -19 Q-35 -14 -28 -15 Z','#d5bd94','#9b7c58',1);
    for(let i=0;i<5;i++)ellipse(ctx,-20+i*9,-21+Math.sin(i)*3,2.2,1.5,'#e3d0a7');ctx.restore();
  }
  function reportNews(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M0 206 Q87 133 182 192 Q273 144 347 188 L600 205 L600 300 L0 300 Z','#2e463b');
      shape(ctx,'M395 142 Q455 119 600 130 L600 194 Q487 159 395 185 Z','#435548');
      shape(ctx,'M470 136 L470 59 M470 71 L451 53 M470 86 L485 65 M568 137 L568 53 M568 72 L549 53 M568 89 L585 70',null,'#79906a',4);
      ellipse(ctx,457,53,18,10,'#617d60');ellipse(ctx,483,65,17,10,'#617d60');ellipse(ctx,554,53,18,11,'#617d60');ellipse(ctx,582,70,16,9,'#617d60');
      ellipse(ctx,205,248,94,7,'#12211b77');ellipse(ctx,418,247,96,7,'#12211b77');
      shape(ctx,'M474 144 Q527 138 600 145',null,'#abb08166',1.2);
    }
    const arrive=softstepSpeech(t,0,.7);
    // Scout arrives, kneels, and gestures toward the animal; king listens.
    discussionPerson(ctx,175+23*arrive,168,1.28,1,t,{color:'#a3b091',talk:.6+.33*Math.sin(t*8),gesture:false});
    discussionPerson(ctx,394,174,1.25,-1,t,{color:'#d6c4a3',listen:false,talk:0,gesture:false});
    if(showContext)ellipse(ctx,535,144,35,4,'#26382e');reportDeer(ctx,535,122,.84,t);
    // The scout's forearm points upward toward the deer, connected to the visible shoulder.
    const lift=softstepSpeech(t,.8,1.8),ex=270+31*lift,ey=135-30*lift;
    shape(ctx,`M195 128 Q188 146 204 154 L239 151 L${ex} ${ey+4} L${ex-5} ${ey-4} L234 133 L220 121 Z`,'#a3b091',ink,1.5);
    shape(ctx,`M${ex-3} ${ey+3} l4 -10 q1 -4 4 -4 l9 -3 q4 0 2 4 l-8 5 l-2 8 z`,skin,'#986c4d',1.2);
    speechWaves(ctx,245,77,t,1,100,.72);
  }

  function filialSupport(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    const step=settle(Math.max(0,t-.3),2.6),ax=235+49*step,ox=ax+96;
    if(showContext){ellipse(ctx,ax+10,250,70,5,'#101a1566');ellipse(ctx,ox,250,59,5,'#101a1566');}
    const walking=.23*Math.sin(t*4.8)*(1-step);
    // Adult son at elder's side, both stand on the same floor.
    ctx.save();ctx.translate(ax,166);
    walkingLeg(ctx,-.22+walking,.20,'#b6a283');ctx.save();ctx.translate(-13,0);walkingLeg(ctx,.22-walking,.08,'#cbbd9f');ctx.restore();
    shape(ctx,'M-19 -62 Q-6 -70 18 -56 L25 12 Q0 19 -30 8 L-24 -36 Z','#ded0b3',ink,1.6);
    shape(ctx,'M-25 -12 H23 L25 -3 H-25 Z','#cdaa7d','#8d7556',1.2);
    profileHead(ctx,2,-87,.85);
    ctx.restore();
    // Elder with bent spine, carefully planted feet, grey hair/beard, no staff:
    // the younger figure supplies support, matching the component contrast.
    ctx.save();ctx.translate(ox,175);
    walkingLeg(ctx,.14+walking,.12,'#8c826c');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.16-walking,.21,'#ac9e84');ctx.restore();
    shape(ctx,'M-22 -55 Q-26 -72 -7 -74 Q14 -69 25 -48 Q38 -14 23 7 L-24 6 Q-22 -15 -21 -36 Z','#aab19b',ink,1.8);
    shape(ctx,'M-20 -60 Q-6 -43 14 -26 M-17 -11 Q4 -5 24 -11',null,'#79836e',1.2);
    profileHead(ctx,19,-79,.76,true);
    // Elder's visible bent forearm, resting on younger person's offered wrist.
    shape(ctx,'M-19 -46 Q-32 -37 -31 -22 L-53 -13 L-60 -21 L-44 -30 L-38 -44 Z','#b9bea9',ink,1.5);
    ellipse(ctx,-55,-17,7,5.7,skin);
    ctx.restore();
    // First supporting hand placed behind the shoulder; second at the forearm.
    shape(ctx,`M${ax+13} 107 Q${ax+29} 99 ${ax+45} 113 L${ox-17} 119 L${ox-16} 129 L${ax+35} 127 L${ax+15} 121 Z`, '#d3c6a9',ink,1.5);
    ellipse(ctx,ox-16,124,8,5.5,skin);
    shape(ctx,`M${ax-17} 115 Q${ax+1} 105 ${ax+9} 131 L${ox-50} 154 L${ox-49} 164 L${ax+3} 153 L${ax-20} 135 Z`,'#e1d2b4',ink,1.5);
    ellipse(ctx,ox-50,159,8.2,5.5,skin);
    shape(ctx,`M${ox-55} 161 l8 -3 M${ox-19} 125 l6 -3`,null,'#9a775b',1.1);
  }

  function digStake(ctx,t,showContext){
    if(showContext){backdrop(ctx);}
    const push=settle(Math.max(0,t-.5),1.2),lever=settle(Math.max(0,t-1.82),1.10);
    const alpha=-.08-.37*lever,sy=109+push*18-4*lever,sx=307-12*lever;
    // Close view of a patch of ground and loosening soil, not a farming tableau.
    shape(ctx,'M112 221 Q171 214 227 223 Q300 216 365 224 Q442 214 488 223 L505 266 H94 Z','#8f7653','#b3a07a',1.7);
    shape(ctx,'M94 266 H505 L482 280 H109 Z','#655136','#9e835f',1.3);
    const hole=22*push+18*lever;
    ellipse(ctx,302,235,12+hole*.70,5+hole*.23,'#504331');
    for(let j=0;j<10;j++){
      const x=144+j*32,y=249+(j%3)*4;
      shape(ctx,`M${x} ${y} q8 -5 13 1 q-8 5 -13 -1 Z`,'#b2976e','#80674c',.8);
    }
    ctx.save();ctx.translate(sx,sy);ctx.rotate(alpha);
    shape(ctx,'M-10 -78 Q0 -84 12 -78 L11 87 L0 116 L-9 88 Z','#a17c4c','#604b34',2.1);
    shape(ctx,'M-5 -74 Q0 -30 -4 25 M3 -68 L6 86 L0 107',null,'#c4a77b',1.4);
    ctx.restore();
    // Hands always follow the exact shaft transform.
    function point(y){return [sx-Math.sin(alpha)*y,sy+Math.cos(alpha)*y];}
    const [ux,uy]=point(-42),[lx,ly]=point(5);
    function grasp(x,y,right){
      ctx.save();ctx.translate(x,y);ctx.scale(right?-1:1,1);
      shape(ctx,'M-141 -35 L-58 -10 L-25 -13 Q-10 -23 9 -17 Q24 -16 22 -5 L19 19 Q4 28 -20 20 L-45 11 L-141 0 Z',skin,'#83654e',1.7);
      shape(ctx,'M-143 -39 L-73 -23 L-82 13 L-145 -3 Z','#c4b79a',ink,1.5);
      for(let i=0;i<3;i++)shape(ctx,`M-4 ${-13+i*9} Q10 ${-15+i*9} 18 ${-7+i*9}`,null,'#96745a',1.1);
      shape(ctx,'M-25 -14 Q-12 -32 2 -23 L11 -12 Q17 -4 9 0 Q0 3 -5 -8 L-15 -13 Q-20 -5 -25 -14 Z',skin,'#83654e',1);
      ctx.restore();
    }
    grasp(ux,uy,false);grasp(lx,ly,true);
    // Spade breaks a few clods. Finite motion settles after levering.
    if(push>.1)for(let k=0;k<8;k++){
      const dx=(k%2?1:-1)*(12+(10+k*3)*lever),dy=-12*Math.sin(lever*Math.PI)*(1+k%3*.3);
      const x=304+dx,y=232+(k%3)*6+dy;
      shape(ctx,`M${x-5} ${y} q2 -7 8 -3 q4 5 -3 7 Z`,'#aa8c62','#6f593e',.9);
    }
  }

  function mealBowl(ctx,x,y,scale){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    ellipse(ctx,0,-5,30,10,'#9d8a58');ellipse(ctx,0,-7,24,7,'#e2c894');
    for(let i=0;i<9;i++){ellipse(ctx,-17+i*4,(i%3-1)*3-7,2,1.1,'#f1d9ae');}
    shape(ctx,'M-29 -4 Q-25 20 -13 23 H13 Q25 20 29 -4 Q0 9 -29 -4 Z','#a9784c','#604a35',1.7);
    shape(ctx,'M-24 3 Q0 12 24 3 M-14 22 H14',null,'#ddc496',1.1);
    ctx.restore();
  }
  function youngChild(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,277,251,163,6,'#11201966');}
    // Three distinct ages: old man, server, and much smaller child.
    const pass=settle(Math.max(0,t-.52),1.57);
    ctx.save();ctx.translate(136,171);
    walkingLeg(ctx,.12,.1,'#a99a7c');ctx.save();ctx.translate(-12,0);walkingLeg(ctx,-.12,.12,'#c0b39a');ctx.restore();
    shape(ctx,'M-23 -54 Q-22 -75 -1 -71 Q27 -60 32 -17 L25 13 L-24 7 Z','#c1b39a',ink,1.7);
    profileHead(ctx,16,-79,.77,true);
    shape(ctx,'M-15 -43 Q-8 -47 4 -31 L31 -27 L32 -16 L7 -17 Q-11 -24 -16 -38 Z',bone,ink,1.3);ellipse(ctx,30,-21,8,5.7,skin);
    ctx.restore();
    mealBowl(ctx,176,151,.66);
    ctx.save();ctx.translate(290,169);
    walkingLeg(ctx,-.10,.1,'#90846b');ctx.save();ctx.translate(-13,0);walkingLeg(ctx,.1,.1,'#b3a58c');ctx.restore();
    shape(ctx,'M-22 -65 Q-7 -73 14 -56 L31 -13 L22 11 L-27 7 L-31 -31 Z','#aeb89e',ink,1.7);
    shape(ctx,'M-24 -8 H25 V1 H-25 Z','#c6a77e','#8b765a',1.1);
    profileHead(ctx,0,-91,.86);ctx.restore();
    if(showContext){
      shape(ctx,'M208 201 L259 201 L269 216 L198 216 Z','#a48863','#c4ab81',1.2);shape(ctx,'M208 216 L206 239 M260 216 L262 239',null,'#a1855d',5);
      mealBowl(ctx,235,194,.65);
    }
    // Child's own hands already wait to receive; torso stays visibly smaller.
    const cx=422,cy=201;
    ctx.save();ctx.translate(cx,cy);
    shape(ctx,'M-21 5 L20 5 L24 27 L21 45 H5 L1 21 L-3 45 H-22 L-24 28 Z','#b4a083',ink,1.4);
    shape(ctx,'M-17 -43 Q0 -51 17 -42 L28 -26 L23 10 Q0 13 -24 9 L-29 -27 Z','#ead7bc',ink,1.6);
    ctx.save();ctx.scale(-1,1);profileHead(ctx,0,-63,.78);ctx.restore();
    const reach=8*pass;
    shape(ctx,`M-17 -38 Q-32 -32 -34 -23 L${-38-reach} -13 L${-26-reach} -8 L-14 -20 L-7 -32 Z`,'#ded0b5',ink,1.4);
    ellipse(ctx,-35-reach,-11,7,5,skin);
    shape(ctx,`M15 -32 Q8 -18 -9 -10 L${-28-reach} -6 L${-30-reach} 3 L-6 3 L21 -16 Z`,'#ead7bc',ink,1.4);
    ellipse(ctx,-29-reach,-1,7,5,skin);
    ctx.restore();
    const bx=333+53*pass,by=140+48*pass;
    const retract=settle(Math.max(0,t-2.33),.65);
    const hx=bx-18-26*retract,hy=by+11-31*retract;
    shape(ctx,`M289 105 Q307 102 319 122 L${hx-5} ${hy-6} L${hx+2} ${hy+5} L307 143 L283 125 Z`,'#c5cfb4',ink,1.4);
    ellipse(ctx,hx,hy,8,6.2,skin);
    mealBowl(ctx,bx,by,.65);
  }

  function doorQuestion(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M47 251 L47 76 L300 22 L553 76 L553 251 Z','#415345','#899775',1.3);
      shape(ctx,'M38 83 L300 14 L562 83 L550 94 L300 35 L50 94 Z','#877956','#c1ad7c',1.4);
      for(let i=0;i<7;i++)shape(ctx,`M58 ${110+i*18} L235 ${110+i*18} M365 ${110+i*18} L545 ${110+i*18}`,null,'#74836966',1);
      shape(ctx,'M248 252 Q300 245 357 252 L370 263 L232 263 Z','#776b51','#aa9871',1.2);
      ellipse(ctx,163,252,82,6,'#12211b66');ellipse(ctx,443,252,78,6,'#12211b66');
    }
    const open=softstepSpeech(t,.65,1.55);
    shape(ctx,'M241 251 L241 80 L359 80 L359 251 Z','#27392f','#c4af7e',3);
    shape(ctx,'M233 254 L233 73 L367 73 L367 254 M233 73 L367 73',null,'#b39360',8);
    shape(ctx,'M245 80 L355 80 M246 249 L354 249',null,'#d0b885',2);
    const edge=242+111*open;
    const leaf=ctx.createLinearGradient(edge,0,359,0);leaf.addColorStop(0,'#9b8057');leaf.addColorStop(1,'#735c3c');
    shape(ctx,`M359 84 L${edge} ${86+25*open} L${edge} ${246-8*open} L359 248 Z`,leaf,'#ba9c67',1.5);
    for(let i=1;i<5;i++){const x=edge+(359-edge)*i/5;shape(ctx,`M${x} ${86+(1-i/5)*25*open} L${x} ${246-(1-i/5)*8*open}`,null,'#d5b98288',1);}
    for(const y of [126,204])shape(ctx,`M${edge} ${y+6*open} L359 ${y}`,null,'#6d5a3f',4);
    ellipse(ctx,edge+11*(1-open),163,3.7,3.7,'#c3b46e');
    visitorStanding(ctx,163,168,1,t,open>.90);
    if(open<.98){
      // Bent arm extends to tap the closed wooden leaf, knuckles touch it.
      const knock=.5+.5*Math.sin(t*14),hx=232-4*knock;
      shape(ctx,`M170 129 Q181 123 190 141 L${hx} 146 L${hx} 158 L193 154 L166 140 Z`,'#d2c3a4',ink,1.4);
      ellipse(ctx,hx+4,153,6.7,6.0,skin);
      if(t<.6&&knock>.8)shape(ctx,'M243 143 L249 136 M243 155 L252 154',null,'#e6c896',1.2);
    }
    if(open>.1){ctx.save();ctx.globalAlpha=Math.min(1,open*1.45);
      ctx.translate(313+9*(1-open),181);ctx.scale(.78,.78);visitorStanding(ctx,0,0,-1,t,false);
      ctx.restore();
    }
    if(open>.9){speechWaves(ctx,204,91,t,1,64,.84);
      // Speaking hand shown at chest height while open doorway remains visible.
      const tilt=.5+.5*Math.sin(t*5);
      shape(ctx,`M176 130 Q188 126 197 139 L225 ${126+5*tilt} L227 ${136+5*tilt} L194 150 L167 141 Z`,'#d2c3a4',ink,1.4);
      ellipse(ctx,228,132+5*tilt,7,4,skin);
    }
  }
  function nodAssent(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,163,249,105,6,'#14211b60');ellipse(ctx,425,249,108,6,'#14211b60');}
    // A requester lifts an open palm, then the listener visibly nods twice.
    ctx.save();ctx.translate(171,164);
    shape(ctx,'M-57 74 Q-61 20 -31 -14 L-16 -28 L23 -27 Q62 -3 58 74 Z','#a8b39a',ink,1.5);
    shape(ctx,'M-28 -15 L22 23 M-37 61 L38 61',null,'#88947e',1.3);
    dialogueHead(ctx,0,-54,1.95,1,t<1.15?.55+.4*Math.sin(t*10):0,false);
    const palm=softstepSpeech(t,.1,.8),hx=55+21*palm,hy=15-26*palm;
    shape(ctx,`M-23 -10 Q-35 9 -17 30 L15 38 L${hx} ${hy+7} L${hx-4} ${hy-7} L12 19 L-9 0 Z`,'#b4bd9e',ink,1.5);
    shape(ctx,`M${hx-4} ${hy+5} q3 -13 9 -14 l13 -1 q8 1 4 6 l-11 4 q5 4 2 7 l-10 3 z`,skin,'#946346',1.15);
    ctx.restore();
    const p=Math.max(0,t-1.0),q=Math.max(0,Math.min(1,p/2.15));
    const nodAngle=-.38*Math.sin(Math.PI*q*2)**2-.11*softstepSpeech(t,2.9,3.35);
    ctx.save();ctx.translate(428,163);
    shape(ctx,'M-60 75 Q-65 22 -30 -17 L-17 -27 L20 -26 Q63 -2 61 75 Z',bone,ink,1.5);
    shape(ctx,'M-30 -14 L23 25 L34 -13 M-25 61 L45 61',null,'#9d8970',1.35);
    // Neck pivot remains in contact with torso during the nod. The head tilts
    // downward twice in the same direction without moving the body.
    ctx.save();ctx.translate(0,-22);ctx.rotate(nodAngle);dialogueHead(ctx,0,-36,1.95,-1,0,false);ctx.restore();
    const accept=softstepSpeech(t,2.15,2.9);
    const ax=-18+9*accept,ay=36-34*accept;
    shape(ctx,`M34 -4 Q46 17 28 32 L9 40 L${ax} ${ay+6} L${ax-5} ${ay-5} L10 23 L17 7 Z`,'#d3c3a4',ink,1.45);
    ellipse(ctx,ax-3,ay,8,5,skin);
    ctx.restore();
    if(t<1.2)speechWaves(ctx,237,135,t,1,64,.8);
  }
  function rulingLord(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M90 244 L90 23 L509 23 L509 244 M86 23 L513 23',null,'#a2926b',5);
      shape(ctx,'M57 16 L300 6 L543 16 L533 27 L67 27 Z','#857351','#baa872',1.6);
      shape(ctx,'M117 69 Q188 56 206 67 L206 223 L117 223 Z','#61746255');
      shape(ctx,'M394 67 Q430 59 483 69 L483 223 L394 223 Z','#61746255');
      ellipse(ctx,160,251,67,6,'#101c1766');ellipse(ctx,442,251,68,6,'#101c1766');
    }
    // Raised mat and low platform distinguish the lord's role from visitors.
    shape(ctx,'M220 189 L382 189 L410 225 L194 225 Z','#a99568','#c9b482',1.5);
    shape(ctx,'M194 225 L410 225 L409 237 L195 237 Z','#76654a','#b79565',1.2);
    for(let x=210;x<=390;x+=12)shape(ctx,`M${x} 226 l0 9`,null,'#9f8b5d',.7);
    discussionPerson(ctx,289,149,1.10,1,t,{color:'#98a889',talk:.52+.40*Math.sin(t*9),gesture:false});
    // An upright staff is visibly held by a closed fist at mid-height;
    // the staff is an emblem of authority, not an instrument of violence.
    const raise=softstepSpeech(t,.25,1.15),sx=259,top=91-12*raise;
    shape(ctx,`M${sx} ${top} L${sx} 212`,null,'#dabb83',5);
    shape(ctx,`M${sx} ${top} q-14 -2 -12 -10 q8 -11 15 -3 q5 4 -3 13 Z`,'#b59c68','#ead1a1',1.1);
    shape(ctx,`M282 129 Q263 145 271 164 L${sx+3} ${172-7*raise} L${sx-6} ${166-7*raise} L257 154 L272 130 Z`,'#a7b79c',ink,1.4);
    ellipse(ctx,sx,167-7*raise,7.5,5.5,skin);
    shape(ctx,`M${sx-3} ${164-7*raise} l7 2 m-7 1 l7 1`,null,'#946348',.95);
    discussionPerson(ctx,137,207,.83,1,t,{color:'#d4c6a8',talk:0,gesture:false});
    discussionPerson(ctx,461,207,.83,-1,t,{color:'#c6b997',talk:0,gesture:false});
    speechWaves(ctx,330,64,t,1,62,.76);
  }

  function followWalk(ctx,t,showContext){
    const p=Math.min(1,t/3.1),travel=p*p*(3-2*p),ax=415-123*travel,bx=ax+111;
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M0 191 L96 147 L183 184 L293 137 L396 173 L510 136 L600 174 V263 H0 Z','#465e4d','#81967b',1.4);
      shape(ctx,'M0 244 L600 244 L600 298 L0 283 Z','#a48d68','#c4b18c',1.4);
      for(let i=0;i<18;i++){
        const xx=24+i*32,yy=225+(i%3)*5;
        shape(ctx,`M${xx} ${yy} l-4 -8 m4 8 l5 -9`,null,'#92a480',1.45);
      }
      // Trail of footprints remains fixed in the landscape.
      for(let i=0;i<5;i++)if(ax<441-i*23){
        ctx.save();ctx.translate(441-i*23,251+(i%2)*6);ctx.scale(.15,.078);footprint(ctx,0,0,-Math.PI/2,'#75674e');ctx.restore();
      }
    }
    const tt=Math.min(t,3.35),br=Math.min(1,Math.max(0,(tt-2.12)/1.08));
    const internal=404-(Math.min(tt,2.12)+1.08*(br-br**2/2))*38;
    ctx.save();ctx.translate(ax-internal*.82,245-246*.82);ctx.scale(.82,.82);person(ctx,t,false);ctx.restore();
    // Follower's slightly lower scale and path offset distinguish front/back.
    ctx.save();ctx.translate(bx-internal*.74,251-246*.74);ctx.scale(.74,.74);person(ctx,t,false);ctx.restore();
  }
  function playTogether(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,251,143,5,'#11201966');}
    // Two distinct sitting figures facing one another; mother and child play.
    ctx.save();ctx.translate(-83,0);kneelingFigure(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(378,202);ctx.scale(-1,1);
    shape(ctx,'M-20 7 Q4 6 24 17 Q33 35 4 38 H-28 L-31 27 Z','#bba68b',ink,1.6);
    shape(ctx,'M-17 -37 Q-3 -51 17 -39 L27 -13 L23 14 Q0 23 -22 13 L-28 -20 Z','#e1d1b4',ink,1.5);
    profileHead(ctx,-2,-64,.8);
    // Both hands turn toward the ball.
    shape(ctx,'M-17 -30 Q-28 -22 -14 -11 L23 -3 L27 -11 L5 -18 L-2 -32 Z','#d7c6a8',ink,1.4);
    ellipse(ctx,27,-7,7,4.8,skin);
    shape(ctx,'M10 -31 Q23 -25 25 -15 L14 -9 L2 -14 Z','#e5d4b9',ink,1.3);ellipse(ctx,15,-13,6.4,4.8,skin);
    ctx.restore();
    const pass=Math.min(1,Math.max(0,(t-.52)/1.78)),r=pass*pass*(3-2*pass),bx=229+117*r,by=227;
    const ball=ctx.createRadialGradient(bx-4,by-5,2,bx,by,18);ball.addColorStop(0,'#dfbc89');ball.addColorStop(1,'#a77f50');
    ellipse(ctx,bx,by,17,16,ball);
    ctx.save();ctx.translate(bx,by);ctx.rotate(3.8*r);shape(ctx,'M-13 0 Q0 -17 13 0 M-13 0 Q0 17 13 0 M0 -15 Q-7 0 0 15',null,'#f2d6ae',1.2);ctx.restore();
    if(showContext)ellipse(ctx,bx,244,16,3,'#0f19153f');
    // The mother initiates the roll with the right hand, then withdraws it.
    const pull=settle(Math.max(0,t-1.0),.65);
    if(pull<.985){
      const hx=bx-13-38*pull,hy=by-10-39*pull;
      shape(ctx,`M192 159 Q207 152 212 171 L${hx-9} ${hy-6} L${hx+1} ${hy+3} L199 186 L188 169 Z`,'#d4c5a6',ink,1.3);
      ellipse(ctx,hx,hy,7,5,skin);
    }
    // Reach down toward the ball at the end rather than leaving it floating.
    const reach=settle(Math.max(0,t-2.1),.8);
    if(reach>.1){
      shape(ctx,`M367 178 Q355 185 359 198 L${354-8*reach} ${202+17*reach} L${363-9*reach} ${203+15*reach} Q372 189 376 182 Z`,'#d8c8ae',ink,1.3);
      ellipse(ctx,355-6*reach,202+17*reach,6.7,4.8,skin);
    }
  }
  function rememberFather(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    const reverence=settle(t,1.6),memory=settle(Math.max(0,t-.48),1.25);
    // Hanging bronze bell, symbolic subject of the quoted inscription.
    shape(ctx,'M338 44 L468 44 L468 56 L337 56 Z','#9f7850','#d4b88c',2);
    shape(ctx,'M343 55 V247 H333 V55 Z M467 55 H477 V247 H467 Z','#96784f','#c3a57b',1.4);
    shape(ctx,'M386 56 L386 89 M420 56 L420 89',null,'#d4b587',3);
    shape(ctx,'M389 84 Q402 72 415 84 L416 96 L389 96 Z','#b5a17b','#4b6652',1.7);
    const patina=ctx.createLinearGradient(375,99,436,203);patina.addColorStop(0,'#b4aa78');patina.addColorStop(.45,'#718d72');patina.addColorStop(1,'#3b6356');
    shape(ctx,'M382 92 Q400 86 421 92 Q437 149 441 193 Q405 217 362 193 Q369 147 382 92 Z',patina,'#c5b782',2.2);
    shape(ctx,'M373 119 Q403 112 431 119 M366 174 Q401 182 437 173 M367 190 Q403 201 437 191',null,'#dcc694',2);
    for(let i=0;i<3;i++)for(let j=0;j<4;j++)ellipse(ctx,383+j*13,133+i*13,2.8,3.1,'#d0bd8b');
    shape(ctx,'M383 198 Q401 205 420 198',null,'#677969',1.6);
    // Seated worshipper bows and respectfully joins hands; not a ritual reconstruction.
    ctx.save();ctx.translate(249,211);
    shape(ctx,'M-24 -2 Q-2 -4 25 7 Q40 15 54 29 H-27 Z','#b59d7e',ink,1.5);
    shape(ctx,`M-19 -59 Q-2 -63 18 -43 L33 7 L-23 12 Q-12 -17 -26 -36 Z`,'#d5c6a8',ink,1.8);
    shape(ctx,'M-12 -4 L26 0 L28 7 L-16 4 Z',copper,'#9c7950',1.1);
    ctx.save();ctx.translate(20+19*reverence,-72+12*reverence);ctx.rotate(.35*reverence);profileHead(ctx,0,0,.81);ctx.restore();
    shape(ctx,`M-10 -55 Q-20 -45 -4 -28 L27 -20 L${44+5*reverence} -37 L${52+5*reverence} -29 L30 -8 L-12 -18 Z`,'#e5d6b8',ink,1.5);
    ellipse(ctx,49+5*reverence,-32,7,5.2,skin);ellipse(ctx,43+5*reverence,-35,7,5,skin);
    ctx.restore();
    // Soft remembered father-and-child scene as an obviously symbolic vignette.
    {
      ctx.save();ctx.globalAlpha=.18+.73*memory;
      ellipse(ctx,139,88,82,66,'#a8997346');ctx.strokeStyle='#d5bd8c77';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(142,90,81,65,0,0,Math.PI*2);ctx.stroke();
      ctx.save();ctx.translate(119,91);ctx.scale(.52,.52);
      shape(ctx,'M-18 -22 Q-4 -40 24 -29 L36 62 L-27 62 Z','#b5a891',ink,2);profileHead(ctx,6,-57,1.05,true);
      shape(ctx,'M6 -20 Q26 -22 34 2 L53 30 L47 41 L24 21 L-3 -8 Z','#b6ab92',ink,1.7);ellipse(ctx,48,36,9,7,skin);
      ctx.restore();
      ctx.save();ctx.translate(172,110);ctx.scale(.43,.43);shape(ctx,'M-17 -18 L21 -20 L27 38 L-24 38 Z','#ddd0b1',ink,2);ctx.save();ctx.scale(-1,1);profileHead(ctx,0,-42,.8);ctx.restore();ctx.restore();
      ctx.restore();
    }
  }

  function queueFigure28(ctx,x,y,s,flip,t,move,col,older=false) {
    ctx.save();ctx.translate(x,y);ctx.scale(flip*s,s);
    const phase=move?Math.sin(t*5.4):0;
    if(move){
      // Deliberate alternating foot placements, including the raised foot in mid-stride.
      const a=phase*34,b=-phase*34;
      for(const [fx,depth,c] of [[b,Math.max(0,phase)*12,'#ad987a'],[a,Math.max(0,-phase)*12,'#d6c4a5']]){
        const knee=fx*.54,footY=77-depth;
        shape(ctx,`M-10 0 L12 0 L${knee+10} 35 L${fx+7} ${footY-5} L${fx-8} ${footY-5} L${knee-9} 39 Z`,c,ink,1.5);
        shape(ctx,`M${fx-9} ${footY-6} Q${fx+3} ${footY-4} ${fx+12} ${footY-2} L${fx+20} ${footY+2} Q${fx+22} ${footY+7} ${fx+16} ${footY+8} H${fx-10} Z`,shadow,ink,1.2);
      }
    }else{
      walkingLeg(ctx,0,0,'#ad987a');
      ctx.save();ctx.translate(-9,0);walkingLeg(ctx,-.04,0,'#d6c4a5');ctx.restore();
    }
    shape(ctx,'M-19 -61 Q-3 -69 14 -59 Q28 -44 24 -12 L25 9 Q2 15 -27 9 L-27 -34 Z',col,ink,1.8);
    shape(ctx,'M-25 -13 Q0 -10 24 -13 L25 -6 Q0 -2 -26 -6 Z',copper,'#8f7150',1.1);
    shape(ctx,'M-16 -58 L10 -31 M-16 -2 L-19 9 M5 -2 L9 10',null,'#8c7c61',1.2);
    walkingArm(ctx,-.27*phase,col);
    profileHead(ctx,-3,-84,.77,older);
    ctx.restore();
  }
  function leadFirst(ctx,t,showContext) {
    const go=softstepSpeech(t,.10,2.60),x=258-99*go;
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M58 239 Q300 233 543 246 L598 300 H0 Z','#766a4c','#bba779',1.6);
      shape(ctx,'M23 225 Q76 216 106 226 M488 229 l63 -7',null,'#b4a47d',1.4);
      for(let i=0;i<5;i++){const xx=262-i*20;if(x<xx-20){ctx.save();ctx.translate(xx,254+(i%2)*6);ctx.scale(.18,.12);footprint(ctx,0,0,-Math.PI/2,'#4a4635');ctx.restore();}}
    }
    queueFigure28(ctx,464,181,.82,-1,t,false,'#9eab88');
    queueFigure28(ctx,367,181,.88,-1,t,false,'#c1b28e');
    queueFigure28(ctx,x,166,1.02,-1,t+.3,t<2.62,'#e1c49a');
    // The foremost step stays in a warm pool of light and is visibly ahead of the others.
    if(showContext){ctx.save();ctx.globalAlpha=.72;ctx.strokeStyle='#e8bd7c';ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(x-11,249,33+3*Math.sin(t*5),13,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
  }
  function roomEcho(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,248,202,8,'#0e1a1466');}
    // Cutaway timber room, with three solid walls visible and a clear sound path.
    const roof=ctx.createLinearGradient(0,29,0,240);roof.addColorStop(0,'#9e996c');roof.addColorStop(1,'#484f3b');
    shape(ctx,'M103 105 L298 23 L497 105 L471 120 L298 51 L128 120 Z',roof,'#d4bc85',2.2);
    shape(ctx,'M134 113 L298 56 L466 113 L466 231 L134 231 Z','#75694b','#c6b081',1.8);
    shape(ctx,'M148 117 L302 76 L449 117 L449 220 L148 220 Z','#344738','#847c5a',1.9);
    shape(ctx,'M148 220 L449 220 L476 242 L119 242 Z','#908366','#c4aa7c',1.5);
    shape(ctx,'M130 108 V238 H145 V108 Z M450 108 V238 H466 V108 Z','#b49868','#dac18a',1.4);
    for(let i=0;i<5;i++){shape(ctx,`M${158+62*i} 223 L${138+74*i} 239`,null,'#817454',1.1);}
    shape(ctx,'M298 58 V220',null,'#847b58',1.3);
    // Speaker is safely inside the empty room and faces a blank wall.
    queueFigure28(ctx,222,172,.79,1,t,false,'#e5c7a0');
    const mouthX=234,mouthY=113;
    ellipse(ctx,231.5,113.7,2.3,1.3+1.4*Math.abs(Math.sin(t*8)),ink);
    if(showContext){
      const a=(t*0.8)%1;
      for(let i=0;i<4;i++){
        const q=(a+i*.25)%1,dx=25+175*q;
        ctx.save();ctx.strokeStyle=`rgba(242,202,141,${.72*(1-q)+.12})`;ctx.lineWidth=2.3;
        ctx.beginPath();ctx.ellipse(mouthX+dx,mouthY,10+18*q,13+21*q,0,-1.06,1.04);ctx.stroke();ctx.restore();
      }
      if(t>.75){
        for(let i=0;i<3;i++){
          const q=((t-.7)*.65+i*.27)%1,px=434-143*q;
          ctx.save();ctx.strokeStyle=`rgba(164,218,193,${.80*(1-q)+.12})`;ctx.lineWidth=2.1;
          ctx.beginPath();ctx.ellipse(px,153,9+18*q,13+19*q,0,2.06,4.24);ctx.stroke();ctx.restore();
        }
      }
    }else{shape(ctx,'M275 101 Q291 112 275 126 M290 92 Q317 112 290 137',null,'#e9b98c',2.2);}
  }
  function grandchildLine(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,247,214,7,'#13221b66');}
    // Three distinct generations: grandfather, father and young child hold an unbroken thread.
    const stretch=softstepSpeech(t,.30,2.6),xs=[176,303,428],ys=[177,169,206],sc=[.9,1,.60],colors=['#9da98c','#d9c3a1','#b7c0a2'];
    for(let i=0;i<3;i++)queueFigure28(ctx,xs[i],ys[i],sc[i],1,t,false,colors[i],i===0);
    const a=[202,161],b=[327,153],c=[448,190],mid=40*(1-stretch);
    shape(ctx,`M${a[0]-16} ${a[1]} Q255 ${a[1]+12+mid} ${b[0]} ${b[1]} Q387 ${b[1]+44+mid} ${c[0]} ${c[1]} L${c[0]+11} ${c[1]+7}`,null,'#b98347',5.2);
    shape(ctx,`M${a[0]-16} ${a[1]-1} Q255 ${a[1]+11+mid} ${b[0]} ${b[1]-1} Q387 ${b[1]+43+mid} ${c[0]} ${c[1]-1} L${c[0]+11} ${c[1]+6}`,null,'#edc890',2.3);
    for(let i=0;i<3;i++){const [hx,hy]=[a,b,c][i],sx=xs[i]-8,sy=ys[i]-38*sc[i];
      shape(ctx,`M${sx-6} ${sy-7} Q${sx+8} ${sy-12} ${sx+16} ${sy+7} L${hx+2} ${hy-5} L${hx-3} ${hy+8} L${sx+2} ${sy+13} Z`,colors[i],ink,1.25);ellipse(ctx,hx,hy,7*sc[i],5.7*sc[i],skin);}
  }
  function guardHouse(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,308,249,205,5,'#16231a77');}
    // Closed wooden doorway and watchful guardian with hand physically on crossbar.
    const wood=ctx.createLinearGradient(186,76,439,238);wood.addColorStop(0,'#bea478');wood.addColorStop(.6,'#8b754f');wood.addColorStop(1,'#65583e');
    shape(ctx,'M147 94 L306 29 L467 94 L451 108 L306 49 L163 108 Z','#978b62','#d9ba83',2);
    shape(ctx,'M184 100 H428 V243 H184 Z',wood,'#cbbb8b',2.1);
    shape(ctx,'M210 113 H401 V241 H210 Z','#4d4c37','#a88e66',2);
    for(let i=0;i<6;i++){const x=215+i*31;shape(ctx,`M${x} 118 H${x+26} V238 H${x} Z`,i%2?'#8b7350':'#9c855f','#65543a',1.1);shape(ctx,`M${x+7} 126 L${x+7} 228`,null,'#d5b58555',.9);}
    shape(ctx,'M213 154 H401 V167 H213 Z','#c1a16b','#e0c18a',1.4);ellipse(ctx,229,160,3.6,3.6,'#4c4630');ellipse(ctx,385,160,3.6,3.6,'#4c4630');
    queueFigure28(ctx,146,167,1.02,1,t,false,'#b6bd9c');
    const move=softstepSpeech(t,.22,1.7),hx=171+48*move,hy=140+18*move;
    shape(ctx,`M136 115 Q151 108 158 122 L174 140 L${hx} ${hy-7} L${hx+3} ${hy+7} L167 157 L135 141 Z`,'#bcc3a3',ink,1.5);ellipse(ctx,hx,hy,7.6,5.5,skin);shape(ctx,`M${hx-3} ${hy-3} l7 2 m-7 2 l7 1`,null,'#8a6046',1);
  }
  function tenDayCycle(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M75 128 L180 96 L261 134 L356 91 L518 132 V167 H75 Z','#50644e','#7d8b66',1.3);shape(ctx,'M77 162 Q306 151 519 161 L519 176 H77 Z','#8a8561','#b2a172',1.2);}
    // A sun rises and sets ten times while stone counters accumulate in a real tray.
    const days=Math.floor(Math.min(9.999,t/3.35*10)),phase=Math.min(9.999,t/3.35*10)%1;
    const sx=110+380*phase,sy=138-91*Math.sin(phase*Math.PI);
    const glow=ctx.createRadialGradient(sx,sy,8,sx,sy,32);glow.addColorStop(0,'#ffe4ae88');glow.addColorStop(1,'#ffc87800');ellipse(ctx,sx,sy,32,32,glow);ellipse(ctx,sx,sy,15,15,'#efbe7a');
    const tray=ctx.createLinearGradient(0,181,0,268);tray.addColorStop(0,'#ad9569');tray.addColorStop(1,'#71603f');
    shape(ctx,'M139 190 Q300 170 460 190 L479 259 Q300 282 121 259 Z',tray,'#ceb582',2);
    shape(ctx,'M155 198 Q300 184 444 198 L457 248 Q300 263 143 248 Z','#5f513a','#d4b77b',1.6);
    for(let i=0;i<10;i++){const x=179+(i%5)*60,y=212+Math.floor(i/5)*30;
      ellipse(ctx,x,y,18,10,'#3a352977');if(i<days){ellipse(ctx,x,y-3,15,10,i%2?'#e3c89b':'#c1ccb0');shape(ctx,`M${x-9} ${y-7} Q${x} ${y-12} ${x+8} ${y-6}`,null,'#f0dfbb99',1.1);}
    }
    const ix=days,x=179+(ix%5)*60,y=212+Math.floor(ix/5)*30,drop=softstepSpeech(phase,.12,.7),hx=x+29*(1-drop),hy=y-53*(1-drop)-10;
    ellipse(ctx,hx,hy+6,14,9,'#dfc49b');
    if(drop<.95){shape(ctx,`M${hx+5} ${hy-48} L${hx+39} ${hy-50} L${hx+24} ${hy-17} Q${hx+19} ${hy-5} ${hx+3} ${hy+6} L${hx-7} ${hy-3} L${hx+5} ${hy-22} Z`,'#d3bf9b',ink,1.5);ellipse(ctx,hx+1,hy,8,6,skin);}
  }

  // Paired food scenes: same vessel and kneeling body, opposite face directions.
  function mealVessel28(ctx,x,y,full) {
    ctx.save();ctx.translate(x,y);
    const bronze=ctx.createLinearGradient(-42,0,43,55);
    bronze.addColorStop(0,'#b8aa7b');bronze.addColorStop(.45,'#6d8b71');bronze.addColorStop(1,'#3e6155');
    shape(ctx,'M-40 -16 Q-35 18 -15 25 L-11 43 L-24 48 Q0 54 24 48 L11 43 L15 25 Q35 18 40 -16 Z',bronze,ink,1.9);
    ellipse(ctx,0,-16,40,11,'#c9b88d');ellipse(ctx,0,-15,34,7,'#383c2c');
    if(full)for(let i=0;i<18;i++){const x=-27+(i%9)*6.6,y=-16+Math.sin(i*.91)*3-(i>=9?3:0);ellipse(ctx,x,y,3.2,2.5,'#e5c78b');}
    shape(ctx,'M-37 -13 Q0 5 37 -13 M-32 1 Q0 16 32 1 M-19 43 Q0 47 18 43',null,'#d0b789',1.3);
    for(let i=0;i<5;i++)shape(ctx,`M${-25+i*11} 5 l4 6 -4 5 -4 -5 z`,null,'#c4b283',1);
    ctx.restore();
  }
  function seatedMeal28(ctx,t,showContext,done) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,307,255,151,9,'#10191477');shape(ctx,'M162 250 L436 250 L455 261 L145 261 Z','#726448','#bba57c',1.2);}
    mealVessel28(ctx,233,199,!done);
    const swing=settle(Math.max(0,t-.65),1.65), reach=done?1-swing:Math.min(1,Math.max(0,(t-.2)/2.1));
    ctx.save();ctx.translate(350,211);
    // Feet fold back under the hip; knee is forward, heel under the robe.
    shape(ctx,'M-29 6 Q-58 16 -46 33 Q-40 43 31 36 L50 30 Q56 25 44 23 L19 21 L10 0 Z','#bb9c77',ink,1.8);
    shape(ctx,'M-10 13 Q5 21 29 24 L48 23 Q58 25 55 32 L41 36 L17 33 Z',skin,ink,1.5);
    shape(ctx,'M-29 1 Q-26 27 2 30 L30 24 L23 11 L10 -14 Z','#d8c6a5',ink,1.6);
    const lean=done?8*swing:-15*reach;
    shape(ctx,`M${-21+lean} -67 Q${-4+lean} -72 ${18+lean} -55 Q22 -31 27 10 Q1 24 -32 7 L-28 -31 Z`,'#d8c8a8',ink,2);
    shape(ctx,`M${-20+lean} -63 L-3 -30 L17 -55 M-29 -5 Q-4 4 24 -3 L24 4 Q-4 11 -29 3 Z`,null,'#a48058',2.3);
    shape(ctx,'M-15 10 Q-11 25 0 28 M-1 8 Q2 25 14 26',null,'#9c8766',1.3);
    // The head turns away only after the meal; its nose points clearly toward/away from the bowl.
    ctx.save();ctx.translate(-2+lean,-79-6*reach);
    if(done && swing>.36){ctx.rotate(.18*swing);profileHead(ctx,0,0,1.08);}
    else {ctx.scale(-1,1);ctx.rotate(.16*reach);profileHead(ctx,0,0,1.08);}
    ctx.restore();
    const hx=done?-26-55*reach:-83+65*reach,hy=done?4-20*reach:-18-61*reach;
    shape(ctx,`M${-21+lean} -58 Q${-40+lean} -48 -39 -27 L${hx+7} ${hy+5} L${hx-1} ${hy-7} L-23 -40 L${2+lean} -48 Z`,'#e3d3b6',ink,1.7);
    ellipse(ctx,hx,hy,8,6,skin);
    shape(ctx,`M${hx-4} ${hy+1} l6 -3 M${hx-3} ${hy+4} l7 -3`,null,'#9d7656',1);
    if(!done) {
      // Spoon moves with the actual gripping hand from food to mouth.
      ctx.save();ctx.translate(hx,hy);ctx.rotate(.22*reach);
      shape(ctx,'M4 0 L-26 0',null,'#bd9769',3.1);ellipse(ctx,-32,0,8,4,'#a88b65');ellipse(ctx,-32,-1,4,2,'#e9c88e');ctx.restore();
    }
    // Resting arm stays on the thigh, and is distinct from the feeding arm.
    shape(ctx,'M16 -52 Q33 -40 29 -21 L16 8 L6 6 L12 -19 L4 -39 Z','#bda889',ink,1.4);
    ellipse(ctx,10,8,7,5,skin);ctx.restore();
  }
  function toMeal(ctx,t,showContext){seatedMeal28(ctx,t,showContext,false);}
  function finishedMeal(ctx,t,showContext){seatedMeal28(ctx,t,showContext,true);}
  function grainHarvest(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);shape(ctx,'M160 252 Q273 236 449 251 L449 264 L160 264 Z','#736550',null);for(let i=0;i<14;i++)shape(ctx,`M${170+i*20} 257 l8 -5`,null,'#be996b',1);}
    const cut=settle(Math.max(0,t-.35),1.15),lift=settle(Math.max(0,t-1.6),1.1);
    // The lower stubble remains anchored at the original cutting point.
    const stalks=[-31,-19,-6,7,20,33];
    for(let i=0;i<6;i++){
      const x=291+stalks[i],y=240;
      shape(ctx,`M${x} ${y} Q${x+2} 218 ${x+3} 194`,null,'#c0aa69',4.2);
      const xx=x+3-26*lift,yy=194-26*lift, crown=78-26*lift+5*Math.sin(i*1.7);
      shape(ctx,`M${xx} ${yy} Q${xx-5} ${142-26*lift} ${xx+i*.7} ${crown}`,null,'#d9bf7d',3.3);
      shape(ctx,`M${xx-1} ${143-26*lift} Q${xx-28} ${130-26*lift} ${xx-33} ${106-26*lift} Q${xx-9} ${116-26*lift} ${xx-1} ${143-26*lift}Z`,'#a7a46f',ink,1);
      if(i%2===0)shape(ctx,`M${xx} ${117-26*lift} q20 -15 29 -37 q-23 11 -29 37Z`,'#8d9466',ink,1);
      for(let j=0;j<6;j++){
        ctx.save();ctx.translate(xx+i*.7,crown+j*7);ctx.rotate((i-2.5)*.06);
        ellipse(ctx,-3.6,-2,3.6,6.2,'#d6b371');ellipse(ctx,3.6,-3,3.6,6.2,'#edce8d');ctx.restore();
      }
    }
    // Hand closes around all six stalks before the harvest; remains on them during lifting.
    const hx=306-26*lift,hy=128-26*lift;
    shape(ctx,`M410 78 Q376 92 347 107 L${hx+13} ${hy-4} L${hx+10} ${hy+11} Q365 143 430 103Z`,'#c8b38d',ink,1.8);
    shape(ctx,`M${hx+15} ${hy-4} Q${hx-16} ${hy-17} ${hx-20} ${hy-3} L${hx-11} ${hy+7} Q${hx+2} ${hy+16} ${hx+15} ${hy+11} Z`,skin,ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${hx-10+i*8} ${hy-5} q-3 7 2 12`,null,'#ad805d',1.2);
    // An agricultural cutting implement contacts the grain near the roots; not an ornamental floating symbol.
    const bx=391-63*cut+33*lift,by=201+12*lift;
    shape(ctx,`M464 178 Q438 178 ${bx+24} ${by-2} L${bx+28} ${by+12} Q444 205 477 197 Z`,'#b8a081',ink,1.6);
    ellipse(ctx,bx+16,by+6,11,8,skin);shape(ctx,`M${bx+13} ${by+5} L${bx-3} ${by+7}`,null,'#9e7757',7);
    shape(ctx,`M${bx-3} ${by+8} Q${bx-56} ${by+13} ${bx-70} ${by-7} Q${bx-28} ${by+1} ${bx-6} ${by-4} Z`,'#b7c9c4',ink,1.6);
    if(showContext&&cut>.7&&lift<.6)for(let i=0;i<4;i++)ellipse(ctx,275+i*7,205+Math.sin(t*7+i)*6,2,2,'#e7be7e');
  }
  function enterInside(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M136 42 H464 V201 H136 Z','#53614b','#b8ac86',1.6);shape(ctx,'M147 49 H453 V180 H147 Z','#756b51','#a99875',1.2);
      for(let i=0;i<6;i++)shape(ctx,`M149 ${58+i*20} H451`,null,'#887957',1);shape(ctx,'M136 179 H254 V200 H136 Z M346 179 H464 V200 H346 Z','#a39373',ink,2);
      for(let i=0;i<4;i++)shape(ctx,`M${137+i*32} 182 v16 M${349+i*32} 182 v16`,null,'#6c624b',1.4);
      // Roofed buildings at the far side of the enclosed courtyard.
      shape(ctx,'M161 64 H224 V96 H161 Z M376 64 H439 V96 H376 Z','#b89a6a',ink,1.4);
      shape(ctx,'M158 62 L228 62 L228 78 L158 78 Z M372 62 L442 62 L442 78 L372 78 Z','#9d754d',ink,1.6);
      for(let i=0;i<5;i++)shape(ctx,`M${162+i*13} 63 v14 M${376+i*13} 63 v14`,null,'#d3b487',1);
    }
    // Keep the tapered approach and the sides of the entry in the morph subject.
    shape(ctx,'M242 198 L254 174 M358 198 L346 174',null,'#c5af87',6);
    shape(ctx,'M253 181 V201 M347 181 V201',null,'#ecce89',2.6);
    shape(ctx,'M254 202 L346 202 L363 295 L237 295 Z','#69775b','#cdb68b',1.8);
    if(showContext)for(let i=0;i<5;i++)shape(ctx,`M${252-i*3} ${211+i*17} H${348+i*3}`,null,'#95916d',1);
    const p=settle(t,2.8),y=252-132*p,step=Math.sin(t*9);
    // Viewed from above: a top-down walker moves from the path, through the gate, onto the inner paving.
    ctx.save();ctx.translate(300,y);
    ellipse(ctx,0,17,21,27,'#10201b66');
    shape(ctx,`M-14 8 L-13 ${26+8*step} L-3 ${31+8*step} L1 9Z M7 9 L3 ${26-8*step} L14 ${27-8*step} L16 11Z`,'#ad9373',ink,1.5);
    shape(ctx,'M-19 -11 Q0 -22 19 -11 L23 18 Q0 25 -23 18 Z','#dbc7a1',ink,1.8);
    shape(ctx,'M-20 1 Q0 8 21 1 M-17 8 L-16 18 M14 6 L14 18',null,'#a28a64',1.5);
    ellipse(ctx,0,-19,13,14,skin);ellipse(ctx,0,-21,12,11,'#415144');
    shape(ctx,`M-18 -9 L-26 ${6+step*9} M18 -9 L26 ${6-step*9}`,null,'#d6b995',8);
    ellipse(ctx,-26,6+step*9,4,5,skin);ellipse(ctx,26,6-step*9,4,5,skin);
    ctx.restore();
  }
  function ritualHandwash(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,308,262,118,7,'#10201b99');}
    const pour=settle(t,1.0);
    // Lower basin receives the falling rinse water.
    const bronze=ctx.createLinearGradient(220,214,377,252);bronze.addColorStop(0,'#95a284');bronze.addColorStop(.5,'#536f62');bronze.addColorStop(1,'#a69870');
    shape(ctx,'M220 218 Q233 248 276 252 L276 260 H328 V252 Q369 248 380 218 Z',bronze,ink,2);
    ellipse(ctx,300,219,80,16,'#b1af88');ellipse(ctx,300,219,70,11,'#557c80');
    for(let i=0;i<3;i++){ctx.strokeStyle='#b8d2cb';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(298,220,7+i*12+2*Math.sin(t*3+i),2+i*2.2,0,0,Math.PI*2);ctx.stroke();}
    // A separate hand grips a tilting pouring vessel.
    ctx.save();ctx.translate(200,87);ctx.rotate(.28+.36*pour);
    shape(ctx,'M-70 6 L-32 6 L-36 23 L-73 24 Z','#c4a783',ink,1.8);ellipse(ctx,-31,14,12,9,skin);
    shape(ctx,'M-31 -4 Q-60 -17 -55 4 Q-55 23 -30 21',null,'#bdab79',6);
    shape(ctx,'M-29 -13 Q-8 -25 13 -11 L31 -8 L57 -17 L60 -7 L33 8 Q26 30 4 34 L-8 47 L-17 45 L-14 31 Q-27 24 -29 -13 Z',bronze,ink,1.9);
    ellipse(ctx,-3,-12,24,7,'#c2b88e');ellipse(ctx,-4,-11,19,4,'#526b63');
    shape(ctx,'M-23 0 Q-1 7 20 1 M-24 12 Q-1 19 18 12',null,'#c8b382',1.3);ctx.restore();
    // Two actual palms entering from the side; water strikes them before falling into the pan.
    ctx.save();ctx.translate(0,2*Math.sin(t*4)*pour);
    shape(ctx,'M435 131 L390 123 L350 133 L340 145 L353 158 L388 153 L443 147 Z','#c9b28e',ink,1.8);
    shape(ctx,'M352 133 Q326 131 308 142 Q294 142 279 136 Q270 136 272 143 L300 157 Q319 164 341 156 L354 150 Z',skin,ink,1.6);
    for(let i=0;i<3;i++)shape(ctx,`M${281+i*7} ${140+i*3} q10 3 18 9`,null,'#aa7e5b',1);
    shape(ctx,'M440 184 L391 180 L352 167 L338 155 L324 157 L338 179 L382 198 L436 201 Z','#bda580',ink,1.8);
    shape(ctx,'M352 167 Q331 150 306 151 L285 151 Q277 153 282 160 L304 166 Q321 181 338 179 L352 176 Z','#e0b68e',ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${286+i*7} ${155+i*2} l12 4`,null,'#a97855',1);ctx.restore();
    if(pour>.12){
      // Land on the palms; a second broken stream falls only from the lower hand.
      for(let j=0;j<3;j++){
       ctx.save();ctx.globalAlpha=.38+.5*pour;
       shape(ctx,`M${244+j*2} ${111+j*2} Q${248+j*2} 132 ${286+j*3} 147`,null,'#a7d2d0',2.4-j*.35);ctx.restore();
      }
      for(let i=0;i<10;i++){
        const q=((t*.9+i*.119)%1),x=287+17*q+Math.sin(i*3)*5,y=164+54*q;ellipse(ctx,x,y,1.9,3.1,'#b6d5d0');
      }
      ellipse(ctx,292,219,7,1.4,'#e0dfc6');
    }
  }

  // 28 December — specific, recognisable actions and objects for these lessons.
  function betweenPeople(ctx, t, showContext) {
    if(showContext) { backdrop(ctx,true); ellipse(ctx,300,251,180,6,'#101a155e');}
    const x=220+80*settle(t,2.5);
    frontFigure(ctx,135,167,.83,.24,'#8d9a80');
    frontFigure(ctx,465,167,.83,.24,'#b18767');
    frontFigure(ctx,x,161,1.02,.18+Math.sin(t*2)*.04,bone);
    if(showContext) shape(ctx,'M176 239 L176 257 M424 239 L424 257',null,'#e3be846d',2);
  }
  function clayUrn(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,118,8,'#101a1577');}
    ctx.save();ctx.translate(300,160);
    const g=ctx.createLinearGradient(-90,0,90,0);g.addColorStop(0,'#936a4d');g.addColorStop(.4,'#d4a478');g.addColorStop(.7,'#c28d65');g.addColorStop(1,'#825d49');
    shape(ctx,'M-51 -71 Q-94 -24 -85 29 Q-68 82 0 83 Q69 82 85 29 Q94 -24 51 -71 Q0 -91 -51 -71 Z',g,'#f1c393',2);
    shape(ctx,'M-53 -64 Q-105 -120 -100 -134 Q-86 -140 -65 -109 L-40 -80 Z M53 -64 Q105 -120 100 -134 Q86 -140 65 -109 L40 -80 Z','#af7756',copper,2);
    ellipse(ctx,0,-73,61,17,'#73553d');ctx.strokeStyle='#e5b387';ctx.lineWidth=3;ctx.stroke();
    ellipse(ctx,0,-73,50,11,'#3b3b2a');shape(ctx,'M-81 -1 Q0 18 81 -1 M-85 19 Q0 40 85 19 M-63 57 Q0 71 63 57',null,'#724d3d',2.3);
    for(let i=0;i<10;i++)shape(ctx,`M${-63+i*14} 9 q7 -6 14 1`,null,'#e4b58b',1.3);
    ctx.restore();
    if(showContext){
      const a=settle(t,1.5);shape(ctx,'M96 17 Q147 18 195 35 L201 48 Q145 46 96 39 Z','#d5c4a7',ink,1.3);ellipse(ctx,201,42,11,7,skin);ctx.save();ctx.translate(220,35+6*a);ctx.rotate(.55*a);
      shape(ctx,'M-35 -5 Q0 -17 35 -5 Q30 18 0 21 Q-30 18 -35 -5 Z','#c5a17a',copper,1.7);ellipse(ctx,0,-5,30,7,'#6f6047');
      for(let i=0;i<10;i++)ellipse(ctx,-22+i*4.6,-5+Math.sin(i)*2.2,3.4,2.5,'#f2d6a0');
      ctx.restore();for(let i=0;i<12;i++){let age=(t*1.9+i*.1)%1;let y=46+age*43;ellipse(ctx,248+age*48+i%3*4+Math.sin(i)*4,y,2.4,3.7,'#e7c88e');}
    }
  }
  function prohibitVisit(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,242,120,9,'#101b1666');}
    // A hand advances toward a filled basket; the other palm intercepts it.
    shape(ctx,'M334 174 Q395 157 455 174 L440 237 Q397 254 349 237 Z','#a67e55',copper,2);
    ellipse(ctx,395,174,62,13,'#675840');
    for(let i=0;i<7;i++){let x=357+i*13;ellipse(ctx,x,168+(i%2)*4,10,9,i%2?'#c38b5a':'#e4ba78');}
    for(let i=0;i<9;i++)shape(ctx,`M${343+i*13} 183 l${(4-i)*2} 51`,null,'#e2b888',1.2);
    for(let i=0;i<4;i++)shape(ctx,`M345 ${191+i*12} Q397 ${200+i*12} 442 ${191+i*12}`,null,'#825b42',1.3);
    const a=settle(t,1.15),x=485-60*a;
    shape(ctx,`M590 112 Q540 116 ${x+25} 125 L${x+19} 145 Q535 152 590 151 Z`,'#b4a88a',ink,2);
    ctx.save();ctx.translate(x,135);ctx.rotate(-.1);shape(ctx,'M20 -12 Q3 -16 -8 -13 L-30 -3 Q-35 3 -28 7 L-12 4 L-30 14 Q-33 19 -26 20 L-6 13 L-21 24 Q-22 29 -15 28 L4 17 L17 15 Q25 10 25 -2 Z',skin,ink,1.3);ctx.restore();
    const y=169-35*settle(t,.8);
    shape(ctx,`M22 204 Q116 201 189 ${y+21} L222 ${y+20} L224 ${y-1} L190 ${y-4} Q110 171 22 173 Z`, '#e0ccb0',ink,2);
    ctx.save();ctx.translate(237,y);ctx.rotate(.18);ctx.scale(.86,.86);
    shape(ctx,'M-15 25 Q-26 7 -26 -10 Q-24 -19 -16 -10 L-9 1 L-9 -42 Q-7 -50 1 -45 L6 -13 L10 -53 Q16 -60 23 -52 L22 -14 L27 -43 Q34 -49 40 -40 L35 -6 L42 -27 Q50 -32 53 -25 L48 12 Q44 30 25 37 L-2 38 Z',skin,ink,1.6);
    shape(ctx,'M-4 16 Q15 6 32 14 M9 -8 L15 7 M26 -5 L24 5',null,'#9b7158',1.35);ctx.restore();
  }
  function squareVessel(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,138,8,'#111c1677');}
    const a=.85+.15*settle(t,1.2);
    ctx.save();ctx.translate(300,165);ctx.scale(a,a);
    const g=ctx.createLinearGradient(-110,0,95,0);g.addColorStop(0,'#687b66');g.addColorStop(.55,'#bbc4a8');g.addColorStop(1,'#807861');
    shape(ctx,'M-92 20 L-67 20 L-69 79 L-88 86 Z M62 20 L88 20 L85 86 L66 82 Z M-19 -2 L3 -6 L5 64 L-17 73 Z M99 -3 L121 -5 L111 64 L94 73 Z', '#657460',copper,1.2);
    shape(ctx,'M-111 -83 L72 -83 L126 -49 L126 12 L71 51 L-111 35 Z',g,copper,2);
    shape(ctx,'M-111 -83 L72 -83 L126 -49 L-58 -49 Z','#58654c',copper,2);
    shape(ctx,'M-95 -77 L65 -77 L108 -54 L-55 -54 Z','#373c31');
    shape(ctx,'M-101 -81 L-107 -132 L-83 -137 L-76 -86 L-87 -85 L-91 -124 L-98 -123 L-93 -80 Z M67 -84 L72 -132 L98 -121 L94 -69 L83 -77 L86 -115 L80 -119 L79 -80 Z','#95a084',copper,1.8);
    shape(ctx,'M-111 -49 L71 -49 L126 -49 M-111 -28 L71 -28 L126 -9 M-110 11 L71 24 L125 3 M71 -49 L71 51 M-58 -49 L-59 9',null,'#d4b78f',1.9);
    for(let i=0;i<7;i++){let x=-97+i*27;shape(ctx,`M${x} -12 l11 -8 11 9 -11 9 Z`,null,'#e0cfaa',1.2);}
    ctx.restore();
    if(showContext){
      let v=Math.min(1,t/2.7),pour=Math.sin(Math.PI*v);
      ctx.save();ctx.translate(167+40*v,42+16*v);ctx.rotate(.7*pour);
      shape(ctx,'M-95 -6 Q-57 -16 -27 -5 L-21 14 Q-60 4 -95 15 Z','#d0bba0',ink,1.3);
      ellipse(ctx,-22,8,11,8,skin);
      shape(ctx,'M-27 3 Q6 -7 35 3 Q28 24 4 27 Q-19 25 -27 3 Z','#bc9a71',copper,1.5);
      ellipse(ctx,4,3,29,8,'#6d6046');for(let i=0;i<9;i++)ellipse(ctx,-18+i*5,2+i%2*3,3.5,2.3,'#edd4a0');ctx.restore();
      if(pour>.12)for(let i=0;i<10;i++){let age=(t*2.1+i*.13)%1;ellipse(ctx,200+40*v+age*44+Math.sin(i)*5,53+16*v+age*43,2.5,3.1,'#f0d0a0');}
    }
  }
  function oldSolid(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,295,252,118,7,'#10191366');}
    const ang=-.08+.18*settle(t,1.7);
    if(showContext)frontFigure(ctx,209,162,.98,.42,'#b29d7c');
    ctx.save();ctx.translate(335,154);ctx.rotate(ang);
    shape(ctx,'M0 -91 Q-71 -75 -81 -48 L-70 29 Q-53 76 0 88 Q54 76 70 29 L81 -48 Q71 -75 0 -91 Z','#9d7450','#eac1a0',3);
    shape(ctx,'M0 -80 Q-66 -64 -69 -43 L-60 26 Q-43 65 0 75 Q43 65 60 26 L69 -43 Q66 -64 0 -80 Z','#bd9b6b','#6e583d',2);
    shape(ctx,'M0 -76 L0 67 M-61 -20 Q0 -10 61 -20 M-52 21 Q0 36 52 21',null,'#76593e',3);
    ellipse(ctx,0,-5,17,12,'#dac299');ctx.strokeStyle='#795c3b';ctx.lineWidth=2;ctx.stroke();
    for(let a of [-1,1])for(let i=0;i<6;i++)ellipse(ctx,a*(64-Math.max(0,i-2)*6),-40+i*17,3.2,3.2,copper);
    ctx.restore();
    if(showContext){shape(ctx,'M218 100 Q246 102 258 137',null,bone,14);ellipse(ctx,258,137,8,6,skin);}
  }
  function headArmor(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,95,6,'#111d16aa');}
    if(showContext)frontFigure(ctx,300,166,1.1,[.22,.22],'#c5ac83');
    else {ctx.save();ctx.translate(300,72);ctx.scale(1.2,1.2);ellipse(ctx,0,6,24,30,skin);shape(ctx,'M-15 7 L-9 7 M9 7 L15 7 M-4 22 Q0 23 4 22',null,ink,1.5);ctx.restore();}
    const a=Math.min(1,t/2.8),lift=a*a*(3-2*a),y=106-74*lift;
    if(showContext&&a<.96){const wristsY=y+25;for(let sign of [-1,1]){shape(ctx,`M${300+sign*31} 95 Q${300+sign*(64+8*(1-a))} ${wristsY+35} ${300+sign*42} ${wristsY}`,null,'#c5ac83',13);ellipse(ctx,300+sign*42,wristsY,8,5,skin);}}
    ctx.save();ctx.translate(300,y);ctx.scale(.8,.8);
    const g=ctx.createLinearGradient(-45,0,45,10);g.addColorStop(0,'#5c756b');g.addColorStop(.48,'#a8b2a0');g.addColorStop(1,'#657660');
    shape(ctx,'M-47 40 L-42 12 Q-36 -25 0 -28 Q37 -25 43 12 L47 40 Q29 24 0 24 Q-29 24 -47 40 Z',g,'#e0c49a',2);
    shape(ctx,'M-40 18 Q0 4 40 18 M0 -26 L0 14',null,'#c5c6a4',2.5);
    shape(ctx,'M-43 21 L-42 55 Q-32 56 -25 41 L-23 30 M43 21 L42 55 Q32 56 25 41 L23 30',g,copper,1.4);
    ctx.restore();
  }
  function whiteHorse(ctx,t,showContext){
    const x=300+24*Math.sin(t*.8);
    if(showContext){backdrop(ctx,true);ellipse(ctx,x,248,132,8,'#101a1566');shape(ctx,'M57 193 Q108 163 160 190 M425 183 Q504 160 558 194',null,'#78998c65',1.5);}
    ctx.save();ctx.translate(x,177);let step=t*3.1;
    shape(ctx,`M-92 -12 Q-120 -50 -138 -14 Q-143 11 -121 31 Q-130 4 -108 2 Z`,'#bdbd9d','#e4dfc6',1.5);
    for(let [x0,phase] of [[-74,0],[-40,Math.PI],[53,Math.PI],[81,0]]){let dx=13*Math.sin(step+phase);
      shape(ctx,`M${x0-9} 13 Q${x0+8} 25 ${x0} 39 L${x0+dx} 64 L${x0+dx+11} 69 L${x0+dx-10} 69 L${x0-13} 41 Z`,'#d8d8c2','#b1ad92',1.1);}
    shape(ctx,'M-98 -21 Q-70 -56 -14 -51 Q32 -55 75 -28 Q90 -12 75 23 Q45 45 -11 36 Q-64 40 -94 18 Z','#f7f3e4','#8f9584',1.7);
    shape(ctx,'M44 -30 Q52 -71 87 -99 L96 -124 L105 -101 L118 -117 L122 -96 Q136 -76 141 -63 Q135 -45 112 -46 L91 -65 Q79 -40 79 -13 Z','#f7f3e4','#9c9b86',1.7);
    shape(ctx,'M65 -41 Q67 -88 90 -98 L98 -110 Q107 -107 112 -101 Q82 -81 84 -46', '#cbc9b1','#b2b39e',1);ellipse(ctx,121,-78,3,2.7,'#252f27');shape(ctx,'M132 -61 L139 -58',null,'#767b6c',1.4);
    shape(ctx,'M-81 -11 Q-70 -28 -41 -30 M-16 24 Q22 19 47 10',null,'#d4d6c4',1.8);ctx.restore();
  }
  function governOffice(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,154,8,'#111d1666');}
    // Opposite profiles make the transfer readable, with a real utensil and bowl.
    ctx.save();ctx.translate(202,148);walkingLeg(ctx,.16,0,'#ac9476');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.12,0,'#cbb89a');ctx.restore();
    shape(ctx,'M-18 -58 Q-4 -67 13 -57 L25 14 L-27 14 Z',bone,ink,1.5);shape(ctx,'M-24 -12 L22 -12 L22 -5 L-24 -5 Z',copper,ink);profileHead(ctx,-3,-83,.85);ctx.restore();
    ctx.save();ctx.translate(398,150);ctx.scale(-1,1);walkingLeg(ctx,.13,0,'#8f785f');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.12,0,'#b99f7f');ctx.restore();shape(ctx,'M-18 -58 Q-4 -67 13 -57 L25 14 L-27 14 Z','#a99376',ink,1.5);profileHead(ctx,-3,-83,.85);ctx.restore();
    shape(ctx,'M249 195 L351 195 L366 214 L234 214 Z','#ad8159',copper,2);shape(ctx,'M247 214 L255 214 L253 249 L244 249 Z M347 214 L356 214 L358 249 L349 249 Z','#a17b55',copper,1.2);
    ellipse(ctx,272,190,27,8,'#625d43');shape(ctx,'M245 190 Q251 209 272 210 Q293 209 299 190 Z','#9f9273',copper,1.5);
    for(let i=0;i<12;i++)ellipse(ctx,252+i%6*8,185+Math.floor(i/6)*4,3.5,3,'#edcf96');
    const p=settle(t,1.3),x=244+50*p,y=155-17*Math.sin(Math.PI*p);
    shape(ctx,`M209 104 Q229 116 231 130 L${x} ${y}`,null,bone,14);ellipse(ctx,x,y,8,6,skin);
    shape(ctx,`M${x-5} ${y+1} L${x+28} ${y+13}`,null,'#c6ab7e',4);
    ellipse(ctx,x+28,y+15,11,6,'#c6ab7e');for(let i=0;i<5;i++)ellipse(ctx,x+22+i*3,y+14,2.9,2.2,'#f4d8a3');
    shape(ctx,'M392 106 Q374 129 361 157 L350 166',null,'#a99376',12);ellipse(ctx,350,166,7,5,skin);
    shape(ctx,'M324 163 Q333 181 346 181 Q359 179 367 163 Z','#d0b58a',copper,2);ellipse(ctx,346,163,21,5,'#625e42');
  }
  function villageFolk(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M43 155 L97 101 L152 155 L152 191 L43 191 Z','#54644f','#b3a483',1.6);shape(ctx,'M35 153 L97 91 L160 153 M60 155 L60 139 L77 139 M88 191 L88 163 L109 163 L109 191',null,'#bea47c',2);shape(ctx,'M445 158 L496 112 L547 158 L547 192 L445 192 Z','#5b6954','#b3a483',1.2);}
    frontFigure(ctx,158,174,.75,.24,'#b49b79');
    frontFigure(ctx,300,157,.93,.3,'#a9ac87');
    frontFigure(ctx,452,174,.75,.36,'#c39671');
    let y=154-12*settle(t,1.3);
    shape(ctx,`M147 ${y} Q122 ${y-8} 122 ${y+14} L136 ${y+44} Q157 ${y+47} 169 ${y+37} L177 ${y+6} Q164 ${y-10} 147 ${y} Z`,'#b98a62',copper,1.3);
    for(let i=0;i<5;i++)shape(ctx,`M${130+i*9} ${y+10} l5 29`,null,'#775a41',1.3);
    shape(ctx,'M322 105 Q339 125 346 145',null,'#a9ac87',11);ellipse(ctx,347,145,6,6,skin);shape(ctx,'M347 145 L377 230',null,'#a67d58',4);shape(ctx,'M358 229 Q373 226 391 231 L389 241 L356 237 Z','#adb9a0',copper,1.3);
    shape(ctx,'M393 143 Q438 173 474 142',null,'#c8b38a',5);ellipse(ctx,435,147,30,8,'#d5b38a');shape(ctx,'M405 147 L416 188 Q435 200 454 188 L466 147 Z','#af825b',copper,1.4);
  }
  function callPerson(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,160,6,'#111d1677');}
    const a=settle(t,2.5),x=477-105*a;
    ctx.save();ctx.translate(190,160);walkingLeg(ctx,.12,0,'#b19c7a');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.1,0,'#c0ae8b');ctx.restore();
    shape(ctx,'M-19 -62 Q-4 -68 15 -57 L25 10 L-28 10 Z',bone,ink,1.5);shape(ctx,'M-25 -11 L23 -11 L24 -5 L-25 -5 Z',copper,ink);profileHead(ctx,-3,-91,.95);
    const angle=Math.sin(t*5),hy=-64-10*angle;
    shape(ctx,`M9 -48 Q31 -25 42 -24 L67 ${hy}`,null,bone,15);
    ctx.save();ctx.translate(67,hy);ctx.rotate(-.52+.45*angle);ctx.scale(.49,.49);
    shape(ctx,'M-10 20 Q-15 6 -14 0 L-8 -3 L-5 -21 Q-1 -26 3 -21 L5 -4 L10 -27 Q15 -32 20 -26 L17 -4 L25 -18 Q30 -23 33 -18 L26 6 L31 -2 Q35 -5 39 0 L32 18 Q23 24 6 25 Z',skin,ink,2);ctx.restore();ctx.restore();
    ctx.save();ctx.translate(x,160);ctx.scale(-.9,.9);let step=t*4.5,amp=1-a;
    walkingLeg(ctx,.32*Math.sin(step)*amp,.35*Math.max(0,Math.cos(step))*amp,'#9a825f');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.32*Math.sin(step)*amp,.35*Math.max(0,-Math.cos(step))*amp,'#b6a180');ctx.restore();
    shape(ctx,'M-20 -61 Q-4 -69 15 -58 L24 12 L-27 12 Z','#a99375',ink,1.5);walkingArm(ctx,-.27*Math.sin(step)*amp,'#b09b79');profileHead(ctx,-3,-90,.9);ctx.restore();
    if(showContext){for(let i=0;i<3;i++){let age=(t*.7+i*.32)%1;let sx=211+age*53,sy=78;ctx.globalAlpha=(1-age)*.7;shape(ctx,`M${sx} ${sy-8} q12 8 0 16`,null,'#f4cc9e',2);ctx.globalAlpha=1;}}
  }
  function goodFortune(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,125,8,'#111d1688');}
    const a=settle(t,1.8), y=78+28*a;
    shape(ctx,'M207 195 L393 195 L405 216 L195 216 Z','#bd9c75',copper,2);
    shape(ctx,'M209 216 L233 216 L226 249 L207 249 Z M367 216 L391 216 L393 249 L374 249 Z','#a7845e',copper,1.4);
    ellipse(ctx,300,187,78,12,'#7f8161');shape(ctx,'M222 187 Q234 216 300 213 Q366 216 378 187 Z','#8c9375',copper,1.8);
    ctx.save();ctx.translate(300,y);
    shape(ctx,'M-26 55 L-22 -12 L0 -55 L22 -12 L26 55 Z','#9db5a0','#d7e2c3',2);
    shape(ctx,'M-14 -9 L0 -39 L14 -9 L15 42 L-15 42 Z',null,'#c4d0a7',1.2);ellipse(ctx,0,34,4.5,4.5,'#7c987f');
    ctx.restore();
    shape(ctx,`M65 ${y+99} Q140 ${y+71} 252 ${y+40} L259 ${y+63} Q141 ${y+109} 65 ${y+127} Z M535 ${y+99} Q460 ${y+71} 348 ${y+40} L341 ${y+63} Q459 ${y+109} 535 ${y+127} Z`,'#c9b79a',ink,1.35);
    for(let sign of [-1,1]){ctx.save();ctx.translate(300+sign*28,y+43);ctx.scale(-sign,1);shape(ctx,'M-18 5 Q-14 -8 -3 -12 Q5 -17 12 -13 L20 -6 Q23 1 16 4 L5 -1 L13 8 Q16 14 9 18 L-5 18 Q-13 16 -18 12 Z',skin,ink,1.1);for(let k=0;k<3;k++)shape(ctx,`M${1-k*4} ${5+k*3} l8 -2`,null,'#9d765a',1);ctx.restore();}
  }
  function crossChamber(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M69 69 L532 69 L555 244 L45 244 Z','#7b7055','#be9e79',1.5);for(let i=0;i<20;i++)shape(ctx,`M${65+i*24} ${103+(i*31)%116} l12 3`,null,'#a48b65',1);}
    const P='M244 35 L356 35 L356 85 L451 85 L451 215 L356 215 L356 265 L244 265 L244 215 L149 215 L149 85 L244 85 Z';
    shape(ctx,P,'#4c4132','#d7bb8f',5);
    shape(ctx,'M244 35 L356 35 L348 47 L252 47 Z M356 85 L451 85 L439 99 L348 99 Z M451 85 L451 215 L439 203 L439 99 Z M356 215 L356 265 L348 253 L348 203 Z M244 265 L244 215 L252 203 L252 253 Z M149 215 L149 85 L161 99 L161 203 Z M149 85 L244 85 L252 99 L161 99 Z M244 35 L244 85 L252 99 L252 47 Z','#9f8565','#dbc39b',1.3);
    for(let i=0;i<6;i++)shape(ctx,`M${168+i*14} 99 L${168+i*14} 203 M${364+i*13} 99 L${364+i*13} 203`,null,'#7d694f',1.2);
    const a=Math.min(1,t/2.9),p=a*a*(3-2*a),y=144;
    ctx.save();ctx.translate(74*(1-p),-49*(1-p));ctx.translate(300,y);ctx.rotate(.33*(1-p));ctx.translate(-300,-y);
    shape(ctx,`M271 ${y-51} L328 ${y-51} L339 ${y+48} L261 ${y+48} Z`,'#b49368','#ead0a0',2.3);
    shape(ctx,`M279 ${y-42} L321 ${y-42} L328 ${y+39} L272 ${y+39} Z`,'#9a7a55','#d5b68a',1.1);shape(ctx,`M274 ${y-12} L326 ${y-12} M273 ${y+18} L328 ${y+18}`,null,'#d6b690',1.5);
    if(showContext&&a<.88){shape(ctx,'M281 108 L260 60 M320 108 L343 60 M281 180 L260 231 M320 180 L343 231',null,'#dcc399',2);}
    ctx.restore();
  }

  function permissionGate(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,195,7,'#14201988');}
    // The household owner opens the gate for the visitor.
    shape(ctx,'M242 249 L242 55 L365 55 L365 249 L349 249 L349 72 L258 72 L258 249 Z','#b3946e',copper,2);
    shape(ctx,'M220 55 L303 18 L388 55 Z','#7b8c73',copper,1.6);
    let f=settle(t,1.7),w=68-48*f;
    shape(ctx,`M258 76 L${258+w} ${78+20*f} L${258+w} ${247-9*f} L258 249 Z`,'#ab8660','#e3c395',2);
    for(let i=1;i<5;i++)shape(ctx,`M${258+i*w/5} ${79+20*f*i/5} L${258+i*w/5} ${247-9*f*i/5}`,null,'#775b43',1.6);
    ellipse(ctx,256+w-8,166,4,5,copper);
    frontFigure(ctx,221,173,.83,.19,'#b9a584');shape(ctx,`M239 119 Q258 136 ${250+w} 163`,null,'#b9a584',12);ellipse(ctx,250+w,163,7,5,skin);
    ctx.save();ctx.translate(473-165*settle(t,2.9),169);ctx.scale(-.87,.87);let a=1-settle(t,2.2),p=t*4;
    walkingLeg(ctx,.35*Math.sin(p)*a,.32*Math.max(0,Math.cos(p))*a,'#9f896a');ctx.save();ctx.translate(-8,0);walkingLeg(ctx,-.35*Math.sin(p)*a,.32*Math.max(0,-Math.cos(p))*a,'#b4a17f');ctx.restore();
    shape(ctx,'M-18 -60 Q-4 -68 14 -57 L24 11 L-26 11 Z','#a69777',ink);walkingArm(ctx,.14*Math.sin(p)*a,'#a69777');profileHead(ctx,-3,-90,.9);ctx.restore();
  }
  function earthStake(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M67 201 Q300 186 533 201 L551 268 L49 268 Z','#947a57','#c2a77e',1.6);
      for(let i=0;i<19;i++)shape(ctx,`M${58+i*26} ${212+i%4*11} l14 -2`,null,'#745c41',1.1);}
    const p=settle(t,1.75),y=105+55*p;
    ctx.save();ctx.translate(300,y);shape(ctx,'M-12 -68 L10 -70 L12 66 L0 94 L-12 66 Z','#b58f62','#e4c99a',2.3);
    shape(ctx,'M-4 -61 L-4 61 M5 -58 L4 54',null,'#775b45',1.7);shape(ctx,'M-73 -10 L66 -10 L66 5 L-73 5 Z','#a67f59',copper,1.5);ctx.restore();
    if(showContext){shape(ctx,`M455 ${y-73} Q392 ${y-80} 323 ${y-69} L322 ${y-45} Q393 ${y-45} 455 ${y-50} Z`,'#d1bfa4',ink,1.3);
      ctx.save();ctx.translate(300,y-54);shape(ctx,'M20 -14 Q2 -25 -11 -14 L-18 2 Q-18 16 -6 19 L10 18 Q22 16 25 8 L28 -5 Z',skin,ink,1.3);for(let i=0;i<4;i++)shape(ctx,`M${-11+i*7} -8 l1 17`,null,'#986e51',1.1);ctx.restore();
      if(p>.75){for(let i=0;i<5;i++)ellipse(ctx,285+i*8,203+Math.sin(t*4+i)*2,2.6,1.8,'#d9bf91');}}
  }
  function ancientHandle(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,170,8,'#111d1766');
      shape(ctx,'M156 220 L444 220 L469 244 L131 244 Z','#a88a62','#d7b78b',2);}
    // Historical form display: a wooden handle in an exhibit. No reconstruction.
    const x=300, y=150+8*Math.sin(t*1.7);ctx.save();ctx.translate(x,y);ctx.rotate(-.30+.45*settle(t,2.1));
    shape(ctx,'M-18 -99 Q0 -109 18 -99 L17 90 Q0 104 -17 90 Z','#b78c62','#ddbb8f',2);
    shape(ctx,'M-7 -90 L-7 87 M6 -87 L5 85',null,'#916a4c',1.5);
    ellipse(ctx,0,-92,22,12,'#9da58c');ctx.strokeStyle='#c4cbb0';ctx.lineWidth=1.6;ctx.stroke();
    shape(ctx,'M-31 65 Q0 72 31 65 L29 77 Q0 84 -29 77 Z','#a1ac92',copper,2);
    ctx.restore();
    if(showContext){let a=settle(t,1.3);shape(ctx,`M451 193 Q403 178 ${345-18*a} ${167-26*a} L${329-18*a} ${174-17*a} Q400 207 451 221 Z`,'#d4c4a7',ink,1.5);ellipse(ctx,329-18*a,174-17*a,11,7,skin);}
  }
  function adultHairpin(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M-20 251 L620 251',null,'#bba47b44',1.7);}
    shape(ctx,'M228 290 Q235 224 268 211 L332 211 Q365 224 372 290 Z','#b6a280',copper,1.6);
    shape(ctx,'M282 198 L318 198 L321 224 L279 224 Z',skin,ink,1.3);
    shape(ctx,'M244 133 Q244 84 298 81 Q355 81 356 134 L353 174 Q342 211 300 214 Q258 211 247 174 Z',skin,ink,2);
    shape(ctx,'M246 154 Q230 130 240 101 Q247 61 280 55 Q295 38 321 55 Q356 66 362 103 L354 151 Q340 103 331 103 Q312 92 279 108 Q256 107 246 154 Z','#3f4639',copper,1.6);
    ellipse(ctx,299,49,28,22,'#42483c');shape(ctx,'M281 53 Q299 41 317 53 M272 67 Q297 53 329 67',null,'#857960',1.7);
    shape(ctx,'M267 149 L282 148 M318 148 L333 149 M299 150 L294 168 L302 170 M285 190 Q300 197 315 190',null,'#615846',1.8);shape(ctx,'M287 181 Q292 175 300 178 Q308 175 313 181 M273 221 L300 260 L327 221',null,'#7b654e',2);
    const x=205+55*settle(t,1.8),y=54;
    shape(ctx,`M${x} ${y} L${x+81} ${y}`,null,'#d8b88a',5);ellipse(ctx,x-3,y,6,7,copper);
    if(showContext&&t<2.4){shape(ctx,`M55 97 Q135 86 ${x-12} 53 L${x-7} 69 Q139 116 55 128 Z`,'#cdbb9e',ink,1.5);
      ctx.save();ctx.translate(x-10,56);shape(ctx,'M-12 -9 Q5 -20 15 -10 L17 -2 Q14 6 5 6 L-2 13 Q-8 17 -15 10 Z',skin,ink,1.2);ctx.restore();}
  }
  function seedlingPlot(ctx,t,showContext){
    if(showContext)backdrop(ctx);
    shape(ctx,'M120 82 L481 82 L532 243 L68 243 Z','#9e8057','#d3b88d',2);
    shape(ctx,'M120 82 L481 82 L532 243 L68 243 Z M300 82 L300 243 M96 164 L508 164',null,'#e2c9a3',5);
    for(let j=0;j<2;j++)for(let i=0;i<3;i++){let x=172+i*128,y=139+j*82;
      if(showContext)ellipse(ctx,x,y,38,8,'#735d45');
      const a=.34+.66*settle(t,2.3),h=(31+3*(i+j))*a;
      shape(ctx,`M${x} ${y} Q${x+Math.sin(t*3+i)*3} ${y-h*.55} ${x} ${y-h}`,null,'#adcb8e',3);
      shape(ctx,`M${x} ${y-h*.45} Q${x-39*a} ${y-h-19*a} ${x-42*a} ${y-h+11*a} Q${x-23*a} ${y-h*.3} ${x} ${y-h*.45} Z M${x} ${y-h*.62} Q${x+39*a} ${y-h-15*a} ${x+42*a} ${y-h+13*a} Q${x+23*a} ${y-h*.35} ${x} ${y-h*.62} Z`,'#9fbf83','#c3d5a4',1.3);
    }
  }
  function cannotRestore(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,249,156,8,'#111b1666');}
    // Broken pottery pieces meet unsuccessfully, then separate.
    const p=Math.sin(Math.PI*Math.min(1,t/3.3)),dx=52-39*p;
    ctx.save();ctx.translate(-dx,0);
    shape(ctx,'M198 76 Q225 53 300 64 L277 97 L300 123 L269 154 L290 186 L272 220 Q220 209 204 174 Q188 133 198 76 Z','#c09c70','#e3c59d',2.2);
    shape(ctx,'M201 109 Q233 120 283 105 M199 157 Q228 171 270 154 M217 186 Q246 199 282 188',null,'#826848',2);ctx.restore();
    ctx.save();ctx.translate(dx,0);
    shape(ctx,'M300 64 Q375 53 402 76 Q412 133 396 174 Q380 209 328 220 L310 186 L331 154 L300 123 L323 97 Z','#d1ac7b','#ead0aa',2.2);
    shape(ctx,'M317 105 Q367 120 399 109 M330 154 Q372 171 401 157 M318 188 Q354 199 383 186',null,'#886947',2);ctx.restore();
    if(showContext){for(let i=0;i<4;i++)shape(ctx,`M${274+18*i} ${228+Math.sin(i)*5} l6 -6 7 7 -7 4 Z`,'#c8a17b','#e0bf95',1);
      for(let sign of [-1,1]){ctx.save();ctx.translate(300+sign*(95+dx),145);ctx.scale(-sign,1);shape(ctx,'M-175 6 Q-98 -10 -35 -7 L-22 11 L-35 26 Q-101 24 -175 35 Z','#d4bfa4',ink,1.4);shape(ctx,'M-35 -8 Q-12 -21 2 -6 L8 7 L4 17 L-6 18 L-7 24 L-18 28 L-35 24 Z',skin,ink,1.2);ctx.restore();}}
  }
  function flowerCalyx(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M72 261 Q300 247 528 261',null,'#e1cda158',1.1);}
    ctx.save();ctx.translate(300,172);ctx.rotate(.07*Math.sin(t*2.4));
    shape(ctx,'M-6 70 L-4 0 L6 -1 L8 70 Z','#86aa77','#b8cf96',1.3);
    shape(ctx,'M0 44 Q-63 9 -92 33 Q-49 53 0 48 M4 57 Q50 25 81 46 Q52 63 4 60','#789d74','#b5cc98',1.4);
    const p=.8+.2*settle(t,2.3);
    if(showContext){
      for(let i=0;i<5;i++){ctx.save();ctx.rotate((i-2)*.47);ctx.scale(p,p);
        shape(ctx,'M0 2 Q-69 -22 -45 -94 Q-13 -122 15 -93 Q39 -45 0 2 Z','#ddb2a0','#f0d0bc',2);ctx.restore();}
      ellipse(ctx,0,-50,23,12,'#dca87b');
    }else{
      shape(ctx,'M-42 -21 Q0 -60 42 -21 Q24 -5 0 8 Q-24 -5 -42 -21 Z','#c3ac88','#dfc3a0',1.6);
    }
    // Sepals embrace the base and taper outwards in the open flower.
    shape(ctx,'M-5 7 Q-43 -9 -55 -43 Q-18 -35 -3 -16 Q0 -38 1 -47 Q19 -20 5 7 Q35 -14 57 -35 Q40 3 5 12 Z','#96bc84','#e2d09f',2);
    ctx.restore();
  }
  function squareTown(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M83 59 L517 59 L552 245 L48 245 Z','#8b7758','#bd9d79',1.5);shape(ctx,'M300 0 L300 300 M65 150 L540 150',null,'#a28f6855',1.4);}
    const p=settle(t,1.8);ctx.save();ctx.translate(300,153+(1-p)*11);ctx.scale(.79+.19*p,.82+.18*p);
    shape(ctx,'M-142 -103 L142 -103 L142 103 L-142 103 Z','#a88e68','#e0c29a',3);
    shape(ctx,'M-116 -77 L116 -77 L116 77 L-116 77 Z','#635c47','#dec299',2);
    shape(ctx,'M-142 -103 L142 -103 L116 -77 L-116 -77 Z M-142 103 L-116 77 L116 77 L142 103 Z M-142 -103 L-116 -77 L-116 77 L-142 103 Z M142 -103 L116 -77 L116 77 L142 103 Z','#9d7c58','#dbc09b',1.5);
    shape(ctx,'M-13 -79 L-13 79 M13 -79 L13 79 M-115 -11 L116 -11 M-115 11 L116 11',null,'#bfa583',2);
    shape(ctx,'M-15 105 L15 105 L15 79 L-15 79 Z','#5e5a46','#d0b48c',1.4);
    for(let j=0;j<2;j++)for(let i of [-1,1]){let x=i*62,y=j?41:-41;
      shape(ctx,`M${x-36} ${y-14} L${x-31} ${y+27} L${x+35} ${y+27} L${x+39} ${y+9} L${x+36} ${y-19} Z`,'#715d46',copper,1.2);shape(ctx,`M${x-36} ${y-21} L${x+36} ${y-21} L${x+31} ${y+19} L${x-31} ${y+19} Z`,'#b19a74',copper,1.4);shape(ctx,`M${x-32} ${y-21} L${x} ${y-2} L${x+32} ${y-21} M${x-31} ${y+19} L${x} ${y-2} L${x+31} ${y+19}`,null,'#715d46',1.4);for(let k=0;k<5;k++)shape(ctx,`M${x-25+k*12} ${y-19} L${x-25+k*12} ${y-9} M${x-25+k*12} ${y+8} L${x-25+k*12} ${y+17}`,null,'#8e7657',.9);}
    if(showContext){const y=114-55*settle(t,2.5);ellipse(ctx,0,y,3.6,6,'#efddbb');ctx.strokeStyle='#a18c6a';ctx.stroke();}
    ctx.restore();
  }

  function listenVoices(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M71 243 L527 243 L544 274 L56 274 Z','#a5966a60','#bca477',1.2);}
    // Two mouths speak alternately; a large near-side listener's ear receives both.
    const first=t<1.65;
    discussionPerson(ctx,112,160,.82,1,t,{color:'#b6bea3',talk:first?.62+.31*Math.sin(t*10):0,gesture:first});
    discussionPerson(ctx,208,213,.73,1,t,{color:'#c8a879',talk:first?0:.65+.30*Math.sin(t*9),gesture:!first});
    ctx.save();ctx.translate(433,179);ctx.scale(-1,1);
    const lean=softstepSpeech(t,.2,2.2);
    shape(ctx,'M-77 80 Q-85 18 -38 -18 Q-7 -36 30 -18 Q75 -5 80 80 Z','#d5c6a7',ink,2.0);
    shape(ctx,'M-32 -18 L15 32 L45 -16 M-60 57 Q0 68 54 55',null,'#a08b6b',2.0);
    ctx.save();ctx.translate(-10-5*lean,-65);ctx.rotate(.09*lean);dialogueHead(ctx,0,0,2.22,1,0,true);ctx.restore();
    ctx.restore();
    if(first)speechWaves(ctx,133,101,t,1,207,.89);else speechWaves(ctx,227,159,t,1,111,.89);
  }
  function inspectPottery(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M75 251 L527 251',null,'#d5b78544',2);}
    // A seated potter holds a real vessel; face tilts closer and rotates the pottery in the hand.
    discussionPerson(ctx,223,174,1.25,1,t,{color:'#b2baa0',talk:0,gesture:false});
    const inspect=softstepSpeech(t,.25,2.45),x=332-21*inspect,y=191-39*inspect,rot=.23-.47*inspect;
    shape(ctx,`M202 132 Q225 127 243 144 L${x-21} ${y-12} L${x-19} ${y+3} L269 179 L222 160 Z`,'#b7bea1',ink,1.6);
    ellipse(ctx,x-17,y-3,10,7,skin);
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);
    const clay=ctx.createLinearGradient(-23,-36,31,41);clay.addColorStop(0,'#e0bc8d');clay.addColorStop(.55,'#b08455');clay.addColorStop(1,'#79533a');
    shape(ctx,'M-18 -38 L18 -38 L15 -20 Q40 -3 30 27 Q27 42 0 43 Q-28 41 -31 26 Q-38 -7 -15 -20 Z',clay,'#e2bf8d',1.9);
    ellipse(ctx,0,-38,19,6,'#725540');ellipse(ctx,0,-38,13.6,3.4,'#3b3d2e');
    shape(ctx,'M-30 7 Q0 13 30 7 M-28 20 Q0 28 28 20',null,'#eec996',1.8);
    for(let i=0;i<5;i++)shape(ctx,`M${-23+i*11} 12 l5 7 l5 -7`,null,'#ddbd8e',1.2);
    ctx.restore();
    const hx=x+17,hy=y+27;
    shape(ctx,`M228 159 Q247 164 251 184 L${hx-5} ${hy-6} L${hx+5} ${hy+7} L258 211 L239 198 Z`,'#d6c5a2',ink,1.4);ellipse(ctx,hx,hy,9,6,skin);
    if(showContext){
      ctx.save();ctx.strokeStyle='#eac58b9e';ctx.setLineDash([5,7]);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(246,72);ctx.lineTo(x,y-38);ctx.stroke();ctx.restore();
    }
  }
  function bindHairWife(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,118,8,'#13201b70');shape(ctx,'M190 250 L405 250 L425 265 L172 265 Z','#8e8062','#bba477',1.2);}
    // Seated person with visibly long hair; both hands gather and bind it.
    shape(ctx,'M248 199 Q281 183 328 198 Q360 209 378 235 L237 242 Q219 224 248 199 Z','#b0a782',ink,1.8);
    shape(ctx,'M269 125 Q297 106 320 129 L344 202 Q307 217 251 201 L254 157 Z','#ccb9a2',ink,1.7);
    shape(ctx,'M265 166 Q301 178 337 164 M280 132 L318 164',null,'#9f886a',1.3);
    const bind=softstepSpeech(t,.25,2.35),hx=300,hy=84;
    // Long hair is attached to the scalp and progressively gathers at nape.
    const hairBottom=189-64*bind;
    shape(ctx,`M273 62 Q277 39 299 39 Q332 40 335 70 Q339 93 330 112 L${335-16*bind} ${hairBottom} Q306 ${hairBottom+5} ${270+13*bind} ${hairBottom-4} L272 108 Z`,'#3e4b3a','#a29676',1.8);
    for(let i=0;i<6;i++)shape(ctx,`M${279+i*9} ${68+i%2*2} Q${270+i*11} 107 ${283+i*6} ${hairBottom-4}`,null,'#6d7159',1.2);
    profileHead(ctx,304,82,1.04);
    // Overlaid long locks at back, so gathering motion reads as her own hair.
    shape(ctx,`M281 62 Q268 96 281 139 L${286+7*bind} ${hairBottom} L${303+7*bind} ${hairBottom} Q286 101 295 59 Z`,'#3d4b3b','#a29676',1.1);
    const ly=135-29*bind,ry=132-27*bind,lx=268+15*bind,rx=336-24*bind;
    shape(ctx,`M273 135 Q251 144 245 132 L${lx-7} ${ly-5} L${lx+6} ${ly+7} L264 158 L279 153 Z`,'#d2c2ab',ink,1.6);
    shape(ctx,`M317 135 Q339 144 350 127 L${rx+5} ${ry-5} L${rx-5} ${ry+7} L339 159 L324 153 Z`,'#d5c4ab',ink,1.6);
    ellipse(ctx,lx,ly,8,5.8,skin);ellipse(ctx,rx,ry,8,5.8,skin);
    if(bind>.25){
      const y=hairBottom-19;
      shape(ctx,`M287 ${y} Q300 ${y+6} 318 ${y} M289 ${y+3} Q300 ${y+9} 315 ${y+3} M298 ${y+8} l-7 9 M304 ${y+8} l8 7`,null,'#e6b887',3.1);
    }
  }
  function appointRuler(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M81 241 V48 H519 V241 M77 48 H523',null,'#b3a47c80',5);
      shape(ctx,'M63 43 L299 15 L537 43 L520 51 L80 51 Z','#827552','#b7a275',1.6);
      shape(ctx,'M147 229 L312 229 L331 250 H128 Z','#ad956a','#c9b383',1.4);
      shape(ctx,'M147 205 L304 205 L312 229 H147 Z','#b7a377','#d0ba8a',1.5);
    }
    discussionPerson(ctx,208,145,1.03,1,t,{color:'#a2ae89',talk:.5+.4*Math.sin(t*8),gesture:false});
    discussionPerson(ctx,397,190,1.00,-1,t,{color:'#d2c3a2',talk:0,gesture:false});
    const offer=softstepSpeech(t,.30,2.40),x=292+28*offer,y=143+23*offer;
    // Bamboo slip packet visibly travels from giver's fingers to the recipient's waiting hands.
    ctx.save();ctx.translate(x,y);ctx.rotate(-.11+.24*offer);
    for(let i=0;i<6;i++){shape(ctx,`M${i*8-24} -24 l6 0 l0 47 l-6 0 Z`,'#bd9e6d','#654f32',.8);for(let n=0;n<4;n++)shape(ctx,`M${i*8-22} ${n*9-15} l2 2 l-2 3`,null,'#6c573f',.8);}
    shape(ctx,'M-27 -11 H26 M-27 12 H26',null,'#dfbb82',1.8);ctx.restore();
    const g=x-30,h=y+6,r=x+30;
    shape(ctx,`M208 112 Q230 112 239 135 L${g} ${h-6} L${g} ${h+6} L245 155 L219 145 Z`,'#aeb797',ink,1.5);ellipse(ctx,g,h,8,5,skin);
    shape(ctx,`M397 164 Q379 157 366 178 L363 180 L${r} ${h-6} L${r} ${h+6} L355 193 L380 193 Z`,'#d6c4a4',ink,1.5);ellipse(ctx,r,h,8,5,skin);
  }
  function answerThenGo(ctx,t,showContext){
    // A speaking host points at a gate; a woman proceeds in that direction.
    const move=softstepSpeech(t,1.0,3.1),x=260+134*move;
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M326 244 L538 244 L512 268 H184 Z','#796f50','#b7a57c',1.6);
    }
    shape(ctx,'M443 118 L498 79 L552 118 L544 125 L498 94 L451 125 Z','#9a8b62','#d0bd8c',1.5);
    shape(ctx,'M454 120 H542 V242 H454 Z','#aa9368','#d5b987',1.4);
    shape(ctx,'M474 149 H522 V242 H474 Z','#3b4b39','#6f7957',1.3);
    shape(ctx,'M452 241 H542',null,'#dcc18a',2.2);
    queueFigure28(ctx,124,170,.98,1,t,false,'#a6b597');
    shape(ctx,'M116 120 Q133 110 143 127 L199 108 L204 120 L161 144 L137 141 Z','#b2bda0',ink,1.5);ellipse(ctx,202,114,7,5,skin);
    const walk=t>1&&t<3.12;
    queueFigure28(ctx,x,177,.91,t<.78?-1:1,t,walk,'#e0c5a4');
    // Long sash and tied hair make the woman distinct while she turns around.
    const side=t<.78?-1:1;
    shape(ctx,`M${x-10*side} 100 Q${x-23*side} 94 ${x-24*side} 105 Q${x-28*side} 121 ${x-18*side} 133 L${x-12*side} 129 Q${x-18*side} 109 ${x-10*side} 100 Z`,'#3c4d3c',ink,1.1);
    if(t<1.10)speechWaves(ctx,148,96,t,1,70,.9);
  }
  function carryResponsibility(ctx,t,showContext){
    const march=softstepSpeech(t,.09,3.35),x=191+135*march;
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M0 177 L108 104 L216 170 L355 85 L475 168 L600 127 V255 H0 Z','#50674e','#84956f',1.6);
      shape(ctx,'M0 268 L225 249 Q354 180 600 202 V299 H0 Z','#8b7854','#c7af7d',2);
      for(let i=0;i<4;i++){ellipse(ctx,65+i*80,266-i*6,9,3,'#594e39');}
    }
    const bob=2*Math.abs(Math.sin(t*6.4));
    queueFigure28(ctx,x,167-bob,.98,1,t,true,'#bdc2a2');
    // Heavy sack slung over shoulder and resting on his back, attached by straps.
    const y=123-bob,mat=ctx.createLinearGradient(x-65,y-40,x+3,y+53);
    mat.addColorStop(0,'#d9ba86');mat.addColorStop(.65,'#b79968');mat.addColorStop(1,'#7c6548');
    shape(ctx,`M${x-45} ${y-41} Q${x-64} ${y-21} ${x-66} ${y+8} Q${x-77} ${y+35} ${x-48} ${y+53} Q${x-16} ${y+54} ${x-6} ${y+31} L${x-5} ${y-11} Q${x-7} ${y-30} ${x-34} ${y-40} Z`,mat,'#e2bf8a',1.8);
    shape(ctx,`M${x-47} ${y-30} q15 15 15 57 M${x-57} ${y+10} q9 14 8 27 M${x-38} ${y-40} l7 -12 l13 4 l-4 12`,null,'#8f714c',2.2);
    shape(ctx,`M${x-29} ${y-32} Q${x+14} ${y-40} ${x+7} ${y+15} L${x-2} ${y+29}`,null,'#e1bd85',5.3);
    const hx=x+11,hy=y-2;
    shape(ctx,`M${x-4} ${y-1} Q${x+4} ${y+12} ${x+25} ${y+12} L${hx+8} ${hy-6} L${hx-3} ${hy} L${x+5} ${y+28} L${x-10} ${y+7} Z`,'#c2c8aa',ink,1.6);ellipse(ctx,hx,hy,8,6,skin);
  }

  // Constructive travel directions: a marked city is the destination, not an attacking force.
  function journeyGoal(ctx,t,showContext){
    if(showContext){backdrop(ctx);
      shape(ctx,'M0 196 Q73 111 153 157 Q223 105 275 158 Q354 96 417 170 Q529 117 600 185 V300 H0 Z','#465548',null);
      shape(ctx,'M0 225 Q93 182 207 213 Q316 159 414 206 Q515 173 600 229 V300 H0 Z','#62684b',null);
      shape(ctx,'M222 300 Q227 230 319 165 L376 151 Q308 227 340 300 Z','#a18b65','#bfa97d',1.2);
      for(let i=0;i<8;i++)ellipse(ctx,130+i*52,240+Math.sin(i*2)*17,10,1.7,'#c1b18244');
    }
    // The settlement's walled silhouette serves as the visible goal throughout.
    ctx.save();ctx.translate(372,114);
    shape(ctx,'M-58 48 H64 V-2 H-58 Z','#927c58',ink,1.8);
    shape(ctx,'M-58 -2 L-58 -12 H-42 V-2 H-23 V-12 H-7 V-2 H12 V-12 H28 V-2 H48 V-12 H64 V-2','#b09b6e',ink,1.6);
    shape(ctx,'M-19 48 V23 Q0 -5 20 23 V48Z','#34493e',ink,1.5);
    shape(ctx,'M-4 -12 V-49 H23 L23 -12','#bd9f6b',ink,1.8);
    shape(ctx,'M-18 -48 L10 -64 L38 -48 Z','#91694b','#d6b486',1.7);
    for(let i=0;i<6;i++)shape(ctx,`M${-57+i*20} 9 v9 M${-47+i*20} 22 v9`,null,'#6d674c',1.2);
    ctx.restore();
    const p=settle(t,2.85),x=208+112*p,y=245-46*p,step=Math.sin(t*9.3);
    if(showContext){for(let i=0;i<5;i++){const q=i*.18;if(q<p)ellipse(ctx,208+112*q+8*(i%2?1:-1),253-46*q,5,2.4,'#695741');}}
    ctx.save();ctx.translate(x,y);ctx.scale(.75-.14*p,.75-.14*p);
    walkingLeg(ctx,.46*step,.18*(1+step),'#bca07d');ctx.save();ctx.translate(-7,0);walkingLeg(ctx,-.46*step,.18*(1-step),'#a58b70');ctx.restore();
    shape(ctx,'M-18 -63 Q0 -68 20 -53 L29 9 L-26 9 L-26 -36 Z','#dfcdb0',ink,1.6);
    shape(ctx,'M-23 -18 L25 -18 L26 -12 L-24 -10 Z','#af8b5c',ink,1);
    profileHead(ctx,5,-87,1);walkingArm(ctx,.38*step,'#dfcdb0');
    // Travelling bundle on shoulder; visible non-military journey.
    ellipse(ctx,-24,-54,19,28,'#b19a77');shape(ctx,'M-20 -79 Q-26 -57 -18 -28 M-37 -53 L-10 -53',null,'#7d6a4c',2.1);
    ctx.restore();
  }
  function reachShelter(ctx,t,showContext){
    // Close-up foot arriving at the threshold of a cave (different viewpoint to 出).
    if(showContext){backdrop(ctx);shape(ctx,'M29 260 L105 214 L191 187 L434 189 L565 252 V300 H29 Z','#776e58',null);
      for(let i=0;i<10;i++)ellipse(ctx,65+i*51,275+Math.sin(i*1.8)*9,7,2.7,'#96856b');}
    const rock=ctx.createLinearGradient(145,43,440,236);rock.addColorStop(0,'#ad9b7e');rock.addColorStop(.38,'#897d66');rock.addColorStop(1,'#4e5b4e');
    shape(ctx,'M153 219 L168 123 L210 60 L274 34 L346 42 L409 87 L451 219 L412 236 H187 Z',rock,ink,2.3);
    shape(ctx,'M246 225 V148 Q246 112 282 97 Q324 90 351 117 Q371 139 373 171 L373 225 Z','#172920',ink,2);
    shape(ctx,'M166 137 L220 100 L245 46 M212 61 L246 100 M371 56 L352 117 M408 86 L380 135 L431 161 M178 196 L232 185',null,'#c7b78b69',2.3);
    const p=settle(t,2.75),x=166+128*p,y=202-31*p,step=Math.sin(t*9);
    // A full body with alternating feet on the ground, entering the cave mouth.
    ctx.save();ctx.translate(x,y);ctx.scale(.82-.14*p,.82-.14*p);
    walkingLeg(ctx,.45*step,.25*(1+step),'#b4a285');
    ctx.save();ctx.translate(-9,0);walkingLeg(ctx,-.45*step,.25*(1-step),'#d7c7a7');ctx.restore();
    shape(ctx,'M-18 -63 Q0 -68 20 -53 L29 8 L-26 8 L-26 -36 Z','#d8c5a0',ink,1.6);
    shape(ctx,'M-23 -18 L25 -18 L26 -12 L-24 -10 Z','#a9885c',ink,1);
    profileHead(ctx,5,-87,1);walkingArm(ctx,.35*step,'#d8c5a0');
    ctx.restore();
    if(showContext){for(let i=0;i<5;i++){const z=i*.15;if(z<p){ctx.save();ctx.translate(156+122*z,269-38*z);ctx.rotate(.45);ellipse(ctx,0,0,8,3.4,'#403e32');ctx.restore();}}}
  }
  function smallWorkLamp28(ctx,x,y,t){
    ctx.save();ctx.translate(x,y);
    ellipse(ctx,0,15,23,6,'#79664a');shape(ctx,'M-22 2 Q0 15 22 2 L15 14 Q0 20 -15 14Z','#98845f',ink,1.5);ellipse(ctx,0,1,22,6,'#d0ac72');ellipse(ctx,0,1,15,4,'#67583b');
    shape(ctx,'M-3 1 L-1 -13',null,'#68513a',2);
    const s=Math.sin(t*7.8+x)*2.5;
    shape(ctx,`M-10 -9 Q-16 -21 ${-3+s} -38 Q${12+s} -24 10 -12 Q7 -4 0 -3 Q-8 -4 -10 -9Z`,'#daa963','#edc98f',1.2);
    shape(ctx,`M-4 -7 Q-7 -18 ${1+s*.4} -25 Q8 -15 5 -7Z`,'#f5d8a0');
    ctx.restore();
  }
  function sewByLamplight(ctx,t,showContext){
    if(showContext){backdrop(ctx);const a=ctx.createRadialGradient(301,144,10,300,147,225);a.addColorStop(0,'#e9b67323');a.addColorStop(1,'#e9b67300');ctx.fillStyle=a;ctx.fillRect(0,0,600,300);shape(ctx,'M100 228 H500 L478 263 H122Z','#746348','#bb9e73',1.7);}
    smallWorkLamp28(ctx,182,127,t);smallWorkLamp28(ctx,419,127,t);
    // Recognizable robe is sewn between two lights; sleeve, collar, hem and seams.
    shape(ctx,'M249 126 L204 159 L221 186 L255 168 L245 242 Q302 258 358 240 L346 169 L379 187 L397 157 L353 125 L331 114 L306 132 L278 114 Z','#d8c6a2',ink,2);
    shape(ctx,'M278 114 L307 133 L332 115 L324 156 L307 177 L289 151 Z','#99886e',ink,1.6);
    shape(ctx,'M307 177 L307 247 M249 234 Q305 243 357 233 M216 176 L245 158 M353 161 L388 178',null,'#9c825d',1.7);
    const p=settle(t,1.4),needleX=312,needleY=180+13*Math.sin(t*6.5);
    // One hand steadies the garment, the other guides the needle through fabric.
    shape(ctx,'M129 188 Q181 185 237 188 L280 199 L276 213 Q218 220 129 210Z','#b8a282',ink,1.8);ellipse(ctx,280,205,15,9,skin);
    for(let i=0;i<3;i++)shape(ctx,`M${270+i*7} 200 l3 10`,null,'#a37b5b',1);
    shape(ctx,`M470 188 Q418 175 365 165 L${needleX+15} ${needleY-12} L${needleX+11} ${needleY+3} Q395 205 470 211 Z`,'#c4aa8b',ink,1.8);
    ellipse(ctx,needleX+11,needleY-4,11,7,skin);
    shape(ctx,`M${needleX+12} ${needleY-10} L${needleX-3} ${needleY+8}`,null,'#554d41',3.1);
    shape(ctx,`M${needleX+12} ${needleY-10} L${needleX-3} ${needleY+8}`,null,'#f1e7c9',1.7);
    shape(ctx,`M${needleX} ${needleY+5} Q${335+15*Math.sin(t*5)} 207 307 214`,null,'#825d41',2.0);
    ellipse(ctx,261,234,10,6,'#b28d65');shape(ctx,'M250 232 L271 236 M252 229 L268 234 M257 229 L269 231',null,'#ead5a4',1.1);
    for(let i=0;i<6;i++){const k=180+i*10;if(k<192+43*p)shape(ctx,`M304 ${k} l7 4`,null,'#9c7956',1.4);}
  }
  function searchMetal(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M143 237 H463 L438 256 H170Z','#7a6950','#b99f74',1.6);}
    const p=settle(Math.max(0,t-.45),1.5),lift=settle(Math.max(0,t-1.8),1);
    // Shallow tray of mineral pieces, selected piece lifted and examined.
    shape(ctx,'M193 188 L221 229 Q308 248 396 229 L421 188Z','#ac9872',ink,2);ellipse(ctx,307,187,114,35,'#cca97b');ellipse(ctx,307,189,104,28,'#6c674c');
    const stones=[[242,180,14],[281,179,19],[348,183,15],[370,194,17],[255,201,18],[293,207,13],[332,207,16]];
    for(const [x,y,z] of stones){shape(ctx,`M${x-z} ${y+3} L${x-z*.6} ${y-z*.8} L${x+z*.3} ${y-z} L${x+z} ${y+2} L${x+z*.4} ${y+z*.55} L${x-z*.4} ${y+z*.6}Z`,'#858b78','#4e5f52',1.3);shape(ctx,`M${x-z*.6} ${y-z*.8} L${x} ${y} L${x+z*.3} ${y-z}`,null,'#bab49b',1);}
    const x=319+35*lift,y=174-85*lift;
    shape(ctx,`M${x-17} ${y+4} L${x-12} ${y-12} L${x+5} ${y-16} L${x+18} ${y-3} L${x+9} ${y+13} L${x-10} ${y+12}Z`,'#c7b789','#4d6759',1.6);shape(ctx,`M${x-12} ${y-12} L${x+2} ${y-2} L${x+5} ${y-16} M${x+2} ${y-2} L${x+9} ${y+13}`,null,'#f1d4a0',1.3);
    const hx=395-60*p+35*lift,hy=115+38*p-85*lift;
    shape(ctx,`M478 98 Q423 87 ${hx+14} ${hy-6} L${hx+12} ${hy+13} L470 130Z`,'#c7b08e',ink,1.9);
    shape(ctx,`M${hx+16} ${hy-6} Q${hx-5} ${hy-12} ${hx-14} ${hy+3} L${hx-11} ${hy+14} Q${hx-3} ${hy+12} ${hx+2} ${hy+6} L${hx+7} ${hy+13} L${hx+16} ${hy+10} Z`,skin,ink,1.6);
    // Second hand steadies the tray rather than floating beside it.
    shape(ctx,'M130 208 L204 211 L214 228 L133 230Z','#bba280',ink,1.6);ellipse(ctx,211,218,11,9,skin);
    if(showContext&&lift>.25){ctx.strokeStyle='#efd09877';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);ctx.stroke();}
  }
  function rainPrayer(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M0 226 Q104 201 201 220 Q323 197 435 222 Q524 204 600 228 V300 H0Z','#9a7c53',null);
      for(let i=0;i<12;i++)shape(ctx,`M${i*54} 250 l15 -12 11 8 -2 8 19 10 -8 10`,null,'#695541',1.5);
      for(let i=0;i<5;i++){const x=438+i*26;shape(ctx,`M${x} 236 q-4 -23 -5 -41 M${x-2} 215 l-10 -12 M${x-2} 217 l11 -15`,null,'#a99466',2);}
      ctx.save();ctx.globalAlpha=.25+.65*settle(t,2.5);shape(ctx,'M129 59 Q141 37 164 43 Q177 25 196 35 Q214 23 235 41 Q258 28 278 49 Q291 32 312 45 Q334 25 360 45 Q386 37 403 57 Q390 72 365 70 Q333 78 302 68 Q278 77 252 69 Q221 77 198 70 Q170 76 147 68 Z','#839c93','#a8b7a8',1.5);shape(ctx,'M158 59 Q208 53 242 61 Q302 53 363 62',null,'#536d64',1.7);ctx.restore();
    }
    // A low ritual table with ears of grain, offering and drum, visually tied to 《甫田》.
    shape(ctx,'M306 166 H392 V177 H306 Z M316 178 H327 V230 H316 Z M370 178 H381 V230 H370 Z','#a58d67',ink,1.8);
    ellipse(ctx,349,159,39,9,'#c2a36e');shape(ctx,'M322 159 Q329 173 349 172 Q372 172 378 159Z','#849277',ink,1.7);
    for(let i=0;i<7;i++){shape(ctx,`M${330+5*i} 161 l${-4+i} -30`,null,'#d7b56e',1.7);ellipse(ctx,326+6*i,131,3.5,6,'#e2bf7c');}
    const bow=settle(t,1.9);
    ctx.save();ctx.translate(243,216);
    shape(ctx,'M-28 5 Q-58 12 -44 32 Q-19 40 43 34 L49 26 L16 21 L8 4Z','#b8a17e',ink,1.7);
    shape(ctx,`M-25 -67 Q0 -70 17 -48 L${29+7*bow} 4 L-32 6 L-30 -38Z`,'#d7c5a4',ink,1.9);
    ctx.save();ctx.translate(5+18*bow,-82+9*bow);ctx.rotate(.38*bow);profileHead(ctx,0,0,.99);ctx.restore();
    shape(ctx,`M-19 -56 Q-1 -41 17 -33 L${33+9*bow} -51 L${39+9*bow} -42 L16 -22 L-23 -32Z`,'#e4d3b4',ink,1.6);
    shape(ctx,`M15 -45 L25 -31 L${36+9*bow} -48 L${42+9*bow} -39 L28 -21 L13 -31Z`,'#baa98a',ink,1.2);
    ellipse(ctx,39+9*bow,-46,7,9,skin);ellipse(ctx,43+9*bow,-46,6,8,skin);
    shape(ctx,'M-28 1 Q1 11 26 4',null,'#977e56',2.2);ctx.restore();
    if(showContext){ // Drum on a small wooden frame, not a depiction of supernatural causation.
      shape(ctx,'M154 182 L144 240 M199 182 L210 240 M145 226 H209',null,'#a0855c',4);
      shape(ctx,'M152 161 H199 V193 H152Z','#ae8859',ink,1.6);ellipse(ctx,176,160,24,8,'#d7b879');ellipse(ctx,176,194,24,6,'#845e47');for(let i=0;i<6;i++)ellipse(ctx,155+i*8,174,1.8,2,'#dfc28c');
    }
  }

  function sleeveRitual(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,143,12,'#17221a90');}
    // A low offering table and a moving, long-sleeved dancer demonstrate the historical gloss.
    shape(ctx,'M365 185 H455 L449 234 H373 Z','#786948','#bba478',1.6);
    shape(ctx,'M353 179 H466 V192 H353 Z','#b69b6b','#cfb987',1.5);
    shape(ctx,'M391 158 Q411 151 431 158 L427 177 H395 Z','#769077','#b9b88d',1.7);
    ellipse(ctx,411,158,20,6,'#9aad8a');
    const sway=8*Math.sin(t*2.6),cx=270+sway;
    ctx.save();ctx.translate(cx,172);ctx.rotate(.065*Math.sin(t*2.6));
    shape(ctx,'M-30 -6 Q-16 -15 3 -7 L25 34 L14 68 L-32 68 L-19 38 Z','#b4a889',ink,1.7);
    shape(ctx,'M-16 -67 Q0 -81 20 -62 L36 24 Q0 41 -35 25 Z','#c6b38f',ink,2);
    shape(ctx,'M-23 10 Q2 18 29 10 M-19 25 L-21 30 M8 25 L11 32',null,'#e1c79b',2);
    profileHead(ctx,0,-91,.92);
    const swing=Math.sin(t*2.3),lx=-92+10*swing,ly=-37-27*swing,rx=95+6*swing,ry=-42+28*swing;
    // Arms extend into wide, trailing sleeves whose outer ends flutter.
    shape(ctx,`M-23 -58 Q-44 -55 -55 -43 L${lx} ${ly-9} Q${lx-12} ${ly+17} ${lx-1} ${ly+37} Q-64 -3 -42 -23 L-21 -31 Z`,'#dbc29a','#8f7856',1.6);
    shape(ctx,`M22 -58 Q41 -59 57 -45 L${rx} ${ry-10} Q${rx+10} ${ry+19} ${rx-1} ${ry+38} Q61 -3 42 -23 L19 -32 Z`,'#c2a985','#8f7856',1.6);
    ellipse(ctx,lx,ly-10,8,5,skin);ellipse(ctx,rx,ry-10,8,5,skin);
    shape(ctx,'M-21 63 Q-9 61 -1 68 L-1 72 H-29 Z M13 62 Q30 61 38 68 L35 72 H8 Z',shadow,ink,1.2);
    ctx.restore();
  }
  function middleFrame(ctx,t,showContext){
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M91 238 L302 130 L508 238 L302 281 Z','#8b7858','#c8ad80',1.6);
      shape(ctx,'M128 239 L299 156 L472 239 M200 270 L299 210 L400 268',null,'#c0ac83',1.3);
      shape(ctx,'M299 155 V274 M127 239 H473',null,'#dac49b66',1.5);
    }
    // Two posts and a lintel provide a concrete frame; a person moves to its midpoint.
    shape(ctx,'M166 71 H434 V91 H166 Z','#b8a078','#e0c18d',2);
    shape(ctx,'M176 91 H194 V241 H176 Z M406 91 H424 V241 H406 Z','#977d57','#ceb17f',1.7);
    shape(ctx,'M158 238 H211 V251 H158 Z M389 238 H442 V251 H389 Z','#8b795c','#c5af8c',1.6);
    const q=softstepSpeech(t,.2,2.68),x=212+88*q;
    // Front facing person becomes centered with arms equally spread.
    ctx.save();ctx.translate(x,174);
    shape(ctx,'M-19 4 L19 4 L17 33 L25 70 H7 L0 36 L-7 70 H-25 L-17 33 Z','#b4a58a',ink,1.6);
    shape(ctx,'M-18 -56 Q0 -72 18 -56 L27 11 Q0 24 -27 11 Z','#dfcbab',ink,1.8);
    shape(ctx,'M-25 0 H25 L25 8 H-25 Z',copper,ink,1.2);
    const ext=32*q;
    // Rounded sleeve strokes remain connected to shoulders through the elbows.
    for(const d of [-1,1]){
      const tx=d*(34+ext),ty=-9-29*q;
      shape(ctx,`M${d*16} -47 Q${d*34} -39 ${tx} ${ty}`,null,ink,19);
      shape(ctx,`M${d*16} -47 Q${d*34} -39 ${tx} ${ty}`,null,'#d3bb94',15);
      ellipse(ctx,tx,ty,6.8,5.7,skin);
    }
    ellipse(ctx,0,-86,23,27,skin);shape(ctx,'M-23 -86 Q-26 -117 0 -117 Q26 -117 23 -86 L16 -96 Q0 -105 -16 -96 Z',shadow,ink,1.5);
    shape(ctx,'M-10 -88 l5 0 M6 -88 l5 0 M0 -84 l-2 6 M-6 -74 Q0 -70 6 -74',null,'#70553d',1.2);
    ctx.restore();
    if(showContext&&q>.85){
      shape(ctx,'M194 128 H222 M378 128 H406',null,'#e9c98e',2.5);
      ellipse(ctx,300,253,28,7,'#e4bd7755');
    }
  }
  function familyName(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M50 249 H550 L517 272 H78 Z','#a0936860','#c5b389',1.3);}
    const lean=softstepSpeech(t,.25,2.60);
    // Two households with different family garments; the children remain with their own parent.
    function pair(x,color,reverse){
      ctx.save();ctx.translate(x,177);ctx.scale(reverse,1);
      shape(ctx,'M-38 32 Q-19 24 19 32 L61 64 H-44 Z','#a48f6e',ink,1.6);
      shape(ctx,'M-30 -37 Q-7 -54 16 -35 L34 27 Q12 46 -37 29 Z',color,ink,1.8);
      profileHead(ctx,-1,-69,.84);
      const hx=37+7*lean,hy=-6-10*lean;
      shape(ctx,`M-12 -40 Q-26 -21 -9 -5 L${hx-9} ${hy+12} L${hx+2} ${hy+4} L10 -22 L7 -40 Z`,color,ink,1.5);
      ellipse(ctx,hx,hy+6,8,5,skin);
      ctx.save();ctx.translate(hx,hy);ctx.rotate(-.30);
      shape(ctx,'M-13 -15 Q-4 -23 10 -15 L19 20 Q4 38 -17 18 Z','#e7d8bb',ink,1.5);
      shape(ctx,'M-15 2 L15 8 M-15 10 L12 17',null,color,3.1);
      ellipse(ctx,-1,-19,13,15,skin);shape(ctx,'M-13 -21 Q-13 -37 0 -35 Q13 -34 12 -22 Q0 -28 -13 -21 Z',shadow,ink,1.2);
      ctx.restore();
      // Older sibling wearing the household's hue approaches the shared mat.
      queueFigure28(ctx,95,31,.68,-1,t,false,color);
      shape(ctx,'M-41 54 H71 V68 H-41 Z',color,'#d4b98b',1.2);
      ctx.restore();
    }
    pair(130,'#adbb96',1);pair(470,'#c6a687',-1);
    if(showContext){shape(ctx,'M290 83 V250',null,'#c8ae7a55',1);}
  }
  function hornedAdornment(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,107,6,'#15211a88');}
    // Front-facing head with separate movable hairpiece, deliberately a construction illustration.
    shape(ctx,'M243 240 Q246 172 268 159 Q300 143 333 159 Q355 176 360 240 Z','#cbbba0',ink,1.8);
    shape(ctx,'M266 163 L300 205 L334 163 M252 224 H348',null,'#9f8e70',1.6);
    shape(ctx,'M268 100 Q269 70 299 68 Q331 70 332 101 L329 158 Q300 184 271 158 Z',skin,ink,1.8);
    shape(ctx,'M264 103 Q253 66 282 57 Q300 46 318 57 Q346 68 335 104 L323 92 Q303 72 278 91 Z',shadow,ink,2);
    ellipse(ctx,281,117,4,2.2,ink);ellipse(ctx,320,117,4,2.2,ink);shape(ctx,'M301 118 L297 133 L304 133 M290 146 Q302 151 313 146',null,'#845f48',1.5);
    const q=softstepSpeech(t,.2,1.95),y=42+39*q;
    // Both curved headpiece arms are ornamental, oriented to match the old two-horn contour.
    shape(ctx,`M278 ${y} Q258 ${y-23} 242 ${y-17} Q232 ${y-12} 238 ${y+3} Q240 ${y-11} 250 ${y-7} Q263 ${y+2} 274 ${y+14} L326 ${y+14} Q337 ${y+2} 350 ${y-7} Q360 ${y-11} 362 ${y+3} Q368 ${y-12} 358 ${y-17} Q342 ${y-23} 322 ${y} Z`,'#d9b47a','#f0d0a0',1.5);
    const lift=1-softstepSpeech(t,2.0,3.25);
    const ly=y+9+115*(1-lift),lx=272-24*(1-lift),rx=328+24*(1-lift);
    for(const [sx,hx,d] of [[260,lx,-1],[340,rx,1]]) {
      const ex=sx+19*d,ey=Math.min(166,ly+43);
      shape(ctx,`M${sx} 175 Q${ex} ${ey+12} ${ex} ${ey} L${hx} ${ly}`,null,ink,21);
      shape(ctx,`M${sx} 175 Q${ex} ${ey+12} ${ex} ${ey} L${hx} ${ly}`,null,'#d4c4ab',17);
      ellipse(ctx,hx,ly,8.5,6,skin);
    }
  }
  function littleSister(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M65 242 H535 L557 272 H44 Z','#928260','#c8b38b',1.5);
      shape(ctx,'M72 238 l4 -23 l5 19 M501 238 l5 -20 l7 19',null,'#a9ad85',2.2);
    }
    const q=softstepSpeech(t,.25,2.9),x=218+49*q,nx=323+40*q;
    queueFigure28(ctx,x,171,1.0,1,t,true,'#d5c099');
    queueFigure28(ctx,nx,201,.64,1,t,true,'#9fb391');
    // Both hold hands: the shorter child's arm raises to meet the taller sibling's hand.
    const hx=(x+nx)/2,hy=170+3*Math.sin(t*4);
    shape(ctx,`M${x-5} 130 Q${x+13} 120 ${x+23} 137 L${hx+2} ${hy-5} L${hx-3} ${hy+5} L${x+14} 162 L${x-9} 147 Z`,'#dac6a4',ink,1.5);
    shape(ctx,`M${nx-7} 174 Q${nx-23} 170 ${nx-30} 171 L${hx-3} ${hy-5} L${hx-7} ${hy+5} L${nx-31} 190 L${nx-12} 190 Z`,'#a9ba9b',ink,1.3);
    ellipse(ctx,hx,hy,8,6,skin);
    // Braids distinguish both young women in profile.
    shape(ctx,`M${x-16} 88 Q${x-29} 103 ${x-19} 129 L${x-26} 143 L${x-16} 142 Q${x-11} 115 ${x-13} 94 Z`,'#45533f',ink,1.2);
    shape(ctx,`M${nx-12} 147 Q${nx-22} 155 ${nx-15} 173 L${nx-20} 184 L${nx-13} 184 Q${nx-7} 165 ${nx-9} 149 Z`,'#45533f',ink,1.1);
  }

  function smallTraveler28(ctx,x,y,scale,t,face,color='#d4c3a1',motion=1){
    ctx.save();ctx.translate(x,y);ctx.scale(scale*face,scale);
    const step=Math.sin(t*9)*motion;
    walkingLeg(ctx,.44*step,.16*(1+step),'#b39b79');ctx.save();ctx.translate(-8,0);walkingLeg(ctx,-.44*step,.16*(1-step),'#c8b28e');ctx.restore();
    shape(ctx,'M-18 -62 Q0 -69 20 -51 L27 9 L-27 9 L-25 -34 Z',color,ink,1.8);
    shape(ctx,'M-25 -12 Q1 -7 26 -15 L26 -8 Q4 0 -25 -5 Z','#a78b5f',ink,1.2);
    profileHead(ctx,3,-86,.93);walkingArm(ctx,.34*step,color);ctx.restore();
  }
  function inviteArrival(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M80 249 L520 249 L560 277 H42Z','#8b7656','#bc9c72',1.5);}
    // Three guests reach the host's entrance. The host wasn't expecting them, but greets them.
    shape(ctx,'M102 229 V92 H235 V229Z','#9e8b68',ink,1.8);
    shape(ctx,'M82 94 L166 43 L255 94 Z','#92734e','#c9ac7d',1.9);
    shape(ctx,'M126 228 V113 H204 V228 Z','#263d32',ink,1.7);
    for(let i=0;i<7;i++)shape(ctx,`M${110+i*17} 99 v12`,null,'#cfb088',1.3);
    shape(ctx,'M125 228 H205 V235 H125 Z','#c0a679',ink,1.3);
    const p=settle(t,2.6), greet=settle(Math.max(0,t-1),1);
    for(let i=2;i>=0;i--){
      const delay=Math.min(1,Math.max(0,p-i*.065)),x=387+i*57-99*delay;
      smallTraveler28(ctx,x,207+i*4,.72,t+i*.27,-1,['#d6c3a0','#b7aa88','#d5b99a'][i],t<2.7?1:0);
    }
    ctx.save();ctx.translate(183,209);ctx.scale(.83,.83);
    walkingLeg(ctx,0,.14,'#b6a080');ctx.save();ctx.translate(-11,0);walkingLeg(ctx,-.11,0,'#cbb99c');ctx.restore();
    shape(ctx,'M-20 -61 Q0 -66 17 -52 L25 11 L-26 11 L-22 -31 Z','#e4d3ad',ink,1.8);
    profileHead(ctx,2,-86,.94);
    shape(ctx,`M-17 -51 Q-5 -41 14 -32 L${31+18*greet} ${-16-20*greet} L${34+18*greet} ${-5-20*greet} L10 -18 L-23 -38 Z`,'#e4d3ad',ink,1.6);
    ellipse(ctx,37+18*greet,-11-20*greet,8,5,skin);
    shape(ctx,'M-24 -7 H24 V-1 H-23Z','#b08b60',ink,1.1);ctx.restore();
  }
  function returnHome(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M72 247 Q307 227 529 247 L553 275 H50 Z','#8d7a57','#b69f74',1.6);}
    // Earthen dwelling and a well/outdoor water vessel, an out-and-back journey.
    shape(ctx,'M93 230 L109 111 L158 76 L218 111 L235 230Z','#aa9873',ink,2);
    shape(ctx,'M83 113 Q154 45 229 113 L221 120 Q157 87 93 120Z','#84694c','#ceb38b',1.8);
    shape(ctx,'M136 228 V155 Q155 130 177 155 V228Z','#314a39',ink,1.6);shape(ctx,'M108 129 L128 119 M197 123 L219 141',null,'#e4c99d',1.1);
    shape(ctx,'M399 202 H474 L462 245 H411 Z','#9a8766',ink,1.8);ellipse(ctx,437,202,38,14,'#c8ad7f');ellipse(ctx,437,203,29,9,'#507b7c');
    const p=t<1.35?settle(t,1.35):t<1.65?1:1-settle(t-1.65,1.55);
    const x=173+215*p,y=233-4*p,dir=t<1.65?1:-1;
    if(showContext){for(let i=0;i<7;i++){const q=(i+1)/8;if(q<Math.max(p,t>1.35?1:0)){ellipse(ctx,173+215*q,248-6*q,5.5,2.8,'#695b42');if(t>1.65&&q>p)ellipse(ctx,176+215*q,255-6*q,5.5,2.8,'#cdb78b');}}}
    smallTraveler28(ctx,x,y-53,.66,t,dir,'#d1bc96',t>1.35&&t<1.65?0:1);
    // Carried bucket attaches to the actual lowered hand. Its dark water is visible after reaching the well.
    const bx=x+dir*21,by=y-17;
    shape(ctx,`M${bx} ${by-20} Q${bx-11} ${by-18} ${bx-11} ${by-6} M${bx} ${by-20} Q${bx+11} ${by-18} ${bx+11} ${by-6}`,null,'#d9b681',2);
    shape(ctx,`M${bx-14} ${by-7} L${bx-10} ${by+16} H${bx+10} L${bx+14} ${by-7}Z`,'#a98f67',ink,1.4);ellipse(ctx,bx,by-7,13,4,'#d1ad79');if(t>1.55)ellipse(ctx,bx,by-7,10,2.5,'#739b98');
  }
  function officeRecords(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M116 240 L475 240 L510 269 H90Z','#77694f','#b69d73',1.6);}
    // Desk work (a sense illustration): records, writing and a person carrying out assigned duties.
    shape(ctx,'M203 166 H426 L450 205 H179 Z','#a58b64',ink,2);
    shape(ctx,'M179 205 H450 V217 H179 Z M203 217 H216 V249 H203 Z M414 217 H427 V249 H414 Z','#917a5a',ink,1.6);
    const pass=settle(t,1.1),write=settle(Math.max(0,t-1.3),1.1);
    // Official seated on the left, holding and handing forward a bound bundle of slips.
    ctx.save();ctx.translate(176,201);
    shape(ctx,'M-38 11 Q-61 16 -37 32 Q-8 34 35 30 L62 24 L15 14Z','#a89273',ink,1.4);
    shape(ctx,'M-22 -72 Q5 -80 22 -49 L33 10 L-32 13 L-31 -37Z','#c1b391',ink,1.7);
    profileHead(ctx,7,-91,1,true);
    shape(ctx,`M-19 -59 Q-4 -51 16 -37 L${46+33*pass} -38 L${48+33*pass} -24 L15 -23 L-24 -45Z`,'#dccbaa',ink,1.7);ellipse(ctx,49+33*pass,-31,8,6,skin);ctx.restore();
    ctx.save();ctx.translate(228+33*pass+58*write,158+27*write);ctx.rotate(-.18+1.35*write);
    for(let i=0;i<5;i++)shape(ctx,`M${-19+i*7} -18 L${-14+i*7} -18 V18 H${-19+i*7}Z`,'#d5ba87','#7d6949',.8);
    shape(ctx,'M-22 -8 H19 M-22 8 H19',null,'#665b42',2);ctx.restore();
    // Receiver accepts the record with a real hand, then makes a new entry on a desk slip.
    ctx.save();ctx.translate(420,191);ctx.scale(-1,1);
    shape(ctx,'M-28 15 Q-50 26 -27 34 Q-3 40 42 34 L63 26 L10 19Z','#baa582',ink,1.7);
    shape(ctx,'M-24 -67 Q0 -72 18 -51 L30 18 L-31 14 L-27 -34Z','#d8c7a7',ink,1.7);profileHead(ctx,2,-87,1);
    const hx=58+93*pass-102*write,hy=-25+9*write;
    shape(ctx,`M-19 -54 Q0 -51 14 -40 L${hx+4} ${hy-8} L${hx+4} ${hy+7} L15 -24 L-25 -39 Z`,'#e1cfad',ink,1.5);ellipse(ctx,hx+8,hy,8,6,skin);
    if(write>.1){shape(ctx,`M${hx+7} ${hy-9} L${hx+16} ${hy+17}`,null,'#866c4b',2.7);shape(ctx,`M${hx+13} ${hy+12} L${hx+16} ${hy+17}`,null,'#2b352b',3.2);}
    ctx.restore();
    shape(ctx,'M323 187 L369 187 L376 197 L331 197 Z','#d6c394','#806b4d',1.2);
    for(let i=0;i<3;i++)if(write>i*.3)shape(ctx,`M${331+i*10} 190 l6 3`,null,'#514c40',1.1);
  }
  function divertWater(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M74 40 H534 V269 H74Z','#8f805c','#b7a073',1.5);}
    const p=settle(Math.max(0,t-.25),1.2),flow=settle(Math.max(0,t-1.15),1.6);
    // Plan-style landscape from above: the blue river is diverted into a visible field channel.
    shape(ctx,'M104 33 Q151 55 132 108 Q114 155 145 201 Q164 231 144 275 H213 Q233 232 205 192 Q185 149 198 102 Q217 58 176 33Z','#567e80','#b8c9bc',1.7);
    shape(ctx,'M169 151 Q255 146 300 196 L467 196 L467 224 H286 Q250 171 186 179Z','#71694e','#bba97f',1.4);
    if(flow>.01){ctx.save();ctx.beginPath();ctx.rect(151,136,330*flow,112);ctx.clip();shape(ctx,'M173 159 Q245 155 295 205 L467 205 L467 219 H289 Q249 171 181 171Z','#729898','#a8c0b7',1.5);ctx.restore();}
    for(let i=0;i<10;i++){const y=44+i*22+4*Math.sin(t*3+i);shape(ctx,`M145 ${y} Q166 ${y+4} 184 ${y-2}`,null,'#a1bcb2',1.4);}
    // Crops and field beds connect to the channel gradually filling.
    // Irrigation laterals run from the main channel up through the field.
    for(let i=0;i<6;i++){const x=301+i*31;shape(ctx,`M${x-3} 92 H${x+2} V215 H${x-3}Z`,'#69654b','#d0ba87',.7);
      const f=Math.max(0,Math.min(1,(flow-(.38+i*.09))*4));if(f>0)shape(ctx,`M${x-2} 212 V${212-116*f} H${x+1} V212Z`,'#779b95');
    }
    for(let j=0;j<3;j++)for(let i=0;i<6;i++){const x=315+i*31,y=101+j*25;
      shape(ctx,`M${x-14} ${y-9} h27 v19 h-27Z`,flow>.5?'#82956a':'#8b8860','#c1ad7e',.8);
      shape(ctx,`M${x} ${y+8} v-19 m0 10 l-7 -7 m7 4 l7 -8`,null,flow>.5?'#c8d2a0':'#b7ae79',1.8);
    }
    // A hand lifts the simple blocking board to allow water to enter the side channel.
    const gy=161-55*p;
    shape(ctx,`M203 ${gy-22} H230 V${gy+14} H203Z`,'#be9b68',ink,1.6);
    shape(ctx,`M209 ${gy-19} v30 M222 ${gy-19} v30`,null,'#8a6b46',1.2);
    shape(ctx,`M248 48 Q235 61 219 ${gy-27} L208 ${gy-28} L204 ${gy-39} Q216 56 235 36Z`,'#c7af8d',ink,1.7);ellipse(ctx,219,gy-25,10,7,skin);
    if(flow>.15){for(let i=0;i<6;i++){const q=(t*.35+i*.17)%1;if(q<flow){const x=183+279*q,y=q<.4?161+96*q:204;shape(ctx,`M${x} ${y} l10 4 -10 3`,null,'#dae2ce',1.2);}}}
  }

  function royalEmblem(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,160,8,'#101a1588');
      shape(ctx,'M170 238 L430 238 L451 249 L149 249 Z','#a68b67',copper,1.5);
      shape(ctx,'M213 92 Q300 37 387 92 L378 233 L222 233 Z','#776d55','#d3b68c',1.8);}
    frontFigure(ctx,300,168,1.02,.27,'#c8ac80');
    shape(ctx,'M271 47 L269 34 Q299 18 331 34 L329 47 Z','#947a53','#e1c18d',1.5);
    const p=settle(t,2.2),x=385-35*p,y=123-18*p;
    ctx.save();ctx.translate(x,y);ctx.rotate(.05+.12*(1-p));
    shape(ctx,'M-7 -69 L7 -69 L7 65 L-7 65 Z','#af8860',copper,1.5);
    shape(ctx,'M-13 -58 Q0 -64 13 -58 Q14 -37 39 -20 Q0 1 -39 -20 Q-14 -37 -13 -58 Z','#9eae91','#d5d6b9',2);
    shape(ctx,'M-23 -38 Q0 -43 23 -38',null,'#788a72',1.5);ctx.restore();
    shape(ctx,`M323 107 Q343 113 ${x} ${y+20}`,null,'#c8ac80',13);ellipse(ctx,x,y+20,8,6,skin);
    if(showContext){for(let sign of [-1,1]){ctx.save();ctx.translate(300+sign*122,229);ctx.scale(sign,.9);profileHead(ctx,0,-27,.64);shape(ctx,'M-12 -16 Q-28 -2 -30 12 L30 12 Q16 -8 11 -13 Z','#a89677',ink,1.4);ctx.restore();}}
  }
  function ricePestle(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,129,8,'#101a1566');}
    shape(ctx,'M201 172 Q300 159 399 172 L384 232 Q300 263 216 232 Z','#ad8e66',copper,2.1);
    ellipse(ctx,300,173,99,21,'#826847');ctx.strokeStyle='#ddc5a0';ctx.lineWidth=2;ctx.stroke();ellipse(ctx,300,180,82,12,'#bda378');
    for(let i=0;i<26;i++)ellipse(ctx,232+(i*23)%136,171+(i*7)%19,3.7,2.1,'#f0dcb0');
    let p=(1-Math.cos(t*6.283))/2,y=50+63*p;
    ctx.save();ctx.translate(300,y);
    shape(ctx,'M-15 -43 Q0 -51 15 -43 L13 -21 Q20 -13 13 -6 L10 55 Q0 69 -10 55 L-13 -6 Q-20 -13 -13 -21 Z','#b99469','#e9cca0',1.7);
    shape(ctx,'M-6 -38 L-5 49 M6 -39 L5 49',null,'#89694c',1.2);
    ctx.restore();
    if(showContext){shape(ctx,`M500 ${y-34} Q417 ${y-38} 323 ${y-18} L315 ${y+2} Q412 ${y+1} 500 ${y-6} Z`,'#d1bfa4',ink,1.4);
      ctx.save();ctx.translate(300,y-14);shape(ctx,'M20 -8 Q-3 -24 -15 -9 L-16 4 Q-12 16 7 15 L19 11 L25 0 Z',skin,ink,1.4);for(let i=0;i<3;i++)shape(ctx,`M${-5+i*7} -9 L${-3+i*7} 8`,null,'#98705a',1);ctx.restore();
      if(p>.75)for(let i=0;i<8;i++)ellipse(ctx,288+i*4,161-Math.sin(t*5+i)*7,2.1,2.5,'#efdbab');}
  }
  function topFoodStand(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,300,253,145,8,'#101a1577');}
    shape(ctx,'M179 38 L421 38 L436 257 L164 257 Z','#856b48',copper,2);
    shape(ctx,'M179 38 L421 38 L411 49 L189 49 Z M164 257 L436 257 L425 243 L175 243 Z','#c7a87d','#e8cfa5',1.3);
    shape(ctx,'M189 50 L411 50 L424 242 L176 242 Z','#b89a6e','#edcfa2',1.6);
    for(let y of [108,180])shape(ctx,`M187 ${y} L415 ${y} L415 ${y+10} L187 ${y+10} Z`,'#9f8259','#d9b98e',1.1);
    const p=settle(t,1.9),x=479-176*p,y=78+9*Math.sin(t*2);
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-42 -12 Q-24 -33 20 -22 Q48 -12 36 11 Q16 29 -28 20 Q-50 12 -42 -12 Z','#c28c6c','#f0c49d',1.7);
    shape(ctx,'M-23 -12 Q-2 5 22 -9 M-14 11 Q4 20 20 6',null,'#8f634a',1.3);ctx.restore();
    shape(ctx,'M258 146 Q267 124 297 130 Q331 126 339 145 Q334 168 296 170 Q266 168 258 146 Z','#caa580','#e8ca9b',1.6);
    ellipse(ctx,280,213,27,16,'#ceb383');ellipse(ctx,328,215,28,13,'#b8a274');
    if(showContext&&t<2.2){shape(ctx,`M565 59 Q523 53 ${x+34} 60 L${x+35} 81 Q522 83 565 91 Z`,'#d1bca0',ink,1.5);ellipse(ctx,x+34,y,11,8,skin);}
  }
  function fourRods(ctx,t,showContext){
    if(showContext)backdrop(ctx);
    const tray=showContext?'#987c55':'#00000000';
    if(showContext)shape(ctx,'M127 35 L473 35 L497 261 L103 261 Z',tray,'#d1b78b',2.2);
    for(let i=0;i<4;i++){if(showContext&&t<i*.48)continue;const a=settle(Math.max(0,t-i*.48),.8),x=84+100*a,y=64+i*51;
      ctx.save();ctx.translate(x,y);shape(ctx,'M0 -6 Q7 -9 16 -8 L218 -8 Q230 -6 230 0 Q230 7 218 8 L13 8 Q4 8 0 6 Z','#dcc299','#f3e0ba',1.8);shape(ctx,'M12 0 L220 0',null,'#a4855d',1.2);ctx.restore();
      if(showContext&&a>.86){ellipse(ctx,452,y,5,5,'#e9c995');}}
    if(showContext){let i=Math.min(3,Math.floor(t/.48)),y=64+i*51,p=settle(Math.max(0,t-i*.48),.8),x=84+100*p;shape(ctx,`M37 ${y-33} Q65 ${y-30} ${x+2} ${y-9} L${x+2} ${y+1} Q67 ${y-2} 37 ${y-3} Z`,'#cfbda0',ink,1.2);ellipse(ctx,x+2,y-6,9,5,skin);}
  }

  function oldOwl(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,492,58,27,27,'#cfbc8b66');for(let i=0;i<16;i++)ellipse(ctx,40+(i*137)%520,23+(i*47)%100,1.4,1.4,bone)}
    shape(ctx,'M123 240 Q235 224 332 227 T495 209 L485 224 Q377 251 127 255Z','#9a7852',ink,2);
    shape(ctx,'M155 241 Q270 238 407 227 M405 233 L458 221',null,'#d0b387',1.7);
    ctx.save();ctx.translate(300,150);
    shape(ctx,'M-49 -8 Q-63 20 -40 67 L-23 92 L6 76 L26 91 L38 68 Q62 34 48 -6Z','#a38a63',ink,2);
    shape(ctx,'M-48 1 Q-68 12 -49 45 Q-39 64 -21 67 Q-15 30 -21 4Z','#776148','#d4b688',1.5);
    shape(ctx,'M41 0 Q61 14 44 49 Q34 64 18 67 Q11 34 20 5Z','#776148','#d4b688',1.5);
    for(let i=0;i<5;i++)shape(ctx,`M-42 ${13+i*9} Q-27 ${25+i*9} -23 ${21+i*9} M41 ${13+i*9} Q28 ${25+i*9} 22 ${21+i*9}`,null,'#d3b58b',1.2);
    for(let i=0;i<3;i++)shape(ctx,`M${-27+i*17} 66 Q${-36+i*17} 78 ${-32+i*17} 82 Q${-25+i*17} 85 ${-22+i*17} 80`,null,'#efc493',3);
    ctx.save();ctx.translate(Math.sin(t*1.6)*7,-19);ctx.rotate(Math.sin(t*1.45)*.09);
    shape(ctx,'M-55 -12 L-41 -55 L-22 -37 Q0 -44 24 -37 L44 -55 L58 -12 Q61 26 0 31 Q-61 26 -55 -12Z','#b79a71',ink,2);
    for(const x of [-26,26]){ellipse(ctx,x,-5,24,24,'#e4cc9b');ellipse(ctx,x,-5,15,15,'#b18f51');ellipse(ctx,x+Math.sin(t*2)*4,-5,9,Math.max(1,9-8*Math.max(0,Math.cos((t-.8)*9))**18),ink);ellipse(ctx,x-2,-9,2.4,2.4,bone)}
    shape(ctx,'M-11 9 L0 2 L11 9 L0 24Z','#d9a466',ink,1.5);ctx.restore();ctx.restore();
  }

  function clearMeal(ctx,t,showContext){
    const u=settle(Math.max(0,t-.45),2.65), x=210+168*u, y=159-34*settle(Math.max(0,t-.45),1.1);
    if(showContext){backdrop(ctx,true);shape(ctx,'M121 202 H489 L514 225 H94Z','#a98e64',ink,2);shape(ctx,'M94 225 H514 V240 H94Z','#796348',ink,2);shape(ctx,'M118 239 V264 M487 239 V264',null,'#95734d',12);ellipse(ctx,210,203,52,13,'#725b3f');ellipse(ctx,209,197,42,8,'#d0b58a');ellipse(ctx,209,197,32,5,'#736147');}
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-61 -31 Q-58 -5 -45 15 L-38 42 Q-25 47 -21 41 L-13 17 Q0 38 14 17 L22 41 Q29 48 38 42 L45 15 Q58 -5 61 -31Z','#957d58',ink,2);
    shape(ctx,'M-58 -34 Q0 -44 58 -34 L58 -25 Q0 -16 -58 -25Z','#d2b68a',ink,2);
    ellipse(ctx,0,-34,58,11,'#e0bf89');ellipse(ctx,0,-34,46,6,'#67543e');shape(ctx,'M-39 -27 Q-37 4 -25 11 M0 -24 Q0 -4 0 13 M39 -27 Q37 4 25 11',null,'#d5b981',1.4);
    // The moving hand grips the vessel rim throughout the removal.
    shape(ctx,'M158 -55 L68 -43 L47 -35 L56 -20 L77 -29 L162 -34Z','#d4c4a2',ink,1.8);
    shape(ctx,'M67 -42 Q52 -48 44 -38 L41 -27 L47 -24 L53 -33 L59 -31 L55 -22 L61 -20 L69 -28 Q78 -34 67 -42Z',skin,ink,1.4);
    ctx.restore();
  }

  function turnBanner(ctx,t,showContext){
    const p=Math.min(1,t/2.8),a=-1.9+Math.PI*1.27*p, x=320+100*Math.cos(a),y=229+17*Math.sin(a);
    if(showContext){backdrop(ctx,true);ctx.beginPath();ctx.ellipse(320,229,100,17,0,0,Math.PI*2);ctx.lineWidth=6;ctx.strokeStyle='#bea77750';ctx.stroke();for(let i=0;i<6;i++)ellipse(ctx,180+i*48,260,6,2,'#bda78155')}
    shape(ctx,'M301 47 L301 247',null,'#b2a17e',8);shape(ctx,'M301 48 Q339 36 368 50 T429 48 L422 106 Q376 112 350 95 T301 108Z','#bd895f',ink,2);
    shape(ctx,`M305 58 Q346 ${47+7*Math.sin(t*3)} 374 62 T426 58 M306 99 Q350 84 378 96 T422 98`,null,'#efd0a2',2);
    const flip=-Math.sin(a)>0?1:-1;
    ctx.save();ctx.translate(x,y-61);ctx.scale(flip*.76,.76);
    const step=t*6.2;walkingLeg(ctx,Math.sin(step)*.35,.25*Math.max(0,Math.cos(step)),'#bca783');walkingLeg(ctx,-Math.sin(step)*.35,.25*Math.max(0,-Math.cos(step)),'#d4c3a3');
    shape(ctx,'M-18 -64 L14 -64 L26 5 Q1 14 -25 5Z',bone,ink,2);shape(ctx,'M-23 -22 H19 V-15 H-23Z',copper,ink);
    shape(ctx,'M-12 -58 Q3 -58 13 -45 L36 -28 L30 -18 L7 -29 L-12 -45Z','#c5b393',ink,1.7);ellipse(ctx,33,-24,8,6,skin);
    profileHead(ctx,0,-77,.83);ctx.restore();
  }

  function twistedCord(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M105 82 H495 M105 222 H495',null,'#ae94694a',3);for(let i=0;i<6;i++)shape(ctx,`M117 ${105+i*16} H483`,null,'#ae94691e',1)}
    const u=settle(t,2.5);
    for(let i=0;i<5;i++){let pts=[];for(let j=0;j<=100;j++){let x=152+j*3,y=150+(11-4*u)*Math.cos(j*.31+u*7+i*1.25);pts.push((j?'L':'M')+x+' '+y)}shape(ctx,pts.join(' '),null,['#b5a47d','#eac899','#967d52','#c7ae76','#e0bf8f'][i],7);}
    for(let k=0;k<4;k++){const x=198+k*69,sign=k%2?1:-1;shape(ctx,`M${x} ${150+sign*12} q-18 ${sign*18} -22 ${sign*36}`,null,'#cfb995',1.4)}
    for(const side of [-1,1]){ctx.save();ctx.translate(300+side*145,150);ctx.scale(side,1);shape(ctx,'M10 -20 L69 -47 L92 -24 L42 6 L14 13 L-8 7 L-9 -7Z','#c9b38d',ink,2);shape(ctx,'M12 -18 Q-5 -20 -13 -10 L-17 4 L-8 15 Q1 19 9 8 L13 -4Z',skin,ink,1.6);for(let j=0;j<3;j++)shape(ctx,`M${-11+j*5} -6 l3 11`,null,'#a97c57',1);ctx.restore()}
  }

  function steamingRice(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,247,103,7,'#17231e80');for(let i=0;i<4;i++)shape(ctx,`M${260+i*21} 241 q-12 -17 2 -32 q13 17 0 32Z`,'#d19b5e','#f3cc83',1.3)}
    shape(ctx,'M231 170 Q230 199 248 219 Q300 239 352 219 Q370 199 369 170Z','#9f7753',ink,2);
    shape(ctx,'M246 183 Q300 198 354 183 L350 208 Q301 225 250 208Z','#82a19a','#eccb90',1.5);
    for(let i=0;i<5;i++)ellipse(ctx,264+i*18,201-Math.sin(t*3+i)*5,2.5,2.5,'#d0e4d9');
    ellipse(ctx,300,170,69,15,'#dab486');ellipse(ctx,300,171,58,10,'#83a3a0');
    shape(ctx,'M222 126 L229 168 Q300 194 371 168 L378 126Z','#bc9b65',ink,2);
    ellipse(ctx,300,126,78,21,'#dcc194');ellipse(ctx,300,126,65,14,'#876946');
    for(let i=0;i<7;i++){const x=245+i*18;shape(ctx,`M${x} 116 l0 20 M235 ${119+i*2} H363`,null,'#e4c78d',1.4)}
    for(let i=0;i<52;i++){const x=247+(i*19)%108,y=118+(i*7)%15;ellipse(ctx,x,y,4.4,1.8,'#f0dfb6')}
    shape(ctx,'M230 151 Q300 174 370 151 M230 161 Q300 183 370 161',null,'#e5c58d',1.5);
    for(let i=0;i<5;i++){let x=254+i*23,dy=(t*16+i*9)%28;shape(ctx,`M${x} 112 C${x-14} ${94-dy} ${x+15} ${85-dy} ${x} ${66-dy} Q${x-8} ${54-dy} ${x+5} ${40-dy}`,null,'#e6dac5a8',3.1)}
  }

  function birdForward(ctx,t,showContext){
    const u=Math.min(1,t/2.9),step=t*6.6,x=155+290*u, lift=8*Math.max(0,Math.sin(step));
    if(showContext){backdrop(ctx,true);shape(ctx,'M41 214 Q163 210 303 219 T558 212 L596 280 H4Z','#665d44','#b5a174',1.6);
      for(let i=0;i<7;i++){let xx=135+i*40;if(xx<x-10){shape(ctx,`M${xx-6} 228 L${xx+2} 228 L${xx+17} 228 M${xx+2} 228 L${xx+14} 221 M${xx+2} 228 L${xx+14} 235`,null,'#d4bf98',2);for(const [dx,dy] of [[17,0],[14,-7],[14,7]])ellipse(ctx,xx+dx,228+dy,2,2,'#d4bf98')}}
      for(let i=0;i<8;i++)shape(ctx,`M${42+i*72} 257 l-5 -15 m5 15 l8 -12`,null,'#9a9f73',1.8)}
    ctx.save();ctx.translate(x,169-lift);
    shape(ctx,'M-58 -8 L-87 -28 L-74 6 L-43 18Z','#7f8867',ink,2);
    shape(ctx,'M-54 -5 Q-35 -33 -5 -28 Q20 -31 34 -11 Q49 23 12 38 Q-29 48 -51 23Z','#c6b48c',ink,2);
    shape(ctx,'M-40 -9 Q-16 -25 13 -6 Q-1 18 -33 25 L-48 15Z','#8c9875',ink,1.5);
    for(let i=0;i<4;i++)shape(ctx,`M${-35+i*7} -4 q8 7 8 14`,null,'#d9c9a3',2);
    ellipse(ctx,31,-28,25,25,'#ddc9a1');ellipse(ctx,39,-33,4.3,4.3,ink);ellipse(ctx,40,-34,1.3,1.3,bone);
    shape(ctx,'M52 -29 L70 -24 L51 -19Z','#e7b87e',ink,1.2);
    for(let i=0;i<2;i++){const swing=Math.sin(step+i*Math.PI),fx=7+i*14+18*swing,fy=58-Math.max(0,swing)*10;
      shape(ctx,`M${i*16-1} 30 L${fx-6} 44 L${fx} ${fy} l18 1 m-18 -1 l15 -6 m-15 6 l-7 3`,null,'#d3a36c',3.5)}
    ctx.restore();
  }

  function roadDoubt(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M224 300 L256 193 L130 94 L155 70 L300 170 L455 68 L484 95 L339 193 L378 300Z','#817351','#c4ae7e',2);
      for(let i=0;i<7;i++){const y=202+i*14;shape(ctx,`M${253-i*4} ${y} h12 M${332+i*5} ${y} h8`,null,'#d0bb9066',2)}
      shape(ctx,'M105 133 L101 55 H110 L114 133Z','#9d8259',ink);shape(ctx,'M54 58 H142 L154 72 L142 85 H54 L43 72Z','#a68c61',ink,2);
      shape(ctx,'M490 130 L494 55 H503 L499 130Z','#9d8259',ink);shape(ctx,'M459 59 H545 L559 72 L545 84 H459 L445 72Z','#a68c61',ink,2);}
    ctx.save();ctx.translate(300,164);
    walkingLeg(ctx,-.13,0,'#9e9276');walkingLeg(ctx,.14,0,'#ccc0a3');
    shape(ctx,'M-19 -68 Q0 -74 17 -62 L26 12 Q0 19 -27 9Z',bone,ink,2);
    shape(ctx,'M-24 -20 H23 V-12 H-24Z',copper,ink,1.3);
    shape(ctx,'M-20 -59 Q-29 -44 -29 -22 L-41 -6 L-33 4 L-15 -13 L-10 -43Z','#c6b08b',ink,1.6);
    shape(ctx,'M-41 -7 Q-46 -1 -45 6 Q-42 13 -34 11 L-30 4Z',skin,ink);
    shape(ctx,'M-43 -4 L-47 84',null,'#bc9c68',6);
    const flip=Math.sin(t*1.9-.5)>0?1:-1;ctx.save();ctx.translate(0,-89);ctx.scale(flip,1);profileHead(ctx,0,0,.9);ctx.restore();
    shape(ctx,'M17 -57 Q29 -47 31 -18 L18 1 L8 -4 L19 -25 L8 -45Z','#bdaa8a',ink,1.6);
    ellipse(ctx,13,0,7,5,skin);ctx.restore();
  }

  function brideArrival(ctx,t,showContext){
    const u=settle(t,2.8),x=180+151*u, bob=Math.sin(t*6)*2;
    if(showContext){backdrop(ctx,true);shape(ctx,'M363 101 L539 101 L561 127 H341Z','#8b7457',ink,2);shape(ctx,'M375 126 H527 V249 H375Z','#bca783',ink,2);shape(ctx,'M416 135 H490 V249 H416Z','#31443b',ink,2);shape(ctx,'M370 247 H534 V257 H370Z','#8e7e60',ink);shape(ctx,'M349 105 L450 47 L555 105Z','#b2976e',ink,2);shape(ctx,'M369 103 L449 63 L532 103',null,'#dfc49b',3)}
    queueFigure28(ctx,111+100*u,175,.69,1,t,true,'#9ba38a');
    ctx.save();ctx.translate(x,165-bob);
    shape(ctx,'M-23 -57 Q0 -70 22 -57 L34 70 Q0 80 -33 70Z','#b77e62',ink,2);
    shape(ctx,'M-23 -47 L19 -5 L-23 15 M22 -46 L-4 -17','#d7ac87','#d9c0a0',1.7);
    shape(ctx,'M-29 18 Q1 23 29 18 V26 Q1 31 -29 26Z','#e0bd8d',ink,1);
    shape(ctx,'M-16 74 H-2 L-4 82 H-19Z M9 74 H23 L28 82 H6Z',shadow,ink,1.2);
    profileHead(ctx,0,-79,.86);ellipse(ctx,-13,-105,10,8,shadow);
    shape(ctx,'M-17 -99 Q2 -108 20 -97',null,'#dfb779',3);
    shape(ctx,'M-24 -51 Q-14 -7 4 4 L15 -3 Q-2 -20 3 -43Z','#d6a581',ink,1.6);
    ellipse(ctx,11,0,7,5,skin);ctx.restore();
    ctx.save();ctx.translate(467,173);ctx.scale(-.8,.8);walkingLeg(ctx,0,0,'#a99b7d');walkingLeg(ctx,.12,0,'#c7bb9a');shape(ctx,'M-19 -61 L20 -56 L25 12 L-26 12Z',bone,ink,2);profileHead(ctx,-4,-83,.8);shape(ctx,'M-5 -55 L32 -32 L52 -49 L60 -39 L35 -17 L-15 -40Z','#cbb795',ink,1.6);ellipse(ctx,57,-45,7,6,skin);ctx.restore();
  }

  function passageClear(ctx,t,showContext){
    const u=settle(Math.max(0,t-.38),2.6);
    if(showContext){backdrop(ctx,true);shape(ctx,'M190 257 L240 139 Q300 125 363 143 L424 257Z','#668d88','#acc3b1',1.5);
      for(let i=0;i<8;i++)shape(ctx,`M${225+i*9} ${163+i*12} q35 -10 85 1`,null,'#bed7c3',1.4);
      shape(ctx,'M30 227 H178 Q202 224 223 208 L228 266 H30Z M377 208 Q399 224 424 227 H570 V266 H372Z','#7e7254','#c4ab7d',2);}
    shape(ctx,'M174 228 Q300 146 426 228 L414 242 Q300 176 186 242Z','#b39869',ink,2);
    shape(ctx,'M179 225 Q300 143 423 225',null,'#e0c59a',3);
    for(let i=0;i<=12;i++){const p=i/12,x=183+p*234,y=231-60*Math.sin(p*Math.PI);shape(ctx,`M${x} ${y} l6 13`,null,'#876f50',1.3);}
    const x=184+232*u,y=159-58*Math.sin(u*Math.PI);
    queueFigure28(ctx,x,y,.84,1,t,true,'#d6c49f');
  }

  function uprightPath(ctx,t,showContext){
    const u=settle(Math.max(0,t-.3),2.1),x=287+24*u,by=155+3*Math.sin(t*3),release=settle(Math.max(0,t-2.25),.8),dx=x-13-35*release,dy=by+20*release;
    if(showContext){backdrop(ctx,true);ellipse(ctx,259,246,42,6,'#17231e88');ellipse(ctx,347,246,42,6,'#17231e88');}
    queueFigure28(ctx,251,163,.9,1,t,false,'#d9c9a4');
    queueFigure28(ctx,350,163,.9,-1,t,false,'#a4b08f',true);
    shape(ctx,`M253 116 Q269 133 ${dx+5} ${dy-4} L${dx+1} ${dy+7} Q261 151 241 130Z`,'#cdbb99',ink,1.6);
    shape(ctx,`M347 116 Q337 137 ${x+9} ${by-4} L${x+13} ${by+7} Q341 152 357 130Z`,'#a0ac8d',ink,1.5);
    shape(ctx,`M${x-11} ${by-12} Q${x-15} ${by+3} ${x-12} ${by+13} Q${x} ${by+20} ${x+12} ${by+13} L${x+14} ${by-8} L${x+6} ${by-15} L${x-6} ${by-15}Z`,'#bc9269',ink,2);
    shape(ctx,`M${x-10} ${by-8} Q${x} ${by-2} ${x+10} ${by-8} M${x} ${by-15} v25`,null,'#ebcda2',1.5);
    ellipse(ctx,dx,dy,6,5,skin);if(u>.25)ellipse(ctx,x+13,by,6,5,skin);
  }

  function elephantWork(ctx,t,showContext){
    const u=settle(Math.max(0,t-.3),2.3),x=212+24*u,lift=45*u;
    if(showContext){backdrop(ctx,true);ellipse(ctx,249,248,145,9,'#15221980');for(let i=0;i<3;i++)shape(ctx,`M${92+i*15} 249 l-8 -19 m8 19 l10 -14`,null,'#a3a779',2)}
    ctx.save();ctx.translate(x,160);
    shape(ctx,'M-100 -18 Q-123 13 -114 49',null,'#af9b83',7);ellipse(ctx,-114,51,6,9,'#786c58');
    for(const [lx,offset] of [[-75,3],[46,3],[-47,0],[65,0]]){
      shape(ctx,`M${lx-11} 23 L${lx-10} 73 L${lx-14} 84 H${lx+15} L${lx+11} 74 L${lx+11} 24Z`,offset?'#98846c':'#baa991',ink,1.5);
      shape(ctx,`M${lx-8} 78 v5 m9 -5 v5 m9 -5 v5`,null,'#d9c8af',1);}
    shape(ctx,'M-100 -21 Q-99 -61 -53 -69 Q-2 -79 49 -52 Q69 -70 98 -53 Q117 -44 115 -15 L102 12 Q77 29 55 21 Q26 42 -25 40 Q-86 40 -98 10Z','#b7a890',ink,2);
    shape(ctx,'M62 -55 Q30 -55 28 -29 Q28 -4 53 20 Q75 15 80 -21Z','#91826f','#dfc9ad',1.8);
    shape(ctx,'M64 -45 Q47 -51 42 -29 Q44 -10 54 -3 M-80 -36 Q-62 -60 -37 -57',null,'#e5cbae',1.4);
    ellipse(ctx,93,-34,3.2,3.2,ink);
    shape(ctx,'M98 -11 Q129 -3 139 -20 Q131 2 105 7Z','#f4e6c8',ink,1.2);
    shape(ctx,`M109 -26 Q126 10 126 39 Q128 ${82-lift} 155 ${80-lift} Q178 ${76-lift} 168 ${60-lift} L158 ${66-lift} Q139 ${70-lift} 142 36 Q143 -2 119 -28Z`,'#c6b29a',ink,1.8);
    for(let i=0;i<4;i++)shape(ctx,`M128 ${10+i*8} l9 0`,null,'#93836f',1.1);
    const ly=77-lift,tx=161;shape(ctx,`M${tx-16} ${ly-7} L${tx+62} ${ly-7} L${tx+70} ${ly+4} L${tx-12} ${ly+9}Z`,'#98734d','#ddbb89',1.8);
    ellipse(ctx,tx+66,ly,7,9,'#dec79b');ellipse(ctx,tx+66,ly,3,5,'#a98961');ctx.restore();
    ctx.save();ctx.translate(444,173);ctx.scale(-.75,.75);walkingLeg(ctx,0,0,'#b0a185');walkingLeg(ctx,.08,0,'#d1c09d');
    shape(ctx,'M-18 -64 L18 -58 L24 12 L-24 11Z','#9fac89',ink,2);profileHead(ctx,0,-84,.8);
    shape(ctx,'M1 -51 L31 -36 L62 -54 L69 -43 L37 -20 L-9 -36Z','#b8bc9a',ink,1.7);ellipse(ctx,65,-48,8,6,skin);
    ctx.restore();
    shape(ctx,`M395 137 Q383 152 ${x+113} 141`,null,'#ccb991',2);
  }

  function weighGrain(ctx,t,showContext){
    const weightDrop=settle(Math.max(0,t-.15),1.6),tilt=-.24+.24*weightDrop, cx=300,cy=105;
    if(showContext){backdrop(ctx,true);shape(ctx,'M91 268 H509 V281 H91Z','#806846',ink,2);shape(ctx,'M117 281 V298 M482 281 V298',null,'#9a8055',10);}
    shape(ctx,'M296 255 V48 Q300 36 304 48 V255Z','#b79e71',ink,2);
    shape(ctx,'M258 255 H342 L356 268 H244Z','#a18c62',ink,2);
    ctx.save();ctx.translate(cx,cy);ctx.rotate(tilt);
    shape(ctx,'M-153 -5 H153 V5 H-153Z','#dabc88',ink,2);ellipse(ctx,0,0,6,6,'#65513b');
    for(let i=0;i<6;i++)shape(ctx,`M${-90+i*30} -5 v7`,null,'#8b714f',1.2);
    ctx.restore();
    for(const sign of [-1,1]){
      const x=cx+sign*143*Math.cos(tilt),y=cy+sign*143*Math.sin(tilt),py=y+104;
      shape(ctx,`M${x} ${y} L${x-49} ${py} M${x} ${y} L${x+49} ${py}`,null,'#d5bc90',1.8);
      shape(ctx,`M${x-52} ${py} Q${x} ${py+31} ${x+52} ${py}Z`,'#b99c67',ink,2);
      if(sign<0){shape(ctx,`M${x-28} ${py-4} Q${x-35} ${py-21} ${x-9} ${py-36} L${x-11} ${py-45} H${x+12} L${x+10} ${py-36} Q${x+35} ${py-24} ${x+28} ${py-4}Z`,'#d2b48a',ink,1.6);
      shape(ctx,`M${x-12} ${py-40} H${x+12} M${x-17} ${py-8} Q${x} ${py-3} ${x+18} ${py-8}`,null,'#92744e',1.4);}
      else{for(let i=0;i<2;i++){const h=13+i*8,offset=i*24-24;shape(ctx,`M${x+offset-13} ${py-3} L${x+offset-10} ${py-h} Q${x+offset} ${py-h-10} ${x+offset+10} ${py-h} L${x+offset+13} ${py-3}Z`,'#86816a',ink,1.5);}const wx=x+25,wy=py-3-68*(1-weightDrop);shape(ctx,`M${wx-10} ${wy} L${wx-9} ${wy-17} Q${wx} ${wy-25} ${wx+9} ${wy-17} L${wx+10} ${wy}Z`,'#a29e80',ink,1.5);if(t<1.75){shape(ctx,`M${wx+6} ${wy-21} L${wx+70} ${wy-45} L${wx+80} ${wy-30} L${wx+10} ${wy-8}Z`,'#d2bb97',ink,1.5);ellipse(ctx,wx+8,wy-17,8,6,skin)}}
    }
  }

  function completeWall(ctx,t,showContext){
    const u=settle(t,2.5),x=307,y=81+60*u;
    if(showContext){backdrop(ctx,true);shape(ctx,'M90 250 H515 L542 270 H60Z','#7a6d4c','#c3ac7a',1.6);ellipse(ctx,300,253,188,7,'#17231e66')}
    for(let row=0;row<3;row++)for(let col=0;col<5;col++){
      if(row===0&&col===2)continue;const xx=143+col*66,yy=141+row*34;
      shape(ctx,`M${xx} ${yy} h64 v31 h-64Z`,'#ae9166','#65523b',1.5);
      shape(ctx,`M${xx+3} ${yy+3} h58 M${xx+3} ${yy+26} h58`,null,'#d9bb85',1.1);
      for(let i=0;i<3;i++)ellipse(ctx,xx+11+i*17,yy+15+(i%2)*5,1.5,1.1,'#7e6547');}
    shape(ctx,`M${x-32} ${y} h64 v31 h-64Z`,'#d2b582',ink,2);
    shape(ctx,`M${x-28} ${y+4} h55 M${x-28} ${y+26} h54`,null,'#f1d49e',1.6);
    for(const side of [-1,1]){
      const xx=x+side*32;ctx.save();ctx.translate(xx,y+15);ctx.scale(side,1);
      shape(ctx,'M14 -10 L76 -35 L96 -12 L29 7 L14 10 L-5 7 L-8 -3Z','#cbb897',ink,1.5);
      shape(ctx,'M-6 -6 Q4 -13 14 -10 L17 5 L8 12 L-6 7Z',skin,ink,1.3);
      if(u>.97)ctx.globalAlpha=.75;ctx.restore();}
  }

  function chaseTraveler(ctx,t,showContext){
    const u=settle(t,2.8),x=104+223*u,y=167,lead=391+32*Math.min(t/3,1);
    if(showContext){backdrop(ctx,true);shape(ctx,'M36 235 Q310 218 564 233 L600 288 H0Z','#817252','#c1a978',2);for(let i=0;i<8;i++)shape(ctx,`M${54+i*61} 267 l25 0`,null,'#d3be8e',2)}
    queueFigure28(ctx,lead,170,.84,1,t*.65,u<.8,'#9fa78b');
    queueFigure28(ctx,x,y,.9,1,t*1.65,u<.93,'#d8c49e');
    shape(ctx,`M${x+4} ${y-50} Q${x+18} ${y-43} ${x+28} ${y-36} L${x+32} ${y-28} Q${x+12} ${y-29} ${x-4} ${y-40}Z`,'#d8c39f',ink,1.5);ellipse(ctx,x+28,y-32,7,5,skin);
    ctx.save();ctx.translate(x+23,y-33);
    shape(ctx,'M-12 -8 Q0 -16 18 -11 L23 5 Q6 11 -12 5Z','#997c52',ink,1.6);ellipse(ctx,6,6,25,5,'#c8af83');ellipse(ctx,6,3,14,5,'#b39768');ctx.restore();
  }

  function meetOpposite(ctx,t,showContext){
    const u=settle(t,2.8),lx=131+101*u,rx=469-101*u,y=168;
    if(showContext){backdrop(ctx,true);shape(ctx,'M39 224 Q300 213 561 224 L596 276 H4Z','#7a6e50','#bea677',1.8);for(let i=0;i<7;i++)ellipse(ctx,67+i*77,257,6,2,'#d0b986')}
    queueFigure28(ctx,lx,y,.98,1,t,u<.92,'#d8c5a0');queueFigure28(ctx,rx,y,.98,-1,t+.5,u<.92,'#9cae8f');
    const greet=settle(Math.max(0,t-1),1.8);
    shape(ctx,`M${lx+5} 113 Q${lx+20} 126 ${lx+35+12*greet} ${145-13*greet} L${lx+39+12*greet} ${155-13*greet} Q${lx+10} 152 ${lx-5} 123Z`,'#d2c19c',ink,1.5);
    ellipse(ctx,lx+39+12*greet,150-13*greet,6,5,skin);
    shape(ctx,`M${rx-5} 113 Q${rx-20} 126 ${rx-35-12*greet} ${145-13*greet} L${rx-39-12*greet} ${155-13*greet} Q${rx-10} 152 ${rx+5} 123Z`,'#9da98a',ink,1.5);
    ellipse(ctx,rx-39-12*greet,150-13*greet,6,5,skin);
  }

  function brokenVessel(ctx,t,showContext){
    const u=settle(Math.max(0,t-.6),1.75);
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,245,123,9,'#101a1580');for(let i=0;i<4;i++)shape(ctx,`M${140+i*90} 246 l17 -1`,null,'#b3a07660',2)}
    // Two corresponding broken halves with a jagged seam.
    ctx.save();ctx.translate(300-38*u,151+21*u);ctx.rotate(-.19*u);
    shape(ctx,'M-71 -35 Q-90 -28 -86 -9 L-66 -8 Q-61 37 -35 47 L-36 72 H-20 L-10 47 L0 44 L-5 33 L2 22 L-7 9 L3 -3 L-2 -34Z','#b18d62',ink,2);
    shape(ctx,'M-75 -31 Q-108 -42 -100 -63 Q-93 -79 -72 -67 L-72 -52 Q-85 -66 -85 -51 L-70 -38Z','#b18d62',ink,2);
    shape(ctx,'M-67 -17 L-5 -16 M-60 -3 L-7 -2 M-51 15 Q-29 30 -5 18',null,'#e1bd83',1.6);ctx.restore();
    ctx.save();ctx.translate(300+38*u,151+20*u);ctx.rotate(.21*u);
    shape(ctx,'M-2 -34 L71 -35 Q90 -28 86 -9 L66 -8 Q61 37 35 47 L36 72 H20 L10 47 L0 44 L-5 33 L2 22 L-7 9 L3 -3Z','#b18d62',ink,2);
    shape(ctx,'M75 -31 Q108 -42 100 -63 Q93 -79 72 -67 L72 -52 Q85 -66 85 -51 L70 -38Z','#b18d62',ink,2);
    shape(ctx,'M5 -16 L67 -17 M7 -2 L60 -3 M5 18 Q29 30 51 15',null,'#e1bd83',1.6);ctx.restore();
    // Impact is shown on the vessel only; the object fragments separate.
    const a=-.36+.83*settle(t,1.05);
    ctx.save();ctx.translate(437,70);ctx.rotate(a);shape(ctx,'M-6 -4 L-101 108 L-89 119 L8 6Z','#a68153',ink,2);shape(ctx,'M-92 108 L-3 5',null,'#d8b882',2);shape(ctx,'M-7 -7 L43 -23 L58 -4 L12 15Z','#ccb897',ink,1.6);shape(ctx,'M-5 -8 Q6 -16 14 -7 L16 6 Q9 14 1 10 L-9 3Z',skin,ink,1.4);ctx.restore();
    if(u>.2)for(let i=0;i<4;i++){const x=274+i*16,yy=201+u*35;shape(ctx,`M${x} ${yy} l-6 -11 l11 3Z`,'#e0bc83',ink,1)}
  }

  function smoothHair(ctx,t,showContext){
    const u=settle(t,2.8),cy=99+102*u;
    if(showContext){backdrop(ctx);shape(ctx,'M128 249 Q206 239 377 241 L442 267 H110Z','#7d6c4d','#c6ae80',1.6)}
    shape(ctx,'M206 249 Q219 204 257 189 H340 Q382 205 394 249Z','#b0a28a',ink,2);
    shape(ctx,'M272 169 H328 V202 Q300 217 272 202Z',skin,ink,1.7);
    ellipse(ctx,300,124,54,70,skin);
    // Hair is rendered as many continuous strands; tangled lower bends straighten as comb passes.
    shape(ctx,'M243 100 Q240 46 300 44 Q362 42 365 103 L357 217 Q300 228 242 216Z','#52554a',ink,2);
    for(let i=0;i<14;i++){const x=247+i*8,wig=(1-u)*12*Math.sin(i*2);shape(ctx,`M${x} 89 Q${x-9} 132 ${x+wig} 170 Q${x-wig} 190 ${x} 219`,null,i%3===0?'#b4a47e':'#797b63',1.6);}
    ctx.save();ctx.translate(344,cy);ctx.rotate(-.12+.08*Math.sin(t));
    shape(ctx,'M-45 -10 H38 Q47 -10 47 -2 V5 H-45Z','#ccae78',ink,1.7);
    for(let i=0;i<11;i++){const x=-40+i*7;shape(ctx,`M${x} 5 V21`,null,'#c4a773',3.4)}
    shape(ctx,'M40 -8 Q61 -15 74 -6 L137 -38 L152 -20 L83 12 L61 4 L45 5Z','#d2c0a0',ink,1.8);
    shape(ctx,'M44 -10 Q60 -14 70 -7 Q77 3 65 10 L44 6Z',skin,ink,1.5);ctx.restore();
  }

  function hostGuest(ctx,t,showContext){
    const u=settle(Math.max(0,t-.3),2.2),cx=278+42*u,cy=164-10*Math.sin(u*Math.PI),release=settle(Math.max(0,t-2.45),.7),hx=cx-13-36*release,hy=cy+2+17*release;
    if(showContext){backdrop(ctx,true);shape(ctx,'M189 212 H277 L286 221 H180Z M321 212 H403 L412 221 H312Z','#a49870','#cfb991',1.1);shape(ctx,'M272 191 H328 L341 203 H259Z','#b69b6d',ink,2);shape(ctx,'M259 203 H341 V214 H259Z','#a48a61',ink,2);shape(ctx,'M270 213 V235 M330 213 V235',null,'#907349',6);ellipse(ctx,300,196,23,5,'#d2b889')}
    for(const [x,flip,col] of [[240,1,'#d1c3a3'],[362,-1,'#a3ac89']]){ctx.save();ctx.translate(x,174);ctx.scale(flip*.85,.85);shape(ctx,'M-22 -60 Q0 -70 22 -58 L28 21 L-29 21Z',col,ink,2);profileHead(ctx,0,-87,.82);
      shape(ctx,'M-26 19 Q-45 27 -47 48 H28 Q36 22 12 19Z',col,ink,1.7);
      walkingArm(ctx,0,col,-10);ctx.restore()}
    shape(ctx,`M240 130 Q257 141 ${hx+1} ${hy-5} L${hx-5} ${hy+7} Q253 163 229 143Z`,'#d1c3a3',ink,1.6);
    ellipse(ctx,hx,hy,7,5,skin);shape(ctx,`M${cx-16} ${cy-11} Q${cx} ${cy-17} ${cx+16} ${cy-11} L${cx+12} ${cy+16} H${cx-12}Z`,'#cdac75',ink,1.7);
    ellipse(ctx,cx,cy-11,16,4,'#e7c58f');ellipse(ctx,cx,cy-11,12,2.5,'#76593c');
    if(u>.75){shape(ctx,`M362 130 Q345 144 ${cx+11} ${cy-3} L${cx+18} ${cy+9} Q348 162 373 143Z`,'#a2ad8a',ink,1.6);ellipse(ctx,cx+13,cy+2,7,5,skin)}
  }

  function terraceTemple(ctx,t,showContext){
    const u=settle(t,2.8),x=159+129*u,y=201-79*u;
    if(showContext)backdrop(ctx,true);
    shape(ctx,'M154 177 H484 L520 249 H117Z','#b49b70',ink,2);
    shape(ctx,'M167 160 H471 V181 H167Z','#d6bc87',ink,2);
    for(let i=0;i<6;i++){const yy=169+i*13,xx=157-i*5;shape(ctx,`M${xx} ${yy} H${271+i*7} V${yy+12} H${xx}Z`,'#c9b18a','#846b49',1.4)}
    shape(ctx,'M255 158 V83 H435 V158Z','#bb9d6c',ink,2);
    shape(ctx,'M241 82 L347 26 L449 82Z','#8d7757',ink,2);
    shape(ctx,'M260 81 L347 38 L430 81',null,'#e2c89b',2.5);
    shape(ctx,'M275 155 V87 M415 155 V87',null,'#c7ae83',11);
    shape(ctx,'M321 94 H375 V158 H321Z','#253e31',ink,2);
    shape(ctx,'M343 117 h10 v28 h-10Z','#ddbb82',ink,1.2);
    queueFigure28(ctx,x,y,.58,1,t,u<.94,'#e2d1a8');
  }

  function dispatchLetter(ctx,t,showContext){
    const go=settle(Math.max(0,t-1.25),2.1),x=306+174*go;
    if(showContext){backdrop(ctx,true);shape(ctx,'M72 232 Q300 220 552 232 L594 281 H9Z','#7e7254','#c5ad7e',2);
      shape(ctx,'M85 220 V97 H209 V220Z','#bca477',ink,2);
      shape(ctx,'M70 97 L147 47 L224 97Z','#9e855e',ink,2);shape(ctx,'M118 107 H178 V219 H118Z','#304139',ink,2)}
    queueFigure28(ctx,224,171,.9,1,t,false,'#bfc3a1');
    queueFigure28(ctx,x,172,.9,go<.1?-1:1,t,go>.05&&go<.94,'#d6c3a1');
    if(go<.1){shape(ctx,'M227 120 L261 134 L281 127 L288 139 L258 148 L218 133Z','#c3c5a4',ink,1.5);ellipse(ctx,282,133,7,5,skin)}
    else {shape(ctx,'M227 120 L264 108 L287 93 L294 102 L268 123 L221 135Z','#c3c5a4',ink,1.5);ellipse(ctx,291,98,7,5,skin)}
    const sx=x+(go<.1?-27:17),sy=139;
    ctx.save();ctx.translate(sx,sy);ctx.rotate(.09);
    for(let i=0;i<5;i++)shape(ctx,`M${-10+i*5} -18 h4 v36 h-4Z`,'#dfc498','#8e744c',.7);
    shape(ctx,'M-12 -10 H16 M-12 10 H16',null,'#907454',1.7);
    ellipse(ctx,go<.1?9:-5,2,7,5,skin);ctx.restore();
  }

  function woodHarvest(ctx,t,showContext){
    const u=settle(t,2.8),dx=40*u;
    if(showContext){backdrop(ctx,true);for(let i=0;i<3;i++){const x=80+i*202;shape(ctx,`M${x-13} 222 L${x-8} 74 L${x+9} 74 L${x+14} 222Z`,'#7e765a','#b5a27a',1.3);for(let j=0;j<3;j++)ellipse(ctx,x+(j-1)*19,58+j%2*19,32,26,'#6a8565');}ellipse(ctx,300,249,195,8,'#13201980')}
    shape(ctx,'M147 246 L143 184 Q166 169 190 184 L186 246Z','#a08155',ink,2);ellipse(ctx,166,186,24,9,'#e0c18d');ellipse(ctx,166,186,14,5,'#b49363');ellipse(ctx,166,186,6,2,'#826744');
    ctx.save();ctx.translate(203+dx,225-16*u);
    shape(ctx,'M0 -9 L160 -24 L169 -6 L5 10Z','#9b7950',ink,2);ellipse(ctx,164,-15,10,10,'#e2c492');ellipse(ctx,164,-15,6,6,'#a98153');shape(ctx,'M10 -4 L156 -19 M20 5 L155 -8',null,'#d2b27c',1.7);
    shape(ctx,'M55 -15 L39 -51 M110 -20 L137 -54',null,'#a17c52',10);
    shape(ctx,'M37 -48 Q2 -75 26 -80 Q45 -74 37 -48Z M137 -54 Q154 -84 165 -70 Q162 -50 137 -54Z','#9aab77',ink,1.5);
    ctx.restore();
    queueFigure28(ctx,416+20*u,166,.9,1,t,u<.9,'#c7b995');
    shape(ctx,`M${424+20*u} 115 Q${429+20*u} 149 ${375+dx} ${206-16*u} L${368+dx} ${216-16*u} Q${401+20*u} 162 ${414+20*u} 123Z`,'#bbae90',ink,1.5);
    ellipse(ctx,374+dx,211-16*u,7,5,skin);
  }

  function farJourney(ctx,t,showContext){
    const u=Math.min(1,t/2.9), x=98+305*u,y=184-42*u;
    if(showContext){backdrop(ctx);shape(ctx,'M0 133 L91 55 L198 151 L295 72 L388 133 L508 46 L600 123 V300 H0Z','#425942');shape(ctx,'M0 242 Q137 192 268 202 Q440 153 600 222 V300 H0Z','#54694c');shape(ctx,'M0 247 Q180 218 283 202 T525 153 L543 164 Q340 216 225 242 T0 290Z','#8f8060','#baa679',1.4);}
    shape(ctx,'M443 120 H563 V160 H443Z','#b29a72',ink,1.5);shape(ctx,'M433 120 L503 81 L573 120Z','#a88b5d',ink,1.5);shape(ctx,'M488 131 H518 V160 H488Z','#2d3c30',ink,1.2);
    for(let i=0;i<5;i++)shape(ctx,`M${445+i*24} 117 V126`,null,'#e2caa0',1.2);
    queueFigure28(ctx,x,y,.75,1,t,u<.96,'#d9c8a5');
    shape(ctx,`M${x-26} ${y-49} Q${x-46} ${y-53} ${x-47} ${y-20} Q${x-32} ${y-9} ${x-20} ${y-19} L${x-17} ${y-43}Z`,'#b99568',ink,1.5);shape(ctx,`M${x-41} ${y-42} L${x-20} ${y-19}`,null,'#e1c497',1.7);
  }

  function feastFinished(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M105 207 H492 L532 225 H65Z','#b29a6d',ink,2);shape(ctx,'M65 225 H532 V239 H65Z','#87704e',ink,2);shape(ctx,'M91 239 V264 M506 239 V264',null,'#a18a60',9);ellipse(ctx,304,210,56,16,'#cab189');ellipse(ctx,304,210,43,10,'#786144')}
    for(let i=0;i<3;i++){
      const u=settle(Math.max(0,t-.15-i*.48),1.65),x=179+i*121,y=89+108*u;
      const c=['#d8c8a3','#b4b495','#c49c7b'][i];
      ctx.save();ctx.translate(x,151);shape(ctx,'M-22 -57 Q0 -66 22 -53 L27 26 L-27 26Z',c,ink,1.6);shape(ctx,'M-27 26 Q-37 29 -35 46 H35 L25 26Z',c,ink,1.5);profileHead(ctx,0,-82,.82);ctx.restore();
      shape(ctx,`M${x-14} 105 Q${x-27} ${124+14*u} ${x-17} ${y} L${x-8} ${y+6} Q${x-7} ${126+15*u} ${x-3} 111Z`,c,ink,1.4);
      shape(ctx,`M${x-12} ${y-11} H${x+12} L${x+9} ${y+10} H${x-9}Z`,'#d3b47e',ink,1.5);ellipse(ctx,x,y-11,12,4,'#edcf98');ellipse(ctx,x,y-11,9,2.4,u>.7?'#5a4932':'#998470');ellipse(ctx,x-12,y,6,5,skin);
    }
  }

  function lastWeave(ctx,t,showContext){
    const u=settle(t,2.6);
    if(showContext){backdrop(ctx,true);shape(ctx,'M127 247 H473 L495 270 H106Z','#9a835e',ink,1.7)}
    shape(ctx,'M160 65 H440 V86 H160Z M160 204 H440 V225 H160Z','#b2996a',ink,2);
    shape(ctx,'M161 78 V248 M439 78 V248',null,'#bfab80',11);
    for(let i=0;i<27;i++){const x=177+i*9.5;shape(ctx,`M${x} 86 V204`,null,'#cbb797',1.1)}
    shape(ctx,'M180 87 H420 V171 H180Z','#d2bc94','#e4cba2',1.2);
    for(let i=0;i<9;i++)shape(ctx,`M180 ${94+i*9} H420`,null,i%2?'#a58c69':'#e4d1ab',1.6);
    for(let i=0;i<12;i++)shape(ctx,`M${185+i*20} 87 V171`,null,'#bea67f',.8);
    const x=302+75*u,y=174+15*u;
    shape(ctx,`M180 174 H${x} Q${x+30} 174 ${x+19} ${y} Q${x-8} ${y+10} ${x} ${y-1} L${x+18} ${y+13}`,null,'#f0d7a0',3);
    shape(ctx,`M${x-9} ${y-6} Q${x+1} ${y-16} ${x+8} ${y-6} Q${x+17} ${y+7} ${x+6} ${y+10}`,null,'#c08755',2.8);
    ctx.save();ctx.translate(x,y);shape(ctx,'M-19 5 L-68 30 L-82 12 L-27 -13 L-10 -9Z','#d5c4a3',ink,1.5);ellipse(ctx,-12,0,10,7,skin);
    shape(ctx,'M20 6 L69 27 L85 9 L27 -12 L12 -7Z','#d5c4a3',ink,1.5);ellipse(ctx,13,1,9,7,skin);ctx.restore();
  }

  function ritualArchery(ctx,t,showContext){
    const u=settle(Math.max(0,t-.65),1.65);
    if(showContext){backdrop(ctx,true);shape(ctx,'M35 216 H565 L592 272 H8Z','#7d7256','#c2aa7a',1.8);shape(ctx,'M123 223 L464 223',null,'#dec8a045',2)}
    // Ceremonial target, no weapon technique or equipment specifications.
    shape(ctx,'M466 83 H513 V196 H466Z','#ba9e70',ink,2);ellipse(ctx,489,131,35,49,'#d5bc8f');ellipse(ctx,489,131,23,33,'#aa8e61');ellipse(ctx,489,131,11,17,'#e2c79b');shape(ctx,'M470 193 L447 241 M508 193 L531 241',null,'#ac9167',7);
    queueFigure28(ctx,145,166,.9,1,t,false,'#d2c09d');
    shape(ctx,'M155 116 Q179 125 192 143 L186 153 Q166 145 147 130Z','#d3c3a7',ink,1.5);ellipse(ctx,190,148,6,5,skin);
    shape(ctx,'M199 92 Q242 144 199 193 M199 92 L199 193',null,'#b99765',4.2);
    const ax=245+(489-245)*u,ay=130+2*Math.sin(u*Math.PI);
    shape(ctx,`M${ax-50} ${ay} H${ax} m-14 -5 l14 5 -14 5`,null,'#e5c89b',2.3);
    if(showContext&&u>.97)ellipse(ctx,489,131,4,4,'#8d6545');
  }

  function lookDownRiver(ctx,t,showContext){
    const u=settle(Math.max(0,t-.3),2.1),angle=.27+.45*u;
    if(showContext){backdrop(ctx);shape(ctx,'M344 210 Q443 197 600 205 V300 H318 Q349 252 344 210Z','#527e76','#adc5aa',1.6);
      for(let i=0;i<5;i++)shape(ctx,`M${365+i%3*40} ${222+i*17} q41 -11 104 -2`,null,'#bdceaa7a',1.7)}
    shape(ctx,'M38 169 Q166 162 280 170 L341 185 L327 205 L338 232 L307 265 H38Z','#a0926a',ink,1.7);
    shape(ctx,'M38 169 Q166 162 280 170 L341 185 L327 193 Q171 181 38 188Z','#bbaa7d',ink,1.5);
    shape(ctx,'M75 213 L112 203 L162 211 M196 237 L236 224 L271 230 M300 194 L291 215 L319 223',null,'#756d50',1.5);
    ctx.save();ctx.translate(257,143);ctx.scale(.92,.92);
    shape(ctx,'M-21 0 L-9 0 L-17 30 L-4 32 V37 H-25Z','#b9a684',ink,1.6);
    shape(ctx,'M2 0 H13 L18 30 L31 32 V37 H9Z','#d0bea0',ink,1.6);
    ctx.save();ctx.rotate(angle);
    shape(ctx,'M-19 -63 Q0 -68 19 -53 L24 3 Q0 10 -25 3Z','#d4c7a6',ink,2);
    shape(ctx,'M-22 -18 H22 V-10 H-22Z',copper,ink,1.3);
    shape(ctx,'M-17 -58 L-33 -34 L-30 -8 L-20 -3 L-18 -32 L-6 -49Z','#b9ac8b',ink,1.5);ellipse(ctx,-24,-9,7,5,skin);
    shape(ctx,'M11 -54 L31 -32 L40 -5 L30 0 L16 -28 L1 -46Z','#cbbb9c',ink,1.5);ellipse(ctx,35,-3,7,5,skin);
    ctx.save();ctx.translate(1,-77);ctx.rotate(.35+u*.12);profileHead(ctx,0,0,.84);ctx.restore();ctx.restore();ctx.restore();
  }

  function branchBreak(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);
      // Willow branches woven into a garden fence, visible behind the fresh branch.
      for(let i=0;i<9;i++){const x=140+i*40;shape(ctx,`M${x} 198 V252`,null,'#a59266',5);}
      for(let j=0;j<4;j++){const y=205+j*13;shape(ctx,`M133 ${y} Q191 ${y-5} 253 ${y} T463 ${y}`,null,'#c1a77a',3);}
    }
    const bend=settle(Math.max(0,t-.2),1.2),split=settle(Math.max(0,t-1.45),.95);
    const lx=299-14*split,ly=145+8*bend+12*split,rx=300+20*split,ry=145+8*bend-13*split;
    // Two true halves of one green branch. Outer attached foliage travels with its half.
    ctx.save();ctx.translate(lx,ly);ctx.rotate(.3*bend);
    shape(ctx,'M-128 -8 Q-74 -4 -43 -1 L0 0',null,'#a78755',8);
    shape(ctx,'M-128 -8 Q-74 -4 -43 -1 L0 0',null,'#cfb27e',2);
    for(let i=0;i<5;i++){const x=-123+i*21,y=-7+i*1.1;
      shape(ctx,`M${x} ${y} q-6 -15 -20 -27 q-2 12 20 27Z`,'#9fac7a','#5b7054',.9);
      shape(ctx,`M${x+5} ${y+1} q-4 18 -21 28 q9 -25 21 -28Z`,'#7f9871','#50684e',.8);}
    shape(ctx,'M-92 11 Q-99 4 -96 -7 L-79 -10 Q-70 -4 -73 11 L-80 19Z',skin,ink,1.6);
    shape(ctx,'M-151 33 L-88 5 L-76 18 L-140 55Z','#c7b28c',ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${-91+i*5} -4 l4 13`,null,'#a8805c',1);
    if(split>.2)shape(ctx,'M-6 -4 L3 -3 L-1 0 L3 3 L-6 4Z','#edcf93',ink,.7);
    ctx.restore();
    ctx.save();ctx.translate(rx,ry);ctx.rotate(-.43*bend);
    shape(ctx,'M0 0 Q62 -3 130 -17',null,'#a78755',8);
    shape(ctx,'M0 0 Q62 -3 130 -17',null,'#cfb27e',2);
    for(let i=0;i<6;i++){const x=16+i*20,y=-.2*x/2;
      shape(ctx,`M${x} ${y} q8 -23 26 -30 q-3 17 -26 30Z`,'#a6b77d','#5b7054',.9);
      shape(ctx,`M${x-4} ${y+2} q8 20 25 28 q-9 -24 -25 -28Z`,'#7f9871','#50684e',.8);}
    shape(ctx,'M57 10 Q50 -1 57 -9 L72 -12 Q80 -7 79 7 L73 16Z',skin,ink,1.6);
    shape(ctx,'M151 22 L76 1 L67 18 L143 43Z','#c7b28c',ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${56+i*6} -6 l4 13`,null,'#a8805c',1);
    if(split>.2)shape(ctx,'M7 -4 L-3 -3 L1 0 L-3 3 L7 4Z','#edcf93',ink,.7);
    ctx.restore();
    if(showContext&&split>.15&&split<.9)for(let i=0;i<3;i++)ellipse(ctx,299+(i-1)*8,162+split*(i+2)*8,2,2,'#dac084');
  }

  function handledService(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,253,221,7,'#0e1b1577');}
    // Worker brushes a wooden surface with a broad handled implement.
    const wood=ctx.createLinearGradient(0,129,0,225);wood.addColorStop(0,'#b09970');wood.addColorStop(1,'#796348');
    shape(ctx,'M209 164 L470 164 L503 209 L173 209 Z',wood,'#ddc398',2);
    shape(ctx,'M173 209 H503 L497 223 H179 Z','#66553c','#b29a6b',1.6);
    shape(ctx,'M187 223 H206 V249 H194 Z M470 223 H489 L484 249 H473 Z','#88734c','#c8ad78',1.5);
    for(let i=0;i<6;i++)shape(ctx,`M${221+i*44} 169 L${191+i*58} 205`,null,'#bd9f6555',1.2);
    queueFigure28(ctx,136,170,1.0,1,t,false,'#b7bd99');
    const sweep=.5+.48*Math.sin(t*2.15),x=272+103*sweep,y=190-13*sweep,handleX=190+29*sweep,handleY=125+14*sweep;
    // Flat rectangular hand tool represented generically; fingers close around its handle.
    shape(ctx,`M${handleX} ${handleY} L${x} ${y-3}`,null,'#8c714c',8);
    shape(ctx,`M${handleX-3} ${handleY-2} L${x-2} ${y-5}`,null,'#d1b382',3);
    shape(ctx,`M${x-18} ${y-9} L${x+18} ${y-9} L${x+23} ${y+4} L${x-20} ${y+4} Z`,'#d9c09a','#635137',1.6);
    for(let i=0;i<9;i++)shape(ctx,`M${x-17+i*4} ${y+4} l0 5`,null,'#807251',1.2);
    shape(ctx,`M131 117 Q150 110 164 124 L169 137 L${handleX} ${handleY-7} L${handleX+3} ${handleY+7} L177 151 L148 146 Z`,'#c3c8a5',ink,1.6);ellipse(ctx,handleX,handleY,9,6,skin);
    if(showContext){for(let i=0;i<14;i++){const px=251+(i*53)%190,py=175+i%5*5;if(px<x-10)continue;ellipse(ctx,px,py,2.7,1.8,'#d1b889');}}
  }
  function levelMeasure(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M94 245 L507 245',null,'#d3bc8a80',2);}
    // Equal-capacity standard vessels, both steadily fill to the same rim.
    function vessel(x,y,fill){
      const clay=ctx.createLinearGradient(x-56,y-46,x+57,y+63);
      clay.addColorStop(0,'#c1aa78');clay.addColorStop(1,'#816848');
      shape(ctx,`M${x-57} ${y-35} Q${x} ${y-56} ${x+57} ${y-35} L${x+43} ${y+53} Q${x} ${y+67} ${x-43} ${y+53} Z`,clay,'#e0c28c',2);
      ellipse(ctx,x,y-35,57,15,'#5b513a');
      ctx.save();
      const clip=new Path2D(`M${x-47} ${y-35} Q${x} ${y-50} ${x+47} ${y-35} L${x+36} ${y+48} Q${x} ${y+59} ${x-36} ${y+48} Z`);
      ctx.clip(clip);
      const gy=y+51-85*fill;
      shape(ctx,`M${x-55} ${gy} Q${x} ${gy-12} ${x+55} ${gy} V${y+70} H${x-55} Z`,'#e5c991');
      for(let i=0;i<61;i++){const px=x-51+(i*19)%101,py=gy+(i*11)%87;if(py<y+55)ellipse(ctx,px,py,2.8,1.8,i%3?'#b2945f':'#f6dbad');}
      ctx.restore();
      ellipse(ctx,x,y-35,55,13,'#d7c09533');
      shape(ctx,`M${x-56} ${y-35} Q${x} ${y-17} ${x+56} ${y-35} M${x-44} ${y+45} Q${x} ${y+60} ${x+44} ${y+45}`,null,'#e0c18d',2.1);
    }
    vessel(211,180,.88);const q=softstepSpeech(t,.55,2.65);vessel(389,180,.33+.55*q);
    const spill=softstepSpeech(t,.2,1.2)-softstepSpeech(t,2.45,3.15),sx=389-6*(1-q),sy=68-5*spill;
    ctx.save();ctx.translate(sx,sy);ctx.rotate(.58*spill);
    shape(ctx,'M-43 -15 Q0 -24 43 -15 Q31 22 0 26 Q-31 22 -43 -15 Z','#bf9e6c','#e3c28e',1.5);ellipse(ctx,0,-15,43,10,'#8e7853');
    for(let i=0;i<12;i++)ellipse(ctx,-31+(i*17)%64,-17+i%3*3,3.1,2.2,'#e5c88d');shape(ctx,'M-36 -6 L-76 12',null,'#b7a375',8);ctx.restore();
    const angle=.58*spill,gx=sx-67*Math.cos(angle)-10*Math.sin(angle),gy=sy-67*Math.sin(angle)+10*Math.cos(angle);
    shape(ctx,`M210 0 L257 0 Q295 17 320 44 L${gx} ${gy-8} L${gx+8} ${gy+8} L294 58 L260 37 L210 23 Z`,'#c6b79b',ink,1.7);
    // Right hand wraps the handle end, leaving bowl and stream visible.
    ellipse(ctx,gx,gy,10,6.8,skin);shape(ctx,`M${gx-6} ${gy} q6 -6 14 -1`,null,'#916d50',1.1);
    if(spill>.12)for(let i=0;i<24;i++){const v=(t*.86+i*.048)%1,px=416-22*v,py=sy+26+70*v;ellipse(ctx,px+(i%3)*4,py,2.5,1.65,'#e4ca98');}
  }
  function ministerYi(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M83 242 V56 H519 V242 M80 56 H522',null,'#b4a78270',5);
      shape(ctx,'M55 51 L300 20 L545 51 L524 60 L76 60 Z','#8d7d58','#c5b17e',1.6);
    }
    // Adviser indicates a specific set of tally marks to a ruler seated beside the low table.
    discussionPerson(ctx,166,176,1.12,1,t,{color:'#bac4a1',talk:.5+.35*Math.sin(t*8),gesture:false});
    discussionPerson(ctx,457,174,1.05,-1,t,{color:'#d5bd92',talk:0,gesture:false});
    shape(ctx,'M220 174 L388 174 L417 204 H195 Z','#ac9466','#d2bc89',1.7);
    shape(ctx,'M195 204 H417 V220 H195 Z','#726045','#bc9f70',1.4);
    shape(ctx,'M203 220 H218 L215 247 H205 Z M394 220 H409 L406 247 H397 Z','#8d7851','#c4ad7c',1.3);
    shape(ctx,'M257 180 L345 180 L358 198 L245 198 Z','#c4a478','#e0c697',1.25);
    for(let i=0;i<8;i++)shape(ctx,`M${258+i*12} 182 L${253+i*13} 196`,null,'#725b40',1.1);
    const step=softstepSpeech(t,.2,2.4),hx=238+28*step,hy=156+12*step;
    shape(ctx,`M154 128 Q175 123 182 136 L208 151 L${hx} ${hy-7} L${hx+1} ${hy+6} L212 169 L185 152 Z`,'#bdc8a8',ink,1.5);ellipse(ctx,hx,hy,8,6,skin);
    shape(ctx,`M${hx} ${hy} L${hx+18} 189`,null,'#cbb181',4.5);ellipse(ctx,hx+18,189,2.0,1.6,'#ecd49e');
    speechWaves(ctx,194,94,t,1,171,.86);
  }
  function simpleHut(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M78 244 L522 244 L542 276 H58 Z','#8d805e','#b8a478',1.4);}
    // A tripod-like upright supports the little roof; real bundles of thatch slide into place.
    shape(ctx,'M292 60 H309 V242 H292 Z','#b99a65','#e0c38a',2.1);
    shape(ctx,'M166 157 L292 66 L300 79 L176 173 Z M426 157 L307 66 L300 79 L416 173 Z','#b4a071','#e2c793',1.6);
    shape(ctx,'M169 172 H183 V243 H169 Z M417 170 H431 V243 H417 Z','#9e8259','#d9bf88',1.6);
    shape(ctx,'M184 186 H417 V196 H184 Z','#b8a074','#dec390',1.4);
    shape(ctx,'M299 61 L301 50 L315 69 L293 74 Z','#af956a','#e3c68f',1.8);
    const q=softstepSpeech(t,.2,1.85),r=softstepSpeech(t,1.2,2.8);
    function reedPanel(side,p){
      ctx.save();ctx.translate(side*65*(1-p),-34*(1-p));
      const x1=side<0?163:433,x2=side<0?301:299;
      shape(ctx,`M${x1} 144 L${x2} 40 L${x2} 65 L${x1} 170 Z`,'#ae9a63','#e1c288',1.5);
      for(let j=0;j<15;j++){const u=j/14,x=x1+(x2-x1)*u,y=144-104*u;shape(ctx,`M${x} ${y} l${side*4} 24`,null,j%3===0?'#f0d29a':'#866d43',1.5);}
      ctx.restore();
    }
    reedPanel(-1,q);reedPanel(1,r);
    const hx=152-65*(1-q),hy=164-34*(1-q);
    queueFigure28(ctx,99,180,.81,1,t,false,'#aebba0');
    shape(ctx,`M95 138 Q115 127 125 137 L${hx} ${hy-5} L${hx+3} ${hy+7} L129 161 L104 155 Z`,'#b7c1a4',ink,1.4);ellipse(ctx,hx,hy,7,5,skin);
    const rx=450+65*(1-r),ry=164-34*(1-r);
    queueFigure28(ctx,501,180,.81,-1,t,false,'#d4c39e');
    shape(ctx,`M506 138 Q486 127 476 137 L${rx} ${ry-5} L${rx-3} ${ry+7} L472 161 L497 155 Z`,'#d8c7a6',ink,1.4);ellipse(ctx,rx,ry,7,5,skin);
  }

  function infantCrown(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,301,250,115,10,'#111c16aa');}
    const sway=Math.sin(t*3)*5;
    ctx.save();ctx.translate(300+sway,142);
    // Toddler with visible face and two dressed hair knots, not a miniature adult.
    shape(ctx,'M-26 53 Q-30 71 -63 80 Q-76 96 -57 103 L-13 99 Q0 92 4 74 Q23 91 55 102 Q72 104 72 92 Q64 77 31 59 Z','#af8d62',ink,2);
    shape(ctx,'M-28 12 Q-7 1 26 12 L43 51 Q12 75 -34 61 L-46 45 Z','#d9c49d',ink,2);
    shape(ctx,'M-21 13 L22 42 M-33 48 Q3 58 35 48',null,'#9e845e',2);
    const lift=Math.sin(t*2.4)*12;
    shape(ctx,`M-33 18 Q-53 19 -72 ${40-lift} L-68 ${51-lift} Q-44 44 -26 33 Z M29 18 Q53 18 69 ${38+lift} L65 ${52+lift} Q43 43 25 35 Z`,'#d9c49d',ink,2);
    ellipse(ctx,-71,46-lift,10,8,skin);ellipse(ctx,67,45+lift,10,8,skin);
    ellipse(ctx,0,-24,48,47,skin);ellipse(ctx,-45,-20,10,14,skin);ellipse(ctx,45,-20,10,14,skin);
    shape(ctx,'M-44 -26 Q-53 -78 -20 -71 Q0 -79 23 -70 Q49 -76 45 -24 Q34 -50 17 -51 Q-2 -36 -19 -52 Q-33 -51 -44 -26 Z',shadow,ink,2);
    shape(ctx,'M-26 -59 Q-48 -67 -51 -91 Q-30 -101 -19 -81 L-16 -66 Z M26 -59 Q48 -67 51 -91 Q30 -101 19 -81 L16 -66 Z',shadow,ink,2);
    shape(ctx,'M-48 -83 L-25 -72 M48 -83 L25 -72',null,copper,4);
    ellipse(ctx,-17,-27,4.4,3.5,ink);ellipse(ctx,18,-27,4.4,3.5,ink);ellipse(ctx,-25,-15,10,5,'#c58b69');ellipse(ctx,25,-15,10,5,'#c58b69');
    shape(ctx,'M-3 -26 Q-7 -14 3 -14 M-15 -3 Q0 12 15 -3',null,'#834d39',2.3);
    ctx.restore();
  }
  function drumJoy(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,305,251,226,10,'#1422199a');}
    discussionPerson(ctx,134,180,1.32,1,t,{color:'#b8c1a4',talk:.75+.2*Math.sin(t*10),behind:true});
    discussionPerson(ctx,468,180,1.32,-1,t,{color:'#d8c59e',talk:.75+.2*Math.sin(t*8),gesture:true});
    const beat=(1+Math.sin(t*11))/2;
    shape(ctx,'M265 155 H280 V242 H266 Z M322 155 H337 V242 H322 Z M244 236 H356 L370 250 H230 Z','#947a4d','#d3ab78',2.2);
    shape(ctx,'M247 78 Q300 58 353 78 L344 153 Q300 180 256 153 Z','#a97848','#d7ac73',2.2);
    ellipse(ctx,300,79,53,17,'#ede2ba');shape(ctx,'M251 78 Q300 61 349 78',null,'#9c7448',2);
    for(let i=0;i<7;i++){const x=255+i*15;shape(ctx,`M${x} 90 L${300+(x-300)*.83} 151`,null,'#e4c48d',1.2);ellipse(ctx,x,91,3,3,'#6f5339');}
    shape(ctx,'M259 144 Q300 164 341 144',null,'#e8c991',2);
    const hx=204+25*beat,hy=100-16*beat;
    shape(ctx,`M132 141 Q157 125 175 126 L${hx} ${hy-7} L${hx+7} ${hy+6} L181 143 L154 154 Z`,'#b8c1a4',ink,2);
    ellipse(ctx,hx,hy,10,8,skin);shape(ctx,`M${hx} ${hy} L${278+9*beat} ${78-46*beat}`,null,'#e0bf89',6);
    ellipse(ctx,278+9*beat,78-46*beat,8,5,'#d0ad76');
    if(showContext) {speechWaves(ctx,476-52,77,t,-1,56,.85);if(beat<.25)shape(ctx,'M232 67 Q215 80 232 93 M368 67 Q385 80 368 93',null,copper,2.2);}
  }
  function offeringFoodYi(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,299,254,210,11,'#111c1788');}
    // Raised rectangular serving board with legs, two separately placed portions.
    shape(ctx,'M171 153 L420 153 L459 179 L137 179 Z','#c7a16c','#efcd96',2.4);
    shape(ctx,'M137 179 H459 V201 H137 Z','#80603e','#d3ab73',2);
    shape(ctx,'M156 201 H185 L181 250 H161 Z M412 201 H442 L436 250 H417 Z','#997649','#ddba86',2);
    shape(ctx,'M182 218 H414 V229 H182 Z','#ac8758','#ddba86',2);
    function portion(x,y){
      shape(ctx,`M${x-49} ${y+4} Q${x-58} ${y-13} ${x-32} ${y-25} Q${x+15} ${y-43} ${x+45} ${y-21} Q${x+58} ${y-11} ${x+41} ${y+9} Q${x-12} ${y+18} ${x-49} ${y+4} Z`,'#b76b51','#ead1a4',2.2);
      shape(ctx,`M${x-36} ${y-17} Q${x-13} ${y+5} ${x+4} ${y-14} T${x+36} ${y-14} M${x-26} ${y+2} Q${x-2} ${y-8} ${x+19} ${y+2}`,null,'#f0c896',2.3);
    }
    portion(226,151);const q=softstepSpeech(t,.1,2.25),x=377+46*(1-q),y=152-73*(1-q);portion(x,y);
    const handX=x+43,handY=y-4; if(q<.98){
      shape(ctx,`M600 15 L575 67 L${handX+13} ${handY+9} L${handX-2} ${handY-2} L552 42 L600 0 Z`,'#d6c6a3',ink,2);
      ellipse(ctx,handX,handY+6,13,8,skin);shape(ctx,`M${handX-12} ${handY+8} l-13 -2 M${handX-10} ${handY+11} l-15 -2 M${handX-7} ${handY+14} l-14 -2`,null,skin,3);
    }
    shape(ctx,'M297 154 V177',null,'#7b5e42',2);
  }
  function tasteSpoon(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,270,254,170,10,'#14211988');}
    discussionPerson(ctx,220,177,1.35,1,t,{color:'#c6c8a8',talk:.15+.1*Math.sin(t*5),behind:true});
    shape(ctx,'M330 177 H451 L476 201 H313 Z','#c3a16e','#e6c895',2);
    shape(ctx,'M313 201 H476 V218 H313 Z M331 218 H345 V249 H331 Z M443 218 H457 V249 H443 Z','#9e8050','#d9b17e',2);
    shape(ctx,'M355 172 Q361 209 402 210 Q441 209 451 172 Z','#ac8757','#e5c38d',2);
    ellipse(ctx,403,172,48,14,'#ead1a0');for(let i=0;i<11;i++)ellipse(ctx,365+i*7,169+(i%3)*4,4,2,'#b39052');
    const q=softstepSpeech(t,.2,2.1),hx=362-59*q,hy=149-66*q,bx=403-145*q,by=170-83*q;
    shape(ctx,`M221 133 Q244 125 261 141 L${hx} ${hy-8} L${hx+5} ${hy+8} L262 163 L230 157 Z`,'#c6c8a8',ink,2);
    ellipse(ctx,hx,hy,11,8,skin);shape(ctx,`M${hx} ${hy} L${bx} ${by}`,null,'#dcb47d',6);
    ellipse(ctx,bx,by,17,8,'#94784b');ellipse(ctx,bx,by-3,13,5,'#e7cc91');
  }
  function grainPlantPm(ctx,x,y,s,bend,shade){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    shape(ctx,`M0 0 Q-8 -58 3 -96 Q5 -130 ${bend} -159`,null,'#ccbb7e',5.5);
    shape(ctx,'M-3 -47 Q-51 -72 -57 -115 Q-27 -99 4 -69 Z M1 -83 Q32 -125 48 -130 Q47 -100 3 -68 Z','#9eaa70','#d2c18a',1.5);
    ctx.save();ctx.translate(bend,-159);ctx.rotate(bend/62);
    for(let i=0;i<7;i++){const yy=-i*8;shape(ctx,`M0 ${yy} Q-28 ${yy-6} -16 ${yy-20} Q-4 ${yy-18} 0 ${yy} Z M0 ${yy} Q28 ${yy-6} 16 ${yy-20} Q4 ${yy-18} 0 ${yy} Z`,shade,'#eac78b',1); }
    shape(ctx,'M0 5 V-67',null,'#e1b56f',2.6);
    ctx.restore();ctx.restore();
  }
  function evenGrain(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M75 245 Q150 220 302 230 T525 245 L548 260 H51 Z','#746d45','#cbb283',2);}
    for(let i=0;i<3;i++){const q=softstepSpeech(t,.3,2.5),bend=(14-10*q)*Math.sin(t*2+i);grainPlantPm(ctx,204+i*96,246,1-(i===1?.055:0)*(1-q),bend,'#b9975c');}
    if(showContext){ctx.setLineDash([6,7]);shape(ctx,'M162 22 H440',null,'#edc79299',1.8);ctx.setLineDash([]);}
  }
  function droopingGrain(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M139 249 Q301 225 468 249 L486 268 H118 Z','#796e48','#c8ad7e',2);}
    // A mature, heavy grain cluster visibly droops from its own stem.
    const q=softstepSpeech(t,.15,2.7),bend=18+66*q+4*Math.sin(t*2);
    ctx.save();ctx.translate(270,248);
    shape(ctx,`M0 0 Q-4 -68 7 -116 Q18 -194 ${bend} -177`,null,'#d7c18a',7);
    shape(ctx,'M4 -63 Q-57 -96 -75 -136 Q-35 -125 5 -87Z M9 -109 Q50 -149 70 -144 Q58 -125 9 -89Z','#a5af75','#d2c38a',1.4);
    ctx.translate(bend,-177);ctx.rotate(.15+1.55*q);
    // tip follows curved upper stalk, with clusters hanging below its spine.
    shape(ctx,'M0 0 Q36 -4 82 0',null,'#e4bc81',4);
    for(let i=0;i<8;i++){
       const x=i*10;
       shape(ctx,`M${x} 0 Q${x+2} 15 ${x+13} 21 Q${x+25} 11 ${x+9} -2 Z`,'#be965a','#f2ce90',1.3);
       shape(ctx,`M${x} 0 Q${x+3} -21 ${x+12} -18 Q${x+26} -4 ${x+9} 2 Z`,'#d0a569','#f2ce90',1.3);
    }
    ctx.restore();
  }

  function orderedSlips(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M96 110 L474 90 L532 235 L57 252 Z','#575b3f','#a9a077',2);}
    const q=softstepSpeech(t,.1,2.65);
    // Existing slips are rearranged into one orderly group, without inventing ancient text.
    for(let i=0;i<8;i++){
      const fx=230+(i%4)*39+(i>=4?110:0),fy=78+(i%3)*28;
      const x=fx*(1-q)+(176+i*35)*q,y=fy*(1-q)+80*q;
      ctx.save();ctx.translate(x,y);ctx.rotate((1-q)*Math.sin(i*3.1)*.48);
      shape(ctx,'M0 0 Q13 -4 25 0 V145 Q13 150 0 145 Z','#d2b37b','#f0cd94',1.4);
      for(let j=0;j<5;j++){shape(ctx,`M5 ${15+j*22} L20 ${15+j*22} M12 ${12+j*22} l-2 9`,null,'#775a3e',1.1);}
      ctx.restore();
    }
    if(q>.65){const p=(q-.65)/.35;ctx.globalAlpha=p;shape(ctx,'M168 112 H449 M168 185 H449',null,'#a48254',3.2);ctx.globalAlpha=1;}
    if(q<.94){const hx=366-45*q,hy=83-6*q;
      shape(ctx,`M520 0 L489 42 L${hx+10} ${hy+13} L${hx-4} ${hy-4} L465 18 L480 0 Z`,'#c5c5a4',ink,2);
      ellipse(ctx,hx,hy,14,9,skin);shape(ctx,`M${hx-7} ${hy+2} l-5 11 m12 -10 l-3 12 m12 -11 l-5 11`,null,skin,4);}
  }
  function luxuryDisplay(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M92 242 V49 H511 V242 M78 48 H525',null,'#c8b17f88',7);}
    shape(ctx,'M123 174 L477 174 L503 208 H97 Z','#cfaf79','#f0cd94',2.6);shape(ctx,'M97 208 H503 V229 H97 Z M118 229 H141 V249 H118 Z M459 229 H481 V249 H459 Z','#876b46','#d8bd8a',2);
    // Several decorated vessels, a sumptuous textile and a chest distinguish extravagance.
    shape(ctx,'M123 169 L158 143 H243 L277 169 L243 198 H123 Z','#af755f','#ebc693',2);
    for(let i=0;i<5;i++)shape(ctx,`M${129+i*22} 171 l19 18`,null,'#e4b482',2);
    function richVessel(x,y,s){
       ctx.save();ctx.translate(x,y);ctx.scale(s,s);
       shape(ctx,'M-20 -58 Q0 -64 20 -58 L15 -35 Q50 -20 43 19 Q40 44 26 49 H-26 Q-40 44 -43 19 Q-50 -20 -15 -35 Z','#9ca18a','#e2b977',2.3);
       ellipse(ctx,0,-58,20,6,'#454e3a');
       shape(ctx,'M-39 -6 Q0 -25 39 -6 L39 7 Q0 -11 -39 7 Z','#8a754b','#e4b775',1.5);
       for(let i=0;i<5;i++)shape(ctx,`M${-30+i*15} -6 l7 5 l-7 5 l-7 -5 Z`,null,'#e6c28d',1);
       shape(ctx,'M-27 34 Q0 46 27 34',null,'#c5d0a6',2);ctx.restore();
    }
    richVessel(305,135,1.2);richVessel(412,149,.9);
    const p=softstepSpeech(t,.15,2.4),y=143-40*(1-p);
    shape(ctx,`M167 ${y} H238 L252 ${y+12} L166 ${y+28} Z`,'#d6a473','#f4d19a',2.1);
    shape(ctx,`M167 ${y+5} L233 ${y+5} M170 ${y+14} L244 ${y+10}`,null,'#8b6c4b',2);
    const x=172-30*(1-p);
    if(p<.98){shape(ctx,`M0 27 L45 42 L${x+8} ${y+7} L${x-9} ${y+19} L32 70 L0 65 Z`,bone,ink,2);ellipse(ctx,x,y+11,12,8,skin);}
  }
  function earthenHeight(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M12 235 Q89 201 171 224 T328 234 T590 221 L600 300 H0 Z','#52624c','#7f987859',2);}
    // Layered earthen platform building up to a high flat summit.
    const q=softstepSpeech(t,.1,2.75);
    shape(ctx,'M92 247 L137 202 L462 202 L512 247 Z','#92764c','#d4b581',2);
    shape(ctx,`M143 201 L179 ${164-19*q} L421 ${164-19*q} L459 201 Z`,'#ae8957','#dfbc82',2);
    shape(ctx,`M186 ${163-19*q} L218 ${128-49*q} L384 ${128-49*q} L417 ${163-19*q} Z`,'#bd985f','#e4c186',2);
    shape(ctx,`M218 ${128-49*q} L238 ${112-66*q} H365 L384 ${128-49*q} Z`,'#d0ac71','#f0cf99',2);
    for(let i=0;i<5;i++)shape(ctx,`M${153+i*58} 207 l-25 30 M${180+i*47} ${163-10*q} l-16 30`,null,'#7e634b',1.2);
    for(let i=0;i<95;i++){const y=209+(i*17)%33,x=155+(i*37)%291;ellipse(ctx,x,y,1.6,.9,i%2?'#e5c38a':'#6f5b43');}
    for(let i=0;i<64;i++){const y=171-12*q+(i*11)%24,x=188+(i*41)%224;ellipse(ctx,x,y,1.4,.8,i%2?'#e0b77c':'#816347');}
    for(let i=0;i<42;i++){const y=136-36*q+(i*13)%22,x=225+(i*29)%150;ellipse(ctx,x,y,1.4,.9,i%2?'#e8c68e':'#8d6d4d');}
    if(showContext){frontFigure(ctx,540,200,.38,.3,'#c7baa0');}
  }
  function relayCarriage(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M427 244 V77 H560 V244 M410 79 L494 32 L575 79 Z','#839278','#c0aa76',2);}
    const q=softstepSpeech(t,.05,2.2),x=115+105*q;
    // Compact two-wheeled relay cart and horse with trace, stage not a battle scene.
    ctx.save();ctx.translate(x,167);
    shape(ctx,'M-70 -50 H26 L15 8 H-65 Z','#b59a64','#e2bd81',2);shape(ctx,'M-80 -56 H38 V-44 H-80 Z','#c3a578','#ebcc96',2);
    for(let i=0;i<5;i++)shape(ctx,`M${-63+i*18} -44 L${-62+i*17} 2`,null,'#795e42',1.4);
    ctx.save();ctx.translate(-22,35);ctx.rotate(q*Math.PI);ellipse(ctx,0,0,42,42,'#6c654c');ellipse(ctx,0,0,34,34,'#263329');
    for(let i=0;i<8;i++){let a=i*Math.PI/4;shape(ctx,`M0 0 L${32*Math.cos(a)} ${32*Math.sin(a)}`,null,'#c4a875',3);}ellipse(ctx,0,0,8,8,'#baa175');ctx.restore();
    shape(ctx,'M18 -15 L101 0 M16 -6 L101 9',null,'#bca477',5);
    const step=t*4*(1-q);
    for(let i=0;i<4;i++){let px=84+i*22,dx=8*Math.sin(step+i*Math.PI);
      shape(ctx,`M${px} 5 l-5 22 l${dx} 38 h10 l-1 -40 l2 -27 Z`,'#af9568',ink,1);}
    shape(ctx,'M75 -27 Q94 -53 147 -35 Q177 -26 174 3 Q157 25 115 17 Q85 19 75 -4 Z','#b99766',ink,1.8);
    shape(ctx,'M152 -23 Q153 -60 176 -73 L184 -92 L192 -73 Q209 -62 209 -46 L191 -40 L175 -49 L170 -13 Z','#c4a77a',ink,1.8);
    shape(ctx,'M155 -33 Q163 -72 184 -74',null,'#6c5a42',7);ellipse(ctx,191,-61,3,3,ink);
    shape(ctx,'M79 -26 Q58 -43 58 -8',null,'#785d43',6);
    shape(ctx,'M126 -39 V12 M175 -53 L16 -67',null,'#695943',2.2);
    shape(ctx,'M-36 -65 Q-19 -80 2 -69 L11 -46 H-35 Z','#b6c2a4',ink,2);profileHead(ctx,-13,-91,.75);
    ctx.restore();
    // Recipient at station with a physically held document.
    queueFigure28(ctx,514,180,.9,-1,t,false,'#d1bf98');
    const handX=449+15*(1-q),handY=119+10*(1-q);
    shape(ctx,`M510 138 Q491 128 482 132 L${handX+8} ${handY-5} L${handX} ${handY+8} L484 148 L510 150 Z`,'#d1bf98',ink,1.7);ellipse(ctx,handX,handY,7,6,skin);
    shape(ctx,`M${handX-16} ${handY-12} L${handX+4} ${handY-22} L${handX+9} ${handY-4} L${handX-12} ${handY+6} Z`,'#d6b784','#f1d398',1.3);
  }
  function paceBehind(ctx,t,showContext){
    const q=softstepSpeech(t,.1,2.9),x=300+140*q,st=197+24*q;
    if(showContext){backdrop(ctx,true);shape(ctx,'M64 260 Q305 227 556 255',null,'#bba07870',2);}
    queueFigure28(ctx,x,165,1.14,1,t,true,'#c2c4a8');
    queueFigure28(ctx,st,165,1.14,1,t,false,'#d0b387');
    // Curled rope near the rear foot catches it, while the other walker proceeds.
    shape(ctx,`M${st-32} 249 Q${st-57} 241 ${st-57} 221 Q${st-51} 209 ${st-39} 223 Q${st-22} 236 ${st-11} 235 Q${st+2} 226 ${st+8} 236 Q${st+14} 247 ${st-7} 248`,null,'#d1af77',4.5);
    if(showContext)for(let i=0;i<4;i++){ellipse(ctx,309+i*31,247+(i%2)*4,8,4,'#b59b6966');}
  }
  function pairedAntlers(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,130,8,'#152019aa');}
    // Frontal deer, with head turning slightly before settling; antlers symmetrical and conspicuous.
    const tilt=.12*Math.sin(t*1.8);
    shape(ctx,'M244 129 Q300 112 356 129 Q411 162 391 216 L368 249 H352 L359 198 Q300 218 241 198 L246 249 H229 L211 206 Q194 164 244 129 Z','#b58d5d',ink,2);
    shape(ctx,'M251 215 L254 250 H269 L276 213 M324 213 L331 250 H346 L346 211',null,'#d6b27f',9);
    for(let i=0;i<10;i++)ellipse(ctx,243+i%5*29,167+Math.floor(i/5)*22,5.5,5.6,'#e9d09b');
    ctx.save();ctx.translate(300,134);ctx.rotate(tilt);
    shape(ctx,'M-30 -14 L-73 -33 Q-86 -14 -56 1 L-32 13 M30 -14 L73 -33 Q86 -14 56 1 L32 13','#b28758',ink,2.3);
    shape(ctx,'M-36 -30 Q0 -43 36 -30 L30 26 Q22 58 0 60 Q-22 58 -30 26 Z','#c39a65',ink,2.5);
    shape(ctx,'M-24 -12 Q0 8 24 -12 L14 41 Q0 57 -14 41 Z','#dfbc86');
    ellipse(ctx,-19,3,5,4,ink);ellipse(ctx,19,3,5,4,ink);ellipse(ctx,0,45,11,7,'#4b4232');
    for(let side of [-1,1]){ctx.save();ctx.scale(side,1);
      shape(ctx,'M-25 -28 Q-42 -65 -46 -99 M-41 -76 L-69 -91 L-76 -111 M-42 -68 L-17 -82 L-10 -105 M-48 -92 L-48 -116',null,'#e3c58d',7);
      ctx.restore();}
    ctx.restore();
  }

  function liftBurden(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,252,140,8,'#111b1666');}
    // A heavy sack gradually transferred from a low stand onto the shoulder.
    shape(ctx,'M351 174 L439 174 L460 195 H330 Z','#af9060','#e0bf88',2);
    shape(ctx,'M330 195 H460 V210 H330 Z M340 210 H354 V249 H340 Z M438 210 H452 V249 H438 Z','#8d7248','#cbaa72',1.5);
    const q=softstepSpeech(t,.2,2.6),sx=395-179*q,sy=141-52*q;
    ctx.save();ctx.translate(284,165);walkingLeg(ctx,.12,0,'#ae9476');ctx.save();ctx.translate(-14,0);walkingLeg(ctx,-.1,0,'#c6b899');ctx.restore();
    shape(ctx,'M-22 -69 Q-3 -76 16 -59 L28 12 Q0 27 -30 13 Z','#c8c8a4',ink,2);
    shape(ctx,'M-28 -14 H24 L26 -5 H-28 Z','#b69866',ink,1.5);profileHead(ctx,1,-103,.92);ctx.restore();
    shape(ctx,`M264 112 Q260 134 292 141 L${sx-45} ${sy+21} L${sx-40} ${sy+8} L287 124 Z`,'#b8bd9d',ink,2);
    shape(ctx,`M297 110 Q321 111 326 135 Q329 148 312 146 L${sx+43} ${sy+17} L${sx+38} ${sy+4} L310 130 L291 119 Z`,'#c8c8a4',ink,2);
    shape(ctx,`M${sx-54} ${sy+18} Q${sx-77} ${sy-18} ${sx-42} ${sy-35} Q${sx} ${sy-56} ${sx+43} ${sy-34} Q${sx+80} ${sy-10} ${sx+50} ${sy+24} Q${sx} ${sy+42} ${sx-54} ${sy+18} Z`,'#c3a16c','#edca8f',2.1);
    shape(ctx,`M${sx-43} ${sy-21} Q${sx-3} ${sy-34} ${sx+44} ${sy-19} M${sx} ${sy-38} Q${sx-15} ${sy-9} ${sx} ${sy+23}`,null,'#9c7751',2);
    ellipse(ctx,sx-46,sy+17,10,7,skin);ellipse(ctx,sx+43,sy+15,10,7,skin);

  }
  function carveJadeGrid(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M79 72 L500 55 L546 232 L55 251 Z','#626144','#ad9e74',2);}
    // Green nephrite plaque with engraved channels, the tool tip touches the stone.
    shape(ctx,'M198 75 L370 73 L418 115 L393 229 L210 229 L169 184 L172 108 Z','#607f6c','#c9d4a0',2.5);
    shape(ctx,'M206 86 L367 85 L400 117 L381 216 H221 L182 180 L184 113 Z','#90ae83','#cddbb1',1.8);
    const total=softstepSpeech(t,.1,2.7)*6;
    for(let i=0;i<6;i++){const q=Math.min(1,Math.max(0,total-i));
      if(i<3)shape(ctx,`M${230+i*61} 102 V${102+100*q}`,null,'#365942',4);
      else shape(ctx,`M207 ${120+(i-3)*35} H${207+170*q}`,null,'#365942',4);
    }
    for(let i=0;i<4;i++)ellipse(ctx,255+(i%2)*60,139+Math.floor(i/2)*35,6,7,'#557963');
    if(!showContext)return;
    const i=Math.min(5,Math.floor(total)),r=total-i,gx=i<3?230+i*61:207+170*r,gy=i<3?102+100*r:120+(i-3)*35;
    shape(ctx,`M600 20 L547 60 L${gx+53} ${gy-24} L${gx+45} ${gy-46} L531 27 L585 0 Z`,'#c4c6a4',ink,2);
    ellipse(ctx,gx+43,gy-29,15,10,skin);
    shape(ctx,`M${gx+55} ${gy-38} L${gx} ${gy}`,null,'#b69568',8);shape(ctx,`M${gx+11} ${gy-8} L${gx} ${gy}`,null,'#e5dfb8',4);
    for(let j=0;j<5;j++)ellipse(ctx,gx+(j*7)%16-7,gy+6+j%3*3,1.2,1.1,'#dce2b7');
  }
  function restAtInn(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    // Sleeping mat under a shelter and the knees flexed visibly.
    shape(ctx,'M100 91 L300 20 L500 91 L483 105 H117 Z','#b59a66','#e5c48f',2.3);
    shape(ctx,'M124 105 H144 V249 H124 Z M456 105 H476 V249 H456 Z','#a98b60','#dfba87',2);
    shape(ctx,'M148 227 L423 227 L452 248 H131 Z','#c8ad77','#ebcf9b',1.9);
    for(let i=0;i<12;i++)shape(ctx,`M${151+i*23} 230 l10 16`,null,'#8f744e',1.1);
    const q=softstepSpeech(t,.1,2.6),y=203;
    // Curled leg laid on the mat, foot end supporting the body.
    shape(ctx,'M296 191 Q327 171 359 182 L385 218 Q372 237 343 222 L320 208 L297 220 Z','#b19b79',ink,1.8);
    shape(ctx,'M382 217 Q404 218 402 231 Q390 239 369 228 Z','#d2af88',ink,1.4);
    ctx.save();ctx.translate(310,y);ctx.rotate(-1.22*q);
    shape(ctx,'M-38 -71 Q-1 -80 25 -55 Q41 -19 18 13 L-44 8 Q-55 -32 -38 -71 Z','#d4c6a2',ink,2);
    shape(ctx,'M-35 -65 L7 -29 M-43 -10 Q-5 1 24 -11',null,'#9b896a',1.7);
    profileHead(ctx,-9,-91,1.01);shape(ctx,'M-28 -52 Q-22 -28 11 -17 L25 -9',null,'#c8bb96',17);ellipse(ctx,25,-8,9,6,skin);
    ctx.restore();
    shape(ctx,'M170 207 Q189 197 235 205 L244 227 H160 Z','#9f8f6a','#d5b988',1.6);
  }
  function craftImitation(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,253,240,8,'#111c1699');}
    discussionPerson(ctx,121,173,1.2,1,t,{color:'#b9c4a5',gesture:false,behind:true});
    discussionPerson(ctx,480,173,1.2,-1,t,{color:'#d4c19a',gesture:false,behind:true});
    shape(ctx,'M186 183 L414 183 L445 207 H155 Z','#bd9b69','#e6c794',2);
    shape(ctx,'M155 207 H445 V224 H155 Z M178 224 H191 V248 H178 Z M410 224 H423 V248 H410 Z','#947a50','#d6b582',1.9);
    function vessel(x,count){
      shape(ctx,`M${x-33} 113 Q${x} 100 ${x+33} 113 L${x+20} 132 Q${x+52} 147 ${x+40} 174 Q${x} 193 ${x-40} 174 Q${x-52} 147 ${x-20} 132 Z`,'#b58d65','#e3bc8a',2.1);
      ellipse(ctx,x,113,33,8,'#806445');
      for(let i=0;i<count;i++)shape(ctx,`M${x-25+i*12} 149 l7 -7 l7 7 l-7 7 Z`,null,'#f1d0a4',1.8);
    }
    const q=softstepSpeech(t,.1,1.2),r=softstepSpeech(t,1.2,3.1);
    vessel(237,Math.floor(1+q*4));vessel(363,Math.floor(r*5));
    const h1=198+q*25,h2=409-r*37;
    shape(ctx,`M126 129 Q150 120 166 134 L${h1} 138 L${h1+4} 151 L160 152 L132 147Z`,'#b9c4a5',ink,1.8);ellipse(ctx,h1,145,9,6,skin);
    shape(ctx,`M${h1} 145 L${237-25+Math.floor(q*4)*12} 149`,null,'#e3c18a',5);
    shape(ctx,`M476 129 Q449 120 435 134 L${h2} 138 L${h2-2} 151 L440 154 L476 147 Z`,'#d4c19a',ink,1.8);ellipse(ctx,h2,145,9,6,skin);
    shape(ctx,`M${h2} 145 L${363-25+Math.floor(r*4)*12} 149`,null,'#e3c18a',5);
  }
  function pairedVessels(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,180,9,'#12201799');}
    const q=softstepSpeech(t,.1,1.7);
    frontFigure(ctx,300,166,1.18,.22,'#c2c5a4');
    function jar(x,y){
      shape(ctx,`M${x-29} ${y-52} H${x+29} L${x+20} ${y-29} Q${x+55} ${y-13} ${x+43} ${y+21} Q${x+33} ${y+40} ${x} ${y+39} Q${x-33} ${y+40} ${x-43} ${y+21} Q${x-55} ${y-13} ${x-20} ${y-29} Z`,'#ae885c','#e0bc85',2.2);
      ellipse(ctx,x,y-52,29,8,'#826b48');
      shape(ctx,`M${x-42} ${y+1} Q${x} ${y+17} ${x+42} ${y+1} M${x-33} ${y+24} Q${x} ${y+36} ${x+33} ${y+24}`,null,'#d7bc87',2.2);
      for(let i=0;i<6;i++)shape(ctx,`M${x-33+i*13} ${y-8} l6 7 l-6 7 l-6 -7 Z`,null,'#e6c490',1.2);
    }
    const y=153-37*q,dx=87+13*(1-q);
    jar(300-dx,y);jar(300+dx,y);
    shape(ctx,`M268 98 Q244 110 236 134 L${300-dx+18} ${y+26} L${300-dx+27} ${y+37} L248 145 L278 117Z M332 98 Q356 110 364 134 L${300+dx-18} ${y+26} L${300+dx-27} ${y+37} L352 145 L322 117Z`,'#c2c5a4',ink,2);
    ellipse(ctx,300-dx+24,y+31,11,7,skin);ellipse(ctx,300+dx-24,y+31,11,7,skin);
  }
  function thoughtfulMind(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    const p=softstepSpeech(t,.15,2.3);
    // Person holding a small ancestral token close to the chest; head tilts toward it.
    discussionPerson(ctx,257,179,1.45,1,t,{color:'#c0b695',talk:.02,behind:true});
    shape(ctx,'M244 123 Q269 127 285 153 L305 143 L316 155 L284 170 Q257 155 239 148 Z','#c0b695',ink,2);
    ellipse(ctx,302,153,10,7,skin);
    shape(ctx,'M294 117 H313 V160 H294 Z','#b79969','#ecd5a5',2);
    shape(ctx,'M299 126 H308 M299 135 H308 M299 144 H308',null,'#735b40',1.3);
    // Visual thought: a soft silhouette of an older family member, never an extra glyph.
    {ctx.save();ctx.globalAlpha=(showContext?.52:.44)*p;ellipse(ctx,442,123,84,100,'#c2b18238');frontFigure(ctx,442,156,.77,.12,'#d8ca9f');ctx.restore();}
    {ctx.save();ctx.globalAlpha=(showContext?.65:.48)*p;shape(ctx,'M317 118 Q329 101 349 103 M350 103 Q369 76 391 84',null,'#ecbf82',1.5);ctx.restore();}
  }
  function teachWisdom(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    discussionPerson(ctx,145,170,1.35,1,t,{color:'#b6c1a0',talk:.75+.2*Math.sin(t*8),behind:true});
    discussionPerson(ctx,458,205,.86,-1,t,{color:'#d9c8a6',listen:true,behind:true});
    shape(ctx,'M221 163 L382 163 L413 202 H189 Z','#b99a67','#e5c48e',2);shape(ctx,'M189 202 H413 V218 H189 Z M205 218 H219 V248 H205 Z M393 218 H405 V248 H393 Z','#8d754c','#c9a974',2);
    shape(ctx,'M219 173 L384 173 L396 196 H204 Z','#d7c296','#f3d8a2',1.5);
    for(let i=0;i<8;i++)shape(ctx,`M${225+i*20} 174 l-10 21`,null,'#9b8158',1.1);
    // Illustrated sun/moon and star signs on a teaching diagram.
    ellipse(ctx,249,183,11,9,'#c68c53');shape(ctx,'M280 175 Q267 187 280 194 Q296 187 280 175 Z','#8b9376');
    for(let i=0;i<4;i++){const x=312+i*18;shape(ctx,`M${x-4} 183 H${x+4} M${x} 179 V187`,null,'#766441',1.6);}
    const q=softstepSpeech(t,.3,2.1),tx=213+80*q;
    shape(ctx,`M145 128 Q174 116 190 136 L${tx} 148 L${tx+5} 159 L185 156 L155 147Z`,'#b6c1a0',ink,1.8);ellipse(ctx,tx,154,9,6,skin);shape(ctx,`M${tx} 154 L${249+66*q} 183`,null,'#e7c58e',3.5);
    const r=softstepSpeech(t,1.4,3.15),hx=424-45*r,hy=184-9*r;
    shape(ctx,`M456 177 Q442 170 435 176 L${hx+5} ${hy-4} L${hx} ${hy+7} L438 190 L456 190 Z`,'#d9c8a6',ink,1.5);ellipse(ctx,hx,hy,7,5,skin);
  }
  function nimbleWeave(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,307,251,220,9,'#15201888');}
    discussionPerson(ctx,225,180,1.18,1,t,{color:'#b7c4a6',behind:true});
    // Upright loom; fingers move shuttle across the actual warp lines.
    shape(ctx,'M258 43 H277 V248 H258 Z M462 43 H481 V248 H462 Z M249 39 H490 V56 H249 Z M248 235 H491 V251 H248 Z','#a98a55','#e4c18a',2.2);
    for(let i=0;i<17;i++){let x=282+i*11;shape(ctx,`M${x} 57 V235`,null,'#d4c29e',1.5);}
    const q=softstepSpeech(t,.2,3.1),yy=221-57*q;
    shape(ctx,`M281 ${yy} H458 V235 H281 Z`,'#b59765','#dfc384',1.6);
    for(let i=0;ySafe(yy+i*6);i++)shape(ctx,`M281 ${yy+i*6} H458`,null,'#e8cca0',1);
    function ySafe(v){return v<=235;}
    const hx=342+35*Math.sin(t*8),hy=yy-6;
    shape(ctx,`M225 136 Q248 124 268 142 L${hx} ${hy-9} L${hx+5} ${hy+9} L273 168 L236 160 Z`,'#b7c4a6',ink,1.8);
    ellipse(ctx,hx,hy,12,8,skin);
    shape(ctx,`M${hx-32} ${hy} L${hx} ${hy-11} L${hx+32} ${hy} L${hx} ${hy+11} Z`,'#b78e57','#ebce94',1.8);ellipse(ctx,hx,hy,10,3,'#665740');
  }

  function handBump(ctx,t,showContext){
    if(showContext){backdrop(ctx);}
    ctx.save();ctx.translate(300,161);ctx.rotate(.10*Math.sin(t*1.9));ctx.scale(.88+.02*t,.88+.02*t);
    // Hand viewed dorsally: all five digits, folds and slight raised mark.
    shape(ctx,'M-43 132 L-54 68 Q-79 40 -81 5 L-103 -21 Q-111 -39 -98 -45 Q-87 -52 -77 -37 L-58 -14 L-61 -96 Q-61 -113 -48 -115 Q-34 -117 -31 -98 L-25 -43 L-24 -127 Q-24 -144 -10 -145 Q3 -146 5 -128 L9 -44 L12 -114 Q13 -131 26 -132 Q39 -132 40 -114 L41 -42 L48 -88 Q51 -103 64 -101 Q77 -96 74 -81 L68 -17 Q69 23 48 52 L40 132 Z',skin,'#f2d1a7',2.2);
    shape(ctx,'M-47 68 Q-11 80 41 64 M-61 -13 Q-45 9 -36 25 M-26 -39 L-23 14 M9 -42 L12 14 M41 -41 L41 9',null,'#a47050',2);
    for(const [x,y,w] of [[-45,-94,11],[-8,-124,11],[27,-111,10],[60,-80,9]]){ellipse(ctx,x,y,w,7,'#edc3a2');shape(ctx,`M${x-w} ${y+14} q${w} 4 ${w*2} 0`,null,'#b5805e',1.2);}
    // Raised benign bump, shown simply as the additional small mark on the hand.
    const g=ctx.createRadialGradient(-18,1,1,-14,7,18);g.addColorStop(0,'#efd0aa');g.addColorStop(.6,'#c78f70');g.addColorStop(1,'#b77b5e');
    ellipse(ctx,-14,7,15,13,g);
    if(showContext){ctx.save();ctx.globalAlpha=.25+.22*Math.sin(t*3);ctx.strokeStyle='#f0cb86';ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(-14,7,23,20,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
    ctx.restore();
  }
  function sweepServant(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M75 238 V63 H532 V238 M74 61 H533',null,'#9f9e78',4);}
    queueFigure28(ctx,297,172,1.12,1,t,false,'#c1c4a3');
    const q=softstepSpeech(t,.1,2.8);
    const hx=325+12*Math.sin(t*4),hy=151+5*Math.cos(t*4),bx=315+45*q,by=234;
    shape(ctx,`M294 130 Q310 124 319 133 L${hx} ${hy-7} L${hx+5} ${hy+7} L305 155 L290 145 Z`,'#c1c4a3',ink,1.6);ellipse(ctx,hx,hy,9,6,skin);
    shape(ctx,`M${hx} ${hy} L${bx} ${by-18}`,null,'#b99762',7);
    shape(ctx,`M${bx-9} ${by-23} L${bx+8} ${by-23} L${bx+28} ${by+4} L${bx-20} ${by+7} Z`,'#bc9d59','#e4c593',1.5);
    for(let i=0;i<10;i++)shape(ctx,`M${bx-7+i*1.6} ${by-20} L${bx-18+i*5} ${by+5}`,null,'#e4c089',1.1);
    // Woven dustpan flat against floor, stationary during sweep.
    shape(ctx,'M390 209 Q430 200 464 219 L451 247 L376 247 Z','#a48455','#e3c58d',2.2);
    for(let i=0;i<9;i++)shape(ctx,`M${392+i*8} 211 l-9 33`,null,'#d3b077',1);
    for(let i=0;i<5;i++)shape(ctx,`M${387-i*2} ${213+i*6} L${459-i*2} ${213+i*6}`,null,'#775f42',1);
    shape(ctx,'M429 209 L438 164',null,'#c9a678',6);
    shape(ctx,'M296 115 Q314 109 343 135 L423 164 L425 178 L335 153 L294 135 Z','#c1c4a3',ink,1.5);ellipse(ctx,431,169,9,7,skin);
    for(let i=0;i<20;i++){let x=336+(i*17)%30+72*q,y=239+(i%4)*2;shape(ctx,`M${x} ${y} l5 -5 l6 5 Z`,i%2?'#c6a679':'#af925e');}
  }
  function servantPosture(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M71 240 Q300 229 527 240',null,'#c1ae8166',2);}
    // Historical social status as posture, with no restraint or violent action.
    const q=softstepSpeech(t,.1,2.4);
    ctx.save();ctx.translate(244,176);ctx.rotate(.14*q);
    shape(ctx,'M-35 23 Q-20 12 19 23 L57 46 Q53 62 10 57 L-35 48 Z','#b6a680',ink,2);
    shape(ctx,'M-39 43 Q-64 45 -61 57 L-18 58 L-10 49 Z','#8f7d59',ink,1.5);
    shape(ctx,'M-26 -68 Q-4 -80 14 -65 Q40 -20 24 31 Q-5 49 -37 33 Q-32 2 -39 -28 Z','#d1c29f',ink,2);
    shape(ctx,'M-26 -64 L17 -34 M-34 24 L24 28',null,'#9e8a67',2);
    profileHead(ctx,2,-94,.96);
    shape(ctx,'M-30 -45 Q-55 -27 -58 -10 L-71 12 L-61 20 L-42 -1 L-23 -19 Z','#cab893',ink,1.8);
    shape(ctx,'M-10 -50 Q-22 -21 -36 -3 L-64 17 L-55 27 L-24 7 L2 -32 Z','#deca9e',ink,1.8);
    ellipse(ctx,-63,20,10,7,skin);ellipse(ctx,-54,25,9,6,skin);ctx.restore();
    queueFigure28(ctx,431,171,1.08,-1,t,false,'#b4c1a4');
    const r=softstepSpeech(t,.2,1.4),hx=395-50*r;
    shape(ctx,`M433 122 Q415 118 402 130 L${hx} 151 L${hx+5} 163 L409 153 L432 143Z`,'#b4c1a4',ink,1.7);ellipse(ctx,hx,156,9,6,skin);
    // Visible basket to cue the ordered household labor.
    shape(ctx,'M323 202 H362 L355 240 H331 Z','#b28f5b','#dfbd87',1.6);ellipse(ctx,343,202,20,7,'#84663f');
    for(let i=0;i<5;i++)shape(ctx,`M${328+i*7} 205 l3 31`,null,'#e0bf86',1);
  }
  function campGroup(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M24 205 Q98 139 167 174 T304 169 Q421 117 573 206 L600 300 H0 Z','#5d7155','#9b9b735f',1.8);}
    if(showContext){shape(ctx,'M95 166 L145 104 L197 166 Z M403 166 L455 104 L506 166 Z','#948b61','#e2bb8a',1.8);shape(ctx,'M145 104 V164 M455 104 V164',null,'#6f6041',1.8);}
    shape(ctx,'M210 173 L253 120 H346 L390 173 L407 212 H193 Z','#977b51','#c9ab75',2);
    shape(ctx,'M275 120 V65 M275 66 L320 66 L302 87 H275 Z','#c4995e','#ecd1a0',2.5);
    const q=softstepSpeech(t,.1,2.5);
    for(let i=0;i<6;i++){
      const x=i<3?67+i*54+38*q:533-(i-3)*54-38*q;
      queueFigure28(ctx,x,179+(i%3)*5,.73,i<3?1:-1,t,q<.97,i%2?'#bfc7a4':'#ccb791');
    }
    if(showContext)shape(ctx,'M71 246 Q287 235 531 246',null,'#cab28166',1.6);
  }
  function reciteLow(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    // Face bends above a set of slips, mouth articulates downward.
    ctx.save();ctx.translate(280,157);ctx.rotate(.2+.20*softstepSpeech(t,.1,2.15));
    shape(ctx,'M-63 10 Q-70 -15 -37 -27 Q8 -42 38 -8 L74 99 Q0 122 -78 98 Z','#c4c9a9',ink,2);
    shape(ctx,'M-20 -30 L-19 -55 L24 -57 L31 -23 Z',skin,ink,1.8);
    shape(ctx,'M-53 -64 Q-56 -103 -17 -119 Q19 -133 47 -104 L49 -80 L61 -61 L49 -56 L42 -31 Q11 -16 -21 -31 Q-49 -41 -53 -64 Z',skin,'#f0c8a0',2);
    shape(ctx,'M-52 -67 Q-66 -111 -32 -129 Q-9 -145 20 -131 Q47 -128 51 -100 Q35 -108 20 -96 Q-11 -112 -23 -89 Q-39 -93 -49 -65 Z',shadow,ink,2.5);
    ellipse(ctx,32,-73,4,3,ink);
    const talk=4+3*Math.sin(t*8);ellipse(ctx,45,-41,7,talk,'#784833');ellipse(ctx,45,-41,3,talk*.5,'#9b6850');
    ctx.restore();
    shape(ctx,'M316 200 L446 170 L480 213 L350 247 Z','#cfb47f','#ebd09e',1.8);for(let i=0;i<8;i++)shape(ctx,`M${321+i*16} ${199-i*4} l33 44`,null,'#95774e',1.15);
    shape(ctx,'M276 195 Q296 174 317 186 L352 209 L345 221 L309 207 L285 217 Z','#c4c9a9',ink,1.8);ellipse(ctx,349,214,10,7,skin);
    if(showContext){ctx.save();ctx.translate(342,130);ctx.rotate(.8);speechWaves(ctx,0,0,t,1,58,.9);ctx.restore();}
  }
  function attendIllness(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    // Low bed with blanket and pillow. A caregiver offers water to the person.
    shape(ctx,'M109 171 L409 171 L436 215 H83 Z','#ba9a69','#dfc18d',2);
    shape(ctx,'M83 215 H436 V233 H83 Z M98 233 H115 V249 H98 Z M407 233 H424 V249 H407 Z','#99784c','#d7b17e',2);
    ctx.save();ctx.translate(518,0);ctx.scale(-1,1);
    shape(ctx,'M133 139 Q163 130 192 144 L201 178 H126 Z','#c2b488','#e2c89c',1.8);
    ctx.save();ctx.translate(167,149);ctx.rotate(Math.PI*.40);profileHead(ctx,0,0,.9);ctx.restore();
    shape(ctx,'M192 172 Q225 135 270 153 Q329 159 393 191 L400 214 H201 Z','#a0aa85','#d6c59b',2);
    shape(ctx,'M215 180 Q290 178 379 201 M237 172 L259 209 M278 176 L306 212 M331 180 L352 214',null,'#72866d',1.4);
    ctx.restore();
    discussionPerson(ctx,476,171,1.12,-1,t,{color:'#d2bf9d',behind:true});
    const q=softstepSpeech(t,.1,2.5),hx=426-38*q,hy=135-3*q;
    shape(ctx,`M480 125 Q459 117 445 132 L${hx} ${hy-7} L${hx-2} ${hy+9} L447 153 L480 145 Z`,'#d2bf9d',ink,1.7);ellipse(ctx,hx,hy,9,7,skin);
    shape(ctx,`M${hx-23} ${hy-13} Q${hx} ${hy-19} ${hx+23} ${hy-13} Q${hx+16} ${hy+7} ${hx} ${hy+9} Q${hx-17} ${hy+7} ${hx-23} ${hy-13} Z`,'#ad9063','#e6c68e',1.7);ellipse(ctx,hx,hy-13,23,6,'#93b6a6');
  }
  function answerYes(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,200,7,'#13201799');}
    // Parent calls; child turns and nods in acknowledgement.
    discussionPerson(ctx,171,178,1.37,1,t,{color:'#b9c5a3',talk:t<1.35?.8+.15*Math.sin(t*8):0,gesture:true});
    const q=softstepSpeech(t,.5,1.5),x=447-36*q;
    discussionPerson(ctx,x,198,1.02,-1,t,{color:'#dac49b',talk:t>1.2?.45+.35*Math.sin(t*7):0,listen:true,behind:true});
    // Raised palm of answering child, with the arm visibly attached.
    const r=softstepSpeech(t,1.1,2.35),hx=x-34-12*r,hy=167-46*r;
    shape(ctx,`M${x-6} 167 Q${x-20} 159 ${x-26} 168 L${hx} ${hy-5} L${hx-8} ${hy+6} L${x-28} 180 L${x-8} 182 Z`,'#dac49b',ink,1.6);ellipse(ctx,hx-4,hy,8,7,skin);
    if(showContext){if(t<1.4)speechWaves(ctx,216,89,t,1,104,.92);else speechWaves(ctx,x-34,131,t,-1,85,.92);}
  }

  function auspiciousBeast(ctx,t,showContext){
    const q=softstepSpeech(t,.1,2.8),x=284+20*q;
    if(showContext){backdrop(ctx,true);shape(ctx,'M39 239 Q116 197 181 223 M421 222 Q489 188 571 236',null,'#80957877',2);ellipse(ctx,x,252,153,9,'#17241a88');}
    ctx.save();ctx.translate(x,165);
    // Artistic illustration of the legendary one-horned beast, not a claimed historic specimen.
    const stride=1-q,step=t*4.5;
    shape(ctx,'M-103 -16 Q-136 -45 -158 -12 Q-151 10 -130 22 Q-147 -1 -113 -2 Z','#aa8c5f',ink,2);
    for(let i=0;i<4;i++){
      const lx=[-81,-46,55,84][i],d=11*Math.sin(step+i*Math.PI)*stride;
      shape(ctx,`M${lx-9} 11 Q${lx+11} 25 ${lx+7} 43 L${lx+d} 79 H${lx+d+15} L${lx+17} 42 L${lx+13} 11 Z`,'#b6a075','#6b6047',1.7);
      shape(ctx,`M${lx+d} 75 H${lx+d+15} V82 H${lx+d-1} Z`,'#594f3d',ink,1);
      shape(ctx,`M${lx+d+7} 76 V82 M${lx+2} 40 L${lx+d+5} 72`,null,'#e3c38a',.95);
    }
    shape(ctx,'M-113 -20 Q-89 -61 -18 -56 Q55 -65 93 -30 Q115 -15 99 7 Q78 42 13 31 Q-42 44 -95 31 Q-120 13 -113 -20 Z','#bc9b69',ink,2.6);
    // Ornamental spots clearly visible in rows on the pelt, in the original palette.
    for(let i=0;i<11;i++){
      const px=-88+(i%6)*32,py=-33+Math.floor(i/6)*38;
      shape(ctx,`M${px} ${py-10} Q${px+13} ${py} ${px} ${py+10} Q${px-13} ${py} ${px} ${py-10} Z`,'#805a40','#e5c38a',1.7);
      ellipse(ctx,px,py,3.2,3.2,'#f0d496');
    }
    shape(ctx,'M64 -20 Q65 -70 100 -90 Q117 -101 128 -92 L143 -79 Q156 -67 148 -54 L122 -49 L110 -66 Q96 -39 97 -15 Z','#c3a776',ink,2.2);
    shape(ctx,'M99 -81 L90 -107 L113 -102 L121 -88 Z','#ae8f62',ink,1.5);
    shape(ctx,'M121 -92 Q122 -124 145 -145 Q144 -109 133 -89 Z','#ead1a3','#7d6947',1.9);
    ellipse(ctx,130,-73,3.7,3.4,ink);ellipse(ctx,131,-74,1.1,1.1,'#f0d7ab');ellipse(ctx,143,-62,2,1.5,'#67573e');shape(ctx,'M140 -57 L148 -56 M124 -101 l12 4 M127 -111 l11 4 M132 -123 l6 3',null,'#67573e',1.3);
    shape(ctx,'M80 -45 Q79 -70 101 -84 M-91 -13 Q-57 -36 -35 -38',null,'#d9bd8c',2);
    if(showContext){
      const pulse=.35+.25*Math.sin(t*2);
      ctx.save();ctx.globalAlpha=pulse;shape(ctx,'M-38 -37 Q-28 -47 -18 -37 Q-18 -27 -28 -20 Q-38 -27 -38 -37 Z',null,'#f4dca4',2);ctx.restore();
    }
    ctx.restore();
  }

  window.ANCIENT_MEANING_SCENES ??= {};
  function sealExtraSmall(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,301,220,207,23,'#342b25');shape(ctx,'M105 219 Q99 170 133 147 L183 140 L222 170 L220 211 Q173 237 105 219 Z','#8e907b','#d2c4a1',2);shape(ctx,'M106 218 L147 180 L181 192 L222 170 M147 180 L133 147 M181 192 L220 211',null,'#565f50',2);for(let i=0;i<37;i++){let x=125+i*5%85,y=166+i*11%48;ellipse(ctx,x,y,1.5,1,'#d8ccb0aa');}}
    const s=settle(t,1.4);
    [[274,208,11],[320,194,10],[364,213,9]].forEach(([x,y,r],i)=>{const x2=x+(i-1)*12*s;const lift=i===2?19*settle(Math.max(0,t-1.1),1.8):0;y-=lift;ellipse(ctx,x2+2,y+8+lift,15,5,'#111b17aa');shape(ctx,`M${x2-r} ${y} l7 -9 10 -2 9 7 -3 10 -12 4 Z`,'#e1c094','#564c39',1.5);shape(ctx,`M${x2-r+7} ${y-9} l3 8 10 4`,null,'#f3dfb5',1.7);});
    if(showContext){const h=19*settle(Math.max(0,t-1.1),1.8);ctx.save();ctx.translate(0,-h);shape(ctx,'M442 286 L419 231 Q413 218 396 214 L381 209 Q376 208 373 212 Q370 217 380 221 L397 226 L398 235 Q405 244 426 243 L450 286 Z',skin,ink,1.6);shape(ctx,'M396 214 L380 197 Q374 192 370 197 Q367 200 376 207 L381 209 Z',skin,ink,1.3);shape(ctx,'M441 285 L420 243 443 235 476 285 Z','#bdc3ad',ink,1.5);ctx.restore();}
  }
  function sealExtraHill(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M0 188 Q101 155 150 173 Q250 136 331 159 Q439 134 600 174 L600 300 L0 300 Z','#3f5143');shape(ctx,'M0 240 Q75 230 143 241 T350 237 T600 239 L600 300 L0 300 Z','#535e45');}
    const grad=ctx.createLinearGradient(0,123,0,243);grad.addColorStop(0,'#9d9f74');grad.addColorStop(1,'#6b7751');
    shape(ctx,'M73 241 Q104 229 137 191 Q173 143 221 151 Q260 155 302 213 Q324 186 361 160 Q391 143 429 167 Q471 199 519 238 Z',grad,'#c0b88b',2);
    shape(ctx,'M107 233 Q149 218 178 175 Q211 160 239 189 M315 225 Q344 184 385 169 Q424 156 465 214',null,'#e3d7aa77',2.2);
    for(let i=0;i<62;i++){const x=110+i*31%376;const y=224+i*19%15;const wob=2*Math.sin(t*2+i);
      shape(ctx,`M${x} ${y} l${-4+wob} -9 M${x} ${y} l${2+wob} -12`,null,i%3?'#bbc18b':'#526244',1.1);}
    if(showContext){for(let i=0;i<3;i++){const a=.28*(1-settle(t,3));ctx.fillStyle=`rgba(224,226,191,${a})`;ellipse(ctx,170+i*142+t*15,192+i%2*15,77,11,ctx.fillStyle);}}
  }
  function sealExtraDead(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,310,249,191,12,'#101a15aa');shape(ctx,'M337 246 Q371 229 444 230 L475 244 Q419 253 337 246 Z','#81745a','#bca98b',1);}
    // The old bone is represented as a dry femur, not a wounded body.
    ctx.save();ctx.translate(410,222);ctx.rotate(-.42);shape(ctx,'M-44 -8 Q-58 -23 -65 -11 Q-75 -1 -61 9 Q-72 19 -56 24 Q-44 25 -40 11 L39 9 Q42 24 53 21 Q65 18 57 8 Q72 -4 60 -13 Q49 -22 38 -9 Z','#dbcbb2','#725e49',1.7);shape(ctx,'M-36 -3 L34 -4 M-40 5 L35 3',null,'#a28d75',1.4);ctx.restore();
    const k=settle(t,2.1),hx=229+20*k,hy=110+50*k,sx=239+24*k,sy=146+39*k;
    poseLimb(ctx,[243,207],[277,236],[308,246],23,'#9b8c6d');poseLimb(ctx,[235,212],[274,237],[295,247],21,'#d1c0a4');shape(ctx,'M285 240 L310 242 Q319 247 307 251 L282 251 Z','#87765c',ink);
    shape(ctx,`M${sx-22} ${sy-15} Q${sx+3} ${sy-24} ${sx+22} ${sy+4} L257 229 Q233 238 210 218 L${sx-25} ${sy+11} Z`,bone,ink,2);
    shape(ctx,`M${sx-14} ${sy-6} Q${sx+13} ${sy+15} 278 224`,null,'#c1ac88',1.5);
    poseLimb(ctx,[sx+14,sy+3],[sx+41,sy+44],[311,235],15,'#dfc9a6');ellipse(ctx,315,235,9,5,skin);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(.65*k);profileHead(ctx,0,0,.85);ctx.restore();
  }
  function sealExtraArmpits(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,252,75,8,'#101c16ac');}
    const a=.32+1.04*settle(t,1.8);
    frontFigure(ctx,300,162,1.02,[a,a],'#d8c8a7');
    const q=settle(t,2);
    if(q>.1){for(const s of [-1,1]){const x=300+s*34,y=117;const grad=ctx.createRadialGradient(x,y,1,x,y,18);grad.addColorStop(0,'#ffd69e');grad.addColorStop(1,'#f0a95d00');ellipse(ctx,x,y,18,18,grad);ellipse(ctx,x,y,6,8,'#f5c196');shape(ctx,`M${x+s*6} ${y} l${s*20} 16`,null,'#e9b98c99',1.4);}}
  }
  function sealExtraRunning(ctx,t,showContext){
    // Fast athletic run across a field; shared articulated sprint limbs, no trailing footprints.
    const cycle=.8,pace=74,phase=t/cycle*Math.PI*2,x=145+pace*t,hipY=166-4*Math.sin(phase*2)**2;
    if(showContext){backdrop(ctx,true);shape(ctx,'M0 215 Q115 205 180 217 T380 217 T600 214 L600 300 L0 300 Z','#384b37');for(let i=0;i<21;i++){const xx=i*29+9;shape(ctx,`M${xx} 254 l-3 -7 M${xx} 254 l4 -11`,null,'#8e9b6c',1.2);}ellipse(ctx,x,251,48,5,'#101c1680');}
    sprintLeg(ctx,x-7,hipY,x,t,.5,'#a18c6a',true);sprintLeg(ctx,x+1,hipY,x,t,0,'#bcae87',false);
    ctx.save();ctx.translate(x,hipY);ctx.rotate(.24);
    walkingArm(ctx,.86*Math.sin(phase),'#9d886b',-12);
    shape(ctx,'M-9 -68 L7 -67 L11 -56 L-15 -55 Z',skin,ink);shape(ctx,'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z','#adbea4',ink);
    shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1);shape(ctx,'M7 -56 Q0 -44 9 -24 M-13 -15 Q-14 1 -18 6 M10 -14 Q14 -3 15 11',null,'#7b9277',1.3);
    ctx.save();ctx.translate(7,-51);ctx.rotate(-.95*Math.sin(phase));shape(ctx,'M-8 -8 Q0 -14 9 -8 L12 23 L35 9 L41 17 L19 34 Q8 39 0 30 L-7 15 Z','#bfcdb4',ink,1.4);ellipse(ctx,39,14,7,6,skin);ctx.restore();profileHead(ctx,-3,-92,.82);ctx.restore();
  }
  function sealExtraLeave(ctx,t,showContext){
    const q=settle(t,3.5),childX=292+145*q;
    if(showContext){backdrop(ctx,true);shape(ctx,'M57 104 L167 49 L288 104 Z','#6d7360','#d7bf91',2);
      shape(ctx,'M78 103 L259 103 L259 234 L78 234 Z','#b7a588',ink,2);shape(ctx,'M137 126 L192 126 L192 234 L137 234 Z','#324137','#644f3a',3);
      for(let y=118;y<231;y+=21)shape(ctx,`M80 ${y} H137 M192 ${y} H258`,null,'#84765e',1.3);}
    frontFigure(ctx,164,179,.73,[.35,.76],'#c3b28e');frontFigure(ctx,222,179,.73,[.68,.3],'#a2baaa');
    ctx.save();ctx.translate(childX+(.58*(404-(t%2.12)*38)),250-246*.58);ctx.scale(-.58,.58);person(ctx,t%2.12,false);ctx.restore();
    if(showContext){ellipse(ctx,childX,247,24,4,'#111b1680');}
  }

  function sealExtraUsing(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,312,247,152,6,'#121e17aa');}
    const lift=settle(Math.max(0,t-.68),2.0),hy=120-11*lift,sx=245,sy=156-10*lift,jarY=224-65*lift;
    shape(ctx,'M220 208 L240 205 L252 241 L268 246 L265 251 L239 251 L228 224 L214 247 L188 251 L184 244 Z','#b19c7c',ink,2);
    shape(ctx,`M${sx-23} ${sy-16} Q${sx+15} ${sy-26} ${sx+28} ${sy+4} L242 216 L207 212 L215 171 Z`,bone,ink,2);
    shape(ctx,'M211 196 L246 198 L245 204 L210 203 Z',copper,ink);profileHead(ctx,232,hy,.88);
    // The moving hand remains attached to the handle above the pot.
    const hx=330,handY=jarY-45;
    poseLimb(ctx,[sx+14,sy+3],[290,sy+23],[hx,handY],17,'#d0b895');
    shape(ctx,`M303 ${jarY-13} Q306 ${jarY-51} 330 ${jarY-54} Q354 ${jarY-50} 358 ${jarY-12}`,null,'#8b6946',6);
    shape(ctx,`M300 ${jarY-16} Q330 ${jarY-26} 360 ${jarY-16} L358 ${jarY-5} Q383 ${jarY+11} 363 ${jarY+24} Q328 ${jarY+34} 298 ${jarY+24} Q277 ${jarY+9} 302 ${jarY-5} Z`,'#b38255','#e3bd89',1.5);
    ellipse(ctx,330,jarY-15,29,6,'#5f4730');shape(ctx,`M301 ${jarY+4} Q330 ${jarY+15} 365 ${jarY+4} M300 ${jarY+12} Q331 ${jarY+24} 362 ${jarY+13}`,null,'#795333',2);
    ellipse(ctx,hx,handY-8,8,6,skin);shape(ctx,`M${hx-5} ${handY-12} l7 7`,null,'#855f45',1);
  }
  function sealExtraNai(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,267,249,171,6,'#111b1688');}
    const q=settle(t,2),handX=225+35*q,handY=130-26*q;
    shape(ctx,'M154 199 L188 199 L195 242 L210 249 L183 250 L168 221 L150 247 L123 250 L122 242 Z','#b09c7d',ink,2);
    shape(ctx,'M144 133 Q162 114 183 133 L196 200 Q166 215 138 198 Z','#cbb99b',ink,1.7);shape(ctx,'M139 183 L192 185 L194 193 L139 191 Z',copper,ink);profileHead(ctx,163,97,.8);
    poseLimb(ctx,[179,135],[204,143],[handX,handY],16,'#d1c0a0');ellipse(ctx,handX,handY,8,6,skin);
    const tx=320+160*q,ty=178-65*Math.sin(q*Math.PI);
    const rope=`M${handX+6} ${handY} C${260+36*q} ${79-15*q} ${300+60*q} ${76+q*12} ${tx-72} ${ty-35} Q${tx+80} ${ty-60} ${tx} ${ty} Q${tx-65} ${ty+28} ${tx-39} ${ty+43}`;
    shape(ctx,rope,null,'#60492f',8);shape(ctx,rope,null,'#d1ad72',5);shape(ctx,rope,null,'#efcb8e',1.1);
    ellipse(ctx,handX+3,handY-1,6,5,skin);
  }
  function sealExtraMao(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M0 206 Q100 178 193 205 T405 200 T600 204 L600 300 H0 Z','#51695d');shape(ctx,'M0 229 Q60 216 121 229 T242 229 T364 229 T487 229 T600 229',null,'#aec9b155',2);}
    // A presentational date counter, not a claim about historic calendar equipment.
    const cx=302,cy=148,R=101;
    const idx=Math.min(3,Math.floor(t*1.35));
    for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
      ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);shape(ctx,'M-11 -17 Q0 -21 11 -17 L11 17 Q0 21 -11 17 Z',i===idx?'#edb77d':'#afa88e',i===idx?'#fff1cf':'#756951',2);
      for(let k=0;k<(i%4)+1;k++)shape(ctx,`M-6 ${-9+5*k} H6`,null,'#695b44',1.5);ctx.restore();}
    // River, boat and fisher locate the recorded event on the day.
    ellipse(ctx,cx,cy+33,55,5,'#a5beae88');shape(ctx,'M255 171 Q298 183 349 171 L336 188 Q295 193 269 185 Z','#b99265','#dec4a0',1.6);
    shape(ctx,'M296 146 L310 146 L317 172 L290 172 Z','#dfd1b0',ink,1.3);ellipse(ctx,304,138,9,10,skin);shape(ctx,'M297 132 Q303 125 312 132 L313 138 L297 136 Z',shadow,ink);
    poseLimb(ctx,[308,149],[325,155],[330,151],6,'#d8c4a0');shape(ctx,'M328 151 L343 128',null,'#d9bc85',2);shape(ctx,'M343 128 Q361 146 355 180',null,'#b7d1b7',1);
    const a=-Math.PI/2+idx*Math.PI/6;shape(ctx,`M${cx+68*Math.cos(a)} ${cy+68*Math.sin(a)} L${cx+84*Math.cos(a)} ${cy+84*Math.sin(a)}`,null,'#e9b98c',5);
  }

  function sealExtraTwo(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M104 99 Q300 89 493 99 L516 246 L84 246 Z','#7d6d50','#d2b68e',2);for(let i=0;i<12;i++)shape(ctx,`M100 ${110+i*11} Q300 ${104+i*11} 496 ${111+i*11}`,null,'#9b836863',1.5);}
    for(let i=0;i<2;i++){const q=settle(Math.max(0,t-i*1.1),1.15),y=140+i*61-(1-q)*35,x=165-(1-q)*75;
      shape(ctx,`M${x} ${y-9} Q${x+134} ${y-13} ${x+271} ${y-9} L${x+276} ${y+8} Q${x+135} ${y+12} ${x} ${y+8} Z`,'#d7bc80','#5d4c39',2);
      shape(ctx,`M${x+24} ${y-9} V${y+8} M${x+138} ${y-10} V${y+9} M${x+251} ${y-9} V${y+7}`,null,'#84754f',2);}
  }
  function sealExtraFive(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M108 94 L492 94 527 234 74 234 Z','#705d45','#c9ac83',2);shape(ctx,'M112 103 L485 103 515 225 87 225 Z','#a78d68','#8b7659',1.6);}
    for(let i=0;i<5;i++){const q=settle(Math.max(0,t-i*.44),.9),x=143+i*79,y=172-69*(1-q);const shade=i%2?'#9eb8a1':'#bfbc90';
      if(showContext)ellipse(ctx,x,185,35,10,'#392f2566');ctx.save();ctx.translate(x,y);ctx.rotate((1-q)*.25);shape(ctx,'M-31 0 A31 29 0 1 0 31 0 A31 29 0 1 0 -31 0 Z M-10 0 A10 10 0 1 1 10 0 A10 10 0 1 1 -10 0 Z',shade,'#536d5c',2);
      shape(ctx,'M-25 -11 Q-14 -28 7 -23 M18 16 Q8 23 -8 22',null,'#edf3c6',2);ctx.restore();}
  }
  function sealExtraLost(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M49 186 Q211 178 330 201 Q481 173 600 197 L600 300 H0Z','#465a3e');
      for(let i=0;i<4;i++){let x=51+i*56;shape(ctx,`M${x} 119 L${x+13} 112 V236 H${x} Z`,'#9f8865',ink,1.5);}shape(ctx,'M46 152 H232 V165 H46 Z M46 195 H232 V208 H46 Z','#bd9b70',ink);
      // Open gateway separates the animal from its keeper.
      shape(ctx,'M238 122 L293 91 L303 96 L303 226 L240 241 Z','#9d8967',ink,2);}
    const q=settle(t,2.8),x=252+223*q,y=209-21*q;ctx.save();ctx.translate(x,y);ctx.scale(.78,.78);
    for(const [i,a] of [-30,-18,20,31].entries()){let b=6*Math.sin(t*7+i*Math.PI*.7);shape(ctx,`M${a} 2 L${a+b} 19 L${a+b+2} 27 H${a+b+8} L${a+b+5} 18 L${a+8} 2 Z`,i%2?'#c6b293':'#ac9c7d',ink,1.3);}
    for(let i=0;i<10;i++){let a=-45+i*9;ellipse(ctx,a,-9-4*Math.sin(i),22,19,'#e2d8be');}shape(ctx,'M41 -18 Q58 -28 68 -15 L76 -4 Q77 7 61 5 L43 0 Z','#cfb89b',ink,1.5);shape(ctx,'M49 -19 Q37 -31 47 -32 Q64 -26 58 -17 M62 -18 L74 -23 L76 -12 Z','#a59377',ink,1.2);ellipse(ctx,67,-12,2.7,2.7,ink);ctx.restore();
    frontFigure(ctx,170+39*q,181,.72,[.5,.9],'#c3b28e');
  }
  function sealExtraSweet(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,274,261,134,7,'#171c1480');}
    // Large face in profile, mouth opens as the sweet morsel approaches.
    const q=settle(t,1.9), jaw=4*Math.sin(q*Math.PI);
    shape(ctx,`M153 223 Q125 170 135 112 Q144 51 212 46 Q282 38 310 102 L311 128 L332 149 L311 154 L310 169 Q299 177 310 ${180+jaw} L312 ${188+jaw} Q303 225 264 234 L264 274 H172 Z`,skin,'#775941',2);
    shape(ctx,'M133 123 Q106 63 152 47 Q216 14 259 45 Q296 52 307 90 Q279 75 257 76 Q199 102 168 101 L161 145 Z','#55594a',ink,1.8);
    ellipse(ctx,184,148,12,19,'#c69a79');shape(ctx,'M177 142 Q193 135 187 154',null,'#926e55',1.8);shape(ctx,'M280 117 Q292 113 299 119',null,ink,2);ellipse(ctx,293,125,3,3,ink);
    shape(ctx,`M300 170 Q309 167 315 172 L315 ${185+jaw} Q304 182 300 179 Z`,'#54382e');shape(ctx,`M300 181 L312 ${185+jaw}`,null,'#bd866c',2);
    const fruitX=420-107*q,fruitY=200-26*q;
    if(q<.94){ellipse(ctx,fruitX,fruitY,10,10,'#d3a565');shape(ctx,`M${fruitX} ${fruitY-8} l3 -8`,null,'#6b7d51',2);}
    else ellipse(ctx,308,177,6,5,'#d3a565');
    const ex=fruitX+82;shape(ctx,`M${ex+38} 286 L${ex} ${fruitY+22} Q${fruitX+44} ${fruitY+24} ${fruitX+24} ${fruitY+9} L${fruitX+15} ${fruitY+8} Q${fruitX+3} ${fruitY+6} ${fruitX+4} ${fruitY-1} Q${fruitX+4} ${fruitY-9} ${fruitX+17} ${fruitY-6} L${fruitX+26} ${fruitY-3} Q${fruitX+36} ${fruitY-10} ${fruitX+42} ${fruitY+1} L${ex+15} ${fruitY+2} L${ex+71} 286 Z`,skin,ink,1.6);shape(ctx,`M${ex+38} 286 L${ex+3} ${fruitY+22} L${ex+21} ${fruitY+13} L${ex+71} 286 Z`,'#d3bda1',ink);shape(ctx,`M${fruitX+14} ${fruitY} l11 5 M${fruitX+24} ${fruitY+9} l12 5`,null,'#98765e',1.2);
  }
  function sealExtraRight(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,249,83,7,'#101c16aa');}
    const q=settle(t,1.4);frontFigure(ctx,303,165,1,[1.15+.2*q,.24],bone);
    // Facing the observer, anatomical right is on screen-left.
    const x=216-4*q,y=127-14*q;ellipse(ctx,x,y+2,9,8,'#e2b58f');
    shape(ctx,`M${x-31} ${y-6} Q${x} ${y-15} ${x+30} ${y-6} Q${x+24} ${y+18} ${x} ${y+20} Q${x-24} ${y+18} ${x-31} ${y-6} Z`,'#b58d61','#e6c899',1.7);
    ellipse(ctx,x,y-6,30,7,'#5e4835');ellipse(ctx,x+20,y+5,6,7,skin);
  }
  function sealExtraGrow(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M57 190 Q289 172 543 190 L540 264 Q300 280 60 264 Z','#8a694a','#bca178',1.5);for(let i=0;i<53;i++){let x=75+i*29%451,y=205+i*23%54;ellipse(ctx,x,y,3,1.8,'#bd987577');}}
    const q=settle(t,3),h=25+115*q,y=197-h;
    ellipse(ctx,298,206,15,9,'#d3af74');
    shape(ctx,'M298 202 Q275 219 263 237 M299 205 Q319 222 324 241 M296 211 L292 242 M280 224 L266 227 M313 230 L338 242',null,'#c5b091',2);
    shape(ctx,`M298 202 Q304 ${y+33} 300 ${y}`,null,'#90b282',8);
    for(let i=0;i<2;i++){const yy=y+30+i*28,dir=i===0?1:-1,span=35+44*q;shape(ctx,`M300 ${yy+17} Q${300+dir*span*.39} ${yy-24} ${300+dir*span} ${yy-18} Q${300+dir*span*.7} ${yy+13} 300 ${yy+17} Z`,'#91ae6f','#d4d6a2',1.4);shape(ctx,`M300 ${yy+17} Q${300+dir*span*.5} ${yy-7} ${300+dir*span*.84} ${yy-15}`,null,'#587b50',1.3);}
    shape(ctx,`M300 ${y+10} Q281 ${y-12} 300 ${y-38} Q320 ${y-15} 300 ${y+10} Z`,'#c3cf86','#789760',1.4);
  }
  function sealExtraTogether(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,300,252,129,12,'#161d1688');}
    const q=settle(t,1.8),y=186-60*q;
    shape(ctx,`M246 ${y-11} Q300 ${y-23} 354 ${y-11} L351 ${y+2} Q364 ${y+31} 333 ${y+41} L325 ${y+55} H275 L267 ${y+41} Q236 ${y+31} 249 ${y+2}Z`,'#9aab8b','#d6c7a0',2);
    ellipse(ctx,300,y-10,54,11,'#526d59');shape(ctx,`M255 ${y+8} Q300 ${y+22} 345 ${y+8} M273 ${y+32} H327`,null,'#546e54',2.1);for(let i=0;i<7;i++){ellipse(ctx,267+i*11,y+11,3,3,'#d1c590');}
    for(const side of [-1,1]){ctx.save();ctx.translate(300,y+35);ctx.scale(side,1);shape(ctx,'M127 104 L70 38 Q53 17 31 12 L6 8 Q-4 6 -3 -3 Q-4 -12 10 -10 L46 -6 Q51 -17 62 -21 Q76 -23 79 -10 L70 6 L101 27 L160 84Z',skin,ink,2);shape(ctx,'M128 107 L83 51 103 27 166 83 Z','#d1c7af',ink,1.5);shape(ctx,'M6 3 L42 4 M13 -4 L37 -1',null,'#906e50',1.3);ctx.restore();}
  }
  function sealExtraLight(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M67 248 V85 L180 57 L180 248 Z M420 248 V85 L530 58 V248Z','#22322b');ellipse(ctx,306,251,147,8,'#101a13');}
    const flick=3*Math.sin(t*7)+2*Math.cos(t*11),a=.45+.5*settle(t,1.8);
    if(showContext){const grad=ctx.createRadialGradient(300,76,8,300,126,168);grad.addColorStop(0,'#f7c780c9');grad.addColorStop(1,'#f1bb7500');ctx.globalAlpha=a;ellipse(ctx,300,126,168,168,grad);ctx.globalAlpha=1;}
    shape(ctx,'M300 95 H342 V238 M323 239 H361',null,'#746345',8);shape(ctx,'M300 95 H342 V238 M323 239 H361',null,'#bf9a6b',4);
    shape(ctx,'M267 84 Q300 95 333 84 Q327 99 300 103 Q276 99 267 84Z','#ad9c71','#e2c08e',1.7);shape(ctx,`M300 82 Q281 66 301 ${43+flick} Q302 61 313 65 Q322 78 300 82 Z`,'#e7ae72','#f6d999',1.5);
    shape(ctx,`M300 80 Q293 73 300 ${61+flick/2} Q310 75 300 80Z`,'#ffeed0');
    ctx.save();ctx.translate(-2,14);kneelingFigure(ctx,t);ctx.restore();
  }
  function sealExtraNose(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,300,272,103,10,'#101a14aa');}
    shape(ctx,'M218 108 Q219 43 299 38 Q373 40 383 110 L379 177 Q369 233 335 248 L338 270 H262 L265 248 Q232 231 221 177 Z',skin,'#85654c',2);
    shape(ctx,'M216 111 Q198 58 231 39 Q299 11 365 40 Q396 57 387 112 Q360 74 335 72 Q298 84 269 74 Q232 88 216 111 Z',shadow,ink);
    ellipse(ctx,216,151,13,22,'#bb936f');ellipse(ctx,384,151,13,22,'#bb936f');
    shape(ctx,'M247 124 Q263 115 278 124 M322 124 Q338 115 353 124',null,'#77583e',3);ellipse(ctx,266,135,4,4,ink);ellipse(ctx,334,135,4,4,ink);
    const focus=settle(t,1.7);const g=ctx.createRadialGradient(300,165,3,300,165,44);g.addColorStop(0,'#eeb476cc');g.addColorStop(1,'#eeb47600');ellipse(ctx,300,165,44,44,g);
    shape(ctx,'M296 137 Q287 155 285 170 Q271 180 282 189 Q294 196 300 188 Q309 196 320 188 Q328 176 314 170 L307 137',null,'#815d44',2.8);
    shape(ctx,'M282 182 Q288 178 294 185 M308 185 Q314 178 320 182 M278 216 Q299 221 321 216',null,'#7f5843',2);
    const hx=394-73*focus,hy=220-35*focus;
    shape(ctx,`M${hx+83} 289 L${hx+50} ${hy+46} Q${hx+30} ${hy+34} ${hx+25} ${hy+17} L${hx+7} ${hy+6} Q${hx-11} ${hy+1} ${hx-7} ${hy-6} Q${hx-2} ${hy-10} ${hx+12} ${hy-4} L${hx+33} ${hy+1} Q${hx+39} ${hy-10} ${hx+48} ${hy-1} L${hx+60} ${hy+34} L${hx+126} 289Z`,'#ddb496',ink,1.5);shape(ctx,`M${hx+83} 289 L${hx+53} ${hy+44} L${hx+75} ${hy+31} L${hx+126} 289Z`,'#b6bfa9',ink);shape(ctx,`M${hx+31} ${hy+8} Q${hx+48} ${hy+10} ${hx+47} ${hy+22} M${hx+26} ${hy+16} l15 13`,null,'#98775c',1.2);
  }
  function sealExtraRed(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,305,245,196,11,'#181d13aa');const g=ctx.createRadialGradient(192,154,15,192,155,133);g.addColorStop(0,'#f38f5188');g.addColorStop(1,'#ea6e3000');ellipse(ctx,192,155,133,133,g);}
    shape(ctx,'M110 218 L260 199 L276 223 L126 244Z','#927254',ink,2);shape(ctx,'M106 205 L252 232 L263 219 L120 193Z','#927254',ink,2);
    let k=Math.sin(t*8)*8+Math.cos(t*13)*4;
    shape(ctx,`M194 224 Q121 217 129 161 Q132 141 143 118 Q145 158 164 152 Q154 118 192 ${64+k} Q189 112 217 131 Q224 118 234 103 Q244 156 256 171 Q270 213 194 224Z`,'#c6643e','#ffb77c',2);
    shape(ctx,`M196 220 Q151 212 165 176 Q182 161 190 ${127+k/2} Q203 168 220 170 Q241 210 196 220Z`,'#e79e62','#f9cb8d',1.4);shape(ctx,'M193 214 Q174 194 196 171 Q219 200 193 214Z','#ffe1ac');
    const s=Math.sin(t*2.1)*5;
    shape(ctx,`M356 95 Q410 89 464 95 L479 209 Q428 ${220+s} 407 213 Q380 221 346 209 Z`,'#bc524b','#f1aa8c',2);shape(ctx,`M371 105 Q367 151 364 205 M407 101 Q399 155 405 ${211+s} M445 101 Q449 153 459 206`,null,'#7e372f',2);shape(ctx,'M348 93 H472',null,'#d9c5a2',5);shape(ctx,'M364 86 V104 M448 86 V104',null,'#9d9f79',3);
  }

  function sealExtraRecord(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,298,250,132,9,'#111a14aa');}
    ctx.save();ctx.translate(-47,-5);kneelingFigure(ctx,t);ctx.restore();
    shape(ctx,'M278 188 L454 188 L467 203 L266 203Z','#a78b66',ink,2);shape(ctx,'M279 203 H295 V250 H279 Z M435 203 H451 V250 H435 Z','#947859',ink,1.7);
    shape(ctx,'M295 184 L425 184 L436 190 L293 190 Z','#d3be8c','#9d805b',1.2);for(let i=0;i<8;i++)shape(ctx,`M${305+15*i} 185 v5`,null,'#826c4c',1.1);
    const x=305+settle(t,2.7)*38,y=169;poseLimb(ctx,[256,155],[275,177],[x,y],14,'#d0be9f');ellipse(ctx,x,y,7,5,skin);
    shape(ctx,`M${x} ${y-11} L${x+9} 185`,null,'#473b2d',3);for(let i=0;i<7;i++)if(i<t*2.4)shape(ctx,`M${309+i*5} 188 l3 -2 2 2`,null,ink,1);
  }
  function sealExtraClear(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M45 225 Q212 205 340 221 T600 217 L600 300 H0 Z','#526740');}
    const q=settle(t,2.2);
    shape(ctx,'M384 242 Q389 198 387 151 L365 109 L377 104 L402 137 L420 74 L433 80 L417 145 L458 123 L461 138 L414 162 L409 242 Z','#9a7752','#d2b391',2);
    shape(ctx,`M402 158 Q454 154 ${472+24*q} ${140+81*q} L${483+24*q} ${148+82*q} Q453 170 413 172Z`,'#a0865c',ink,1.4);
    for(let i=0;i<5;i++){const x=432+i*12+q*15,y=142-i*9+q*82;shape(ctx,`M${x} ${y} q-8 -16 -26 -18 q-5 17 26 18 q23 10 28 -7 q-17 -11 -28 7Z`,'#a2b47b','#63784f',1);}
    frontFigure(ctx,236,169,.92,[.12,.94],'#b4c0a4');
    const hx=294,hy=129+q*36;poseLimb(ctx,[255,118],[279,135],[hx,hy],14,'#ccd0b0');ellipse(ctx,hx,hy,8,6,skin);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(-.55+q*.61);shape(ctx,'M0 0 H82 V5 H0Z','#966f4d',ink);shape(ctx,'M76 -7 L101 -10 L105 18 L88 16 L81 4Z','#b5b6a5','#59645e',1.4);ctx.restore();
  }
  function sealExtraFarm(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M45 209 Q299 170 555 209 L581 272 Q300 290 19 272 Z','#8f7251','#c6ad83',1.4);for(let i=0;i<6;i++)shape(ctx,`M${65+i*79} 262 Q${90+i*60} 231 ${128+i*65} 202`,null,'#c0a071',1.8);}
    const u=settle(t,2.2);for(let i=0;i<6;i++){const xx=322+i*32,yy=241-(i===1?32*u:0);shape(ctx,`M${xx} ${yy} q-9 -20 -23 -23 M${xx} ${yy} q10 -25 23 -27 M${xx} ${yy} v-28`,null,'#a9bf88',3);}
    const x=213,y=181;poseLimb(ctx,[x,y],[215,213],[193,246],24,'#ad9b76');poseLimb(ctx,[234,y],[257,207],[277,246],22,'#c4b69a');shape(ctx,'M182 244 H207 V252 H177Z M269 244 H287 V252 H267Z','#77644d',ink);
    shape(ctx,'M185 118 Q208 95 243 128 L244 176 Q219 195 198 180Z',bone,ink,2);profileHead(ctx,217,100,.83);
    const hx=280+16*u,hy=166-13*u;poseLimb(ctx,[219,130],[248,153],[hx,hy],17,'#bfae8d');poseLimb(ctx,[238,137],[275,164],[hx+25,hy+18],15,'#d0c4a7');
    shape(ctx,`M${hx-6} ${hy-14} L${hx+89} ${hy+88}`,null,'#a88b60',7);shape(ctx,`M${hx+81} ${hy+77} Q${hx+112} ${hy+60} ${hx+111} ${hy+92} Q${hx+94} ${hy+107} ${hx+69} ${hy+97} Z`,'#d1bf94','#6f6954',1.4);
    ellipse(ctx,hx,hy,7,5,skin);ellipse(ctx,hx+25,hy+18,8,5,skin);
  }
  function sealExtraBuy(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M64 71 Q300 58 536 71 L557 257 H43Z','#9b805f','#d3bd92',2);for(let j=0;j<10;j++)shape(ctx,`M64 ${79+j*17} H536`,null,'#7b674d77',1);}
    const q=settle(t,2.3),bx=402-162*q,by=124,cx=202+158*q,cy=205;
    // Two separate handoffs: shell currency below and woven pouch above.
    shape(ctx,`M${bx-24} ${by-14} Q${bx} ${by-25} ${bx+24} ${by-14} Q${bx+45} ${by+18} ${bx+22} ${by+38} H${bx-22} Q${bx-45} ${by+18} ${bx-24} ${by-14}Z`,'#c2ad86','#e7cc97',2);
    for(let i=0;i<6;i++)shape(ctx,`M${bx-30+i*10} ${by-8} l24 44 M${bx+30-i*10} ${by-8} l-24 44`,null,'#796649',1.3);
    shape(ctx,`M${bx-24} ${by-13} Q${bx} ${by-5} ${bx+24} ${by-13} M${bx-13} ${by-16} L${bx-4} ${by-23} L${bx+10} ${by-16}`,null,'#826f51',2);
    for(let i=0;i<4;i++){const x=cx+i*14;ellipse(ctx,x,cy,8,5,'#e9d4ab');shape(ctx,`M${x-2} ${cy-4} l3 8`,null,'#9d7952',1.5);}
    function reaching(side,hx,hy,color){
      ctx.save();ctx.translate(hx,hy);ctx.scale(side,1);
      shape(ctx,`M185 36 L65 15 Q42 21 27 13 L5 11 Q-5 10 -5 3 Q-7 -4 6 -5 L35 -5 Q37 -15 49 -13 Q65 -7 78 -5 L194 6 Z`,skin,ink,1.7);
      shape(ctx,'M78 -5 L194 6 L185 36 L77 19 Z',color,ink,1.7);
      shape(ctx,'M3 5 H25 M4 -1 H25 M32 1 L47 6',null,'#997458',1.2);ctx.restore();
    }
    const release=settle(Math.max(0,t-2.1),1.1);reaching(1,bx+23+85*release,by-2,'#aebea7');if(q>.5)reaching(-1,bx-21,by-2,'#cebea0');
    reaching(-1,cx-7-85*release,cy+3,'#cebea0');if(q>.35)reaching(1,cx+54,cy+3,'#aebea7');
  }
  function sealExtraFeast(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M88 229 Q301 208 512 229 L535 255 H65Z','#b2a17c','#cfb58b',1.6);}
    const q=settle(t,1.8);ctx.save();ctx.translate(-95,0);kneelingFigure(ctx,t);ctx.restore();ctx.save();ctx.translate(695,0);ctx.scale(-1,1);kneelingFigure(ctx,t);ctx.restore();
    shape(ctx,'M239 184 Q300 167 361 184 Q345 223 300 223 Q255 223 239 184Z','#8a9c7e','#d2c09b',2);ellipse(ctx,300,184,61,13,'#d0b77e');for(let i=0;i<31;i++)ellipse(ctx,248+i*17%107,180+i*9%12,3,1.5,'#f2d49d');shape(ctx,'M278 221 H322 L329 232 H271Z','#7f8d70','#c4bb90',1.6);
    for(const s of [-1,1]){const hx=300+s*(78-14*q),hy=170-13*q;poseLimb(ctx,[300+s*90,153],[300+s*70,167],[hx,hy],13,bone);ellipse(ctx,hx,hy,6,4,skin);shape(ctx,`M${hx} ${hy} L${300+s*29} ${185-12*q}`,null,'#9a7a51',4);ellipse(ctx,300+s*28,185-12*q,12,5,'#cbb17f');}
  }
  function sealExtraGuard(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M32 227 Q150 159 300 175 Q451 158 568 227 L568 258 H32Z','#768264');}
    shape(ctx,'M143 119 H457 V225 H143Z','#a79c7a','#daca9e',2);shape(ctx,'M137 112 H157 V99 H180 V112 H202 V99 H223 V112 H247 V99 H268 V112 H290 V99 H310 V112 H332 V99 H353 V112 H376 V99 H397 V112 H420 V99 H441 V112 H463 V130 H137Z','#b9a883',ink,1.3);
    for(let i=0;i<4;i++){const y=145+i*20;shape(ctx,`M143 ${y} H457`,null,'#7b7157',1);for(let j=0;j<8;j++){let x=154+j*39-(i%2)*10;shape(ctx,`M${x} ${y} v20`,null,'#7b7157',1);}}
    shape(ctx,'M261 224 V178 Q300 134 339 178 V224Z','#343d30',ink,2);shape(ctx,'M265 181 V223 H285 V166 M335 181 V223 H315 V166',null,'#5f523b',3);
    const p=settle(t,3.4),x=117+83*p,x2=485-82*p;
    const tt=t%2.12,internal=404-tt*38;ctx.save();ctx.translate(x+.57*internal,239-.57*246);ctx.scale(-.57,.57);person(ctx,tt,false);ctx.restore();ctx.save();ctx.translate(x2-.57*internal,239-.57*246);ctx.scale(.57,.57);person(ctx,tt,false);ctx.restore();
    if(showContext){ellipse(ctx,x,239,24,4,'#1f291b99');ellipse(ctx,x2,239,24,4,'#1f291b99');}
  }
  function sealExtraClerk(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M57 102 L545 102',null,'#9b8865',3);}
    frontFigure(ctx,193,177,.81,[.2,.75],'#a9baab');frontFigure(ctx,418,178,.8,[.75,.18],'#c9b790');
    shape(ctx,'M238 185 H383 L401 201 H220Z','#b49b73',ink,2);shape(ctx,'M228 201 H241 V250 H228Z M380 201 H393 V250 H380Z','#907650',ink);
    shape(ctx,'M251 179 Q282 171 313 179 L308 187 H255Z','#dac69d',ink);for(let i=0;i<5;i++)shape(ctx,`M${260+i*9} 179 v7`,null,'#8c7957',1);
    ellipse(ctx,349,179,24,7,'#cfbd91');shape(ctx,'M325 179 L329 194 H369 L373 179Z','#adb38f',ink);ellipse(ctx,349,179,22,5,'#e2c28e');for(let i=0;i<12;i++)ellipse(ctx,333+i*5%31,177+i*3%5,2,1,'#f2d69a');
    const u=settle(t,2);poseLimb(ctx,[216,130],[244,147],[260+24*u,165],13,'#acbca7');ellipse(ctx,260+24*u,165,7,5,skin);
    shape(ctx,`M${260+24*u} 165 l13 17`,null,'#665447',3);
    poseLimb(ctx,[397,139],[379,157],[370,170],13,'#c9b790');ellipse(ctx,368,171,8,5,skin);
  }

  // 2026-12-29: nine separately authored, source-linked variant lessons.
  function v29Ground(ctx,y=254){shape(ctx,`M45 ${y} Q156 ${y-4} 288 ${y} T555 ${y}`,null,'#a79f7d',1.8);}
  function v29Walker(ctx,x,y,t,color,scale=1,flag=false,racing=false){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    const phase=t*5,step=Math.sin(phase),lift=Math.cos(phase),hip=-73;
    const leg=(s,far)=>{let dx=s*24,fy=-Math.max(0,s*lift)*12;
      shape(ctx,`M${far?-5:9} ${hip} Q${dx*.5-5} -42 ${dx} ${fy-4}`,null,ink,13);
      shape(ctx,`M${far?-5:9} ${hip} Q${dx*.5-5} -42 ${dx} ${fy-4}`,null,far?'#9e9176':'#c3ad87',10);
      shape(ctx,`M${dx-2} ${fy-2} l15 0`,null,'#7a6751',7);};
    leg(-step,true);leg(step,false);
    const tilt=racing?.19:0;
    ctx.save();ctx.translate(0,hip);ctx.rotate(tilt);
    shape(ctx,'M-21 -62 Q-7 -69 16 -62 L23 -8 Q0 3 -22 -4 Z',color,ink,2);
    shape(ctx,'M-20 -18 Q0 -13 22 -20 L22 -12 Q0 -6 -20 -10 Z','#b28f63',ink,1);
    shape(ctx,'M-13 -60 L9 -36 M-12 -7 l-2 -17 M12 -7 l1 -12',null,'#ead8b4',1.7);
    profileHead(ctx,-2,-85,.78);
    if(racing)shape(ctx,'M-18 -101 Q-1 -111 15 -100 L17 -94 Q0 -100 -18 -95 Z','#d4a06e',ink,1);
    if(flag){
      shape(ctx,'M40 70 V-162',null,'#bd9a68',5);
      const w=9*Math.sin(t*3);shape(ctx,`M42 -159 Q75 ${-171+w} 111 -154 Q83 -143 43 -131 Z`,'#be8b60','#e9caa0',1.7);
      shape(ctx,`M45 -151 Q76 ${-158+w} 96 -151`,null,'#e8ba85',1.4);
      shape(ctx,'M19 -55 Q37 -45 34 -25 L40 -24 L39 -15 L24 -15 L8 -37 Z',color,ink,1.8);ellipse(ctx,39,-22,7,6,skin);
    }else{
      const a=17*step;shape(ctx,`M15 -57 Q27 -56 23 -36 L${36+a} -42 L${41+a} -34 Q21 -24 11 -30 L4 -49 Z`,color,ink,1.8);ellipse(ctx,39+a,-38,7,5,skin);
      shape(ctx,`M-15 -58 Q-28 -49 -27 -28 L${-43+a} -17`,null,'#a49373',10);ellipse(ctx,-43+a,-17,5,5,skin);
    }
    ctx.restore();ctx.restore();
  }
  function variantTravel(ctx,t,scenery=true){
    const q=settle(t,3.3);
    if(scenery){backdrop(ctx);shape(ctx,'M0 211 Q90 148 166 194 Q281 119 393 177 Q518 107 600 190 V300 H0 Z','#3e5545');shape(ctx,'M0 243 Q135 200 286 239 T600 231 V300 H0 Z','#53624a');shape(ctx,'M55 269 Q190 248 304 254 T553 266',null,'#b7ab7e',2);v29Ground(ctx,255);}
    v29Walker(ctx,142+q*72,239,t+.23,'#a2a991',.83);
    v29Walker(ctx,240+q*72,251,t+.66,'#d2c3a3',.96);
    v29Walker(ctx,342+q*72,253,t,'#b5a58a',1,true);
  }
  function variantRace(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);shape(ctx,'M68 180 H548 L590 278 H18 Z','#77795b','#ab9b78',2);shape(ctx,'M45 221 H564 M55 187 H546 M26 274 H588',null,'#d7c698',1.8);for(let k=0;k<5;k++)shape(ctx,`M${82+k*111} 184 l-16 34`,null,'#b8ad814e',1.2);}
    function runner(x,y,scale,time,color,band){
      ctx.save();ctx.translate(x,y-scale*251);ctx.scale(scale,scale);
      const pace=74,cycle=.8,phase=time/cycle*Math.PI*2,bodyX=pace*time,hipY=166-3*Math.sin(phase*2)**2;
      if(scenery)ellipse(ctx,bodyX,251,39,4,'#101b1655');
      sprintLeg(ctx,bodyX-7,hipY,bodyX,time,.5,'#a99270',true);
      sprintLeg(ctx,bodyX+1,hipY,bodyX,time,0,'#d5c4a4',false);
      ctx.save();ctx.translate(bodyX,hipY);ctx.rotate(.25);
      walkingArm(ctx,.75*Math.sin(phase),'#9d886b',-12);
      shape(ctx,'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z',color,ink,2);
      shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1);
      ctx.save();ctx.translate(7,-51);ctx.rotate(-.9*Math.sin(phase));
      shape(ctx,'M-8 -8 Q0 -14 9 -8 L12 23 L35 9 L41 17 L19 34 Q8 39 0 30 L-7 15 Z',color,ink,1.6);ellipse(ctx,39,14,7,6,skin);ctx.restore();
      profileHead(ctx,-3,-92,.82);shape(ctx,'M-18 -111 Q1 -118 16 -109 L17 -103 Q-1 -108 -18 -105 Z',band,ink,1);
      shape(ctx,`M-16 -107 Q-30 ${-116+4*Math.sin(phase)} -43 -110`,null,band,3);
      ctx.restore();ctx.restore();
    }
    runner(177,213,.79,t+.08,'#9aab91','#c7a775');
    runner(50,263,.96,t+.32,'#d9c5a0','#ba8a61');
  }
  function variantFirewood(ctx,t,scenery=true){
    const q=settle(Math.max(0,t-.8),1.5),impact=settle(Math.max(0,t-1.58),.55),drop=settle(Math.max(0,t-.15),1.55);
    if(scenery){backdrop(ctx,true);v29Ground(ctx,261);ellipse(ctx,309,263,180,7,'#101b1377');}
    // Stable chopping block and split log: exposed end grain remains on the block.
    shape(ctx,'M208 226 H393 L378 253 H219 Z','#69543d','#bc9a67',2);ellipse(ctx,300,226,92,22,'#b39a6d');ellipse(ctx,300,226,69,16,'#786347');
    for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(300,226,26+i*16,7+i*4,0,0,Math.PI*2);ctx.strokeStyle='#e7bd835f';ctx.stroke();}
    const gap=impact*20;
    shape(ctx,`M${258-gap} 149 L${298-gap} 147 L${293-gap} 227 Q${268-gap} 239 ${248-gap} 226 Z`,'#c8a578','#e6cf98',2);
    shape(ctx,`M${302+gap} 147 L${345+gap} 154 L${355+gap} 225 Q${330+gap} 239 ${307+gap} 227 Z`,'#a98256','#e0bb81',2);
    shape(ctx,`M${298-gap} 147 L${293-gap} 227 M${302+gap} 147 L${307+gap} 227`,null,'#f2d4a2',5);
    for(let i=0;i<4;i++){shape(ctx,`M${257-gap+i*9} 161 l-2 61 M${313+gap+i*8} 162 l4 58`,null,'#765d40',1.2);}
    // Carpenter's forearm and tool move as one unit, contact shown at the wood.
    const hx=397-72*drop,hy=50+58*drop,ax=300,ay=89+58*drop;
    shape(ctx,`M515 30 Q462 35 ${hx+18} ${hy-12} L${hx+17} ${hy+16} Q462 90 520 78 Z`,'#a7ae96',ink,2);
    shape(ctx,`M${hx+21} ${hy-10} L${hx-6} ${hy-11} Q${hx-18} ${hy} ${hx-6} ${hy+10} L${hx+23} ${hy+12} Z`,skin,ink,1.8);
    shape(ctx,`M${hx+13} ${hy-1} L${ax} ${ay-14}`,null,'#b59461',9);
    shape(ctx,`M${ax-19} ${ay-25} L${ax+14} ${ay-25} L${ax+20} ${ay-2} Q${ax} ${ay+11} ${ax-22} ${ay-4} Z`,'#9c9b82','#ded3b2',2);
    if(q>.5)for(let i=0;i<5;i++){let px=300+(i-2)*9+Math.sin(i)*impact*40,py=164-Math.sin(i+1)*impact*12;shape(ctx,`M${px} ${py} l5 -3 2 6 Z`,'#e3c38f');}
  }
  function variantScatter(ctx,t,scenery=true){
    const left=settle(t,1.12),right=settle(Math.max(0,t-1.5),1.15);if(scenery){backdrop(ctx,true);v29Ground(ctx,248);shape(ctx,'M80 253 Q300 211 505 256',null,'#9b896a',1.3);}
    // Two heaps of twigs diverge, raked by a hand holding a visible shaft.
    for(let i=0;i<14;i++){let left=i<7,k=i%7,x=(left?285:315)+(left?-120*settle(t,1.12):116*settle(Math.max(0,t-1.5),1.15))+Math.sin(k*2)*31,y=222+k%3*7;
      ctx.save();ctx.translate(x,y);ctx.rotate((left?-.5:.5)*(left?settle(t,1.12):settle(Math.max(0,t-1.5),1.15))+(k-3)*.12);
      shape(ctx,'M-30 7 Q-9 -8 28 -18 M-3 -2 l-7 -16 M12 -9 l3 -16 M-14 1 l-5 -12',null,'#af9469',4);
      for(let j=0;j<3;j++)ellipse(ctx,-16+j*15,-8-j*4,8,4,'#7c9672');ctx.restore();}
    const returning=settle(Math.max(0,t-1.12),.38),rx=300-114*left+114*returning+117*right,hx=rx+55,hy=86-31*Math.sin(Math.PI*returning),ry=213-23*Math.sin(Math.PI*returning);
    shape(ctx,`M591 12 Q535 20 ${hx+12} ${hy-14} L${hx+29} ${hy+9} Q548 64 602 47 Z`,'#c0c4a7',ink,2);
    shape(ctx,`M${hx+14} ${hy-9} L${hx-10} ${hy-6} Q${hx-21} ${hy+2} ${hx-7} ${hy+11} L${hx+16} ${hy+12} Z`,skin,ink,1.5);
    shape(ctx,`M${hx-5} ${hy+1} L${rx} ${ry-22}`,null,'#c7a472',8);
    shape(ctx,`M${rx-28} ${ry-22} H${rx+27}`,null,'#d8bb86',7);
    for(let j=0;j<6;j++)shape(ctx,`M${rx-26+j*10} ${ry-20} l3 19`,null,'#bd9e72',4);
  }
  function v29Grass(ctx,x,y,scale,t,c){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);const b=3*Math.sin(t*2+x*.02);
    shape(ctx,`M0 0 Q-13 -31 ${-20+b} -66 Q-2 -49 2 -7 Q6 -40 ${24+b} -58 Q11 -26 4 0 Z`,c,'#a5af7955',.8);
    shape(ctx,`M0 0 Q2 -37 ${5+b} -84 M1 -48 q-17 -17 -20 -18 M2 -40 q20 -18 21 -20`,null,'#a5ad78',1.5);ctx.restore();
  }
  function variantWildgrass(ctx,t,scenery=true){
    const q=settle(t,3.3),x=177+210*q,y=192;
    if(scenery){backdrop(ctx);shape(ctx,'M0 217 Q91 175 183 209 Q331 175 440 208 T600 190 V300 H0 Z','#415743');for(let i=0;i<15;i++)v29Grass(ctx,35+i*38,248,.78+(i%3)*.17,t,'#536d4d');}
    ctx.save();ctx.translate(x,y);const step=Math.sin(t*5);
    // Dog: neck, muzzle, upright ears, wagging tail, body and four articulated paws.
    for(let i=0;i<4;i++){const lx=-42+(i%2)*84+(i<2?5:-5),a=(i%2?step:-step)*(i<2?1:-1);shape(ctx,`M${lx} 9 q${a*11} 19 ${a*14} 38 l11 12`,null,i<2?'#9d7f5b':'#c4a574',8);}
    shape(ctx,'M-67 -9 Q-39 -32 26 -18 Q53 -25 69 -6 L56 24 Q21 32 -18 22 Q-50 32 -64 17 Z','#b79b6b','#e2cda2',2);
    shape(ctx,`M-63 -7 Q-94 ${-7+step*6} -97 ${-30+step*6} Q-100 -44 -86 -42`,null,'#c2a479',8);
    shape(ctx,'M37 -14 Q39 -45 52 -50 L64 -33 Q83 -35 91 -15 L111 -11 L113 -2 Q98 13 83 10 L67 2 L59 24 Z','#c7ad7d',ink,2);
    shape(ctx,'M62 -32 L76 -54 L79 -24 Z','#927554',ink,1.7);ellipse(ctx,84,-21,3,3,ink);ellipse(ctx,110,-8,4,4,ink);
    shape(ctx,'M90 2 Q102 6 110 1',null,'#785a42',1.8);ctx.restore();
    for(let i=0;i<9;i++){let px=40+i*63;if(Math.abs(px-x)>45||i%3===0)v29Grass(ctx,px,267,.75+(i%4)*.1,t,'#9cab77');}
  }
  function variantStonecook(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);v29Ground(ctx,266);ellipse(ctx,300,266,184,8,'#101b157a');}
    // Low hearth with wood, hot flat stones, vegetables and rising steam.
    shape(ctx,'M211 242 l99 -33 86 39 M216 251 l119 -29 M270 250 l120 -19',null,'#8d6944',13);
    for(let i=0;i<5;i++){let px=242+i*26,sy=12*Math.sin(t*4+i);shape(ctx,`M${px-17} 243 Q${px-30} ${216+sy} ${px-4} 195 Q${px-4} ${213+sy} ${px+11} 169 Q${px+28} 211 ${px+17} 243 Z`,'#bd784c','#e9a766',1.3);shape(ctx,`M${px-4} 241 Q${px-15} 226 ${px+3} 208 Q${px+17} 228 ${px+7} 243 Z`,'#f0c582');}
    shape(ctx,'M150 185 Q177 169 214 177 L221 248 Q184 263 145 247 Z','#777b63','#d2c1a5',2);
    shape(ctx,'M384 176 Q425 166 449 187 L456 249 Q420 261 383 248 Z','#777b63','#d2c1a5',2);
    shape(ctx,'M129 169 L462 169 L477 180 L461 196 L146 195 Z','#716a55','#dbc6a4',2.3);shape(ctx,'M129 169 Q305 145 462 169 Q301 191 129 169 Z','#c5b18a','#eddbb3',1.9);
    for(let k=0;k<6;k++){let x=204+k*36,y=160+Math.sin(k*2)*5;ellipse(ctx,x,y,22,10,k%2?'#9d9870':'#d3a36e');shape(ctx,`M${x-12} ${y} l24 -2 M${x-7} ${y-5} l11 9`,null,'#674b34',1.5);}
    for(let i=0;i<5;i++){let x=220+i*42,h=27+18*Math.sin(t*2.4+i);shape(ctx,`M${x} 145 Q${x+19} ${127-h} ${x-4} ${115-h} Q${x-17} ${97-h} ${x+9} ${81-h}`,null,'#e7e1c59f',2.7);}
  }
  function variantBrushox(ctx,t,scenery=true){
    const q=(Math.sin(t*2.3)+1)/2,brx=264+106*q,bry=109+4*Math.sin(t*2.3);
    if(scenery){backdrop(ctx,true);v29Ground(ctx,257);ellipse(ctx,295,258,175,8,'#101a1466');}
    // Broad ox in profile, legs on the ground; head, horns and cloven feet.
    for(let i=0;i<4;i++){let x=168+(i%2)*173+(i<2?21:0);shape(ctx,`M${x} 191 L${x+4} 240 L${x-4} 253 L${x+16} 253`,null,i<2?'#8c7859':'#b69a73',13);shape(ctx,`M${x+1} 253 h17`,null,'#4e4c38',7);}
    shape(ctx,'M141 145 Q182 97 294 113 Q356 115 390 146 L393 189 Q368 220 287 219 Q198 220 153 196 Z','#b39a73','#e4cba0',2.2);
    shape(ctx,'M157 139 Q201 121 240 126 M164 190 Q218 212 280 205 M322 129 Q348 132 367 145',null,'#d2b88c',2.3);
    shape(ctx,'M365 145 Q394 119 419 136 L448 160 L454 185 L430 199 L400 190 L389 166 Z','#b79b75',ink,2);
    shape(ctx,'M395 141 Q380 115 396 92 Q402 119 416 128 M422 137 Q443 115 445 100 Q455 128 437 147',null,'#ded0a4',8);shape(ctx,'M390 146 Q373 134 375 151 Q381 160 396 155 Z','#9d815c',ink,1.3);ellipse(ctx,438,156,3.5,3.5,ink);ellipse(ctx,442,184,9,5,'#735b4c');
    shape(ctx,`M150 155 Q105 ${157+q*13} 116 ${210+q*5}`,null,'#a28a65',6);
    // Hand grips a long brush, bristles in contact with the animal's back.
    const hx=brx-31,hy=bry-44;
    shape(ctx,`M68 20 Q145 20 ${hx-6} ${hy-9} L${hx+3} ${hy+14} Q153 80 61 59 Z`,'#9caa92',ink,2);
    shape(ctx,`M${hx-14} ${hy-10} Q${hx+2} ${hy-14} ${hx+15} ${hy-1} L${hx+17} ${hy+12} L${hx-12} ${hy+12} Z`,skin,ink,1.5);
    shape(ctx,`M${hx+3} ${hy-1} L${brx} ${bry-9}`,null,'#c4a477',7);
    shape(ctx,`M${brx-18} ${bry-10} H${brx+20} L${brx+24} ${bry+13} H${brx-20} Z`,'#d2c08e','#897448',1.8);
    for(let i=0;i<9;i++)shape(ctx,`M${brx-17+i*4.6} ${bry+1} l3 11`,null,'#9b8054',1.4);
    for(let i=0;i<7;i++){let x=brx-16+i*7,y=bry+15+(t*17+i*5)%22;ellipse(ctx,x,y,2,4,'#a4ced0a0');}
  }
  function variantLord(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);v29Ground(ctx,264);ellipse(ctx,303,265,179,8,'#101b1477');}
    // A ceremonial target hung from a timber frame. Fluttering fabric is the object.
    shape(ctx,'M119 39 H484 M142 40 V261 M457 40 V261 M130 257 H159 M444 257 H472',null,'#b1976b',13);
    shape(ctx,'M130 53 H472 M151 55 L160 245 M449 55 L441 245',null,'#e2c596',2);
    const a=9*Math.sin(t*2.1),b=13*Math.sin(t*2.1+1);
    shape(ctx,`M183 64 Q300 ${75+a} 419 64 L419 222 Q300 ${236+b} 183 222 Z`,'#c3b18b','#ead4a4',2.2);
    for(let i=0;i<7;i++){const x=188+i*37;shape(ctx,`M${x} 67 l0 151`,null,'#d8c49b77',1);shape(ctx,`M${x} 67 l0 -13`,null,'#c09e6b',3);}
    ctx.save();ctx.translate(0,b*.28);shape(ctx,'M269 113 L333 113 L338 178 L266 178 Z','#a48162','#e0c39a',2);shape(ctx,'M274 119 L328 119 L330 172 L272 172 Z',null,'#7a5b42',1.5);ctx.restore();
    // A short shaft already embedded in the fabric identifies this as a target.
    const end=146+b*.28;
    shape(ctx,`M306 ${end} L363 ${end+24}`,null,'#866642',3.5);
    shape(ctx,`M353 ${end+20} l12 -3 10 8 -13 4 Z`,'#d9c59b','#806142',1.1);
    shape(ctx,`M184 221 Q300 ${233+b} 418 221`,null,'#a28962',4);
    if(scenery){shape(ctx,'M112 43 L146 85 M485 43 L454 85',null,'#c9ad80',5);}
  }
  function variantClimb(ctx,t,scenery=true){
    const q=settle(t,2.8),x=369-16*q,y=208-73*q;
    if(scenery){backdrop(ctx,true);v29Ground(ctx,267);ellipse(ctx,296,265,170,8,'#101a1466');}
    shape(ctx,'M271 261 Q285 207 272 158 L234 91 L246 70 L301 130 Q308 114 331 73 L362 42 L375 56 L343 117 Q329 154 332 188 L354 259 L327 271 L292 260 L246 273 Z','#9d8057','#d5b383',2.3);
    shape(ctx,'M290 252 Q303 191 293 150 L246 87 M320 250 Q317 168 321 138 L356 70',null,'#705a3e',3);
    shape(ctx,'M284 191 L221 164 L218 150 L287 166 M332 166 L404 126 L413 139 L335 189', '#a58a5f','#d4b68a',2);
    // Smaller lower branch is a real foothold for the initial step.
    shape(ctx,'M336 228 L388 213 L397 223 L339 243 Z','#a88d64','#d4b68a',2);
    for(let i=0;i<6;i++)ellipse(ctx,233+i*22,65+Math.sin(i*1.3)*19,48,26,'#809975');
    for(let i=0;i<4;i++)ellipse(ctx,367+i*23,55+Math.sin(i)*18,44,27,'#6c906b');
    const lift=settle(Math.max(0,t-.4),1.55),step=settle(Math.max(0,t-1.4),1.35);
    // The near foot rests on the lower branch before stepping to the upper
    // branch; the other foot braces against the trunk. Both hands reach wood.
    const fx=382-9*step,fy=216-68*step, bx=341-10*lift,by=255-78*lift;
    shape(ctx,`M${x-11} ${y+12} Q${x-35} ${y+32} ${bx+10} ${by-8} L${bx} ${by}`,null,ink,15);
    shape(ctx,`M${x-11} ${y+12} Q${x-35} ${y+32} ${bx+10} ${by-8} L${bx} ${by}`,null,'#9e855e',12);
    shape(ctx,`M${x+14} ${y+11} Q${x+36} ${y+18} ${fx+8} ${fy-7} L${fx} ${fy}`,null,ink,15);
    shape(ctx,`M${x+14} ${y+11} Q${x+36} ${y+18} ${fx+8} ${fy-7} L${fx} ${fy}`,null,'#c9af86',12);
    shape(ctx,`M${bx-11} ${by} h17 M${fx-14} ${fy} h20`,null,'#554b38',7);
    shape(ctx,`M${x-20} ${y-40} Q${x} ${y-45} ${x+19} ${y-34} L${x+21} ${y+13} Q${x} ${y+23} ${x-20} ${y+13} Z`,'#c5c1a3',ink,2);
    shape(ctx,`M${x-18} ${y+5} L${x+19} ${y+6}`,null,'#b08c62',5);
    ctx.save();ctx.translate(x,y-61);ctx.scale(-1,1);profileHead(ctx,0,0,.77);ctx.restore();
    const hx=327+4*q,hy=157-49*q,ex=334+20*q,ey=135-58*q;
    shape(ctx,`M${x-13} ${y-28} Q${x-40} ${y-14} ${hx+10} ${hy+8} L${hx} ${hy}`,null,'#d0bb96',11);
    ellipse(ctx,hx,hy,7,6,skin);
    shape(ctx,`M${x+11} ${y-28} Q${x-4} ${y-49} ${ex+12} ${ey+6} L${ex} ${ey}`,null,'#bdab88',10);ellipse(ctx,ex,ey,7,6,skin);
  }

  function variantWestnest(ctx,t,scenery=true){
    const q=Math.min(1,t/2.9),x=475-161*q,y=70+97*q;
    if(scenery){
      backdrop(ctx);ellipse(ctx,107,114+38*q,48,48,'#c99869');
      shape(ctx,'M0 213 Q79 158 157 207 Q213 169 285 211 Q396 164 454 208 Q529 166 600 215 V300 H0 Z','#4b5a43');
      shape(ctx,'M0 252 Q95 212 186 245 Q251 226 348 249 T600 246 V300 H0 Z','#354b3b');
    }
    // The fork of the tree supports the complete woven nest.
    shape(ctx,'M194 280 Q211 174 182 110 L147 47 L164 43 L212 108 Q234 164 238 190 L301 159 L319 173 L246 218 L239 280 Z','#927755','#c5a77d',2.3);
    shape(ctx,'M211 278 Q226 206 214 157 L161 58 M229 203 L301 166',null,'#69563f',2.4);
    shape(ctx,'M202 138 Q246 101 282 64 L297 78 L243 143 L222 173','#987b58','#c7aa80',2.1);
    for(let k=0;k<7;k++)ellipse(ctx,139+k*23,45+Math.sin(k*1.28)*24,32,18,'#748c68');
    ellipse(ctx,305,184,74,17,'#8e734d');shape(ctx,'M235 180 Q250 224 307 228 Q361 220 378 180 Q308 211 235 180 Z','#b79a6a','#e0bc86',2);
    ellipse(ctx,305,181,71,17,'#70593d');ellipse(ctx,305,184,58,12,'#3b4835');
    // Curving strands woven and interlaced through the rounded walls.
    for(let k=0;k<7;k++){let a=244+k*17;shape(ctx,`M${a} 187 Q${a-3} 206 ${290+(a-305)*.6} 225 M${a} 194 Q${a+30} 205 ${326+(a-305)*.65} 219`,null,k%2?'#e2c49a':'#a78052',2);}
    shape(ctx,'M240 181 Q304 168 371 181 M247 190 Q304 209 363 190',null,'#d0ae77',3);
    ctx.save();ctx.translate(x,y);ctx.scale(-1,1);
    const flap=q<.86?Math.sin(t*9)*20*(1-q):0, folded=settle(Math.max(0,q-.66),.34);
    shape(ctx,'M-20 4 L-55 -4 L-47 12 L-28 18 Z','#897858','#d6c29b',1.5);
    ellipse(ctx,0,0,34,18,'#bfa782');ellipse(ctx,19,-13,13,13,'#bda37b');
    shape(ctx,'M30 -13 L46 -8 L30 -4 Z','#d6ad69',ink,1.1);ellipse(ctx,23,-15,2.5,2.5,ink);
    shape(ctx,`M-16 -4 Q-32 ${-32-flap+folded*28} -12 ${-58-flap+folded*53} Q12 ${-36-flap+folded*36} 11 -5 Q-2 8 -16 -4 Z`,'#dbc29b','#776749',1.6);
    for(let k=0;k<5;k++)shape(ctx,`M${-21+k*6} ${-21-flap*.45+folded*19} l${k*2} ${-17-flap*.3+folded*17}`,null,'#947c58',1.5);
    if(q>.8)shape(ctx,'M8 13 l6 8 7 -4 m-8 4 l-13 2',null,'#caa366',2.7);
    ctx.restore();
  }
  function v29SideHouse(ctx,x,y,s,color){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    shape(ctx,'M-70 -98 H70 V0 H-70 Z',color,'#d5b78d',2);
    shape(ctx,'M-89 -92 L-64 -135 Q0 -147 62 -135 L91 -92 Q0 -88 -89 -92 Z','#8a694b','#cfaa76',2.6);
    shape(ctx,'M-79 -103 H78 M-71 -114 H70 M-59 -125 H59',null,'#d2aa75',2);
    shape(ctx,'M-60 -89 V-2 M61 -89 V-2 M-71 0 H71',null,'#b09366',7);
    shape(ctx,'M-28 0 V-75 H29 V0 Z','#28392f','#ba9b70',2.4);
    shape(ctx,'M-58 -67 H-35 V-42 H-58 Z M36 -67 H59 V-42 H36 Z','#7f987c','#d1b991',1.7);
    shape(ctx,'M-58 -54 H-35 M-46 -67 V-42 M36 -54 H59 M47 -67 V-42',null,'#b39e77',1.2);
    ctx.restore();
  }
  function variantBeside(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ellipse(ctx,301,269,235,10,'#111c1777');shape(ctx,'M65 267 Q213 244 301 266 T547 267',null,'#cbb78d',2);}
    // A large main building, and a smaller adjoining dwelling, with separate roofs.
    v29SideHouse(ctx,210,244,1.21,'#9d8561');
    v29SideHouse(ctx,405,244,.86,'#b29d79');
    shape(ctx,'M297 244 Q315 220 339 244',null,'#c7a778',2.2);
    const q=settle(t,3.1),approach=settle(Math.max(0,t-.18),.85);ctx.save();ctx.translate(405-83*q,231+16*approach);ctx.scale(-(.55+.08*approach),.55+.08*approach);
    v29Walker(ctx,0,0,t+.4,'#9da991',1);
    ctx.restore();
  }
  function variantPairbags(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ellipse(ctx,300,245,190,10,'#101b1677');shape(ctx,'M90 255 H508',null,'#b9a680',2);}
    const q=settle(t,2.8),cy=196-46*(1-q),cx=348+42*(1-q);
    function sack(x,y,color){
      ctx.save();ctx.translate(x,y);
      shape(ctx,'M-23 -70 L-36 -90 Q0 -105 36 -90 L20 -69 Q37 -55 50 -24 Q67 12 44 40 Q0 55 -44 40 Q-66 12 -50 -24 Q-39 -52 -23 -70 Z',color,'#e3c79a',2.2);
      shape(ctx,'M-33 -89 Q0 -79 33 -89 M-23 -70 Q0 -65 20 -69 M-38 -41 Q-22 -26 -24 12 M38 -41 Q22 -22 23 17',null,'#84694b',2.3);
      for(let k=0;k<6;k++)shape(ctx,`M${-30+k*12} -64 Q${-39+k*14} -24 ${-34+k*13} 30`,null,'#d0b58b75',1.4);
      shape(ctx,'M-22 -71 Q0 -79 21 -70 M-21 -65 Q0 -74 21 -65 M4 -69 Q20 -95 29 -72 Q22 -57 4 -69 L31 -52 M4 -69 L10 -48',null,'#725a3d',4);
      shape(ctx,'M-43 41 Q0 51 43 41',null,'#a18358',3);
      ctx.restore();
    }
    sack(211,196,'#b49b70');sack(cx,cy,'#c5ac83');
    const release=settle(Math.max(0,t-2.0),1.1),hx=cx+4+110*release,hy=cy-75-78*release;
    if(release<.995){shape(ctx,`M545 20 Q480 29 ${hx+9} ${hy-8} L${hx+22} ${hy+11} Q480 71 557 63 Z`,'#a7b299',ink,2);
    shape(ctx,`M${hx+22} ${hy-8} Q${hx+4} ${hy-17} ${hx-9} ${hy-4} L${hx-14} ${hy+6} Q${hx-12} ${hy+13} ${hx-3} ${hy+8} L${hx+4} ${hy+2} Q${hx+4} ${hy+13} ${hx+14} ${hy+11} Z`,skin,ink,1.5);}
  }
  function variantMigrate(ctx,t,scenery=true){
    const q=settle(t,3.5);
    if(scenery){backdrop(ctx);shape(ctx,'M0 155 Q110 108 195 157 Q282 104 384 154 Q510 84 600 148 V300 H0 Z','#475c48');
    shape(ctx,'M0 220 Q145 190 256 228 Q380 188 600 215 V300 H0 Z','#657154');
    shape(ctx,'M0 255 Q137 224 243 253 T600 238 L600 276 Q413 257 247 280 T0 285 Z','#b69e78','#c8b28b',1.5);
    v29SideHouse(ctx,79,214,.58,'#a28d69');v29SideHouse(ctx,522,191,.48,'#b8a27c');v29SideHouse(ctx,566,190,.39,'#9d926e');}
    function traveler(x,y,scale,time,col){
      ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
      // Bundle tied to a frame, with the shoulder strap anchored in the waist sash.
      shape(ctx,'M-50 -125 Q-59 -109 -53 -75 L-33 -64 L-9 -86 L-13 -126 Q-35 -139 -50 -125 Z','#b6a078','#d3bc95',1.8);
      shape(ctx,'M-50 -124 Q-29 -112 -15 -126 M-45 -131 L-32 -64 M-59 -90 L-13 -87',null,'#84694d',2.3);
      v29Walker(ctx,0,0,time,col,1);
      shape(ctx,'M-13 -127 L18 -88 M-17 -114 L-1 -77',null,'#d8c09a',4);
      ctx.restore();
    }
    traveler(137+154*q,249,.78,t+.4,'#a4ae8c');
    traveler(244+154*q,263,.92,t,'#c6b28a');
  }

  function variantDiscontinue(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ellipse(ctx,295,272,214,10,'#101b1666');shape(ctx,'M78 272 H529',null,'#bba780',2);}
    // Both people begin at the same level; one now descends successive steps.
    shape(ctx,'M105 190 H330 V210 H380 V230 H430 V250 H498 V270 H105 Z','#a98c63','#e1c39a',2);
    shape(ctx,'M105 205 H330 M105 221 H380 M105 238 H430 M105 255 H498 M105 265 H498',null,'#826c4f',1.6);
    // Open stairs are drawn on the side of the plinth: one person moves down.
    ctx.save();ctx.translate(185,190);v29Walker(ctx,0,0,0,'#a6b198',.78);ctx.restore();
    const q=Math.min(1,t/2.9),x=274+181*q,foot=x<330?190:x<380?210:x<430?230:250,phase=t*4;
    ctx.save();ctx.translate(x,foot);ctx.scale(.78,.78);
    v29Walker(ctx,0,0,phase*.24,'#ceb58b',1);
    ctx.restore();
  }
  function variantYuPipes(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ellipse(ctx,249,267,137,8,'#101b1666');shape(ctx,'M76 267 H527',null,'#bda77d',1.5);}
    // A player's lips meet the curved mouthpiece, both arms actually support the multi-pipe instrument.
    const q=settle(t,2.1),lift=12*q;
    shape(ctx,'M137 245 Q166 181 210 167 L261 165 L274 251 Q205 265 130 258 Z','#9ca78d','#dfc8a2',2);
    shape(ctx,'M149 245 Q175 208 207 197 M165 259 L182 221 M239 260 L230 199',null,'#dcccaa',2.5);
    shape(ctx,'M181 109 Q187 77 211 68 Q258 50 283 81 L279 112 L298 125 L291 135 L277 136 L274 157 Q246 178 225 155 L200 166 Q183 149 181 109 Z',skin,'#e0c29a',2);
    shape(ctx,'M181 111 Q159 83 180 59 Q208 32 253 48 Q286 60 287 79 L264 88 Q241 96 232 125 Q201 146 184 130 Z','#4a5240','#b2a17c',2);
    ellipse(ctx,267,111,3,3,ink);shape(ctx,'M285 134 h8',null,'#976e51',2);
    for(let k=0;k<6;k++)shape(ctx,`M${184+k*12} ${65+Math.sin(k)*8} Q${193+k*13} 85 ${207+k*5} 114`,null,'#7b8060',1.5);
    ctx.save();ctx.translate(0,-lift);
    // Reed pipes of differing lengths stand in the curved wind-chest.
    for(let k=0;k<7;k++){const x=352+k*13,y=67+(6-k)*12;
      shape(ctx,`M${x} 206 L${x} ${y} L${x+11} ${y} V206 Z`,'#c8b280','#6f6649',1.7);
      ellipse(ctx,x+5.5,y,5.4,2.5,'#584d34');shape(ctx,`M${x+1} ${y+35} h9 M${x+1} ${y+73} h9`,null,'#8f7955',1.6);}
    shape(ctx,'M342 174 Q362 171 397 178 L448 178 Q465 195 442 217 Q391 246 345 214 Q331 201 342 174 Z','#b39767','#e1c28d',2);
    shape(ctx,'M343 190 C323 175 317 160 309 151 L291 151 L291 144 L318 144 Q334 151 353 181 Z','#a58b5c','#e0c193',2);
    shape(ctx,'M355 215 Q400 231 440 211 M359 188 Q399 198 441 190',null,'#806d4a',2);
    ctx.restore();
    // Hands meet the wind-chest and the side of the reed bundle.
    shape(ctx,`M227 185 Q259 172 315 ${211-lift} L353 ${207-lift} L358 ${220-lift} Q298 ${232-lift} 248 209 Z`,'#b4b99c',ink,2);
    ellipse(ctx,356,213-lift,12,7,skin);
    shape(ctx,`M255 174 Q287 164 335 ${167-lift} L371 ${155-lift} L376 ${166-lift} Q326 ${187-lift} 281 191 Z`,'#9eaa8e',ink,2);
    ellipse(ctx,372,160-lift,11,7,skin);
  }
  function variantCovenant(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ellipse(ctx,302,266,205,9,'#0e191477');
    shape(ctx,'M76 33 H524 M105 33 V253 M495 33 V253 M85 256 H125 M475 256 H515',null,'#988262',8);
    shape(ctx,'M65 267 Q270 259 535 267',null,'#bba981',1.5);}
    // Low ancestral ritual table and bronze vessel stand between the two envoys.
    shape(ctx,'M236 183 H365 L383 198 H220 Z','#c4a575','#e2c496',2);
    shape(ctx,'M223 198 H380 V213 H223 Z M232 213 H247 L242 260 H227 Z M356 213 H370 L375 260 H360 Z','#8d714f','#d1b287',1.7);
    ctx.save();ctx.translate(0,6);shape(ctx,'M270 137 Q281 167 296 171 H315 Q331 167 341 137 Z','#7d9883','#dbc296',2);
    ellipse(ctx,305,137,36,11,'#c9b589');ellipse(ctx,305,137,28,7,'#354d40');
    shape(ctx,'M296 169 L295 177 H316 L315 169 M282 155 Q304 161 329 155',null,'#d8bc8d',2.5);ctx.restore();
    const q=settle(t,2.7),tilt=q*.23;
    function envoy(x,flip,col,hasSlips){
      ctx.save();ctx.translate(x,248);ctx.scale(flip,1);
      shape(ctx,'M-22 -67 Q-30 -27 -38 -5 L-15 6 L29 6 Q45 -6 21 -57 Z','#b8a382',ink,2);
      shape(ctx,'M-35 4 H-5 M12 4 H34',null,'#695944',9);
      ctx.save();ctx.translate(0,-65);ctx.rotate(tilt);
      shape(ctx,'M-26 -80 Q-1 -89 19 -80 L38 -5 Q3 8 -33 -4 Z',col,'#ddc8a5',2.1);
      shape(ctx,'M-24 -77 L7 -37 L19 -79 M-28 -15 Q6 -7 31 -15',null,'#d6be96',2.5);
      profileHead(ctx,0,-105,.9);
      shape(ctx,'M-22 -130 Q0 -140 21 -127 L17 -119 Q0 -128 -23 -121 Z','#9b7952','#d8bb8f',1.7);
      const hx=45+8*q,hy=-48-20*q;
      shape(ctx,`M-11 -74 Q15 -77 24 -54 L${hx} ${hy} L${hx-1} ${hy+15} Q6 ${hy+21} -17 -54 Z`,col,ink,2);
      ellipse(ctx,hx,hy+7,10,7,skin);
      shape(ctx,`M12 -68 Q31 -67 ${hx+9} ${hy-3}`,null,'#bdac90',10);ellipse(ctx,hx+9,hy-3,7,6,skin);
      if(hasSlips){ctx.save();ctx.translate(hx+7,hy-8);ctx.rotate(.05);shape(ctx,'M-11 -9 H30 V15 H-11 Z','#cbb181','#725c3d',1.6);
      for(let k=0;k<6;k++)shape(ctx,`M${-7+k*6} -7 v20`,null,'#806b48',1.1);
      shape(ctx,'M-10 -2 H30 M-10 7 H30',null,'#816a47',1.6);ctx.restore();}
      ctx.restore();ctx.restore();
    }
    envoy(164+23*q,1,'#c9bb9a',true);envoy(444-23*q,-1,'#9ba990',false);
  }

  function canonicalHiddenVessels(ctx,t,scenery=true){
    const q=settle(t,3.1),angle=-1.12+0.82*q;
    if(scenery){backdrop(ctx);ellipse(ctx,300,263,182,9,'#101b165f');shape(ctx,'M76 265 H531',null,'#c3ae85',1.5);}
    // A three-dimensional wooden chest, with three separately visible pottery cups.
    shape(ctx,'M151 135 L203 104 H443 L457 135 L408 158 H146 Z','#aa9166','#d1b58a',2);
    shape(ctx,'M153 137 L205 113 H439 L406 149 H158 Z','#3a4a39','#725f46',1.5);
    function vessel(x,y,w,col){
      shape(ctx,`M${x-w} ${y} Q${x-w*.65} ${y+42} ${x} ${y+45} Q${x+w*.65} ${y+42} ${x+w} ${y} Z`,col,'#d8c19c',1.6);
      ellipse(ctx,x,y,w,8,'#d0b591');ellipse(ctx,x,y,w-5,5,'#655542');
      shape(ctx,`M${x-w*.8} ${y+12} Q${x} ${y+22} ${x+w*.8} ${y+12}`,null,'#8b6e53',1.2);
    }
    vessel(313,119,31,'#aa8b63');vessel(226,147,37,'#bfa37d');vessel(359,147,39,'#bda17a');
    shape(ctx,'M148 157 H405 V248 H148 Z M405 157 L455 135 V225 L405 248 Z','#a7855b','#d4b78a',2.4);
    shape(ctx,'M156 178 H398 M155 211 H399 M155 241 H399 M414 169 L447 149 M414 220 L447 200',null,'#725c40',1.6);
    shape(ctx,'M265 156 H292 V178 H265 Z','#d2b27c','#735b3e',1.8);ellipse(ctx,278,172,4,4,'#67543b');
    // Hinge rotation: lid moves toward opening and hides the pots in final frame.
    ctx.save();ctx.translate(201,104);
    const reach=65*Math.cos(angle),height=140*Math.sin(angle);
    shape(ctx,`M0 0 H243 L${207-reach*.2} ${51+height} H${-51-reach*.2} Z`,'#b99c72','#e4c89d',2.4);
    shape(ctx,`M8 8 H230 L${199-reach*.2} ${43+height} H${-37-reach*.2} Z`,null,'#7b6548',1.8);
    for(let k=1;k<7;k++)shape(ctx,`M${k*32} 6 L${k*32-38-reach*.2} ${44+height}`,null,'#8a6e4d',1.5);
    ctx.restore();
    const hx=380-12*q,hy=154+140*Math.sin(angle);
    if(q<.99){shape(ctx,`M579 20 Q477 19 ${hx+20} ${hy-6} L${hx+26} ${hy+15} Q473 78 580 61 Z`,'#b2ba9d',ink,2);ellipse(ctx,hx+22,hy+4,17,9,skin);}
  }
  function canonicalResoundingValley(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);shape(ctx,'M0 154 L66 100 L129 148 L205 86 L271 138 L362 62 L449 138 L535 94 L600 155 V300 H0 Z','#435943','#738067',1.7);
    shape(ctx,'M0 226 L69 180 L148 215 L239 162 L339 212 L453 163 L600 211 V300 H0 Z','#53684f');
    shape(ctx,'M0 252 Q120 210 219 245 Q321 212 600 239 V300 H0 Z','#334c3c');}
    // Caller in profile, hand cups around open mouth; broadening echo arcs follow gorge.
    shape(ctx,'M90 258 Q106 210 147 195 L193 193 Q235 210 245 258 Z','#aab49a','#d8c8a9',2);
    shape(ctx,'M145 187 L143 208 Q169 224 186 209 L191 176','#c39a71',ink,2);
    shape(ctx,'M130 128 Q122 86 160 67 Q201 49 227 78 L226 115 L245 131 L233 142 L230 151 L241 160 L231 166 L226 181 Q206 194 188 177 L170 191 Q145 173 130 128 Z',skin,'#d9bf9d',2.2);
    shape(ctx,'M130 138 Q111 109 127 79 Q154 44 194 53 Q231 56 231 82 L218 93 Q190 84 177 127 Q150 151 132 142 Z','#48533e','#ad9e7b',2);
    ellipse(ctx,220,116,3,3,ink);
    shape(ctx,'M231 150 Q247 157 230 164 Z','#4f3d31');
    shape(ctx,'M160 221 Q192 204 222 169 L249 157 L253 169 Q235 191 208 218 L177 240 Z','#c2c6ab',ink,2);
    shape(ctx,'M246 162 Q250 147 260 142 Q272 141 270 152 L261 164 Q266 168 258 176 L249 180 Z',skin,ink,1.6);
    for (let k=0;k<4;k++){
      const a=((t*.55+k*.25)%1),r=22+a*193,x=255+r*.35,y=154;
      ctx.save();ctx.globalAlpha=.7*(1-a);shape(ctx,`M${x} ${y-r*.55} Q${x+r*.65} ${y} ${x} ${y+r*.55}`,null,'#e0c79b',2.2+a*1.8);ctx.restore();
    }
  }
  function canonicalFineRain(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);shape(ctx,'M0 156 Q95 112 184 155 Q270 112 355 158 Q465 116 600 150 V300 H0 Z','#405749');
    shape(ctx,'M0 202 Q140 176 300 204 T600 198 V300 H0 Z','#567a6d');
    for(let i=0;i<12;i++){const x=(i*113+33)%560,y=209+i%5*16;shape(ctx,`M${x} ${y} q18 -3 42 0`,null,'#a9c3ad70',1.3);}}
    // Foreground lotus leaves reveal scale: very small drops, not a thunderstorm.
    shape(ctx,'M161 277 Q169 215 193 147 M343 287 Q340 216 351 167 M457 285 Q469 242 478 212',null,'#75976b',6);
    function leaf(x,y,k){ctx.save();ctx.translate(x,y);ctx.scale(k,k);
      shape(ctx,'M-86 1 Q-62 -48 0 -25 Q67 -49 91 -1 Q64 36 15 38 L0 4 L-17 38 Q-67 31 -86 1 Z','#8ba777','#c3ca96',1.7);
      for(let j=0;j<7;j++)shape(ctx,`M0 4 L${-65+j*21} ${Math.abs(j-3)*-6-13}`,null,'#b8c698',1.2);
      for(let j=0;j<6;j++){const a=(t*.45+j*.13)%1,xx=-56+j*20,yy=-10+8*Math.sin(j);
      ellipse(ctx,xx,yy,2.5+a,1.8+a*.4,'#c8ded0');}
      ctx.restore();
    }
    leaf(193,149,1.11);leaf(351,168,.83);leaf(478,211,.61);
    for(let j=0;j<34;j++){const x=22+(j*137)%555,y=8+((j*57+t*42)%211);shape(ctx,`M${x} ${y} l-2 6`,null,'#c3d4c45c',1);}
    for(let j=0;j<8;j++){const f=(j*.23+t*.65)%1,x=45+(j*91)%510,y=235+j%3*17;ctx.beginPath();ctx.ellipse(x,y,2+f*10,1+f*3,0,0,Math.PI*2);ctx.strokeStyle=`rgba(204,226,209,${(1-f)*.72})`;ctx.lineWidth=1.1;ctx.stroke();}
  }

  function variantLongHair(ctx,t,scenery=true) {
    const p=settle(t,2.5),x=246+69*p,bob=1.1*Math.sin(t*5.8),lift=Math.cos(t*4.1)*2;
    if(scenery){backdrop(ctx,true);ellipse(ctx,x+17,259,90,7,'#121f1877');shape(ctx,'M56 254 Q260 239 530 255 M70 277 Q270 260 550 274',null,'#897c5a',1.5);}
    ctx.save();ctx.translate(x,173+bob);
    // Rear locks contrast against collar and shoulder; the split tips remain visible.
    shape(ctx,`M-7 -105 Q-43 -111 -46 -71 Q-46 -34 -63 ${-2+lift} Q-47 -14 -37 -29 Q-39 -9 -50 9 Q-22 -5 -17 -35 Q-7 -11 -14 8 Q5 -9 4 -39 L13 -96 Z`,'#b6b7aa',ink,1.7);
    walkingLeg(ctx,.16*Math.sin(t*5),.04,'#a99478');ctx.save();ctx.translate(-17,0);walkingLeg(ctx,-.15*Math.sin(t*5),.05,'#c4b599');ctx.restore();
    shape(ctx,'M-23 -67 Q-9 -89 11 -67 Q30 -54 25 -22 L36 20 Q2 32 -28 19 L-35 -36 Z','#caba9d',ink,2);
    shape(ctx,'M-29 -55 L13 -23 L-20 21 M-29 -12 Q-1 0 27 -4',null,'#8f7b5e',2);
    shape(ctx,'M-28 -7 Q-2 4 27 0 L27 8 Q0 17 -29 7 Z','#9d7751',ink,1.5);
    profileHead(ctx,19,-95,1.02,true);
    shape(ctx,`M-7 -119 Q-31 -119 -35 -76 Q-46 -32 -58 ${3+lift} Q-40 -13 -31 -43 M-11 -116 Q-15 -70 -31 -20 M-1 -115 Q-4 -73 -15 -31`,null,'#f2e9d0',2.5);
    // Hand and staff physically overlap. Plant the staff foot at ground level.
    const handX=65+4*Math.sin(t*3),handY=-36,footX=80;
    shape(ctx,`M${footX} ${82-bob} Q${handX+5} 20 ${handX} -45 Q${handX-3} -56 ${handX-15} -50`,null,'#a58352',8);
    shape(ctx,`M3 -62 Q18 -53 31 -36 L${handX} -44 L${handX+2} -28 L28 -19 Q17 -19 -4 -44 Z`, '#e0cfaf',ink,2);
    ellipse(ctx,handX,handY,8,8,skin);shape(ctx,`M${handX-3} -38 l8 2 m-9 3 l8 2`,null,'#9e7756',1.25);
    ctx.restore();
  }

  function variantDroopingHair(ctx,t,scenery=true) {
    const q=settle(t,2.5),w=7*Math.sin(t*3.2)*(1-q);
    if(scenery){backdrop(ctx);ellipse(ctx,300,268,168,12,'#14221966');}
    // Portrait of a luxuriant soft beard. Its combed locks fall in two distinct arcs.
    shape(ctx,'M156 265 Q188 211 234 206 H365 Q411 216 451 265 Z','#b29a75',ink,2);
    shape(ctx,'M220 214 L291 252 L381 211 M293 252 L293 265',null,'#d6bf96',3);
    shape(ctx,'M279 173 L321 173 L330 211 Q300 233 270 211 Z',skin,ink,2);
    shape(ctx,'M251 72 Q299 29 349 72 L363 111 Q371 111 367 129 Q365 145 353 144 Q346 180 300 199 Q257 186 247 144 Q232 149 232 129 Q232 113 244 111 Z',skin,ink,2);
    shape(ctx,'M245 112 Q230 72 264 52 Q299 28 336 52 Q369 75 357 112 L337 86 Q309 83 300 69 Q287 86 262 91 Z','#514c41',ink,2);
    shape(ctx,'M263 108 Q272 101 281 107 M319 107 Q331 101 338 109 M273 116 h8 M320 116 h8 M299 115 l-5 14 q4 4 9 0',null,'#4d3d31',2.5);
    shape(ctx,'M290 145 Q300 149 310 145',null,'#815b4a',2);
    const y=198+45*q;
    // Two beard locks are joined to the cheeks; individual strands follow gravity.
    shape(ctx,`M248 136 Q264 154 289 153 Q295 191 ${280+w} ${y+12} Q264 ${y+7} 255 ${y-2} Q242 188 248 136 Z`,'#685f50',ink,2);
    shape(ctx,`M352 136 Q336 154 311 153 Q305 191 ${320-w} ${y+12} Q336 ${y+7} 345 ${y-2} Q358 188 352 136 Z`,'#716755',ink,2);
    shape(ctx,`M286 152 Q300 141 314 152 Q324 160 313 178 Q300 190 287 178 Q277 162 286 152 Z`,'#5c5549',ink,1.8);
    for(let i=0;i<5;i++){
      shape(ctx,`M${251+i*8} ${151+i*2} Q${255+i*8} 185 ${264+i*4+w} ${y-3+i*2}`,null,'#c0ae88',1.8);
      shape(ctx,`M${349-i*8} ${151+i*2} Q${345-i*8} 185 ${336-i*4-w} ${y-3+i*2}`,null,'#c0ae88',1.8);
    }
    // Fingers comb the trailing beard from cheek to end in a single downward motion.
    const hx=357+1*q,hy=149+79*q;
    shape(ctx,`M471 271 Q452 205 ${hx+19} ${hy+3} L${hx+14} ${hy-20} Q466 216 498 265 Z`,'#c9b697',ink,2);
    shape(ctx,`M${hx+19} ${hy+2} Q${hx+9} ${hy+10} ${hx-1} ${hy-3} L${hx-22} ${hy-12} Q${hx-29} ${hy-19} ${hx-21} ${hy-20} L${hx-7} ${hy-17} Q${hx+4} ${hy-24} ${hx+20} ${hy-18} Z`,skin,ink,1.8);
    shape(ctx,`M${hx-14} ${hy-13} l12 5 m-11 2 l12 5`,null,'#a57b58',1.3);
  }

  function variantEyeInspect(ctx,t,scenery=true) {
    const q=settle(t,2.55);
    if(scenery){backdrop(ctx,true);shape(ctx,'M67 260 Q294 237 551 258',null,'#9b8966',2);ellipse(ctx,311,250,181,15,'#151e1877');}
    // A viewer bends to inspect a seedling; the gaze and hand converge on the leaves.
    ctx.save();ctx.translate(217+24*q,153+13*q);
    shape(ctx,'M-102 94 Q-74 21 -53 -5 L2 -15 Q19 -13 39 18 L37 62 L-16 99 Z','#bcad90',ink,2);
    shape(ctx,'M-74 42 Q-41 43 -18 79 L-36 101 H-92',null,'#8f785c',2);
    shape(ctx,'M-72 95 L-87 110 L-25 110 L-21 97 M-35 98 L-35 112 H13 Q23 108 9 101 Z','#a88a63',ink,1.8);
    ctx.save();ctx.rotate(.11+.2*q);profileHead(ctx,32,-51,1.55);ctx.restore();
    // Sleeve and hand reach just below the leaf instead of covering the plant.
    const hx=97+42*q,hy=55-20*q;
    shape(ctx,`M12 -4 Q35 -1 52 14 L${hx+3} ${hy-8} L${hx-5} ${hy+11} L43 35 Q14 15 2 6 Z`,'#e0cfaf',ink,2);
    shape(ctx,`M${hx} ${hy-7} Q${hx+13} ${hy-11} ${hx+20} ${hy-5} L${hx+15} ${hy} L${hx+4} ${hy+5} L${hx-6} ${hy+8} Z`,skin,ink,1.5);
    ctx.restore();
    shape(ctx,'M388 256 Q433 243 467 264 Q447 279 383 272 Z','#766449','#bba47d',1.5);
    const tips=6*Math.sin(t*2)*(1-q);
    shape(ctx,`M424 258 Q421 215 430 167 M426 224 Q404 200 ${389+tips} 193 M426 206 Q452 185 469 179 M427 181 Q422 156 420 142`,null,'#a2b690',3.8);
    shape(ctx,`M426 223 Q395 217 ${389+tips} 193 Q411 192 426 223 M426 207 Q443 181 469 179 Q459 202 426 207 M427 183 Q410 166 420 142 Q434 157 427 183 Z`,'#8da37e','#b2c29b',1.5);
    // Eye detail remains anchored to the face as an expanded educational inset.
    shape(ctx,'M310 99 L364 63',null,'#a89573',1.4);if(scenery)ellipse(ctx,409,59,58,32,'#394d40');
    shape(ctx,'M364 60 Q409 25 454 60 Q409 89 364 60 Z',bone,copper,2);ellipse(ctx,416,59,16,19,'#947454');ellipse(ctx,420,59,8,10,ink);ellipse(ctx,415,54,3.4,3.4,bone);
  }

  function variantGirdle(ctx,t,scenery=true) {
    const q=settle(t,2.3),pull=settle(t,1.2),hx=334+30*pull,hy=154+15*pull;
    if(scenery){backdrop(ctx,true);ellipse(ctx,305,273,146,9,'#14231a77');}
    // The generous waist sash is part of the dressed body, with woven border and two hanging ends.
    shape(ctx,'M248 75 Q265 61 285 57 H321 Q345 62 360 77 L390 261 Q333 281 211 261 Z','#c7b99b',ink,2.5);
    shape(ctx,'M273 65 L332 112 L278 145 L255 264 M332 112 L351 261',null,'#83735b',2.5);
    shape(ctx,'M213 263 Q305 276 390 262',null,'#e8d5ac',3);
    profileHead(ctx,300,41,.75);
    shape(ctx,'M229 149 Q304 160 372 149 L376 173 Q304 185 225 172 Z','#a76a4c','#e9b98c',2);
    shape(ctx,'M230 155 Q300 167 373 155 M229 166 Q302 179 374 166',null,'#e5b989',1.9);
    shape(ctx,`M305 168 Q332 164 347 176 L${338+52*(1-q)} ${196+63*q} Q${324+51*(1-q)} ${205+63*q} ${305+53*(1-q)} ${193+64*q} L305 181 Z`,'#a96f51','#e9b98c',2);
    shape(ctx,`M302 169 Q285 177 275 195 L${268-35*(1-q)} ${249+7*q} L${289-35*(1-q)} ${256+8*q} L309 181 Z`,'#bf8a61','#e9b98c',2);
    shape(ctx,`M${320+51*(1-q)} ${198+62*q} L${333+51*(1-q)} ${199+61*q} M${272-35*(1-q)} ${243+7*q} l17 7`,null,'#f0cfa1',2);
    shape(ctx,'M289 163 Q304 155 318 165 L321 177 Q302 186 288 177 Z','#d0a277','#8d563e',2);
    // Sleeves and visible fingers hold opposite ends, pulling the sash taut.
    shape(ctx,`M245 79 Q213 88 188 133 Q182 145 199 156 L270 181 L277 161 Q244 146 222 132 L257 100 Z`,'#dbceb2',ink,2);
    shape(ctx,'M266 160 Q275 156 287 162 L300 165 L297 176 L283 180 L268 176 Z',skin,ink,1.6);
    shape(ctx,`M353 78 Q390 90 419 126 Q429 144 416 157 L${hx+9} ${hy+9} L${hx-1} ${hy-6} Q391 138 370 126 L342 100 Z`,'#dfd0ae',ink,2);
    ellipse(ctx,hx,hy,12,8,skin);shape(ctx,`M${hx-4} ${hy-4} l10 3 m-10 2 l10 3`,null,'#9f7554',1.4);
  }

  function variantMourning(ctx,t,scenery=true) {
    const bow=settle(t,2.2),breath=Math.sin(t*3.5)*1.4;
    if(scenery){backdrop(ctx,true);ellipse(ctx,299,260,196,9,'#16251a77');shape(ctx,'M149 62 H455 L479 82 H125 Z','#6a6b56','#a89873',1.4);shape(ctx,'M157 80 V245 M448 80 V245',null,'#87795f',6);}
    // Covered memorial bier and hanging cloth; no remains are shown.
    shape(ctx,'M226 171 L237 128 H367 L379 172 Z','#a38f71',ink,2.5);
    shape(ctx,'M237 128 L255 113 H348 L367 128 Z','#d2c3a4','#b4a185',2);
    shape(ctx,'M234 130 Q300 143 370 130 L379 181 Q300 191 226 181 Z','#cbbfa5',ink,2);
    shape(ctx,'M242 140 Q300 153 361 141 M274 146 L272 176 M337 147 L339 179',null,'#f0dfb9',2.1);
    shape(ctx,'M210 181 H396 L406 194 H201 Z','#8b7251','#c5ad85',2);
    shape(ctx,'M216 194 H229 L224 244 H211 Z M377 194 H390 L394 244 H381 Z','#886d4e',ink,2);
    // Two separated mourning figures bow gently, covering their lowered faces with bare sleeves.
    function mourner(x,flip){
      ctx.save();ctx.translate(x,234);ctx.scale(flip,1);
      shape(ctx,'M-44 1 Q-31 -28 -9 -32 Q16 -30 28 -4 L51 18 Q8 31 -52 16 Z','#beb195',ink,2);
      shape(ctx,'M-21 13 L12 14 L18 23 H-34 Z','#a18d70',ink,1.4);
      ctx.save();ctx.rotate(.14+bow*.44);ctx.translate(0,-52+breath);
      shape(ctx,'M-30 -26 Q-10 -43 13 -23 Q35 -8 34 32 L-34 36 Q-25 2 -30 -26 Z','#d3c8ae',ink,2);
      profileHead(ctx,16,-49,.93);shape(ctx,'M-7 -80 Q16 -90 35 -71 L39 -65 Q13 -74 -7 -69 Z','#e1d5be',ink,1.4);
      shape(ctx,'M3 -24 Q18 -24 29 -35 L38 -49 L47 -43 Q39 -11 10 -4 Z','#ded1b9',ink,2);
      ellipse(ctx,43,-46,7,6.5,skin);shape(ctx,'M44 -43 l-7 3',null,'#94684c',1.3);
      shape(ctx,'M14 -39 Q28 -18 37 -16',null,'#9a8a70',2);
      ctx.restore();ctx.restore();
    }
    mourner(127,1);mourner(475,-1);
  }
  function variantOfficialHolding(ctx,t,scenery=true) {
    const q=settle(t,2.4),hy=179-49*q;
    if(scenery){backdrop(ctx,true);ellipse(ctx,300,268,106,8,'#15251e77');shape(ctx,'M74 247 H146 M454 247 H526 M83 253 V263 M516 253 V263',null,'#9b8b6a',3);}
    // An official rises the wood tablet in two hands as a concrete example of 執事.
    shape(ctx,'M236 79 Q269 62 284 64 H318 Q346 65 367 79 L387 264 Q306 282 214 263 Z','#a7ad92',ink,2.5);
    shape(ctx,'M268 69 L326 119 L275 154 L269 259 M326 119 L352 261',null,'#798568',2.5);
    shape(ctx,'M221 164 Q303 180 373 164 L377 179 Q301 195 218 178 Z','#b18a63','#dfb88b',1.8);
    profileHead(ctx,300,44,.87);shape(ctx,'M280 16 Q300 -3 318 18 L320 30 Q298 25 281 29 Z','#514f40','#ae9d7b',2);
    // The straight rectangular writing tablet has visible vertical grain, not a detached sign.
    shape(ctx,`M285 ${hy-60} Q300 ${hy-65} 315 ${hy-60} L316 ${hy+33} Q301 ${hy+37} 284 ${hy+33} Z`,'#c7a77b','#eadaad',2);
    shape(ctx,`M290 ${hy-51} L290 ${hy+28} M309 ${hy-51} L307 ${hy+28}`,null,'#98754c',1.3);
    for(let i=0;i<5;i++)shape(ctx,`M297 ${hy-45+i*13} l7 1 m-6 3 l4 0`,null,'#6c5a3c',1.8);
    shape(ctx,`M239 86 Q217 98 202 ${hy+5} Q202 ${hy+19} 220 ${hy+26} L283 ${hy+19} L283 ${hy-3} L240 ${hy+1} L260 101 Z`,'#c2c3a7',ink,2);
    shape(ctx,`M363 87 Q385 104 398 ${hy+5} Q399 ${hy+19} 381 ${hy+26} L316 ${hy+19} L317 ${hy-3} L360 ${hy+1} L343 101 Z`,'#c2c3a7',ink,2);
    shape(ctx,`M280 ${hy-3} Q288 ${hy-8} 297 ${hy-1} L298 ${hy+15} Q290 ${hy+23} 280 ${hy+19} Z M319 ${hy-3} Q311 ${hy-8} 303 ${hy-1} L302 ${hy+15} Q309 ${hy+23} 319 ${hy+19} Z`,skin,ink,1.8);
    shape(ctx,`M288 ${hy} l6 4 m-7 1 l6 4 m14 -9 l-5 4 m6 1 l-6 4`,null,'#99704e',1.4);
  }

  function variantOpeningDoor(ctx,t,scenery=true) {
    const q=settle(Math.max(0,t-.35),2.2),edge=428-129*q,handleX=edge-22,handleY=169+9*q;
    if(scenery){backdrop(ctx);shape(ctx,'M53 264 H544 M83 278 H514',null,'#8d7c5c',2.1);ellipse(ctx,307,255,205,10,'#101c1477');}
    // The doorway is seen close from inside, with a side-hinged wooden leaf opening to a sunlit courtyard.
    shape(ctx,'M205 51 H445 V256 H205 Z','#434a37','#a69a76',2);
    if(scenery){
      shape(ctx,`M223 68 H428 V240 H223 Z`,'#cab98c');
      shape(ctx,`M223 68 H428 V168 Q372 151 333 170 Q270 149 223 171 Z`,'#b4b899');
      shape(ctx,'M224 168 Q321 131 429 166 L429 240 H224 Z','#a1a184');
      shape(ctx,'M315 165 L362 133 L412 165 Z','#777d63','#ac9b77',1.6);
      shape(ctx,'M328 165 H401 V213 H328 Z','#c2ac80','#a18c63',1.5);
      shape(ctx,'M351 213 V182 H379 V213', '#6d7660','#8c7955',1.8);
      shape(ctx,'M224 229 Q314 211 428 221',null,'#eee0a4',3);
    }
    shape(ctx,'M188 36 H462 V56 H188 Z M190 56 H210 V260 H190 Z M441 56 H459 V260 H441 Z','#ab9068',ink,2.3);
    shape(ctx,'M196 64 V248 M451 66 V248 M197 43 H453',null,'#e0c79a',3);
    shape(ctx,`M213 66 L${edge} ${71+21*q} L${edge} ${239-5*q} L213 244 Z`,'#956b46','#d4af7d',2.7);
    for(let j=1;j<=5;j++){let x=213+(edge-213)*j/6,y=66+(5+21*q)*j/6;shape(ctx,`M${x} ${y} L${x} ${244-(5+5*q)*j/6}`,null,'#d2a775',1.6);}
    shape(ctx,`M220 116 L${edge-4} ${123+15*q} L${edge-4} ${138+15*q} L220 132 Z M220 202 L${edge-4} ${200-2*q} L${edge-4} ${215-2*q} L220 216 Z`,'#b38c5b',ink,2);
    shape(ctx,'M213 107 h15 M213 207 h15',null,'#5b513f',5.5);
    ellipse(ctx,handleX,handleY,8,12,'#b9a679');shape(ctx,`M${handleX-4} ${handleY-8} q11 -6 11 7 q-2 10 -9 8`,null,'#6d573e',3);
    // Long sleeve and palm track the actual moving handle.
    shape(ctx,`M555 229 Q504 208 ${handleX+23} ${handleY-8} L${handleX+20} ${handleY+15} Q495 256 568 272 Z`,'#c8b99b',ink,2);
    shape(ctx,`M${handleX+26} ${handleY-8} Q${handleX+11} ${handleY-15} ${handleX-4} ${handleY-7} L${handleX-9} ${handleY+2} Q${handleX-7} ${handleY+8} ${handleX} ${handleY+7} L${handleX+8} ${handleY+3} Q${handleX+8} ${handleY+13} ${handleX+22} ${handleY+15} Z`,skin,ink,1.7);
    shape(ctx,`M${handleX-4} ${handleY-3} l9 -2 m-8 7 l8 -2`,null,'#946d4c',1.4);
  }

  function sealextraPageHead(ctx,t,scenery=true) {
    const q=settle(t,2.5),angle=.06+.99*q;
    if(scenery){backdrop(ctx,true);ellipse(ctx,299,257,128,9,'#12201877');shape(ctx,'M152 249 L450 249 L473 260 H127 Z','#746a50','#b5a17a',1.8);}
    // Bent legs stay on the mat while the torso and enlarged head bow forward.
    shape(ctx,'M209 204 Q188 233 218 247 Q266 260 318 249 L355 241 Q369 232 355 226 L283 211 Z','#968368',ink,2.2);
    shape(ctx,'M220 247 L201 249 L187 256 H257 L263 249 M329 237 Q352 234 371 247 L371 253 H313 L300 245 Z','#c1aa85',ink,1.8);
    ctx.save();ctx.translate(263,199-3*q);ctx.rotate(angle);
    shape(ctx,'M-49 -39 Q-36 -91 -7 -92 Q26 -87 44 -32 L49 21 Q23 46 -39 30 L-50 4 Z','#bfb397',ink,2.8);
    shape(ctx,'M-38 -75 L20 -17 L-11 31 M-45 2 Q9 19 52 11',null,'#88765b',2.8);
    profileHead(ctx,22,-112,1.57);
    shape(ctx,'M-12 -160 Q-39 -152 -25 -108 Q-16 -93 -7 -105 M-11 -151 Q-1 -142 -20 -125 M5 -151 Q5 -141 -9 -126',null,'#7a8871',3);
    ctx.restore();
    const pt=(x,y)=>[263+x*Math.cos(angle)-y*Math.sin(angle),199-3*q+x*Math.sin(angle)+y*Math.cos(angle)];
    const [sx,sy]=pt(25,-58),[hx,hy]=[340+49*q,178+64*q],elx=(sx+hx)/2-18,ely=(sy+hy)/2+30;
    // Arms follow the descending upper body; the palms come to rest on the mat below the head.
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    let arm=`M${sx} ${sy} Q${elx} ${ely} ${hx-11} ${hy-2}`;
    shape(ctx,arm,null,ink,24);shape(ctx,arm,null,'#dccaab',20);ctx.restore();
    ellipse(ctx,hx,hy,12,6.7,skin);shape(ctx,`M${hx-5} ${hy+1} l12 -1 m-11 4 l10 -1`,null,'#987453',1.4);
    const [cx,cy]=pt(22,-112);
    if(scenery){ctx.strokeStyle='#e9bc8b88';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,cy,67,51,angle,0,Math.PI*2);ctx.stroke();}
  }
  function sealextraSeven(ctx,t,scenery=true) {
    const duration=.42,count=Math.min(7,Math.floor(t/duration)),p=Math.min(1,(t-count*duration)/duration),release=settle(Math.max(0,t-duration*7),.4);
    if(scenery){backdrop(ctx);ellipse(ctx,285,239,216,21,'#141e1870');}
    // Seven cowry counters are organised four above and three below so that counting is visible.
    shape(ctx,'M125 92 Q296 77 434 96 L473 226 Q294 270 98 225 Z','#8a7454','#d6ba89',2.7);
    shape(ctx,'M134 107 Q294 92 424 107 L448 217 Q294 247 123 217 Z','#a18d69','#e2c89e',2);
    shape(ctx,'M140 165 Q293 157 433 169',null,'#d1bd95',2);
    const positions=[[181,135],[251,135],[321,135],[391,135],[216,199],[286,199],[356,199]];
    function shell(x,y,s=1){
      ctx.save();ctx.translate(x,y);ctx.rotate(-.11);ctx.scale(s,s);
      ellipse(ctx,0,0,19,12,'#776340');ellipse(ctx,0,-2,18,11,'#e6d3ad');ellipse(ctx,0,-3,15,8,'#c7ad80');
      shape(ctx,'M-13 -1 Q0 -7 13 -1 Q0 5 -13 -1 Z','#69553c');for(let n=0;n<6;n++)shape(ctx,`M${-10+n*4} -4 l1 4 m-1 2 l1 -4`,null,'#f1debf',1.2);
      ctx.restore();
    }
    // Remaining counters stay in a pile; one travels visibly in the fingers to each empty position.
    for(let i=count+1;i<7;i++)shell(485+(i-count-1)%2*23,225-Math.floor((i-count-1)/2)*15,.8);
    for(let i=0;i<count;i++)shell(...positions[i]);
    const target=positions[Math.min(count,6)],move=settle(p,1),mx=count===7?target[0]:485+(target[0]-485)*move,my=count===7?target[1]:225+(target[1]-225)*move-26*Math.sin(move*Math.PI);
    if(count<7)shell(mx,my);
    const hx=mx+13+release*61,hy=my-7-release*63;
    shape(ctx,`M553 34 Q491 45 ${hx+15} ${hy-9} L${hx+19} ${hy+12} Q497 91 557 75 Z`,'#c7b597',ink,2);
    shape(ctx,`M${hx+21} ${hy-9} Q${hx+4} ${hy-17} ${hx-9} ${hy-8} L${hx-15} ${hy+2} Q${hx-14} ${hy+9} ${hx-7} ${hy+6} L${hx+2} ${hy+1} Q${hx-2} ${hy+12} ${hx+11} ${hy+12} L${hx+22} ${hy+11} Z`,skin,ink,1.6);
    shape(ctx,`M${hx-6} ${hy-7} l8 2 m-7 5 l8 2`,null,'#9d7653',1.3);
  }


  // Offering in an ancient ritual: two hands lower a bronze bowl of food
  // to the altar, then withdraw. The glyph itself comes from the real facsimile.
  function ritualRecommend(ctx,t,scenery=true){
    const q=settle(Math.max(0,t-.25),2.0), release=settle(Math.max(0,t-2.35),.9);
    const x=300, y=75+83*q;
    if(scenery){
      backdrop(ctx,true);
      ellipse(ctx,300,263,210,13,'#101b1488');
      shape(ctx,'M90 248 H510 M145 255 H454',null,'#9a876c',1.4);
      // Two distant hall columns establish a ritual setting, not a modern table.
      shape(ctx,'M81 37 V232 M519 37 V232 M73 35 H527',null,'#726d5090',12);
      shape(ctx,'M93 48 Q300 26 507 48',null,'#b69b7066',2.4);
    }

    // Two kneeling officiants face the altar. Their raised near arms support
    // the bowl; their other hands rest at their laps.
    for(const dir of [-1,1]){
      ctx.save();ctx.translate(300+dir*181,0);ctx.scale(-dir,1);
      const lean=8*q;
      ellipse(ctx,0,263,42,7,scenery?'#101b1488':'#17231e55');
      shape(ctx,'M-22 191 Q-45 212 -35 242 L-6 258 H45 Q58 251 46 243 L13 232 L14 199 Z','#9c8d71',ink,2);
      shape(ctx,'M-7 241 Q9 226 38 239 L47 248 Q48 257 36 257 H0 Z','#b4a587',ink,2);
      shape(ctx,`M${-21+lean} 107 Q${lean} 102 ${17+lean} 124 L23 187 Q20 212 -13 214 L-35 192 L-35 141 Z`,'#c2c2a7',ink,2);
      shape(ctx,`M${-16+lean} 111 L${7+lean} 145 L17 129 M-29 180 Q-4 184 22 177`,null,'#8d805f',3);
      profileHead(ctx,lean,85,.87);
      shape(ctx,'M-22 146 Q-35 176 -14 195 L8 204 L13 196 L-1 185 L-4 153 Z','#b1b194',ink,2);
      ellipse(ctx,12,200,8,5,skin);
      ctx.restore();
    }
    // Heavy wooden altar with perspective top and feet on the floor.
    shape(ctx,'M200 166 L400 166 L435 195 L165 195 Z','#ba9868','#e8c798',2.5);
    shape(ctx,'M165 195 H435 V215 H165 Z','#876340','#d9ae77',2.3);
    shape(ctx,'M181 215 H207 L199 264 H185 Z M393 215 H419 L415 264 H401 Z','#91714b','#d1ad7d',2.4);
    shape(ctx,'M207 234 H393 V242 H207 Z','#b19164','#d2ae7b',2);
    shape(ctx,'M178 199 H422 M209 175 H392 M219 180 H397',null,'#eac99466',1.6);
    // Footed bronze offering bowl. Its bottom meets the table at q=1.
    if(scenery&&q>.7)ellipse(ctx,x,184,64*q,7,'#60492a55');
    shape(ctx,`M${x-49} ${y+5} Q${x-42} ${y+30} ${x-15} ${y+32} L${x-16} ${y+37} H${x+16} L${x+15} ${y+32} Q${x+42} ${y+30} ${x+49} ${y+5} Z`,'#778e77','#c0b888',2.2);
    ellipse(ctx,x,y+5,49,13,'#a9a781');
    ellipse(ctx,x,y+5,40,9,'#574b38');
    for(let i=0;i<11;i++){
      const a=(i%6)*12-30,b=Math.floor(i/6)*8;
      ellipse(ctx,x+a,y-1+b,8,5,['#dbbd82','#dfd09a','#c5a66f'][i%3]);
    }
    shape(ctx,`M${x-48} ${y+11} Q${x} ${y+32} ${x+48} ${y+11} M${x-18} ${y+36} H${x+18}`,null,'#ddd1a0',2.3);
    for(let i=0;i<6;i++){const k=x-35+i*14;
      shape(ctx,`M${k} ${y+15} l5 4 -5 4 -5 -4 Z`,null,'#567569',1.2);
    }
    // Hands support both sides while lowering. On release, they move outward,
    // with clearly visible palms and fingers, revealing the bowl on the altar.
    for(const dir of [-1,1]){
      ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
      const hx=45+58*release,hy=18+43*release;
      const elbowX=127+16*release,elbowY=137-y+18*release;
      shape(ctx,`M168 ${132-y} Q${elbowX} ${elbowY} ${hx+15} ${hy+8}`,null,ink,35);
      shape(ctx,`M168 ${132-y} Q${elbowX} ${elbowY} ${hx+15} ${hy+8}`,null,'#c2c2a7',31);
      shape(ctx,`M${hx+25} ${hy+2} Q${hx+9} ${hy-4} ${hx+1} ${hy+2} L${hx-14} ${hy+8} Q${hx-17} ${hy+13} ${hx-6} ${hy+13} L${hx+12} ${hy+12} Q${hx+17} ${hy+19} ${hx+26} ${hy+11} Z`,skin,ink,1.5);
      shape(ctx,`M${hx-7} ${hy+9} l10 -1 m-7 4 l9 -1`,null,'#a47b57',1.2);
      ctx.restore();
    }
  }


  // Two people dig cavities along different levels of an earth bank.
  // The stepped slope and distinct bent postures echo the excavating sense.
  function digEarthCaves(ctx,t,scenery=true){
    const progress=settle(Math.max(0,t-.25),2.65);
    if(scenery){backdrop(ctx,true);ellipse(ctx,325,265,231,9,'#101b1488');shape(ctx,'M38 265 H563',null,'#9a8666',2);}
    const hill='M66 62 Q129 32 196 48 L218 62 L218 143 L325 143 L325 257 L66 257 Z';
    shape(ctx,hill,'#95704c','#d0aa73',2.4);
    shape(ctx,'M66 62 Q129 32 196 48 L218 62 V72 Q132 50 66 78 Z','#b7a16b','#d0b684',1.8);
    shape(ctx,'M66 92 Q138 79 217 95 M66 124 Q142 117 218 127 M66 184 Q180 169 324 185 M66 227 Q195 212 324 222',null,'#6a523b',2);
    shape(ctx,'M218 143 H325 V155 H218 Z M66 253 H325', '#ac895b','#d4b580',1.9);
    // Each dark arch is recessed in the earth section and becomes wider as
    // the workers remove a few clods, with dirt remaining visible at the rim.
    const d1=19+13*progress,d2=27+21*progress;
    shape(ctx,`M${218-d1} 140 V${108-9*progress} Q${218-d1} 91 218 91 L218 140 Z`,'#3e3529','#c1a071',2);
    shape(ctx,`M${325-d2} 253 V${219-12*progress} Q${325-d2} 188 325 188 L325 253 Z`,'#3e3529','#c1a071',2);
    for(let i=0;i<11;i++){
      const x=78+(i*37)%128,y=81+(i*43)%161;
      shape(ctx,`M${x} ${y} l6 -3 5 3 -8 3 Z`,'#b68f62');
    }
    function worker(x,floor,scale,offset){
      ctx.save();ctx.translate(x,floor);ctx.scale(scale,scale);
      const cycle=Math.sin((t+offset)*3.6),scoop=cycle*.5+.5;
      // Knees and feet visibly rest on the terrace; body bends toward cavity.
      shape(ctx,'M1 -33 Q14 -25 22 -12 L16 1 H-19 Q-27 -4 -16 -12 L-5 -21 L-15 -28 Z','#ab9071',ink,2);
      shape(ctx,'M12 -21 Q34 -15 39 -2 H18 L6 -8 Z','#75684f',ink,2);
      shape(ctx,'M-3 -66 Q-31 -80 -48 -56 L-31 -28 Q-9 -21 12 -36 L10 -52 Z','#babd9d',ink,2);
      shape(ctx,'M-31 -62 L-8 -43 M-24 -29 Q-6 -35 9 -38',null,'#8b7857',2);
      ctx.save();ctx.translate(-56,-66+3*scoop);ctx.scale(-1,1);ctx.rotate(-.23);profileHead(ctx,0,0,.72);ctx.restore();
      const hx=-56-21*scoop,hy=-20-11*scoop;
      // Both hands make contact with a short digging implement; working end
      // enters the cave mouth on the outward movement.
      shape(ctx,`M-32 -57 Q-35 -31 ${hx+6} ${hy-5} L${hx} ${hy}`,null,'#9d9f85',12);
      shape(ctx,`M-21 -56 Q-27 -24 ${hx+21} ${hy+3}`,null,'#caccab',12);
      shape(ctx,`M${hx+28} ${hy-7} L${hx-32} ${hy+16}`,null,'#ad8659',4.6);
      ellipse(ctx,hx,hy,6.2,4.5,skin);ellipse(ctx,hx+20,hy-4,6,4.4,skin);
      shape(ctx,`M${hx-31} ${hy+15} l-14 1 -4 8 19 -3 4 -5 Z`,'#c6ab78','#7c674a',1.5);
      // Clods ride on the scoop before dropping back to the earth pile.
      for(let i=0;i<3;i++){const ox=hx-37+i*5,oy=hy+14-i%2*3;
        shape(ctx,`M${ox-3} ${oy} l4 -3 5 3 -6 3 Z`,'#ba9464','#8d6a45',.7);
      }
      ctx.restore();
    }
    // Upper and lower workers are at visibly different elevations.
    worker(278,143,.83,.0);
    worker(412,257,1.13,.6);
    // Small growing piles of excavated soil remain on the platform.
    shape(ctx,`M225 142 Q226 ${139-3*progress} 232 ${139-4*progress} Q239 ${132-4*progress} 244 ${139-2*progress} Q252 ${136-2*progress} 258 142 Z`,'#be9764','#80623f',1.3);
    shape(ctx,`M336 257 Q340 ${251-6*progress} 347 ${253-6*progress} Q354 ${244-7*progress} 359 ${250-4*progress} Q371 ${248-4*progress} 380 257 Z`,'#b99060','#80623f',1.6);
    shape(ctx,'M232 138 l3 -4 4 2 M345 251 l5 -4 4 3 M358 245 l5 3',null,'#d5b182',1.1);
  }


  // The objects and gestures below illustrate the attested sense, using the
  // same palette and original scene/subject interface as the other courses.
  // A visitor halts beside a museum-style ancient object display. The
  // scene only evokes the historical graphic components, not combat.
  function ceremonialArrival(ctx,t,scenery=true){
    const u=Math.min(1,t/2.45),q=u*u*(3-2*u),x=135+145*q,stride=Math.sin(u*4*Math.PI)*20*Math.sin(Math.PI*u);
    if(scenery){
      backdrop(ctx,true);
      shape(ctx,'M62 66 H540 M77 66 V254 M523 66 V254 M80 255 H525',null,'#bfa57b',3);
      ellipse(ctx,300,264,218,10,'#121c17aa');
      for(let i=0;i<5;i++)shape(ctx,`M${92+i*86} 248 h50`,null,'#9b9775',1.1);
    }
    // Stationary artifact in a lit niche, never handled by the visitor.
    shape(ctx,'M390 218 H492 L508 240 H377Z M390 240 V257 H409 V240 M479 240 V257 H497 V240','#a78c63','#d0b88c',2.2);
    shape(ctx,'M440 91 V219',null,'#b2b7a2',8);
    shape(ctx,'M432 85 Q447 78 466 76 L480 81 Q464 104 434 114 L433 100 Q424 94 432 85Z','#a7b1a0','#ede5ce',2);
    profileHead(ctx,x,91,1.07);
    shape(ctx,`M${x-29} 125 Q${x-1} 116 ${x+27} 128 L${x+32} 194 Q${x} 208 ${x-35} 194Z`,'#b3bda2',ink,2.6);
    shape(ctx,`M${x-25} 192 L${x-39+stride} 247 H${x-12+stride} L${x-3} 199 M${x+3} 199 L${x+11-stride} 247 H${x+41-stride} L${x+25} 192`,'#ac9672',ink,2.4);
    shape(ctx,`M${x-41+stride} 244 H${x-13+stride} l10 10 h-41Z M${x+11-stride} 244 H${x+39-stride} l11 10 h-41Z`,'#d8c099',ink,2);
    shape(ctx,`M${x+13} 139 Q${x+35} 157 ${x+29-stride*.4} 180`,null,ink,22);shape(ctx,`M${x+13} 139 Q${x+35} 157 ${x+29-stride*.4} 180`,null,'#c4c7a9',17);ellipse(ctx,x+29-stride*.4,181,8,6,skin);
    shape(ctx,`M${x-18} 130 Q${x-11} 158 ${x-13} 188 M${x-32} 182 Q${x} 195 ${x+28} 184`,null,'#7f8d72',2);
    if(scenery&&q>.86)ellipse(ctx,x+13,257,49,3,'#e8cf9d82');
  }
  function ritualDisplay(ctx,t,scenery=true){
    const q=settle(Math.max(0,t-.25),2.45),left=186,right=414;
    if(scenery){backdrop(ctx,true);shape(ctx,'M68 62 H532 M84 62 V259 M515 62 V259 M71 257 H530',null,'#bca47c',3);ellipse(ctx,300,263,215,9,'#111c17aa');}
    // Two fixed archaeological display mounts are gradually revealed.
    function stand(x){shape(ctx,`M${x-61} 221 H${x+61} L${x+75} 241 H${x-75}Z M${x-60} 241 V257 H${x+60} V241`,'#947c59','#cbb58b',2);}
    stand(left);stand(right);
    ctx.save();ctx.translate(left,157);
    shape(ctx,'M0 -70 Q-43 -67 -55 -37 L-49 40 Q-21 61 0 67 Q25 58 49 37 L54 -35 Q44 -64 0 -70Z','#ad9468','#e4cda0',3);
    shape(ctx,'M0 -53 Q-32 -50 -38 -24 L-34 30 Q0 56 34 29 L38 -24 Q31 -50 0 -53Z','#796d51','#d2b88a',2);
    ellipse(ctx,0,-1,21,22,'#b4b7a0');ellipse(ctx,0,-1,12,13,'#8e968a');shape(ctx,'M-21 -41 Q0 -34 21 -41 M-23 40 Q0 34 23 40',null,'#d7bd8d',2);
    ctx.restore();
    ctx.save();ctx.translate(right,156);
    // Stylized silhouette as seen in a static collection; no assembly detail.
    shape(ctx,'M-1 -66 V60',null,'#b6c0ad',8);
    shape(ctx,'M-7 -72 Q14 -81 47 -81 L56 -75 Q42 -55 -8 -40 L-5 -54 Q-16 -62 -7 -72Z','#929f90','#dedcc2',2.5);
    ctx.restore();
    // Gallery linen raises above each exhibit; no objects are moved or handled.
    if(q<.98){for(const x of [left,right]){const bottom=216-172*q;if(bottom>65){
      shape(ctx,`M${x-60} 64 H${x+60} L${x+55} ${bottom} Q${x} ${bottom+7} ${x-55} ${bottom}Z`,'#c3b18c','#e2c79b',2);
      for(let i=1;i<5;i++){const xx=x-50+20*i;shape(ctx,`M${xx} 67 L${xx+(i%2?2:-2)} ${bottom-3}`,null,'#9c835c',1.5);}
    }}}
    if(scenery){const alpha=.4+.6*q;ctx.globalAlpha=alpha;shape(ctx,`M${left-75} 269 H${left+75} M${right-75} 269 H${right+75}`,null,'#e3c89a',2);ctx.globalAlpha=1;}
  }

  function holdImplement(ctx,t,scenery=true){
    const q=settle(t,2.7),y=176-72*q,x=325;
    if(scenery){backdrop(ctx,true);ellipse(ctx,302,264,214,9,'#111e16aa');shape(ctx,'M230 237 H429 M253 237 V258 M405 237 V258',null,'#bc9b72',8);}
    profileHead(ctx,205,76,1.2);
    shape(ctx,'M169 122 Q205 108 241 125 L262 205 Q213 230 165 205 Z','#a9b39b',ink,2.8);
    shape(ctx,'M181 204 L168 248 H198 L213 209 M220 211 L238 248 H270 L254 204','#aa9775',ink,2.3);
    shape(ctx,'M162 247 H200 L207 258 H150 Z M234 247 H272 L284 258 H231 Z','#cbb48c',ink,2.1);
    shape(ctx,`M233 139 Q267 151 ${x+5} ${y+47} M246 165 Q285 194 ${x+13} ${y+70}`,null,ink,25);
    shape(ctx,`M233 139 Q267 151 ${x+5} ${y+47} M246 165 Q285 194 ${x+13} ${y+70}`,null,'#c0c3a6',19);
    // A displayed ancient ceremonial object rises with the two supporting hands.
    ctx.save();ctx.translate(x,y);ctx.rotate(-.14+.08*q);
    shape(ctx,'M-5 -30 H5 L7 58 L3 104 H-5 Z','#b39168','#402e24',2.5);
    shape(ctx,'M-10 -43 Q19 -53 43 -40 L56 -13 Q36 5 -10 -7 Z','#9da9a0','#e1d6b5',2.4);
    shape(ctx,'M-1 -37 Q24 -40 43 -31 L46 -20 Q27 -12 0 -16',null,'#d7ddc7',2);
    ctx.restore();
    ellipse(ctx,x+5,y+47,10,7,skin);ellipse(ctx,x+13,y+70,10,7,skin);
    shape(ctx,`M${x-2} ${y+45} l11 4 m10 18 l11 4`,null,'#846649',1.9);
  }
  function cooperativeLift(ctx,t,scenery=true){
    const reach=settle(Math.max(0,t-.2),1),lift=settle(Math.max(0,t-1.15),1.8),cy=197-75*lift;
    if(scenery){backdrop(ctx,true);shape(ctx,'M65 251 H535 M85 257 H515',null,'#c6ad835e',2.4);ellipse(ctx,300,250,206,9,'#101b1588');shape(ctx,'M92 65 H508 M116 65 V246 M484 65 V246',null,'#a68b6540',5);}
    // Each figure's feet remain planted while he bends to take two handles and then straightens.
    // Draw far arms and bodies before the vessel so the hands grasp its side from behind.
    for(const side of [-1,1]){
      ctx.save();ctx.translate(300+side*136,0);ctx.scale(-side,1);
      const hip=184-37*lift,head=102-41*lift,lean=13*(1-lift);
      crossedLeg(ctx,[-18,hip],[-20+17*(1-lift),220],[-16,250],'#927e61','#746247');
      crossedLeg(ctx,[18,hip],[19+13*(1-lift),214],[21,250],'#c3b295','#897458');
      shape(ctx,`M-17 ${head+24} Q7 ${head+13} 22 ${head+30} L33 ${hip+20} Q10 ${hip+36} -35 ${hip+19} L-29 ${head+47}Z`,side<0?'#a9b79c':'#c3b49a',ink,2);
      shape(ctx,`M-20 ${head+24} l22 28 l18 -22 M-28 ${hip+8} Q5 ${hip+16} 28 ${hip+9}`,null,'#d8c6a1',2.5);
      profileHead(ctx,lean,head,.95);
      // Far arm reaches the upper handle; closer arm approaches the lower end.
      const upperX=72-25*(1-reach),upperY=cy-35-44*(1-reach),lowerX=82-28*(1-reach),lowerY=cy+20-38*(1-reach);
      const far=`M10 ${head+28} Q44 ${head+43} 47 ${upperY+13} L${upperX} ${upperY}`;
      shape(ctx,far,null,ink,21);shape(ctx,far,null,side<0?'#85947d':'#a18f73',17);
      ellipse(ctx,upperX,upperY,10,7,skin);
      const near=`M-6 ${head+40} Q25 ${head+87} 41 ${lowerY-6} L${lowerX} ${lowerY}`;
      shape(ctx,near,null,ink,26);shape(ctx,near,null,side<0?'#c3c7ab':'#d4c5a4',21);
      ellipse(ctx,lowerX,lowerY,13,8,skin);
      ctx.restore();
    }
    // A wood-stave bucket with two side grips; the weight rises only when both people are holding it.
    ctx.save();ctx.translate(300,cy);
    shape(ctx,'M-59 -42 Q-55 21 -46 44 Q0 60 46 44 Q55 20 59 -42Z','#a67c4c',ink,2.2);
    for(let k=-3;k<=3;k++){const x=k*15;shape(ctx,`M${x*1.1} -39 Q${x} 12 ${x*.8} 46`,null,'#795a39',1.6);}
    ellipse(ctx,0,-42,59,14,'#dfbf85');ellipse(ctx,0,-42,50,9,'#64513a');
    shape(ctx,'M-53 -17 Q0 -7 53 -17 L51 -8 Q0 3 -51 -8Z M-49 28 Q0 42 49 28 L47 35 Q0 49 -47 35Z','#c9a169','#61482e',1.5);
    shape(ctx,'M-58 -35 Q-78 -40 -75 -24 L-62 -18 M58 -35 Q78 -40 75 -24 L62 -18 M-51 20 Q-70 15 -70 32 L-48 36 M51 20 Q70 15 70 32 L48 36',null,'#d8b77c',8);
    ctx.restore();
    // Foreground hands cover the edges of the handles, making all four grasp contacts visible.
    for(const side of [-1,1]){
      const hx=300+side*(64+25*(1-reach)),hy=cy-35-44*(1-reach),lx=300+side*(54+28*(1-reach)),ly=cy+20-38*(1-reach);
      ellipse(ctx,hx,hy,10,7,skin);ellipse(ctx,lx,ly,12,8,skin);
      shape(ctx,`M${hx-3} ${hy-3} l${-side*6} 2 m${side*6} 3 l${-side*5} 2 M${lx-3} ${ly-4} l${-side*7} 2 m${side*7} 3 l${-side*6} 2`,null,'#9d7657',1.2);
    }
    if(scenery&&lift>.2){shape(ctx,`M230 ${cy+65} Q300 ${cy+70} 370 ${cy+65}`,null,'#e6c08852',1.6);}
  }

  function linkedHook(ctx,t,scenery=true){
    const raise=settle(Math.max(0,t-.35),1.4),release=settle(Math.max(0,t-1.95),1.1);
    // The suspended lower bronze bell rises and then hangs from the arched upper hook.
    // Both hooks are visibly linked before the fingers open and withdraw.
    const x=345-30*raise,y=108-65*raise+2*Math.sin(t*5)*release;
    if(scenery){backdrop(ctx,true);ellipse(ctx,300,251,145,8,'#101b1599');shape(ctx,'M178 39 H422 L437 49 H163 Z','#a48961','#d1ad7d',2.2);shape(ctx,'M176 50 V247 M424 50 V247',null,'#a48961',9);shape(ctx,'M176 55 V246 M424 55 V246',null,'#d1ad7d6b',2);}
    // Fixed hanging hook, always included in the subject mask.  The lower end curls back.
    const fixed='M300 36 V84 Q300 110 322 112 Q346 113 346 96 Q346 82 334 83';
    shape(ctx,fixed,null,ink,16);shape(ctx,fixed,null,'#c5a574',12);shape(ctx,'M297 40 V84 Q297 106 317 109',null,'#e8d3a2',2.3);
    ctx.save();ctx.translate(x,y);ctx.scale(.84,.84);
    // Lower counter-hook and bell move together. Counter-hook engages fixed hook as it rises.
    const hook='M12 119 Q13 102 4 93 Q-14 79 -7 61 Q0 49 14 54 Q28 60 25 74';
    shape(ctx,hook,null,ink,13);shape(ctx,hook,null,'#c8ab78',9);shape(ctx,'M10 114 Q10 102 2 96 Q-15 81 -6 65',null,'#eedcaa',1.6);
    shape(ctx,'M-27 123 Q-51 148 -53 186 L-68 196 Q0 218 68 196 L53 186 Q51 148 27 123Z','#779380','#ccad78',2.4);
    shape(ctx,'M-28 126 Q0 139 28 126 L36 137 Q0 152 -36 137Z','#52685d','#d3b686',2);
    for(let i=0;i<5;i++){const xx=-32+i*16;ellipse(ctx,xx,157,4.5,5,'#c8aa78');ellipse(ctx,xx*.92,174,3.5,4,'#b99d72');}
    shape(ctx,'M-56 187 Q0 205 56 187 M-50 182 Q0 194 50 182',null,'#d9bb89',2.2);ellipse(ctx,0,197,58,13,'#52675b');ellipse(ctx,0,200,51,9,'#354a40');
    shape(ctx,'M0 194 V205',null,'#dfb97d',4);ellipse(ctx,0,207,5,4,'#cfab73');
    ctx.restore();
    // Arm brings the counter-hook to the fixed hook, then opens fingers and retreats.
    if (!scenery&&release>.97) return;
    const hx=x+14+245*release,hy=y+76-37*release;
    const arm=`M631 119 Q${(631+hx)/2} ${133+20*(1-release)} ${hx} ${hy}`;
    shape(ctx,arm,null,ink,31);shape(ctx,arm,null,'#c6b58f',26);
    shape(ctx,`M${hx+18} ${hy-13} Q${hx-5} ${hy-16} ${hx-20} ${hy-7} Q${hx-27} ${hy+1} ${hx-17} ${hy+7} L${hx+4} ${hy+6} L${hx+22} ${hy}Z`,skin,ink,1.8);
    shape(ctx,`M${hx-17} ${hy-7} l${-8*release} -5 M${hx-11} ${hy-2} l-8 ${4+9*release}`,null,'#a07b53',1.7);
  }

  function standingUpright(ctx,t,scenery=true){
    const u=Math.min(1,t/2.85),q=u*u*(3-2*u),headY=127-65*q,h=202-65*q;
    if(scenery){backdrop(ctx);ellipse(ctx,295,260,145,10,'#101c15aa');shape(ctx,'M75 255 H525 M92 261 H510',null,'#c8ab7b',3);}
    // Feet stay in place during the upward movement, then both arms open.
    shape(ctx,`M269 ${h+45} Q238 ${218-24*q} 242 244 H273 L294 ${h+32} M301 ${h+32} Q345 ${218-24*q} 346 244 H320 L295 ${h+47}`,'#a29475',ink,2.4);
    shape(ctx,'M239 243 H274 L281 255 H225 Z M319 243 H350 L365 255 H316 Z','#cbb28e',ink,2);
    shape(ctx,`M287 ${headY+18} H303 V${h-30} H287 Z`,skin,ink,1.6);
    shape(ctx,`M264 ${h-32} Q293 ${h-46} 326 ${h-32} L339 ${h+40} Q300 ${h+57} 253 ${h+40}Z`,'#b4bda0',ink,2.5);
    ellipse(ctx,295,headY,20,25,skin);shape(ctx,`M276 ${headY-5} Q266 ${headY-34} 301 ${headY-31} Q324 ${headY-25} 314 ${headY-5} L308 ${headY-16} Q293 ${headY-10} 277 ${headY-5}Z`,'#334539',ink,2);
    ellipse(ctx,287,headY+1,2,1.6,ink);ellipse(ctx,303,headY+1,2,1.6,ink);shape(ctx,`M291 ${headY+11} Q295 ${headY+13} 301 ${headY+11}`,null,'#765e45',1.3);
    const xl=245-76*q,xr=345+76*q,hy=h+20-36*q;
    shape(ctx,`M267 ${h-22} Q240 ${h} ${xl} ${hy} M323 ${h-22} Q350 ${h} ${xr} ${hy}`,null,ink,24);
    shape(ctx,`M267 ${h-22} Q240 ${h} ${xl} ${hy} M323 ${h-22} Q350 ${h} ${xr} ${hy}`,null,'#bfc4a7',19);
    ellipse(ctx,xl,hy,10,6,skin);ellipse(ctx,xr,hy,10,6,skin);
    shape(ctx,'M221 255 H368',null,'#dfc291',3);
  }
  function restlessDog(ctx,t,scenery=true){
    const f=Math.sin(t*2.4),x=302+75*f,dir=Math.cos(t*2.4)>0?1:-1,step=Math.sin(t*11)*15;
    if(scenery){backdrop(ctx,true);ellipse(ctx,302,259,218,9,'#101c15aa');shape(ctx,'M80 256 H515 M85 226 Q98 205 113 225 M489 223 Q503 198 517 223',null,'#a5ae8b',2.2);}
    ctx.save();ctx.translate(x,180);ctx.scale(dir,1);
    // Four articulated legs, full muzzle, tail and ears read as a dog.
    shape(ctx,`M-68 -18 Q-48 -44 27 -33 Q54 -27 60 -8 L47 26 Q9 41 -52 27Z`,'#bc9970',ink,2.8);
    shape(ctx,`M-44 15 L-52 45 L${-59+step} 70 H${-38+step} L-32 47 -26 22 M26 17 L34 44 L${25-step} 70 H${47-step} L56 45 46 16`,'#a27e58',ink,2.1);
    shape(ctx,`M-25 20 L-21 45 L${-28-step} 68 H${-7-step} L-3 44 0 20 M44 12 L53 45 L${53+step} 69 H${73+step} L70 44 62 8`,'#cba77c',ink,2.2);
    shape(ctx,'M42 -29 Q59 -58 79 -53 L101 -39 111 -17 90 -8 75 8 49 -4Z','#c7a77e',ink,2.5);
    shape(ctx,`M60 -47 L54 ${-82+7*f} L80 -56 M80 -53 L90 ${-76-7*f} L100 -44`,'#8d6a48',ink,2.4);
    ellipse(ctx,88,-34,3.8,3.4,ink);ellipse(ctx,109,-19,4,4,ink);shape(ctx,'M88 -13 Q101 -10 108 -14 L102 -3 Q95 3 89 -5Z','#785c45',ink,1.3);ellipse(ctx,100,-4,5,3,'#d0a18b');
    shape(ctx,`M-65 -14 Q-108 -35 -94 ${-67+17*f} Q-86 -84 -74 -69`,null,ink,12);shape(ctx,`M-65 -14 Q-108 -35 -94 ${-67+17*f} Q-86 -84 -74 -69`,null,'#b9986f',8);
    ctx.restore();
    if(scenery)for(let i=0;i<3;i++)shape(ctx,`M${x-dir*(105+i*15)} ${236+i*4} l${-dir*9} 3`,null,'#dbc18c80',1.8);
  }
  function leaveSeat(ctx,t,scenery=true){
    const q=settle(Math.max(0,t-.4),2.6),x=265+195*q,headY=143-45*q;
    if(scenery){backdrop(ctx,true);shape(ctx,'M66 68 H533 M91 68 V252 M510 68 V252 M465 108 H510 V250',null,'#ba9e74',5);ellipse(ctx,296,260,218,9,'#101b15aa');}
    shape(ctx,'M78 217 H290 L306 236 H66Z','#8f7755','#cdb486',2.4);
    for(let i=0;i<9;i++)shape(ctx,`M${86+i*22} 220 l10 13`,null,'#b79c74',1.2);
    shape(ctx,'M88 165 H209 L219 185 H79 Z M94 185 V220 M203 185 V220','#a88d63','#d3b582',2.2);
    shape(ctx,'M120 135 Q145 140 171 135 L163 160 Q145 167 128 160Z','#b9a27c',ink,2);ellipse(ctx,145,136,25,5,'#766348');
    ellipse(ctx,183,155,13,5,'#bca37b');shape(ctx,'M171 155 L176 166 H190 L196 155','#9d845c',ink,1.6);
    profileHead(ctx,x,headY,1.08);
    shape(ctx,`M${x-26} ${headY+40} Q${x} ${headY+28} ${x+27} ${headY+42} L${x+38} ${headY+99} Q${x} ${headY+120} ${x-36} ${headY+96}Z`,'#abb69a',ink,2.6);
    const step=Math.sin(t*8)*15*q; const legStart=headY+94;
    shape(ctx,`M${x-23} ${legStart-10} L${x-44*(1-q)-29*q+step} ${230+16*q} H${x-7+step} L${x+5} ${legStart} M${x+8} ${legStart} L${x+18*(1-q)+20*q-step} ${230+16*q} H${x+43-step} L${x+27} ${legStart-10}`,'#aa9676',ink,2.1);
    shape(ctx,`M${x-28+step} ${229+16*q} h24 l10 9 h-39 Z M${x+20-step} ${229+16*q} h23 l10 9 h-39 Z`,'#d0b58f',ink,1.8);
    shape(ctx,`M${x+17} ${headY+47} Q${x+27} ${headY+73} ${x+20} ${headY+93}`,null,ink,19);shape(ctx,`M${x+17} ${headY+47} Q${x+27} ${headY+73} ${x+20} ${headY+93}`,null,'#c1c5ab',15);ellipse(ctx,x+20,headY+93,7,5,skin);
  }

  function ganRiverbank(ctx,t,scenery=true){
    const q=settle(t,2.5);
    if(scenery){backdrop(ctx,true);shape(ctx,'M18 152 Q151 126 246 152 Q318 185 600 166 L600 300 H0 Z','#426a65');
      for(let i=0;i<5;i++){const x=45+70*i+16*Math.sin(t*2+i);shape(ctx,`M${x} ${187+18*i} q24 -8 50 -1 q24 7 55 -1`,null,'#8fb6ad',2);}
      shape(ctx,'M320 172 Q358 154 416 161 T600 140 V300 H278 Q315 264 320 172Z','#8d7e57','#c2b486',2.3);
      shape(ctx,'M335 189 Q398 180 450 186 T587 171 M326 263 Q407 251 492 261 T588 249',null,'#a6a074',3);
      for(let i=0;i<6;i++){const x=348+i*44,y=186-5*(i%3);shape(ctx,`M${x} ${y} q-8 -22 -21 -31 m21 31 q12 -23 23 -25`,null,'#a8b880',2.5);}
    }
    // Lower the wood onto the bank, squat briefly, then stand up as the wood stays on the ground.
    const drop=settle(t,2.2),stand=settle(Math.max(0,t-2.15),.95);
    const x=423,y=151+79*drop,angle=-.19+.19*drop;
    ellipse(ctx,425,251,103,6,'#303a2a88');
    const lean=22*(1-stand),headX=492-lean,headY=68+50*drop-50*stand;
    ctx.save();ctx.translate(headX,headY);ctx.scale(-1,1);profileHead(ctx,0,0,1);ctx.restore();
    const hipY=184+26*drop-25*stand;
    shape(ctx,`M${headX-20} ${headY+38} Q${headX} ${headY+32} ${headX+26} ${headY+46} L531 ${hipY} Q487 ${hipY+14} 446 ${hipY} Z`,'#b9bc9e',ink,2.5);
    shape(ctx,`M458 ${hipY} L438 244 H464 L480 ${hipY+4} M483 ${hipY+4} L498 244 H520 L507 ${hipY-2}`,'#a9a087',ink,2.2);
    shape(ctx,'M436 244 H465 L466 253 H429 Z M496 244 H520 L528 253 H490 Z','#cfb48e',ink,1.8);
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,'M-92 -17 L65 -17 Q100 -5 64 19 L-92 19 Z','#b38857','#544734',2.4);
    for(let i=0;i<4;i++)shape(ctx,`M-77 ${-11+i*8} Q-33 ${-14+i*8} 61 ${-9+i*8}`,null,'#765738',1.8);
    ellipse(ctx,-88,1,22,19,'#caa272');ellipse(ctx,-88,1,15,12,'#a4784e');ellipse(ctx,-88,1,9,7,'#d2ae7c');
    ctx.restore();
    const hx=443+46*stand,hy=y-12-45*stand;
    shape(ctx,`M${headX-19} ${headY+48} Q${headX-38} ${headY+80} ${hx} ${hy}`,null,ink,21);
    shape(ctx,`M${headX-19} ${headY+48} Q${headX-38} ${headY+80} ${hx} ${hy}`,null,'#b8bca1',17);
    ellipse(ctx,hx,hy,8,6,skin);
    if(scenery){shape(ctx,'M319 172 Q313 231 279 300',null,'#e2cba1',2.4);for(let i=0;i<4;i++){const z=(i*51+t*25)%205;shape(ctx,`M${38+z} ${211+i*13} q14 -4 31 1`,null,'#b3c5b5',1.5);}}
  }

  function boundaryPlant(ctx,t,scenery=true){
    const q=settle(t,2.8);
    if(scenery){backdrop(ctx);shape(ctx,'M25 224 Q115 195 227 217 T578 225 L600 300 H0 Z','#41523c');shape(ctx,'M35 248 Q192 222 300 250 T573 241 M44 266 Q185 242 313 267 T558 262',null,'#8a916a',2.2);}
    function tree(x,y,k){
      ctx.save();ctx.translate(x,y);ctx.scale(k,k);
      shape(ctx,'M-20 4 Q-7 -6 -5 -51 Q-9 -79 -32 -100 L-23 -105 -1 -83 4 -144 14 -145 12 -85 44 -118 52 -111 15 -69 18 -11 35 4Z','#a98d60','#352b1e',2.7);
      shape(ctx,'M5 -9 Q3 -52 7 -79 M0 -82 L-26 -101 M10 -84 L48 -112',null,'#d1b27e',2);
      const branches=[[-28,-100],[-15,-78],[10,-141],[32,-100],[49,-115],[21,-67],[-4,-118]];
      for(const [i,[bx,by]] of branches.entries()){
        const r=8+10*q,dy=i%2?6:-5;
        ctx.save();ctx.translate(bx,by);ctx.rotate((i%3-1)*.45);
        ellipse(ctx,-r*.56,dy-r*.3,r*.8,r*.46,'#9eaf78');ellipse(ctx,r*.52,dy+r*.25,r*.79,r*.48,'#81975f');ellipse(ctx,0,-4,r*.45,r*.9,'#c2c793');ctx.restore();
      }
      ctx.restore();
    }
    shape(ctx,'M70 245 Q205 224 302 241 T531 238',null,'#c9ae7d',3.2);
    for(const x of [102,298,495])shape(ctx,`M${x-6} 223 L${x+4} 217 L${x+9} 247 L${x-8} 248Z`,'#b89c73',ink,1.6);
    tree(197,239,1.04);tree(398,240,.94);
    for(let i=0;i<5;i++){const x=145+i*57;shape(ctx,`M${x} 252 q-4 -8 -10 -9 m10 9 q4 -11 10 -10`,null,'#a9b67b',1.7);}
  }

  function callHu(ctx,t,scenery=true){
    const v=Math.max(0,Math.min(1,(t-.65)/2.45)),q=v*v*(3-2*v);
    if(scenery){
      backdrop(ctx,true);ellipse(ctx,303,262,240,10,'#101b15aa');
      shape(ctx,'M50 217 H248 V248 H50 Z','#9c815d','#d4b482',2.8);
      shape(ctx,'M222 229 H254 V242 H279 V250 H301',null,'#bf9e72',5);
      shape(ctx,'M56 250 H543 M314 257 H485',null,'#bda87d',1.5);
    }
    // Caller on a low platform, cup the hand at the mouth. The listener
    // turns towards him and approaches along the courtyard.
    profileHead(ctx,155,70,1.1);
    shape(ctx,'M125 109 Q154 98 182 113 L203 177 Q170 199 115 185 Z','#b7bda0',ink,2.5);
    shape(ctx,'M128 181 L118 215 H145 L158 183 M170 184 L179 215 H208 L192 178','#a7a085',ink,2.2);
    shape(ctx,'M114 213 H147 L153 222 H106 Z M177 213 H208 L218 222 H173 Z','#c5b18b',ink,2);
    const hy=83,go=settle(t,1.25);
    const handX=174+15*go,handY=129-41*go;
    shape(ctx,`M178 121 Q210 138 214 116 L${handX} ${handY}`,null,ink,23);
    shape(ctx,`M178 121 Q210 138 214 116 L${handX} ${handY}`,null,'#b4b99b',19);ellipse(ctx,handX,handY,9,6,skin);
    shape(ctx,`M${handX-4} ${handY-4} l7 -5 m-4 7 l9 -4`,null,skin,2.4);
    for(let i=0;i<3;i++){const a=(t*.9+i*.24)%1,x=203+a*108,y=82-22*a;
      ctx.globalAlpha=(1-a)*.85;shape(ctx,`M${x} ${y-12-11*a} Q${x+15+12*a} ${y} ${x} ${y+14+11*a}`,null,'#e1ca9b',2.2);ctx.globalAlpha=1;
    }
    const x=478-130*q;
    ctx.save();ctx.translate(x,105);ctx.scale(-1.02,1.02);profileHead(ctx,0,0,1);ctx.restore();
    shape(ctx,`M${x-24} 144 Q${x} 135 ${x+24} 146 L${x+33} 208 Q${x} 226 ${x-34} 208 Z`,'#c6ad85',ink,2.6);
    const swing=Math.sin(t*7)*(1-q)*9;
    shape(ctx,`M${x-17} 201 L${x-28+swing} 247 H${x-8+swing} L${x+2} 207 M${x+7} 207 L${x+20-swing} 247 H${x+42-swing} L${x+25} 201`,'#ac9a79',ink,2.2);
    shape(ctx,`M${x-27+swing} 246 h20 l-5 9 h-30 Z M${x+19-swing} 246 h21 l9 9 h-34 Z`,'#d4bd94',ink,2);
    const ax=x-44-14*q,ay=195-30*q;
    shape(ctx,`M${x-21} 151 Q${x-30} 177 ${ax} ${ay}`,null,ink,18);shape(ctx,`M${x-21} 151 Q${x-30} 177 ${ax} ${ay}`,null,'#b9ab89',14);ellipse(ctx,ax,ay,7,6,skin);
  }

  function shieldDisplay(ctx,t,scenery=true){
    const q=settle(t,2.7),x=157+145*q,y=175-13*q;
    if(scenery){
      backdrop(ctx,true);ellipse(ctx,256,264,214,10,'#111e16aa');
      shape(ctx,'M91 52 H217 V249 H91 Z',null,'#b39b78',6);
      shape(ctx,'M83 249 H126 M183 249 H228',null,'#b39b78',6);
      shape(ctx,'M94 58 H215 M95 245 H210',null,'#e4c998',1.5);
    }
    // Front-facing person reaches with both arms, then draws the board
    // in front of the torso; the lower hands remain behind the front face.
    ctx.save();ctx.translate(353,70);ctx.scale(-1.1,1.1);profileHead(ctx,0,0,1);ctx.restore();
    shape(ctx,'M322 112 Q350 100 380 115 L402 203 Q358 235 312 205 Z','#a7b49a',ink,2.7);
    shape(ctx,'M325 200 L313 251 L342 251 L352 208 M359 210 L377 251 H405 L388 203','#9c9375',ink,2);
    shape(ctx,'M308 250 L344 250 347 260 H299 Z M374 250 H407 L421 260 H373 Z','#c6b390',ink,2);
    ctx.save();ctx.lineCap='round';
    shape(ctx,`M323 126 Q293 150 ${x+42} ${y-17} M380 128 Q385 169 ${x+39} ${y+28}`,null,ink,24);
    shape(ctx,`M323 126 Q293 150 ${x+42} ${y-17} M380 128 Q385 169 ${x+39} ${y+28}`,null,'#aeb79c',19);
    ctx.restore();
    ctx.save();ctx.translate(x,y);ctx.rotate(-.08*(1-q));
    shape(ctx,'M-64 -96 Q0 -107 64 -96 L62 85 Q0 101 -62 85 Z','#a37d57',ink,4);
    shape(ctx,'M-56 -87 Q0 -96 56 -87 L54 79 Q0 91 -54 79 Z','#c9a778','#e9cb95',2.8);
    for(let i=-45;i<49;i+=15)shape(ctx,`M${i} -84 L${i} 81`,null,'#9a7956',1.2);
    shape(ctx,'M0 -90 V86 M-54 -4 H54',null,'#826f50',7);
    shape(ctx,'M-46 -79 H46 V69 H-46 Z',null,'#e4ca9b',2.2);
    for(let i of [-42,42])for(let j of [-72,64])ellipse(ctx,i,j,3,3,'#795f44');
    ctx.restore();
  }

  // One vessel is set apart from a row of others: the familiar later sense of 單.
  // The early implement-shaped glyph is discussed separately in the evidence chapter.
  function singleClan(ctx,t,scenery=true){
    const v=Math.min(1,t/2.75),q=v*v*(3-2*v),x=300+114*q,y=205-23*Math.sin(Math.PI*q);
    if(scenery){
      backdrop(ctx,true);ellipse(ctx,301,252,225,9,'#111c15aa');
      shape(ctx,'M77 239 H524 L509 262 H91 Z','#8f7352','#d0b181',2.5);
      shape(ctx,'M93 244 H510',null,'#e3c795',2);
    }
    function jar(cx,cy,shade=0){
      ctx.save();ctx.translate(cx,cy);
      const fill=shade?'#8a967d':'#c6a477';
      shape(ctx,'M-13 -38 H13 L12 -27 Q34 -14 27 20 Q22 31 0 34 Q-22 31 -27 20 Q-34 -14 -12 -27 Z',fill,ink,2.4);
      ellipse(ctx,0,-37,15,6,'#645841');ellipse(ctx,0,-38,10,3,'#28382d');
      shape(ctx,'M-25 -5 Q0 4 25 -5 M-25 5 Q0 14 25 5 M-19 21 Q0 28 19 21',null,'#ead0a0',1.6);
      shape(ctx,'M-18 -12 Q-22 4 -14 20',null,'#e5c399',1.8);
      ctx.restore();
    }
    for(const j of [105,169,233])jar(j,205,1);
    ctx.save();ctx.translate(500,72);ctx.scale(-.95,.95);profileHead(ctx,0,0,1);ctx.restore();
    shape(ctx,'M477 111 Q501 100 526 114 L547 222 Q514 239 471 224 Z','#a2ab8d',ink,2.2);
    shape(ctx,'M478 217 L473 263 H494 L505 225 M513 225 L526 263 H548 L536 217','#a8a184',ink,2.1);
    // A hand grips the rim and sets the selected vessel by itself.
    const hx=x+4,hy=y-43;
    shape(ctx,`M483 119 Q465 131 446 137 Q${hx+55} ${hy-13} ${hx+7} ${hy}`,null,ink,27);
    shape(ctx,`M483 119 Q465 131 446 137 Q${hx+55} ${hy-13} ${hx+7} ${hy}`,null,'#b4b99b',23);
    ellipse(ctx,hx+6,hy,10,8,skin);
    jar(x,y,0);
    shape(ctx,`M${hx-3} ${hy-4} q-10 4 -11 12 m15 -8 q-10 4 -9 13 m14 -10 q-9 5 -8 12`,null,skin,3.8);
    if(scenery&&q>.73){const a=Math.min(.48,(q-.73)*2);ctx.strokeStyle='rgba(233,199,143,'+a+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,205,44,60,0,0,Math.PI*2);ctx.stroke();}
  }

  function courtGovern(ctx,t,scenery=true){
    const q=settle(t,2.6),bookX=255+72*q,bookY=158+14*q;
    if(scenery){
      backdrop(ctx,true);shape(ctx,'M77 64 H523 M108 64 V250 M492 64 V250 M67 250 H540',null,'#c7a776',4.5);
      shape(ctx,'M84 58 L300 25 519 58 Z','#827055','#d9bd89',2);
      ellipse(ctx,307,259,224,9,'#101c15aa');
    }
    // Seated official, messenger kneels with a document, both arms
    // move with the same shared document during the handover.
    ctx.save();ctx.translate(393,86);ctx.scale(-1.15,1.15);profileHead(ctx,0,0,1);ctx.restore();
    shape(ctx,'M365 74 L379 48 412 52 420 76 Z','#827154','#d3b681',2.3);
    shape(ctx,'M362 117 Q393 105 420 119 L450 199 386 220 348 184 Z','#b7b59b',ink,2.4);
    shape(ctx,'M367 194 Q410 186 431 216 L448 239 H367 Q347 232 349 220 Z','#9e9b7c',ink,2);
    profileHead(ctx,199,111,1.05);
    shape(ctx,'M172 143 Q197 133 221 147 L238 201 Q208 224 164 201 Z','#9ea68b',ink,2.5);
    shape(ctx,'M166 196 Q141 222 158 243 H227 Q238 235 213 228 L194 218 L215 202 Z','#bba480',ink,2);
    shape(ctx,`M219 151 Q235 177 ${bookX-22} ${bookY+4} M367 131 Q362 155 ${bookX+27} ${bookY+5}`,null,ink,21);
    shape(ctx,`M219 151 Q235 177 ${bookX-22} ${bookY+4} M367 131 Q362 155 ${bookX+27} ${bookY+5}`,null,'#b9bca2',16);
    ellipse(ctx,bookX-22,bookY+4,8,6,skin);ellipse(ctx,bookX+27,bookY+5,8,6,skin);
    if(q>.78)shape(ctx,`M190 165 Q205 182 212 194`,null,'#b9bca2',12);
    ctx.save();ctx.translate(bookX,bookY);ctx.rotate(.15-.25*q);
    shape(ctx,'M-26 -19 H26 V17 H-26 Z','#d5b784',ink,2.3);
    for(let i=-21;i<25;i+=6){shape(ctx,`M${i} -16 V14`,null,'#9c7b50',.9);for(let j=-11;j<10;j+=7)shape(ctx,`M${i+1} ${j} l3 1`,null,'#5b543e',1.1);}
    ctx.restore();
    shape(ctx,'M285 201 H456 L465 213 H278 Z','#a2845e','#e4c18a',2.5);
    shape(ctx,'M292 213 V250 M449 213 V250',null,'#ae936c',9);
  }

  // A jointed teaching model: the right arm flexes while the adjacent
  // bone ends keep contact. The enlarged joint shows the supporting bones.
  function boneSupport(ctx,t,scenery=true){
    const q=settle(t,2.9),angle=-1.26*q;
    if(scenery){
      backdrop(ctx);ellipse(ctx,210,274,135,10,'#101b1488');
      ellipse(ctx,440,158,125,122,'#31463b');
      shape(ctx,'M330 65 Q405 19 492 49 M529 216 Q475 282 384 262',null,'#d3bc902e',2);
    }
    const ivory='#e7ddc1',edge='#625f4d',lit='#fff2d5',joint='#b3a382';
    function longBone(x1,y1,x2,y2,w){
      const d=Math.hypot(x2-x1,y2-y1);
      ctx.save();ctx.translate(x1,y1);ctx.rotate(Math.atan2(y2-y1,x2-x1)-Math.PI/2);
      shape(ctx,`M0 -5 C-${w*1.35} -10 -${w*1.65} 1 -${w*.56} 9 L-${w*.35} ${d-10} C-${w*1.6} ${d-3} -${w*1.1} ${d+8} 0 ${d+5} C${w*1.1} ${d+8} ${w*1.6} ${d-3} ${w*.35} ${d-10} L${w*.56} 9 C${w*1.65} 1 ${w*1.35} -10 0 -5Z`,ivory,edge,1.5);
      shape(ctx,`M-${w*.25} 12 L-${w*.18} ${d-13}`,null,lit,1.8);
      ctx.restore();
    }
    // Anatomical model in profile-front view.
    ellipse(ctx,200,44,22,26,ivory);shape(ctx,'M185 45 Q200 53 215 45 M189 59 L191 68 Q200 76 209 68 L211 59',ivory,edge,1.6);
    ellipse(ctx,192,41,5,4,edge);ellipse(ctx,208,41,5,4,edge);shape(ctx,'M198 49 L202 49 200 53Z',edge);
    longBone(200,73,200,159,5);
    for(let i=0;i<6;i++){
      let y=84+i*8,w=29-i*1.1;
      shape(ctx,`M200 ${y} Q${200-w} ${y-7} ${200-w} ${y+6} Q${200-w} ${y+16} 200 ${y+11} Q${200+w} ${y+16} ${200+w} ${y+6} Q${200+w} ${y-7} 200 ${y}`,null,ivory,3.5);
    }
    shape(ctx,'M176 148 Q181 142 200 154 Q219 142 224 148 L229 167 Q222 183 211 178 L200 170 189 178 Q178 183 171 167 Z',ivory,edge,2);
    ellipse(ctx,183,164,7,8,'#465448');ellipse(ctx,217,164,7,8,'#465448');
    longBone(182,175,175,217,7);longBone(218,175,225,217,7);
    longBone(174,220,169,263,6);longBone(226,220,231,263,6);
    shape(ctx,'M167 261 L157 268 Q153 273 177 273 L181 267 M231 261 L241 268 Q245 273 222 273 L219 267',ivory,edge,1.7);
    longBone(171,82,144,132,6);longBone(144,134,132,181,5);ellipse(ctx,129,185,7,10,ivory);
    longBone(229,82,264,135,7);
    const handX=264+Math.sin(-angle)*56,handY=135+Math.cos(angle)*56;
    longBone(264,135,handX,handY,6);ellipse(ctx,264,135,9,8,joint);ellipse(ctx,handX,handY,7,10,ivory);
    // Enlargement: the humerus and forearm meet and pivot at the elbow.
    if(scenery)shape(ctx,'M275 130 Q318 113 343 112 M277 147 Q313 199 344 213',null,'#c3ae7990',1.7);
    const ex=430,ey=155;
    longBone(374,64,ex,ey,15);
    const fx=ex+Math.sin(-angle)*92,fy=ey+Math.cos(angle)*92;
    longBone(ex-4,ey+5,fx-8,fy+3,11);
    longBone(ex+7,ey+5,fx+6,fy,7);
    ellipse(ctx,ex,ey,15,13,joint);ellipse(ctx,ex-3,ey-2,10,8,'#f1dfb4');shape(ctx,`M${ex-11} ${ey+9} Q${ex} ${ey+16} ${ex+12} ${ey+7}`,null,edge,2.4);
  }

  // 叀 is interpreted as a spinning whorl gathering three strands of silk.
  // This is the earlier form of 惠; the later witnessed forms add the heart.
  function huiThreadWhorl(ctx,t,scenery=true){
    const q=settle(t,2.8),rot=t*4.8,cx=294;
    if(scenery){
      backdrop(ctx,true);ellipse(ctx,302,264,218,10,'#101b1488');
      shape(ctx,'M72 264 H536 M81 271 H500',null,'#a89575',1.6);
    }
    // Low wooden rack keeps the three hanks separated above the central whorl.
    shape(ctx,'M150 32 H423 M164 36 V253 M410 36 V253 M145 254 H430',null,'#ba956b',9);
    shape(ctx,'M147 32 H425 M165 43 V247 M411 44 V247',null,'#f0cfa0',1.9);
    shape(ctx,'M146 250 H191 L195 262 H141 Z M392 250 H434 L439 262 H388 Z','#856745','#c9a776',2);
    const colors=['#e9d7a9','#d8c2a0','#f0e0bd'];
    for(let i=0;i<3;i++){
      const x=222+i*72;
      shape(ctx,`M${x} 35 V47`,null,'#ba956b',2.8);
      ellipse(ctx,x,54,7,4,'#ad8960');
      // Distinct looped skeins, not geometric spare wheels.
      for(let j=0;j<5;j++){
        const dx=(j-2)*3.3;
        shape(ctx,`M${x+dx} 50 C${x-30+dx} 62 ${x-20+dx} 90 ${x+dx} 104 C${x+20+dx} 90 ${x+30+dx} 62 ${x+dx} 50 Z`,null,colors[i],1.75);
      }
      shape(ctx,`M${x-14} 77 H${x+14}`,null,'#b68f64',3);
    }
    // Axle and weighted face; rotating decorated face makes winding obvious.
    shape(ctx,`M${cx-5} 118 H${cx+5} V243 L${cx} 253 L${cx-5} 243 Z`,'#ad8359','#e8c99a',1.8);
    ellipse(ctx,cx,185,58,13,'#916e4d');
    ellipse(ctx,cx,181,58,13,'#bc9a6d');
    ellipse(ctx,cx,181,43,8,'#d9b98b');
    for(let k=0;k<8;k++){const a=rot+k*Math.PI/4;
      ellipse(ctx,cx+Math.cos(a)*48,181+Math.sin(a)*9,3.4,1.6,'#715938');
    }
    const convergence=137+12*q;
    for(let i=0;i<3;i++){
      const x=222+i*72,tw=3*Math.sin(t*4+i);
      shape(ctx,`M${x} 104 C${x} 118 ${cx+(i-1)*22+tw} 129 ${cx+(i-1)*2.2} ${convergence}`,null,colors[i],2.2);
      shape(ctx,`M${cx+(i-1)*2.2} ${convergence} Q${cx+5*Math.sin(rot+i)} 165 ${cx+(i-1)*3} 180`,null,colors[i],2.3);
    }
    for(let i=0;i<Math.floor(6+9*q);i++){const y=193+i*3.1;
      shape(ctx,`M${cx-10} ${y} Q${cx+6*Math.sin(rot+i)} ${y-3} ${cx+10} ${y}`,null,colors[i%3],1.7);
    }
    // A kneeling spinner guides the joining threads and turns the axle with
    // the other hand. Hands remain attached to the tools as the rack is still.
    ctx.save();ctx.translate(442,0);ctx.scale(-1,1);
    shape(ctx,'M8 198 Q-21 209 -25 243 L-2 260 H58 Q63 252 46 245 L20 234 L23 202 Z','#a18d70',ink,2);
    shape(ctx,'M1 244 Q23 227 46 242 Q61 248 54 257 H7 Z','#beac8a',ink,2);
    shape(ctx,'M-24 127 Q2 117 19 137 L32 197 Q18 220 -21 211 L-31 186 Z','#c4c6a6',ink,2);
    shape(ctx,'M-19 131 L15 161 M-27 188 Q0 194 28 186',null,'#978465',3);
    profileHead(ctx,9,102,.86);
    ctx.restore();
    const gx=cx+8,gy=convergence-2,tx=cx+12,ty=212+2*Math.sin(rot);
    shape(ctx,`M419 144 Q403 163 384 165 Q353 159 ${gx+16} ${gy+6} L${gx} ${gy}`,null,ink,19);
    shape(ctx,`M419 144 Q403 163 384 165 Q353 159 ${gx+16} ${gy+6} L${gx} ${gy}`,null,'#b5b79a',16);ellipse(ctx,gx,gy,6.2,4.8,skin);shape(ctx,`M${gx-2} ${gy-3} l-6 3 m6 2 l-6 2`,null,skin,2.3);
    shape(ctx,`M431 157 Q422 201 394 218 Q364 228 ${tx+16} ${ty+5} L${tx} ${ty}`,null,ink,19);
    shape(ctx,`M431 157 Q422 201 394 218 Q364 228 ${tx+16} ${ty+5} L${tx} ${ty}`,null,'#c0c2a3',16);
    ellipse(ctx,tx,ty,7,5.4,skin);shape(ctx,`M${tx-6} ${ty-1} l-5 3 m5 2 l-6 2`,null,skin,2.5);
  }

  function more29NeckHigh(ctx,t,scenery=true){
    let q=settle(t,2.6);
    if(scenery){backdrop(ctx);ellipse(ctx,300,269,161,9,'#10191277');shape(ctx,'M68 260 Q170 217 285 251 T532 258',null,'#9d9671',1.3);}
    // A close shoulder-and-head study, with a real neck between shoulders and jaw.
    shape(ctx,'M113 294 Q135 236 170 207 Q205 179 254 179 L319 172 Q355 183 380 208 Q404 237 459 293 Z','#a8ac91','#d4c7a3',2);
    shape(ctx,'M173 213 Q200 236 244 249 L300 298 M353 200 Q326 242 295 254',null,'#d7c49b',6);
    shape(ctx,'M247 167 L236 211 Q279 254 318 211 L315 158 Z',skin,ink,2);
    ctx.save();ctx.translate(282,164);ctx.rotate(-q*.47-.03);ctx.scale(2.2,2.2);profileHead(ctx,0,-25,1.0);ctx.restore();
    // Neck contour, jaw shadow and sternomastoid stay attached through tilt.
    shape(ctx,`M250 175 Q${258+q*12} ${190-q*13} 291 214 M312 173 Q${307+q*14} 191 303 215`,null,'#a17b59',2.3);
    if(scenery){shape(ctx,'M80 182 H112 M82 189 H104',null,'#a5a18755',1.5);}
  }
  function more29Calendar(ctx,t,scenery=true){
    const q=settle(t,2.85),selected=6,top=83;
    if(scenery){backdrop(ctx);shape(ctx,'M56 54 Q296 44 544 54 L560 263 H40 Z','#71644b','#af9870',2);ellipse(ctx,305,261,255,8,'#0f17115e');}
    // Ten distinct bamboo tally slips, seventh progressively illuminated.
    for(let i=0;i<10;i++){const x=90+i*45,active=i===selected;
      shape(ctx,`M${x} ${top} Q${x+15} 75 ${x+31} ${top} L${x+33} 248 Q${x+16} 255 ${x} 248 Z`,active?'#e6c383':'#b49c69','#e6d3a7',1.7);
      shape(ctx,`M${x+3} 94 V237 M${x+28} 94 V237`,null,'#826a48',.9);
      ellipse(ctx,x+15,100,3,3,'#776344');for(let j=0;j<=i%5;j++)shape(ctx,`M${x+8} ${130+j*11} h15`,null,'#6a5941',1.7);
      if(i<=Math.min(selected,Math.floor(q*7))&&(!active||q>.74)){shape(ctx,`M${x+10} 219 l5 5 9 -13`,null,active?'#6d3e2e':'#786747',2.8);}
    }
    const x=90+45*Math.min(6,Math.floor(q*7))+15,y=203+21*Math.sin(q*3);
    // Writer's hand and brush nib touch the corresponding slip.
    shape(ctx,`M522 12 Q489 20 ${x+36} ${y-89} L${x+50} ${y-58} Q497 70 552 65 Z`,'#9aab94',ink,2);
    shape(ctx,`M${x+45} ${y-84} Q${x+26} ${y-80} ${x+16} ${y-64} Q${x+6} ${y-47} ${x+20} ${y-46} L${x+43} ${y-61} Z`,skin,ink,2);
    shape(ctx,`M${x+26} ${y-83} L${x-2} ${y-10}`,null,'#caa572',8);
    shape(ctx,`M${x-5} ${y-13} Q${x-9} ${y+1} ${x-2} ${y+6} Q${x+3} ${y-4} ${x+5} ${y-11} Z`,'#3d4234',ink,1.5);
    shape(ctx,'M76 112 H542 M76 237 H542',null,'#7c5c3d',2);
  }
  function more29BigTalk(ctx,t,scenery=true){
    const q=settle(t,2.3),wave=Math.sin(t*4);
    if(scenery){backdrop(ctx,true);ellipse(ctx,288,259,213,7,'#131d1377');shape(ctx,'M100 250 L488 250 520 265 H78 Z','#857656','#c9b28a',1.2);}
    function sitting(x,flip,scale,color,voice){
      ctx.save();ctx.translate(x,258);ctx.scale(flip*scale,scale);
      shape(ctx,'M-34 -44 Q-37 -64 5 -68 L40 -42 Q66 -29 79 -14 Q74 -2 45 -3 L-29 -8 Q-45 -15 -34 -44 Z','#a38e6e',ink,2);
      shape(ctx,'M1 -21 Q35 -33 45 -12 L75 -10 L76 -2 H12 Z','#6f644f',ink,1.8);
      shape(ctx,'M-32 -126 Q-4 -143 28 -120 L40 -49 Q4 -32 -43 -56 L-45 -93 Z',color,ink,2);
      shape(ctx,'M-30 -124 L5 -97 18 -127 M-37 -56 Q4 -42 31 -54',null,'#d8c49d',3);
      ctx.save();ctx.translate(6,-161);ctx.rotate(voice?-q*.1:.06);profileHead(ctx,0,0,1.1);if(voice)ellipse(ctx,21,14,4+Math.abs(wave)*2,3.2,'#3a3025');ctx.restore();
      let hx=voice?65+12*wave:46,hy=voice?-113-21*q-8*wave:-58;
      shape(ctx,`M20 -117 Q40 -117 39 -85 Q43 ${hy+10} ${hx} ${hy} L${hx+5} ${hy+12} Q39 -65 20 -76 L10 -111 Z`,color,ink,2);
      ellipse(ctx,hx+4,hy+2,8,6,skin);
      shape(ctx,'M-32 -114 Q-47 -93 -26 -66 L12 -60 L15 -70 -12 -82 -13 -115 Z',color,ink,1.8);ellipse(ctx,14,-65,8,5,skin);
      if(voice){for(let i=0;i<3;i++){let sx=42+i*14+q*4;shape(ctx,`M${sx} -157 q${7+i*3} 5 0 ${18+i*6}`,null,'#dfc49d',2.5);}}
      ctx.restore();
    }
    sitting(185,1,1.02,'#a4ae96',true);sitting(430,-1,.94,'#c5af8b',false);
  }
  function more29LuoRiver(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);shape(ctx,'M0 158 L55 73 107 111 158 22 224 93 270 54 330 112 390 39 456 102 510 52 600 121 V300 H0Z','#475e4b');shape(ctx,'M0 190 L72 114 130 137 180 94 247 150 314 118 378 166 452 109 528 142 600 101 V300 H0Z','#64745a');shape(ctx,'M0 206 Q123 177 212 198 T407 197 Q535 157 600 184 V300 H0Z','#89916b');}
    // A broad meandering river with connected tributary, stone banks and continuous ripples.
    shape(ctx,'M303 67 Q274 102 300 123 Q350 150 266 172 Q175 195 248 222 Q313 249 188 300 H375 Q444 251 379 221 Q329 196 374 180 Q426 157 358 122 Q328 90 342 67 Z','#668e8a','#c5c8ab',2.2);
    shape(ctx,'M430 94 Q465 113 417 137 Q380 156 371 165 L385 179 Q416 158 443 145 Q495 121 459 94 Z','#719797','#c4cbb0',1.5);
    shape(ctx,'M303 67 Q277 101 301 122 Q347 148 266 171 Q176 196 248 222 Q310 250 190 300 M342 67 Q329 91 359 123 Q425 157 373 179 Q329 196 380 222 Q444 251 375 300',null,'#ddd0a4',2.4);
    for(let i=0;i<11;i++){let y=80+(i*23+t*22)%206,x=320+22*Math.sin(y*.052),width=13+(y-80)*.17;
      if(y>179)x=300+38*Math.sin(y*.06);shape(ctx,`M${x-width} ${y} q${width} 4 ${2*width} -1`,null,'#d9e6c4a0',1.6);}
    for(let i=0;i<6;i++){let x=446-i*9,y=102+i*9;shape(ctx,`M${x-9} ${y} q9 3 18 1`,null,'#c9e1c6',1.2);}
    if(scenery){for(let i=0;i<8;i++){let x=40+i*24,y=226+i%3*13;shape(ctx,`M${x} ${y} q-3 -24 -8 -33 m8 33 q3 -18 12 -31`,null,'#acb57d',3);}
      for(let i=0;i<6;i++){let x=446+i*22,y=207+i%3*16;shape(ctx,`M${x} ${y} q-2 -22 -12 -31 m12 31 q5 -27 13 -35`,null,'#bac08c',2.3);}
      for(let i=0;i<4;i++){let y=223+i*14;shape(ctx,`M28 ${y} Q97 ${y-13} 160 ${y}`,null,'#bbaf7d',1.7);}}
  }
  function more29Lead(ctx,t,scenery=true){
    const q=settle(t,3.05),leadX=360+55*q,followX=206+55*q,ground=248,lift=6*Math.sin(t*5);
    if(scenery){backdrop(ctx,true);shape(ctx,'M0 205 Q116 143 202 193 Q359 148 600 184 V300 H0 Z','#4f614c');shape(ctx,'M55 248 L148 235 248 252 338 230 448 250 560 238',null,'#baa57b',2);for(let j=0;j<7;j++)ellipse(ctx,130+j*66,260+j%2*4,6,3,'#a59c77');}
    function walker(x,flip,faceBack,color,step){
      ctx.save();ctx.translate(x,ground);
      let s=Math.sin(t*5+step),leg=19*s;for(let j=0;j<2;j++){let dx=(j?leg:-leg),hy=-Math.max(0,(j?1:-1)*Math.cos(t*5+step))*9;shape(ctx,`M${j?9:-10} -76 Q${dx*.7} -39 ${dx} ${hy-4}`,null,ink,15);shape(ctx,`M${j?9:-10} -76 Q${dx*.7} -39 ${dx} ${hy-4}`,null,j?'#c9af85':'#a39a78',11);shape(ctx,`M${dx-4} ${hy-3} h14`,null,'#736048',7);}
      shape(ctx,'M-28 -145 Q1 -155 28 -139 L35 -77 Q1 -61 -35 -76 Z',color,ink,2);
      shape(ctx,'M-25 -142 L5 -120 17 -145 M-28 -83 Q0 -75 31 -84',null,'#d2bf92',3);
      ctx.save();ctx.translate(0,-175);ctx.scale(faceBack?-1:1,1);profileHead(ctx,0,0,1);ctx.restore();
      const other=flip*24;shape(ctx,`M${other} -135 q${flip*17} 15 ${flip*12} 41 l${flip*15} 18`,null,ink,15);shape(ctx,`M${other} -135 q${flip*17} 15 ${flip*12} 41 l${flip*15} 18`,null,color,12);ellipse(ctx,other+flip*27,-76,7,6,skin);
      ctx.restore();
    }
    walker(leadX,1,true,'#bcae8b',0);walker(followX,-1,false,'#a3ae95',1.2);
    const handX=(leadX+followX)/2,handY=ground-118+lift;
    shape(ctx,`M${followX+18} ${ground-135} Q${followX+52} ${ground-128} ${handX} ${handY}`,null,ink,17);shape(ctx,`M${followX+18} ${ground-135} Q${followX+52} ${ground-128} ${handX} ${handY}`,null,'#a3ae95',13);
    shape(ctx,`M${leadX-18} ${ground-135} Q${leadX-53} ${ground-128} ${handX} ${handY}`,null,ink,17);shape(ctx,`M${leadX-18} ${ground-135} Q${leadX-53} ${ground-128} ${handX} ${handY}`,null,'#bcae8b',13);
    ellipse(ctx,handX-3,handY,10,6,skin);ellipse(ctx,handX+4,handY+2,8,6,'#c89973');
    shape(ctx,`M${handX-3} ${handY-4} l9 5 m-5 2 l7 0`,null,'#8f6e50',1.5);
  }
  function more29Frontier(ctx,t,scenery=true){
    const q=settle(t,3.15);
    if(scenery){backdrop(ctx);shape(ctx,'M0 182 Q81 94 182 149 Q234 104 302 156 Q401 85 600 142 V300 H0Z','#4c624e');shape(ctx,'M0 209 Q94 159 179 194 T395 184 T600 169 V300 H0Z','#687858');}
    // The distant walled town is separate from the granary beside its surrounding fields.
    shape(ctx,'M58 99 H213 V161 H58Z','#9a896d','#c9b397',1.8);
    for(let x=61;x<212;x+=26){shape(ctx,`M${x} 98 v-10 h17 v10`,null,'#c7ad83',5);}
    shape(ctx,'M115 161 V132 Q135 104 156 132 V161 Z','#29382e','#bca27b',2);
    for(let y=113;y<158;y+=14)shape(ctx,`M62 ${y} H114 M157 ${y} H211`,null,'#736a55',1.2);
    shape(ctx,'M335 116 L471 116 485 235 H321 Z','#ba9b6f','#e0c597',2);shape(ctx,'M310 116 L400 58 498 116 L486 127 399 80 322 129 Z','#876e4b','#d0ae77',2.3);
    for(let i=0;i<7;i++)shape(ctx,`M${341+i*19} 133 V213`,null,'#806a49',1.8);
    shape(ctx,'M322 215 H485 V234 H322 Z M337 233 H349 V262 H337 Z M461 233 H473 V262 H461 Z','#806a4c','#ba9d70',2);
    shape(ctx,'M382 148 H431 V203 H382 Z','#403c2e','#b29a73',2);shape(ctx,'M366 233 H441 L461 244 H350Z','#a28b64','#c6b08a',1.6);
    if(scenery){for(let i=0;i<5;i++){let y=200+i*15;shape(ctx,`M22 ${y} Q117 ${y-24} 231 ${y} T321 ${y-14}`,null,'#b7a97a',1.6);for(let j=0;j<5;j++){let x=28+j*45;shape(ctx,`M${x} ${y} l-5 -12 m5 12 l6 -11`,null,'#c6bb82',1.2);}}}
    let x=234+65*q,y=258;
    ctx.save();ctx.translate(x,y);let step=Math.sin(t*5);shape(ctx,`M-8 -52 Q-13 -26 ${-18*step} 0 M5 -52 Q18 -24 ${18*step} 0`,null,'#c3ac89',9);
    shape(ctx,'M-18 -103 Q5 -109 23 -95 L27 -56 Q1 -45 -25 -57 Z','#a1ab8f',ink,1.6);ctx.save();profileHead(ctx,0,-121,.75);ctx.restore();
    // Woven basket with ears of grain held by both forearms.
    shape(ctx,'M28 -92 H74 L67 -58 Q52 -49 36 -58 Z','#b89b65','#e2cca0',1.7);for(let i=0;i<5;i++)shape(ctx,`M${34+i*8} -93 l-4 -22 m4 22 l8 -26`,null,'#c7b878',2.2);
    for(let i=0;i<4;i++)shape(ctx,`M34 ${-83+i*6} H69`,null,'#7b6947',1.2);shape(ctx,'M13 -100 Q29 -94 32 -77 L62 -73 M-17 -97 Q-21 -76 8 -65 L43 -64',null,'#c4b18e',9);ellipse(ctx,62,-73,6,5,skin);ellipse(ctx,43,-64,6,5,skin);ctx.restore();
  }
  function more29Stairs(ctx,t,scenery=true){
    const q=settle(t,3.3),stepW=61,stepH=21,baseX=140,baseY=264;
    if(scenery){backdrop(ctx);shape(ctx,'M0 239 Q113 167 224 216 Q348 120 600 176 V300 H0 Z','#4b604b');ellipse(ctx,301,269,231,9,'#141e135e');}
    // Masonry stair treads and risers seen from the side, with a shallow perspective lip.
    let d=`M${baseX} ${baseY}`;for(let i=0;i<5;i++)d+=` h${stepW} v${-stepH}`;d+=' h86 v105 Z';
    shape(ctx,d,'#a4987a','#ded0a8',2);for(let i=0;i<5;i++){let x=baseX+i*stepW,y=baseY-i*stepH;shape(ctx,`M${x} ${y} l22 -10 h${stepW} l-22 10 Z`,'#c5b38f','#e5d0a6',1.5);shape(ctx,`M${x+stepW} ${y} v${-stepH}`,null,'#746b54',2);shape(ctx,`M${x+stepW-2} ${y+8} H${x+3}`,null,'#87785e',1);}
    // Walking uphill, each foot moves from one tread to the next without passing through the steps.
    let progress=q*3.95,i=Math.min(3,Math.floor(progress)),f=progress-i;
    const rearX=baseX+stepW*i+21,rearY=baseY-i*stepH,frontX=rearX+stepW,frontY=rearY-stepH;
    let bodyX=rearX+23+f*46,bodyY=rearY-66-f*stepH;
    const footX=rearX+f*stepW,footY=rearY-f*stepH-14*Math.sin(f*Math.PI);
    shape(ctx,`M${bodyX-8} ${bodyY} Q${bodyX-23} ${bodyY+35} ${footX} ${footY-4}`,null,ink,14);shape(ctx,`M${bodyX-8} ${bodyY} Q${bodyX-23} ${bodyY+35} ${footX} ${footY-4}`,null,'#a99b79',10);
    shape(ctx,`M${bodyX+7} ${bodyY} Q${bodyX+24} ${bodyY+25} ${frontX} ${frontY-4}`,null,ink,15);shape(ctx,`M${bodyX+7} ${bodyY} Q${bodyX+24} ${bodyY+25} ${frontX} ${frontY-4}`,null,'#d3b38e',11);
    shape(ctx,`M${footX-3} ${footY-3} h15 M${frontX-3} ${frontY-3} h15`,null,'#64513b',7);
    ctx.save();ctx.translate(bodyX,bodyY);shape(ctx,'M-24 -55 Q4 -70 27 -50 L33 4 Q2 18 -32 1 Z','#9eac93',ink,2);
    shape(ctx,'M-21 -56 L4 -34 17 -56 M-25 2 Q4 10 28 2',null,'#d8c39c',2.5);profileHead(ctx,0,-65,.67);
    shape(ctx,'M19 -49 Q39 -42 31 -22 L49 -13',null,ink,14);shape(ctx,'M19 -49 Q39 -42 31 -22 L49 -13',null,'#a9b19a',10);ellipse(ctx,50,-13,6,5,skin);ctx.restore();
  }

  function more29Sprout(ctx,t,scenery=true){
    const q=settle(t,3),tipY=198-124*q,tipX=300+32*q;
    if(scenery){backdrop(ctx);shape(ctx,'M0 202 Q118 186 231 198 Q347 211 600 193 V300H0Z','#675d42');for(let i=0;i<12;i++){let x=33+i*47;ellipse(ctx,x,208+(i%4)*19,6,3,'#8d7b55');}}
    // Split seed casing below ground, thread-like roots and a bending living shoot.
    ellipse(ctx,284,224,25,14,'#b7a06a');shape(ctx,'M263 219 Q284 204 306 220 L285 229 Z','#d4bd7e','#ebd39e',1.8);
    shape(ctx,'M280 232 Q271 256 246 273 M288 231 Q307 258 317 280 M273 248 l-11 5 -9 13 M301 252 l13 -5 8 7',null,'#c4ae81',2.8);
    shape(ctx,`M283 219 Q258 194 288 ${190-44*q} Q${tipX+18} ${tipY+36} ${tipX} ${tipY}`,null,'#3c634a',13);
    shape(ctx,`M283 219 Q258 194 288 ${190-44*q} Q${tipX+18} ${tipY+36} ${tipX} ${tipY}`,null,'#a9b97c',8);
    ctx.save();ctx.translate(tipX,tipY);ctx.rotate(-.22*q);ctx.scale(.5+.5*q,.5+.5*q);
    shape(ctx,'M0 10 Q-33 -9 -41 -35 Q-10 -45 4 -1 Z','#78996c','#b1c48a',1.5);shape(ctx,'M-1 5 Q7 -34 48 -44 Q42 -10 4 11 Z','#8ead72','#c6cc97',1.5);shape(ctx,'M0 8 l-29 -32 M0 8 l32 -32',null,'#d9dfa3',1.2);ctx.restore();
    if(scenery){shape(ctx,'M55 199 Q143 192 241 199 M359 198 Q465 191 550 195',null,'#c1ac72',1.6);for(let i=0;i<4;i++)shape(ctx,`M${240+i*40} 204 l8 -8 15 4`,null,'#d3b884',2);}
  }
  function more29Coil(ctx,t,scenery=true){
    const q=settle(t,2.8),cx=290,cy=187;
    if(scenery){backdrop(ctx);shape(ctx,'M68 238 Q303 213 551 236',null,'#a99467',2);ellipse(ctx,cx,247,177,7,'#111a1266');}
    // Loose fibre rope pulled into repeated curves; contact at both ends is maintained.
    const a=42+q*34,x0=124,y0=143,x1=470-18*q,y1=132+q*20;
    let rope=`M${x0} ${y0} C${152+q*31} ${138-25*q} ${160+q*25} ${148+62*q} 208 ${146+52*q} S${265+q*14} ${139-60*q} 316 ${140-20*q} S${355+q*20} ${146+84*q} 406 ${144+63*q} Q438 ${142+50*q} ${x1} ${y1}`;
    shape(ctx,rope,null,'#6b563a',16);shape(ctx,rope,null,'#c9b17c',10);shape(ctx,rope,null,'#ebd5a1',2.2);
    if(scenery)for(let i=0;i<7;i++)ellipse(ctx,206+i*27,239+Math.sin(i)*3,3,1.5,'#b39b67');
    // Fingers grasp the ends instead of floating beside the cord.
    shape(ctx,'M0 60 Q69 59 118 119 L130 146 106 157 Q55 122 0 110 Z','#a1ae92',ink,2);shape(ctx,'M114 122 Q130 119 140 133 L137 151 Q127 158 115 148 L104 137 Z',skin,ink,1.5);shape(ctx,'M120 135 l15 4 m-16 5 l12 4',null,'#936a4d',1.5);
    shape(ctx,`M600 44 Q534 73 ${x1+15} ${y1-19} L${x1+24} ${y1+13} Q552 126 600 93 Z`,'#b2b9a0',ink,2);shape(ctx,`M${x1+20} ${y1-16} Q${x1+3} ${y1-23} ${x1-10} ${y1-5} Q${x1-16} ${y1+4} ${x1-3} ${y1+10} L${x1+14} ${y1+11} Z`,skin,ink,1.5);shape(ctx,`M${x1-3} ${y1-1} l13 3 m-12 4 l11 2`,null,'#936a4d',1.5);
  }
  function more29Snake(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);shape(ctx,'M0 202 Q173 149 312 195 T600 167 V300H0 Z','#50674b');for(let i=0;i<10;i++){let x=18+i*58,y=265-(i%3)*9;shape(ctx,`M${x} ${y} q-13 -28 -20 -41 m20 41 q3 -31 14 -54`,null,'#9eae70',3);}}
    let q=settle(t,3.25),points=[];
    // A continuous undulating body that naturally tightens into a resting spiral.
    for(let i=0;i<45;i++){let u=i/44,a=(u*2.42+.25)*Math.PI*2,r=100-78*u;let x0=88+405*u,y0=192+45*Math.sin(u*Math.PI*3+t*2.0);let x1=300+r*Math.cos(a),y1=182+r*.72*Math.sin(a);points.push([x0*(1-q)+x1*q,y0*(1-q)+y1*q]);}
    const p='M'+points.map(([x,y])=>x+' '+y).join(' L');shape(ctx,p,null,'#585a3b',18);shape(ctx,p,null,'#b9a46d',13);shape(ctx,p,null,'#d4c68d',3.5);
    for(let i=4;i<points.length-4;i+=3){let [x,y]=points[i];ellipse(ctx,x,y,2.1,2.1,'#726d47');}
    let [hx,hy]=points.at(-1),[px,py]=points.at(-3);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.atan2(hy-py,hx-px));shape(ctx,'M-7 -9 Q8 -14 22 -7 L28 0 Q20 9 5 10 Q-7 7 -7 -9 Z','#c2af77',ink,1.5);ellipse(ctx,14,-5,2.1,2.1,ink);ellipse(ctx,14,5,2.1,2.1,ink);ctx.restore();
  }
  function more29AncestorRen(ctx,t,scenery=true){
    const q=settle(t,2.65),x=247+44*q,y=111+45*q;
    if(scenery){backdrop(ctx,true);ellipse(ctx,305,266,199,8,'#10191566');shape(ctx,'M101 253 Q296 249 502 253',null,'#ad9e75',1.3);}
    // Ancestral table and wood tablet; a ritual bowl is set down on it.
    shape(ctx,'M181 210 H445 L461 228 H166Z','#c0a174','#ebd2a0',2);shape(ctx,'M171 228 H457 V244 H171Z M194 241 H207 V271 H194Z M424 241 H437 V271 H424Z','#876c4d','#c6ac78',1.7);
    shape(ctx,'M347 111 H387 L389 209 H345 Z','#9a7e52','#d7bb83',2);shape(ctx,'M341 205 H394 V213 H341 Z','#826a4a','#c7a474',1.5);
    shape(ctx,'M357 134 h19 m-10 2 v34 m-9 1 h19',null,'#e1ca99',2.2);
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-58 4 Q-59 47 -22 47 L22 47 Q59 47 58 4Z','#71938a','#d9cda8',2);ellipse(ctx,0,3,58,15,'#556c5c');ellipse(ctx,0,5,49,11,'#d6bd86');
    for(let i=0;i<11;i++)ellipse(ctx,-39+i*8,4+3*Math.sin(i),4,2.8,'#ebd3a1');
    shape(ctx,'M-20 46 L-22 55 H22 L20 46 Z','#65847b','#c0b99a',1.7);shape(ctx,'M-59 9 Q-79 7 -76 25 Q-72 35 -56 27 M59 9 Q79 7 76 25 Q72 35 56 27',null,'#a4b49a',6);ctx.restore();
    if(q<.96){let hx=x-62,hy=y+19;shape(ctx,`M0 70 Q55 69 ${hx} ${hy-9} L${hx+10} ${hy+9} Q52 132 0 111Z`,'#a7b198',ink,2);ellipse(ctx,hx+2,hy,12,8,skin);}
    else if(scenery&&t<2.85){let retreat=settle((t-1.7)*.7,1);let end=109-105*retreat;shape(ctx,`M0 85 Q53 86 ${end} 139 L${end+9} 151 Q62 127 0 116 Z`,'#a7b198',ink,2);if(end>16)ellipse(ctx,end+4,144,10,6,skin);}
  }
  function more29Platform(ctx,t,scenery=true){
    const q=settle(t,2.85),x=303,y=38+75*q;
    if(scenery){backdrop(ctx,true);ellipse(ctx,300,264,189,8,'#121c1666');shape(ctx,'M78 263 H518',null,'#ae9d73',1.6);}
    // Broad carved stand with an inset bed, braces, and planted feet.
    shape(ctx,'M178 172 L423 172 450 194 H150Z','#c9aa73','#e5cda1',2.2);ellipse(ctx,302,176,116,17,'#826c4c');ellipse(ctx,302,176,86,13,'#b49b6b');
    shape(ctx,'M154 194 H446 L434 210 H165Z M185 209 H209 L203 259 H174Z M393 209 H417 L429 259 H400Z','#8d6f4a','#caad78',2);
    shape(ctx,'M197 218 L263 252 H341 L403 218 M211 213 H392',null,'#a38a5e',12);shape(ctx,'M182 258 H210 M394 258 H425',null,'#dfc398',3);
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-72 1 Q-79 39 -30 58 H30 Q79 39 72 1 Z','#bdb69a','#e9d7ae',2);ellipse(ctx,0,0,73,19,'#7a7f68');ellipse(ctx,0,1,61,12,'#b0b69a');shape(ctx,'M-24 56 H24 L30 62 H-30Z','#a6a78a','#e4d5aa',1.5);for(let j=0;j<4;j++)shape(ctx,`M-60 ${14+j*7} Q0 ${35+j*6} 60 ${14+j*7}`,null,'#d9d1ab',1.3);ctx.restore();
    let hx=x+65,hy=y+12; if(q<.9){shape(ctx,`M589 13 Q515 29 ${hx+15} ${hy-14} L${hx+15} ${hy+13} Q506 88 599 62Z`,'#a2ad93',ink,2);ellipse(ctx,hx+5,hy,14,10,skin);}else if(scenery&&t<2.85){let w=settle((q-.9)*10,1);shape(ctx,`M600 38 Q548 53 ${hx+60+155*w} ${hy-12} L${hx+62+155*w} ${hy+14} Q549 88 600 73Z`,'#a2ad93',ink,2);if(hx+54+155*w<605)ellipse(ctx,hx+54+155*w,hy,10,7,skin);}
  }
  function more29WoodChisel(ctx,t,scenery=true){
    let q=settle(t,2.8),pulse=Math.abs(Math.sin(t*3.9)),tipY=163+17*pulse;
    if(scenery){backdrop(ctx,true);ellipse(ctx,296,266,199,7,'#121b1366');}
    shape(ctx,'M123 190 H472 L493 223 H101Z','#c4a36d','#e8d0a0',2);shape(ctx,'M103 223 H486 V245 H103 Z M126 244 H149 V270 H126 Z M440 244 H462 V270 H440Z','#856c47','#c1a06d',2);
    shape(ctx,'M163 178 L412 178 428 207 H143Z','#b79868','#dac18a',1.7);shape(ctx,'M143 207 H428 V217 H143Z','#876b47','#cba675',1.4);
    for(let i=0;i<4;i++)shape(ctx,`M${171+i*13} 188 Q290 ${181+i*4} ${402-i*4} 193`,null,'#8c7048',1.2);
    shape(ctx,'M275 184 L302 182 318 198 289 200 Z','#67583e','#d7be8e',1.5);
    ctx.save();ctx.translate(292,tipY);ctx.rotate(-.18);
    shape(ctx,'M-7 -70 H7 V7 L0 18 -7 7 Z','#b1b9a6','#e8e0b9',1.7);shape(ctx,'M-13 -119 Q1 -128 13 -119 L12 -59 H-12 Z','#9d7951','#d5b485',1.5);ctx.restore();
    const hx=282,hy=tipY-73;shape(ctx,`M104 36 Q155 23 ${hx-15} ${hy-15} L${hx+3} ${hy+15} Q166 84 92 80Z`,'#a0ad93',ink,2);shape(ctx,`M${hx-17} ${hy-12} Q${hx-2} ${hy-19} ${hx+13} ${hy-5} L${hx+9} ${hy+11} Q${hx-6} ${hy+19} ${hx-17} ${hy+5} Z`,skin,ink,1.7);shape(ctx,`M${hx-2} ${hy-7} h15 m-16 6 h13`,null,'#9d7353',1.2);
    for(let i=0;i<6;i++){let x=300+(i-2)*12+Math.sin(i+t*5)*7,y=182-q*Math.sin(i+1)*12;shape(ctx,`M${x} ${y} l8 -4 4 5 Z`,'#ead1a0');}
  }
  function more29RecordDate(ctx,t,scenery=true){
    const q=settle(t,3),stroke=3*Math.sin(t*4);
    if(scenery){backdrop(ctx);shape(ctx,'M70 76 Q300 59 536 80 L555 258 H41 Z','#6f634b','#ad9871',2);}
    // A clean bone facsimile with incised crack pattern, and adjacent date record.
    shape(ctx,'M115 111 Q142 95 187 103 L238 118 Q273 154 261 218 Q235 248 173 245 Q123 232 101 192 Q92 145 115 111Z','#d6c39a','#eee0ba',2);shape(ctx,'M125 119 Q169 109 218 125 M111 190 Q143 222 199 232',null,'#b6a177',1.5);
    shape(ctx,'M164 128 L161 216 M161 165 l-26 -16 m26 39 l39 -18 M213 151 l21 25 -22 28',null,'#7f6e51',2);ellipse(ctx,211,176,5,4,'#ae9770');
    for(let i=0;i<3;i++){let x=304+i*53;shape(ctx,`M${x} 101 Q${x+18} 92 ${x+42} 101 V243 H${x}Z`,'#c2a775','#e3c99d',1.6);shape(ctx,`M${x+7} 111 V232 M${x+35} 111 V232`,null,'#937c58',1);}
    // Abstract date tally; no invented ancient written characters.
    shape(ctx,'M316 138 h18 M324 146 v23 M314 174 h20 M369 139 l12 13 -10 14',null,'#564b35',2.8);
    let hx=391,hy=141+52*q,penx=373+stroke;
    shape(ctx,`M600 21 Q517 32 ${hx+21} ${hy-63} L${hx+34} ${hy-34} Q505 86 600 70Z`,'#a4af95',ink,2);
    shape(ctx,`M${hx+13} ${hy-55} Q${hx+1} ${hy-56} ${hx-10} ${hy-36} Q${hx-16} ${hy-21} ${hx-2} ${hy-26} L${hx+22} ${hy-39} Z`,skin,ink,1.8);
    shape(ctx,`M${hx+1} ${hy-64} L${penx} ${hy-2}`,null,'#ba9865',7);shape(ctx,`M${penx-3} ${hy-5} q-4 10 2 14 l6 -13 Z`,'#3f4032',ink,1.1);
    shape(ctx,`M371 183 l${12*q} ${4*q}`,null,'#544b36',2.5);
  }
  function more29Utter(ctx,t,scenery=true){
    const q=settle(t,1.8),mouth=Math.abs(Math.sin(t*5))*.65+q*.35;
    if(scenery){backdrop(ctx);shape(ctx,'M58 245 Q186 233 268 241',null,'#a58d6c',1.2);ellipse(ctx,210,276,100,7,'#101b1466');}
    // Close side profile shows the actual opening lips/chin and a separate stream of voice.
    shape(ctx,'M50 300 Q78 234 117 216 Q161 197 184 186 L239 190 Q266 218 282 277 L313 300Z','#a4ae95','#d4c39d',2);
    shape(ctx,'M138 173 L130 230 Q175 249 205 222 L207 181 Z',skin,ink,2);
    shape(ctx,`M112 87 Q109 38 158 24 Q213 19 239 66 L239 102 259 117 247 129 Q246 138 247 141 L232 145 L248 ${145+13*mouth} Q242 ${180+12*mouth} 215 188 Q178 194 155 169 L127 152 Z`,skin,ink,2);
    shape(ctx,'M112 124 Q78 80 117 39 Q153 6 194 21 Q232 26 239 63 L214 58 Q186 77 158 86 L141 126 Z','#34473a',ink,2);
    shape(ctx,`M221 100 h12 M143 107 Q128 100 128 117 Q132 131 143 122 M232 145 L248 ${145+13*mouth} L236 160 Z`,null,'#5c4532',2.2);
    shape(ctx,`M232 145 L248 ${145+13*mouth} L238 158 Q228 155 232 145 Z`,'#53372b',ink,1.3);
    for(let i=0;i<5;i++){let x=269+i*36+q*9,y=145+Math.sin(t*4-i)*6;shape(ctx,`M${x} ${y-12-i*3} q${12+i*2} 8 0 ${24+i*6}`,null,'#e6cc9f',2.6);}
  }
  function more29Meet(ctx,t,scenery=true){
    const q=settle(t,3.1),x1=98+125*q,x2=500-125*q;
    if(scenery){backdrop(ctx);shape(ctx,'M0 190 Q116 119 234 179 Q359 101 600 163 V300 H0Z','#4e644e');shape(ctx,'M0 256 Q140 216 300 245 Q450 213 600 254 V300H0Z','#958c65');shape(ctx,'M25 267 Q161 236 299 264 T579 268',null,'#ded0a0',2);}
    function traveler(x,dir,color){
      ctx.save();ctx.translate(x,260);ctx.scale(dir,1);
      let s=Math.sin(t*5)*(1-q),dx=22*s;
      for(let i=0;i<2;i++){let fx=i?dx:-dx,fy=-7*Math.max(0,(i?1:-1)*Math.cos(t*5)*(1-q));shape(ctx,`M${i?8:-8} -78 Q${fx*.7} -40 ${fx} ${fy-5}`,null,ink,14);shape(ctx,`M${i?8:-8} -78 Q${fx*.7} -40 ${fx} ${fy-5}`,null,i?'#c4ae88':'#9c9074',10);shape(ctx,`M${fx-3} ${fy-3} h16`,null,'#6f5d45',7);}
      shape(ctx,'M-29 -143 Q-8 -159 26 -142 L35 -80 Q0 -64 -36 -80Z',color,ink,2);
      shape(ctx,'M-26 -141 L3 -115 15 -144 M-31 -88 Q0 -76 30 -85',null,'#d8c5a0',2.7);profileHead(ctx,0,-174,.96);
      shape(ctx,'M-33 -130 Q-67 -122 -61 -80 L-32 -76 L-26 -108Z','#907d5c','#d0bd8f',2);shape(ctx,'M-28 -130 L9 -87',null,'#dbc393',3);
      let hy=-93-45*q,hx=45+17*q;shape(ctx,`M20 -135 Q42 -128 38 -103 L${hx} ${hy} `,null,ink,16);shape(ctx,`M20 -135 Q42 -128 38 -103 L${hx} ${hy}`,null,color,12);ellipse(ctx,hx,hy,8,7,skin);shape(ctx,`M${hx} ${hy} l8 -8 m-6 8 l9 -3`,null,skin,4);
      ctx.restore();
    }
    traveler(x1,1,'#9fac93');traveler(x2,-1,'#c4b08a');
  }

  function more29Above(ctx,t,scenery=true){
    const q=settle(t,3.2),x=117+188*q,y=214-107*q-45*Math.sin(Math.PI*q),flap=(1-q)*Math.sin(t*9);
    if(scenery){backdrop(ctx);shape(ctx,'M0 218 Q114 125 200 181 Q321 112 410 167 T600 128V300H0Z','#4a5d48');shape(ctx,'M0 245 Q102 207 196 238 T412 221 Q521 174 600 222V300H0Z','#617354');}
    // Strong branch is the physical reference line. A bird lands with feet gripping it.
    shape(ctx,'M501 300 Q509 226 502 155 Q499 106 530 56 L558 47 Q535 120 546 191 L557 300 Z','#806745','#bfaa79',2);
    shape(ctx,'M499 143 Q430 128 330 143 Q231 148 116 137 L123 151 Q217 166 330 159 Q428 153 509 164 Z','#9d8254','#d1b583',2.2);
    shape(ctx,'M313 148 Q349 126 367 111 Q380 99 404 96 M217 148 Q183 123 158 119',null,'#a48c5e',7);
    for(let j=0;j<5;j++){let xx=360+j*11,yy=105+j%2*8;ellipse(ctx,xx,yy,16,7,'#91a479');}
    for(let j=0;j<3;j++)ellipse(ctx,151+j*15,117+j%2*5,14,6,'#a0b27c');
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-52 2 L-81 16 -55 21 -31 13 Z','#8b7551','#d6bb86',1.3);
    ellipse(ctx,-7,2,40,27,'#c5ab79');shape(ctx,'M-39 -4 Q-13 -24 19 -9 Q13 8 -5 17 Q-26 15 -39 -4 Z','#9b855e','#e2c695',1.4);
    ellipse(ctx,24,-17,18,20,'#cfb98c');shape(ctx,'M36 -19 L56 -13 38 -5 Z','#bb9362',ink,1.4);ellipse(ctx,31,-19,3,3,ink);
    // Wing changes from wide flight to a folded feather group.
    let a=31*(1-q),u=-flap*17;
    shape(ctx,`M-19 -4 Q-48 ${-19-a+u} -73 ${-29-a+u} Q-61 ${13+u} -18 18 Q5 15 11 1 Z`,'#b49a6b','#e2cda2',1.6);
    for(let j=0;j<4;j++)shape(ctx,`M${-48+j*9} ${-19-a+u+j*3} Q${-33+j*4} ${0+u} ${-17+j*4} 9`,null,'#8a7954',1.2);
    let leg=9+q*16;
    shape(ctx,`M-12 20 l-3 ${leg} m19 -22 l3 ${leg}`,null,'#c89d69',3);
    if(q>.82){shape(ctx,`M-16 ${20+leg} q-3 8 5 8 m-5 -4 l-8 1 M7 ${18+leg} q2 8 10 6 m-8 -4 l-5 2`,null,'#c89d69',2.8);}
    ctx.restore();
    if(scenery&&q>.85)ellipse(ctx,x-3,146,42,3,'#433e2990');
  }
  function more29Below(ctx,t,scenery=true){
    const q=settle(t,3.2),x=180+220*q,y=183+45*q,swim=Math.sin(t*5)*9;
    if(scenery){backdrop(ctx);shape(ctx,'M0 120 Q110 113 201 122 T414 116 T600 120 V300 H0Z','#416965');shape(ctx,'M0 120 Q110 113 201 122 T414 116 T600 120',null,'#dce0b2',2.4);shape(ctx,'M0 92 Q126 23 225 82 Q335 19 455 70 Q526 40 600 75 V119H0Z','#526952');}
    // The floating vessel makes the water surface an unmistakable horizontal reference.
    shape(ctx,'M208 94 Q278 116 359 87 Q345 124 318 128 H236 Q212 117 208 94 Z','#b99a69','#e2c99b',2);
    shape(ctx,'M217 99 Q275 120 349 95',null,'#7e6645',2);shape(ctx,'M274 101 V49',null,'#b49766',5);shape(ctx,'M274 49 L325 86 H277 Z','#c3ba94','#e8d6ae',1.8);
    if(scenery){for(let i=0;i<6;i++){let xx=28+i*100;shape(ctx,`M${xx} ${128+Math.sin(i+t)*3} q35 7 70 1`,null,'#9dbcb0',1.5);}for(let j=0;j<7;j++){let xx=35+j*84,yy=277-(j%2)*6;shape(ctx,`M${xx} ${yy} Q${xx-20} ${yy-33} ${xx-8} ${yy-60} M${xx} ${yy} Q${xx+24} ${yy-27} ${xx+15} ${yy-43}`,null,'#7d9271',3.1);}}
    // Fish body remains underwater even while the tail undulates.
    ctx.save();ctx.translate(x,y);ctx.rotate(.08*q);
    shape(ctx,`M-48 1 L${-86-swim} -36 Q-79 1 ${-85-swim} 34 L-48 14 Z`,'#a58d62','#d9c59b',2.1);
    shape(ctx,'M-59 0 Q-29 -34 13 -31 Q42 -29 59 -2 Q40 27 2 28 Q-35 28 -59 0 Z','#c3ab7d','#e1d0ae',2.2);
    shape(ctx,'M-24 -28 L-4 -49 22 -29 M-12 22 L15 43 28 21','#a89469','#dfc79d',1.5);
    ellipse(ctx,38,-7,4,4,ink);shape(ctx,'M29 -22 Q20 1 29 20 M49 4 l11 -2',null,'#8a7757',1.7);
    for(let i=0;i<4;i++){let xx=-33+i*15;shape(ctx,`M${xx} -12 q10 4 0 10 q10 4 0 10`,null,'#a08c62',1.7);}ctx.restore();
    for(let i=0;i<4;i++){let xx=x+66+i*5,yy=y-12-(t*15+i*17)%47;ctx.beginPath();ctx.arc(xx,yy,3+i%2,0,Math.PI*2);ctx.strokeStyle='#b4d5cc';ctx.lineWidth=1.4;ctx.stroke();}
  }

  // Five separately drawn meanings. Original scene -> transparent subject transition.
  function seal29Standing(ctx,t,scenery=true) {
    const q=settle(t,2.8);
    if(scenery){backdrop(ctx,true);shape(ctx,'M0 222 Q120 199 300 218 T600 218 V300 H0 Z','#64735a');shape(ctx,'M65 256 Q300 242 542 256',null,'#b8a47a',2);ellipse(ctx,300,266,204,10,'#17271b88');}
    function stand(x,c,step){
      ctx.save();ctx.translate(x,258);
      const k=(1-q)*Math.sin(t*5+step)*12;
      for(let j of [-1,1]){const foot=j*18+k*j;shape(ctx,`M${j*12} -83 Q${foot*.5} -46 ${foot} -9`,null,ink,18);shape(ctx,`M${j*12} -83 Q${foot*.5} -46 ${foot} -9`,null,'#bea27c',13);shape(ctx,`M${foot-j*5} -5 h${j*19}`,null,'#665c45',9);}
      shape(ctx,'M-31 -150 Q0 -160 31 -150 L43 -81 Q0 -69 -43 -81 Z',c,ink,2.2);shape(ctx,'M-28 -148 L4 -117 18 -151 M-40 -89 Q0 -81 40 -89',null,'#e0c99b',3.2);shape(ctx,'M4 -117 V-83',null,'#82745a',1.2);
      for(let j of [-1,1]){let end=j*(62+7*q);shape(ctx,`M${j*27} -144 Q${j*45} -128 ${end} -104`,null,ink,18);shape(ctx,`M${j*27} -144 Q${j*45} -128 ${end} -104`,null,c,13);ellipse(ctx,end,-102,7,8,skin);}
      ellipse(ctx,0,-188,24,31,skin,ink,2);shape(ctx,'M-23 -190 Q-31 -218 -3 -223 Q28 -222 25 -193 Q14 -205 -2 -203 Q-14 -204 -23 -190 Z','#584c37',ink,2);ellipse(ctx,-8,-189,1.7,2.8,ink);ellipse(ctx,8,-189,1.7,2.8,ink);shape(ctx,'M-3 -174 Q1 -170 6 -174',null,'#8b6950',1.6);
      ctx.restore();
    }
    stand(170+43*q,'#b4a27e',0);stand(430-43*q,'#9da68b',2.2);
  }
  function seal29EarthlyThird(ctx,t,scenery=true) {
    const q=settle(t,3.0);
    if(scenery){backdrop(ctx);shape(ctx,'M45 67 Q300 48 555 67 L558 262 H42 Z','#6d5e47','#c0a475',2);ellipse(ctx,300,264,246,8,'#11211988');}
    const labels=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
    for(let i=0;i<labels.length;i++){let x=58+i*40,y=107-(i===2?q*43:0),active=i===2;
      shape(ctx,`M${x} ${y} Q${x+19} ${y-5} ${x+34} ${y} l1 124 Q${x+17} ${y+129} ${x} ${y+123} Z`,active?'#e7c989':'#b7a173','#e5d9b3',1.5);
      shape(ctx,`M${x+4} ${y+12} v101 M${x+30} ${y+12} v102`,null,'#8b734f',.8);
      // Each slip carries a numbered tally as a visual counting cue even if an installed CJK font is unavailable.
      ctx.font='22px serif';ctx.fillStyle='#4f4536';ctx.textAlign='center';ctx.fillText(labels[i],x+17,y+54);ellipse(ctx,x+17,y+12,2.8,3.0,'#67583f');
      for(let j=0;j<=i;j++){let cx=x+9+(j%3)*8,cy=y+71+Math.floor(j/3)*10;shape(ctx,`M${cx} ${cy} v6`,null,active?'#493d2e':'#786447',active?2.6:1.7);}
    }
    shape(ctx,'M51 122 H134 M175 122 H540 M51 217 H134 M175 217 H540',null,'#866f48',2.5);
    let x=155,y=110-43*q;shape(ctx,`M110 7 Q123 18 ${x+7} ${y-48} L${x-14} ${y-30} Q105 38 77 26 Z`,'#adb398',ink,2);
    shape(ctx,`M${x+5} ${y-49} Q${x+20} ${y-36} ${x+6} ${y-11} L${x+2} ${y+5} Q${x-4} ${y+15} ${x-9} ${y+3} L${x-14} ${y-23} Q${x-19} ${y-36} ${x+5} ${y-49}Z`,skin,ink,2);
  }
  function seal29RitualSeat(ctx,t,scenery=true) {
    const q=settle(t,2.5),y=225;
    if(scenery){backdrop(ctx);shape(ctx,'M65 48 H535 L511 72 H88 Z','#6c654a','#ae9b6c',2);shape(ctx,'M115 72 V248 M487 72 V248',null,'#aa946d',13);shape(ctx,'M75 266 H525',null,'#b3a47b',2);ellipse(ctx,300,268,206,12,'#15231b88');}
    // A low wooden stool and prepared offerings, seated proxy with feet grounded.
    shape(ctx,'M170 211 L321 211 339 226 H151 Z','#b9a073',ink,2);shape(ctx,'M177 225 L172 264 H192 L202 225 M296 225 L305 264 H326 L318 225 Z','#8b7452',ink,2);
    shape(ctx,'M351 202 H521 L531 218 H341 Z','#bc9e6f',ink,2);shape(ctx,'M357 218 V265 H372 V218 M508 218 V265 H522 V218', '#8b7250',ink,2);
    ellipse(ctx,434,189,41,10,'#ccbd8f',ink,1.6);shape(ctx,'M394 188 Q398 207 434 206 Q469 207 473 188','#9a8b6c',ink,2);ellipse(ctx,434,185,32,8,'#d7c6a0');
    let sy=209-(1-q)*18;
    shape(ctx,`M215 ${sy-34} Q250 ${sy-36} 286 ${sy-4} Q313 ${sy+11} 301 237 L280 258 H273 Q261 251 274 237 L270 ${sy+15} L219 ${sy+4} Z`,'#ad9870',ink,2);
    shape(ctx,'M218 237 Q231 241 254 254 L281 255 L281 263 H232 Q216 262 209 254 Z','#7e6a48',ink,2);
    shape(ctx,`M224 ${sy-115} Q251 ${sy-125} 270 ${sy-110} L286 ${sy-34} Q264 ${sy-6} 215 ${sy-31} L207 ${sy-89} Z`,'#a8ad93',ink,2);
    shape(ctx,`M225 ${sy-115} L253 ${sy-91} 266 ${sy-113} M218 ${sy-35} Q249 ${sy-24} 281 ${sy-36}`,null,'#d2c39f',3);
    ctx.save();ctx.translate(246,sy-144);profileHead(ctx,0,0,1.05);ctx.restore();
    shape(ctx,`M268 ${sy-100} Q295 ${sy-73} 299 ${sy-44} L286 ${sy-29}`,null,ink,18);shape(ctx,`M268 ${sy-100} Q295 ${sy-73} 299 ${sy-44} L286 ${sy-29}`,null,'#a8ad93',14);ellipse(ctx,286,sy-28,8,6,skin);
  }
  function seal29Birdnet(ctx,t,scenery=true) {
    const q=settle(t,2.5),sway=Math.sin(t*2)*4;
    if(scenery){backdrop(ctx,true);shape(ctx,'M0 222 Q114 196 255 224 T600 216 V300 H0 Z','#5c735a');shape(ctx,'M41 267 H560',null,'#9fa67a',2);for(let i=0;i<7;i++)shape(ctx,`M${50+i*73} 258 q-4 -18 -11 -27 m11 27 q4 -17 10 -24`,null,'#b8b283',2);}
    // An empty hanging bird net. No catching mechanism or injury.
    shape(ctx,'M102 261 L113 37 L125 37 L124 262 Z','#a38b61',ink,2);shape(ctx,'M476 262 L468 38 L481 38 L491 263 Z','#a38b61',ink,2);
    shape(ctx,`M119 65 Q300 ${58+sway} 475 65 M121 227 Q300 ${236+sway} 479 227`,null,'#d1b580',4);
    for(let i=0;i<=9;i++){const xx=124+i*38;shape(ctx,`M${xx} ${65+sway*Math.sin(i*.4)} Q${xx+3} 148 ${xx-2} ${227+sway*Math.sin(i*.4)}`,null,'#c6bb94',1.8);}
    for(let i=0;i<=5;i++){let yy=65+i*32;shape(ctx,`M124 ${yy} Q299 ${yy+sway} 474 ${yy}`,null,'#c6bb94',1.9);}
    let bx=186+q*117,by=171-24*Math.sin(q*Math.PI),wing=Math.sin(t*7)*29*(1-q);
    ctx.save();ctx.translate(bx,by);
    shape(ctx,'M-34 11 L-63 26 -51 5 -63 -10 -30 -4Z','#bbb19a',ink,2);ellipse(ctx,-1,0,35,21,'#d3c7a1',ink,2);
    shape(ctx,`M-12 -7 Q${-19-6*q} ${-35+q*28-wing} ${-52+q*18} ${-48+q*44-wing} Q${-49+q*25} ${-12+q*24-wing*.4} -28 3 L9 12 Z`,'#c1b794',ink,2);
    ellipse(ctx,30,-14,17,14,'#cabd97',ink,2);shape(ctx,'M45 -18 L65 -12 44 -8 Z','#b99b6c',ink,1.2);ellipse(ctx,34,-17,3,3,ink);
    shape(ctx,'M-13 16 l-4 12 m23 -12 l4 12',null,'#b49d77',2);ctx.restore();
    // The bird comes to rest at the middle of the soft mesh, its wing folded.
    // A few foreground strands gently overlap the lower contour so the net reads
    // as supporting it (rather than the bird appearing to fly through the mesh).
    if(q>.68){ctx.save();ctx.globalAlpha=Math.min(1,(q-.68)/.26);shape(ctx,'M274 193 Q306 194 336 193 M311 164 Q309 181 311 193',null,'#9e8c69',2.3);ellipse(ctx,311,193,3,3,'#9e8c69');ctx.restore();}
  }
  function seal29Valley(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx);shape(ctx,'M0 131 L72 78 165 130 225 90 300 152 365 92 434 125 538 70 600 122 V300 H0 Z','#4e614e');}
    // Two separate, flanking mountains visibly form a low passage between them.
    shape(ctx,'M0 284 L0 151 61 123 114 60 165 98 199 156 244 199 278 257 276 300 H0 Z','#8e9170','#cdc19b',2);
    shape(ctx,'M600 284 V145 L543 122 485 53 427 112 397 155 351 199 322 253 320 300 H600 Z','#7d8568','#c9bd99',2);
    shape(ctx,'M14 270 L109 94 160 126 135 154 92 235 M122 75 L174 129 215 198 243 248 M585 260 L490 87 443 126 469 158 521 240 M482 71 L418 136 380 195 352 249',null,'#b9ae89',2.2);
    shape(ctx,'M299 143 Q285 176 302 190 Q329 215 281 244 Q263 258 239 300 H366 Q386 274 344 249 Q315 227 336 206 Q348 186 313 143 Z','#80a3a0','#c4c6a2',2);
    for(let i=0;i<7;i++){let y=151+(i*28+t*21)%148,x=304+Math.sin((y-143)*.041)*16,l=5+(y-143)*.16;shape(ctx,`M${x-l} ${y} q${l} 4 ${l*2} 1`,null,'#deead0aa',1.8);}
    for(let i=0;i<8;i++){let x=45+i*26,y=258+i%3*7;shape(ctx,`M${x} ${y} q-3 -20 -12 -30 m12 30 q4 -16 10 -25`,null,'#b8ad82',2.4);}
    for(let i=0;i<7;i++){let x=405+i*25,y=252+i%3*12;shape(ctx,`M${x} ${y} q-5 -21 -11 -30 m11 30 q4 -15 12 -23`,null,'#a9b185',2.5);}
  }

  Object.assign(window.ANCIENT_MEANING_SCENES, {
    "canonical-hidden-vessels": scene(canonicalHiddenVessels),
    "canonical-resounding-valley": scene(canonicalResoundingValley),
    "canonical-fine-rain": scene(canonicalFineRain),
    "variant-discontinue": scene(variantDiscontinue),
    "variant-yu-pipes": scene(variantYuPipes),
    "variant-covenant": scene(variantCovenant),
    "variant-westnest": scene(variantWestnest),
    "variant-beside": scene(variantBeside),
    "variant-pairbags": scene(variantPairbags),
    "variant-migrate": scene(variantMigrate),
    "sealextra-pagehead": scene(sealextraPageHead),
    "sealextra-seven": scene(sealextraSeven),
    "variant-openingdoor": scene(variantOpeningDoor),
    "variant-mourning": scene(variantMourning),
    "variant-officialholding": scene(variantOfficialHolding),
    "variant-longhair": scene(variantLongHair),
    "variant-droopinghair": scene(variantDroopingHair),
    "variant-eyeinspect": scene(variantEyeInspect),
    "variant-girdle": scene(variantGirdle),
    "shield-display": scene(shieldDisplay),
    "single-clan": scene(singleClan),
    "court-govern": scene(courtGovern),
    "call-hu": scene(callHu),
    "ceremonial-arrival": scene(ceremonialArrival),
    "ritual-display": scene(ritualDisplay),
    "hold-implement": scene(holdImplement),
    "standing-upright": scene(standingUpright),
    "restless-dog": scene(restlessDog),
    "leave-seat": scene(leaveSeat),
    "boundary-plant": scene(boundaryPlant),
    "silk-unroll": scene(silkUnroll),
    "hollow-tripod": scene(hollowTripod),
    "child-study": scene(childStudy),
    "leather-stretch": scene(leatherStretch),
    "jade-play": scene(jadePlay),
    "jade-qi-display": scene(jadeQiDisplay),
    "field-passage": scene(fieldPassage),
    "grain-case": scene(grainCase),
    "river-edge-walk": scene(riverEdgeWalk),
    "formal-respect": scene(formalRespect),
    "beard-stroke": scene(beardStroke),
    "covered-vessel-hai": scene(coveredVesselHai),
    "fear-dream": scene(fearDream),
    "jade-bi-offering": scene(jadeBiOffering),
    "distinct-appearance": scene(distinctAppearance),
    "auspicious-ram": scene(auspiciousRam),
    "cooperative-lift": scene(cooperativeLift),
    "linked-hook": scene(linkedHook),
    "gan-riverbank": scene(ganRiverbank),
    "bone-support": scene(boneSupport),
    "hui-thread-whorl": scene(huiThreadWhorl),
    "dig-earth-caves": scene(digEarthCaves),
    "ritual-recommend": scene(ritualRecommend),
    "neck-high": scene(more29NeckHigh),
    "stem-calendar": scene(more29Calendar),
    "big-speaking": scene(more29BigTalk),
    "luo-river": scene(more29LuoRiver),
    "lead-by-hand": scene(more29Lead),
    "frontier-village": scene(more29Frontier),
    "stone-stairs": scene(more29Stairs),
    "sprout-curve": scene(more29Sprout),
    "coil-cord": scene(more29Coil),
    "coiled-serpent": scene(more29Snake),
    "stem-nine": scene(more29AncestorRen),
    "platform-base": scene(more29Platform),
    "wood-chisel": scene(more29WoodChisel),
    "stem-cycle-end": scene(more29RecordDate),
    "utter-word": scene(more29Utter),
    "meet-traveler": scene(more29Meet),
    "above-line": scene(more29Above),
    "below-line": scene(more29Below),
    "two-standing": scene(seal29Standing),
    "earthly-third": scene(seal29EarthlyThird),
    "ritual-seat": scene(seal29RitualSeat),
    "open-birdnet": scene(seal29Birdnet),
    "mountain-valley": scene(seal29Valley),
    "variant-travel": scene(variantTravel),
    "variant-firewood": scene(variantFirewood),
    "variant-scatter": scene(variantScatter),
    "variant-race": scene(variantRace),
    "variant-wildgrass": scene(variantWildgrass),
    "variant-stonecook": scene(variantStonecook),
    "variant-brushox": scene(variantBrushox),
    "variant-lord": scene(variantLord),
    "variant-climb": scene(variantClimb),

    auspiciousBeast: scene(auspiciousBeast),

    handBump: scene(handBump),
    sweepServant: scene(sweepServant),
    servantPosture: scene(servantPosture),
    campGroup: scene(campGroup),
    reciteLow: scene(reciteLow),
    attendIllness: scene(attendIllness),
    answerYes: scene(answerYes),

    liftBurden: scene(liftBurden),
    carveJadeGrid: scene(carveJadeGrid),
    restAtInn: scene(restAtInn),
    craftImitation: scene(craftImitation),
    pairedVessels: scene(pairedVessels),
    thoughtfulMind: scene(thoughtfulMind),
    teachWisdom: scene(teachWisdom),
    nimbleWeave: scene(nimbleWeave),

    orderedSlips: scene(orderedSlips),
    luxuryDisplay: scene(luxuryDisplay),
    earthenHeight: scene(earthenHeight),
    relayCarriage: scene(relayCarriage),
    paceBehind: scene(paceBehind),
    pairedAntlers: scene(pairedAntlers),

    infantCrown: scene(infantCrown),
    drumJoy: scene(drumJoy),
    offeringFoodYi: scene(offeringFoodYi),
    tasteSpoon: scene(tasteSpoon),
    evenGrain: scene(evenGrain),
    droopingGrain: scene(droopingGrain),

    "gain-shell": scene(gainShell),
    "offer-lamb": scene(offerLamb),
    "water-mirror": scene(waterMirror),
    "head-hair": scene(headHair),
    "night-lodging": scene(nightLodging),
    "thunderstorm": scene(thunderstorm),
    "lidded-hu": scene(liddedHu),
    "black-sheep": scene(blackSheep),
    "ritual-dance": scene(ritualDance),
    "eating-food": scene(eatingFood),
    "sealextra-record": scene(sealExtraRecord),
    "sealextra-clear": scene(sealExtraClear),
    "sealextra-farm": scene(sealExtraFarm),
    "sealextra-buy": scene(sealExtraBuy),
    "sealextra-feast": scene(sealExtraFeast),
    "sealextra-guard": scene(sealExtraGuard),
    "sealextra-clerk": scene(sealExtraClerk),
    "sealextra-two": scene(sealExtraTwo),
    "sealextra-five": scene(sealExtraFive),
    "sealextra-lost": scene(sealExtraLost),
    "sealextra-sweet": scene(sealExtraSweet),
    "sealextra-right": scene(sealExtraRight),
    "sealextra-grow": scene(sealExtraGrow),
    "sealextra-together": scene(sealExtraTogether),
    "sealextra-light": scene(sealExtraLight),
    "sealextra-nose": scene(sealExtraNose),
    "sealextra-red": scene(sealExtraRed),
    "sealextra-using": scene(sealExtraUsing),
    "sealextra-nai": scene(sealExtraNai),
    "sealextra-mao": scene(sealExtraMao),
    "sealextra-small": scene(sealExtraSmall),
    "sealextra-hill": scene(sealExtraHill),
    "sealextra-dead": scene(sealExtraDead),
    "sealextra-armpits": scene(sealExtraArmpits),
    "sealextra-running": scene(sealExtraRunning),
    "sealextra-leave": scene(sealExtraLeave),
    handledService: scene(handledService),
    levelMeasure: scene(levelMeasure),
    ministerYi: scene(ministerYi),
    simpleHut: scene(simpleHut),
    sleeveRitual: scene(sleeveRitual),
    middleFrame: scene(middleFrame),
    familyName: scene(familyName),
    hornedAdornment: scene(hornedAdornment),
    littleSister: scene(littleSister),
    listenVoices: scene(listenVoices),
    inspectPottery: scene(inspectPottery),
    bindHairWife: scene(bindHairWife),
    appointRuler: scene(appointRuler),
    answerThenGo: scene(answerThenGo),
    carryResponsibility: scene(carryResponsibility),
    leadFirst: scene(leadFirst),
    roomEcho: scene(roomEcho),
    grandchildLine: scene(grandchildLine),
    guardHouse: scene(guardHouse),
    tenDayCycle: scene(tenDayCycle),
    oldOwl: scene(oldOwl),
    clearMeal: scene(clearMeal),
    turnBanner: scene(turnBanner),
    twistedCord: scene(twistedCord),
    steamingRice: scene(steamingRice),
    birdForward: scene(birdForward),
    roadDoubt: scene(roadDoubt),
    brideArrival: scene(brideArrival),
    passageClear: scene(passageClear),
    uprightPath: scene(uprightPath),
    elephantWork: scene(elephantWork),
    weighGrain: scene(weighGrain),
    completeWall: scene(completeWall),
    chaseTraveler: scene(chaseTraveler),
    meetOpposite: scene(meetOpposite),
    brokenVessel: scene(brokenVessel),
    smoothHair: scene(smoothHair),
    hostGuest: scene(hostGuest),
    terraceTemple: scene(terraceTemple),
    dispatchLetter: scene(dispatchLetter),
    woodHarvest: scene(woodHarvest),
    farJourney: scene(farJourney),
    feastFinished: scene(feastFinished),
    lastWeave: scene(lastWeave),
    ritualArchery: scene(ritualArchery),
    lookDownRiver: scene(lookDownRiver),
    branchBreak: scene(branchBreak),
    inviteArrival: scene(inviteArrival),
    returnHome: scene(returnHome),
    officeRecords: scene(officeRecords),
    divertWater: scene(divertWater),
    journeyGoal: scene(journeyGoal),
    reachShelter: scene(reachShelter),
    sewByLamplight: scene(sewByLamplight),
    searchMetal: scene(searchMetal),
    rainPrayer: scene(rainPrayer),
    toMeal: scene(toMeal),
    finishedMeal: scene(finishedMeal),
    grainHarvest: scene(grainHarvest),
    enterInside: scene(enterInside),
    ritualHandwash: scene(ritualHandwash),
    "royal-emblem": scene(royalEmblem),
    "rice-pestle": scene(ricePestle),
    "top-food-stand": scene(topFoodStand),
    "four-rods": scene(fourRods),

    "permission-gate": scene(permissionGate),
    "earth-stake": scene(earthStake),
    "ancient-handle": scene(ancientHandle),
    "adult-hairpin": scene(adultHairpin),
    "seedling-plot": scene(seedlingPlot),
    "cannot-restore": scene(cannotRestore),
    "flower-calyx": scene(flowerCalyx),
    "square-town": scene(squareTown),

    "between-people": scene(betweenPeople),
    "clay-urn": scene(clayUrn),
    "prohibit": scene(prohibitVisit),
    "square-vessel": scene(squareVessel),
    "old-solid": scene(oldSolid),
    "head-armor": scene(headArmor),
    "white-horse": scene(whiteHorse),
    "govern-office": scene(governOffice),
    "village-folk": scene(villageFolk),
    "call-person": scene(callPerson),
    "good-fortune": scene(goodFortune),
    "cross-chamber": scene(crossChamber),

    followWalk: scene(followWalk),
    playTogether: scene(playTogether),
    rememberFather: scene(rememberFather),
    filialSupport: scene(filialSupport),
    digStake: scene(digStake),
    youngChild: scene(youngChild),
    leftHand: scene(leftHand),
    leaveCave: scene(leaveCave),
    sweepingWoman: scene(sweepingWoman),
    palmDown: scene(palmDown),
    cutDivide: scene(cutDivide),
    farmMan: scene(farmMan),
    doorQuestion: scene(doorQuestion),
    nodAssent: scene(nodAssent),
    rulingLord: scene(rulingLord),
    learnRods: scene(learnRods),
    teachRods: scene(teachRods),
    selfName: scene(selfName),
    reportNews: scene(reportNews),
    inquire: scene(inquire),
    sageListen: scene(sageListen),
    hearSound: scene(hearSound),
    supportLift: scene(supportLift),
    blowAir: scene(blowAir),
    crossroads: scene(crossroads),
    transformFigure: scene(transformFigure),
    nurture: scene(nurture),
    catchUp: scene(catchUp),
    extend: scene(extend),
    peril: scene(peril),
    allTogether: scene(allTogether),
    crossLegs: scene(crossLegs),
    flank: scene(flank),
    sprint: scene(sprint),
    take: scene(take),
    prostrate: scene(prostrate),
    command: scene(command),
    protect: scene(protect),
    reverse: scene(reverse),
    receive: scene(receive),
    sideBySide: scene(sideBySide),
    tiptoe: scene(tiptoe),
    elderBrother: scene(elderBrother),
    youngerBrother: scene(youngerBrother),
    old: scene(old),
    seeing: scene(seeing),
    speech: scene(speech),
    brow: scene(brow),
    body: scene(body),
    step: scene(step),
    woman: scene(woman),
    child: scene(child),
    mother: scene(mother),
    father: scene(father),
    friend: scene(friend),
    rest: scene(rest),
    person: scene(person),
    large: scene(large),
    hand: scene(hand),
    mouth: scene(mouth),
    eye: scene(eye),
    tongue: scene(tongue),
    ear: scene(ear),
    heart: scene(heart),
    foot: scene(foot),
    qi: scene(winnow),
    ji: scene(winnow),
    dui: { draw: mound }
  });
})();
