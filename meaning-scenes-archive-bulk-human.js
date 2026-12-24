'use strict';

(() => {
  // Illustrative subjects, not reconstructions of ancient glyph forms.
  const {dark, bone, copper, turn, shape, ellipse, ramp, backdrop} = window.ZimaiArchiveSceneKit;
  const bronze = '#ad805d', shadow = '#74644e', skin = '#d0aa82', sage = '#9caa89';
  const line = (ctx, d, c = bone, w = 2) => shape(ctx, d, null, c, w);
  function floor(ctx) {
    shape(ctx, 'M0 240 Q141 220 309 240 Q462 228 600 239 V300 H0 Z', '#28372d');
    for (let i = 0; i < 32; i++) {
      const x = (i * 149) % 600, y = 244 + i * 17 % 54;
      line(ctx, `M${x} ${y} l${3 + i % 11} -1`, '#dbbc8a45', .8);
    }
  }
  function limb(ctx, d, width = 15, color = skin) {
    line(ctx, d, dark, width + 3); line(ctx, d, color, width);
    line(ctx, d, '#f1d2a047', 1.1);
  }
  function walker(ctx, x, y, scale, phase, lean = .1, older = false, rush = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    const s = Math.sin(phase), c = Math.cos(phase), stride = rush ? 46 : 27;
    const hipX = 0, hipY = -82;
    const legs = [1, -1].map(sign => {
      const offset = stride * s * sign, lift = Math.max(0, c * sign) * (rush ? 25 : 10);
      return `M${hipX} ${hipY} Q${offset * .55 + 7} ${-44 - lift} ${offset} ${-5 - lift} l14 0`;
    });
    limb(ctx, legs[0], 13, shadow);
    const headX = lean * 72, headY = older ? -157 : -164;
    limb(ctx, `M${headX - 7} -132 Q${-s * 24} -110 ${-s * 29} -87`, 11, shadow);
    shape(ctx, `M${headX - 17} -147 Q${headX + 16} -148 ${headX + 20} -120 L20 -79 Q0 -71 -22 -82 Q-19 -120 ${headX - 17} -147 Z`, bronze, '#e1bd8e', 1.7);
    line(ctx, `M${headX - 5} -141 Q${headX + 4} -118 5 -83 M-17 -91 Q0 -85 15 -92`, '#75513b', 1.4);
    limb(ctx, legs[1], 14);
    const ax = older ? 39 : 27 * s + 9;
    limb(ctx, `M${headX + 10} -130 Q${ax + 13} -109 ${ax} -88`, 12);
    ellipse(ctx, headX, headY, 19, 23, skin);
    shape(ctx, `M${headX - 18} ${headY - 4} Q${headX - 23} ${headY - 31} ${headX + 1} ${headY - 24} Q${headX + 20} ${headY - 24} ${headX + 17} ${headY - 8} Q${headX + 5} ${headY - 19} ${headX - 4} ${headY - 11} Z`, older ? bone : '#50483d');
    shape(ctx, `M${headX + 11} ${headY - 6} l12 12 -12 5`, skin, '#987553', .9);
    ellipse(ctx, headX + 13, headY - 4, 1.7, 1.7, dark);
    if (older) {
      line(ctx, `M${ax} -89 L${ax + 18} 2`, copper, 5);
      line(ctx, `M${headX + 6} ${headY - 2} l7 2 m-7 10 l7 2`, '#967453', 1);
    }
    ctx.restore();
  }
  function rest(ctx,t,scenery) {
    const settle = ramp(t,.05,1.35), breeze = Math.sin(t*1.8)*3;
    if (scenery) { backdrop(ctx); floor(ctx); ellipse(ctx, 303, 247, 140, 9, '#141e1890'); }
    shape(ctx, `M328 241 Q350 193 340 137 Q324 86 ${311+breeze} 64 L334 67 Q354 114 360 136 Q382 96 408 92 L412 104 Q367 139 366 184 L380 240 Z`, '#8c6b4c', copper, 2);
    line(ctx, 'M351 235 Q359 185 349 154 Q343 119 332 98 M365 178 Q376 155 391 138', '#544937', 2);
    for(const [x,y,rx,ry] of [[315,66,65,31],[378,57,64,36],[430,81,53,33],[361,90,85,37],[291,91,42,25]]) {
      ellipse(ctx,x+breeze,y,rx,ry,'#526b50'); ellipse(ctx,x+breeze-7,y-5,rx*.8,ry*.6,'#79916d');
    }
    ctx.save(); ctx.translate(307+settle*20,237); ctx.rotate(-.14*settle);
    limb(ctx,'M0 -62 Q-42 -30 -66 -8 L-97 -7',17,shadow);
    shape(ctx,'M6 -125 Q-25 -124 -24 -98 L-15 -59 Q5 -42 22 -61 L25 -113 Z',bronze,copper,2);
    limb(ctx,'M-3 -63 Q-42 -51 -40 -23 L-74 -6',19);
    limb(ctx,'M-14 -108 Q-38 -88 -44 -61',13);
    ellipse(ctx,5,-147+Math.sin(t*2)*1.2,19,22,skin);
    shape(ctx,'M-15 -148 Q-19 -174 4 -171 Q26 -171 25 -147 Q3 -160 -15 -148 Z','#51483a');
    line(ctx,'M-12 -146 q4 3 8 0',dark,1.5); ctx.restore();
  }
  function follow(ctx,t,scenery) {
    if(scenery) {backdrop(ctx);floor(ctx);line(ctx,'M0 251 Q244 221 600 241','#9f98704c',12);}
    const travel = 66*ramp(t,0,3.35);
    walker(ctx,305+travel,238,.94,t*5.8+.4,.14); walker(ctx,172+travel,241,.91,t*5.8-1,.14);
  }
  function wash(ctx,t,scenery) {
    if(scenery){backdrop(ctx,'#344c42');floor(ctx);}
    const slide = Math.sin(t*7)*13;
    ellipse(ctx,300,212,136,31,'#14211f');
    shape(ctx,'M165 207 Q300 253 435 207 Q416 272 300 270 Q185 270 165 207 Z','#8d674a',copper,2);
    ellipse(ctx,300,205,135,34,'#aa8966'); ellipse(ctx,300,205,119,25,'#648581');
    for(let i=0;i<4;i++){const f=(t*.9+i*.25)%1;ctx.beginPath();ctx.ellipse(300,204,15+95*f,3+14*f,0,0,turn);ctx.strokeStyle=`rgba(217,235,217,${.6*(1-f)})`;ctx.lineWidth=1.5;ctx.stroke();}
    ctx.save();ctx.translate(slide,Math.sin(t*7)*3);
    shape(ctx,'M107 56 L145 45 L211 118 Q226 121 244 139 L291 165 Q300 173 290 181 L267 175 Q278 184 267 190 L234 178 Q212 178 204 157 Z',skin,copper,2);
    line(ctx,'M230 151 L270 174 M222 157 L255 178', '#84654f',1.4);ctx.restore();
    ctx.save();ctx.translate(-slide,0);
    shape(ctx,'M493 63 L459 45 L391 115 Q365 124 347 142 L287 167 Q277 176 288 182 L315 177 Q304 187 317 191 L349 181 Q380 179 392 155 Z', '#bb9572',copper,2);
    line(ctx,'M367 149 L323 174 M375 157 L339 183', '#84654f',1.4);ctx.restore();
    for(let i=0;i<13;i++){const f=(t*1.9+i*.17)%1;ellipse(ctx,272+i*4+Math.sin(i*2+t*4)*9,167+f*39,2.6-f,3.8-f,'#c0e0d4');}
  }
  function face(ctx,t,scenery,kind) {
    if(scenery) backdrop(ctx,'#413e32');
    const isBrows=kind==='眉';
    shape(ctx,'M213 52 Q300 13 387 52 Q423 90 402 176 Q394 232 300 259 Q205 229 198 176 Q177 91 213 52 Z',skin,copper,2);
    shape(ctx,'M203 109 Q192 39 265 33 Q354 1 395 58 Q415 80 400 110 Q382 59 348 60 Q288 77 243 63 Q215 63 203 109 Z','#52483a');
    for(const side of [-1,1]){
      ctx.save();ctx.translate(300+side*54,128);ctx.scale(side,1);
      const blink = 1-.9*Math.pow(Math.max(0,Math.cos(t*3.8-2)),28);
      shape(ctx,`M-36 0 Q0 ${-20*blink} 36 0 Q0 ${16*blink} -36 0 Z`,bone,'#70523b',2);
      if(blink>.24){ellipse(ctx,0,0,7,9*blink,dark);ellipse(ctx,-2,-3,2,2,bone);}
      const arch = isBrows? 11*Math.sin(t*2.8):0;
      shape(ctx,`M-38 ${-20-arch} Q-3 ${-42-arch} 38 ${-23-arch} Q8 ${-32-arch} -37 ${-14-arch} Z`,isBrows?'#734c32':'#594637',isBrows?copper:null,isBrows?1.6:1);
      ctx.restore();
    }
    line(ctx,'M302 126 Q294 160 288 170 Q300 176 315 170','#997552',2.5);
    if(isBrows){line(ctx,'M274 207 Q300 213 326 207','#825e4b',2.5);return;}
    const open = ramp(t,.08,.95);const extend = ramp(t,.8,1.75)-.22*ramp(t,2.7,3.35);
    shape(ctx,`M248 204 Q300 ${191-7*open} 352 204 Q329 ${208+23*open} 300 ${211+22*open} Q270 ${208+23*open} 248 204 Z`,'#64483e','#ac805f',2);
    if(kind==='舌'){
      shape(ctx,`M277 207 Q300 201 323 207 Q328 ${211+34*extend} 301 ${215+42*extend} Q273 ${211+34*extend} 277 207 Z`,'#c98672','#e2b19a',1.6);
      line(ctx,`M300 210 Q298 ${218+12*extend} 300 ${216+30*extend}`,'#9d6654',1.7);
    } else {
      ctx.save();ctx.translate(0,2*open);
      for(let i=0;i<8;i++){
        const x=264+i*9;shape(ctx,`M${x} 197 Q${x+4} 195 ${x+8} 197 V206 Q${x+4} 210 ${x} 206 Z`,bone,'#a78b6d',.8);
        shape(ctx,`M${x} ${207+12*open} Q${x+4} ${204+12*open} ${x+8} ${207+12*open} v7 h-8 Z`,bone,'#a78b6d',.8);
      }ctx.restore();
    }
  }
  function skeleton(ctx,t,scenery){
    if(scenery) backdrop(ctx);
    ctx.save();ctx.translate(300,148);ctx.rotate(.07*Math.sin(t*2.5));ctx.translate(-300,-148);
    // Stylized, complete skeletal framework; each joint and paired limb visible.
    ellipse(ctx,300,61,31,34,bone);shape(ctx,'M279 74 Q300 83 321 74 L316 97 Q300 104 284 97 Z',bone,shadow,1.2);
    ellipse(ctx,289,60,8,10,dark);ellipse(ctx,311,60,8,10,dark);shape(ctx,'M300 67 l-5 10 h10 Z',dark);
    line(ctx,'M288 88 h24 m-19 -2 v5 m7 -5 v5 m7 -5 v5',shadow,1.2);
    line(ctx,'M300 101 L300 191',bone,11);
    for(let i=0;i<7;i++){const y=109+i*9,span=42-i*3;line(ctx,`M300 ${y} Q${300-span} ${y-8} ${300-span} ${y+4} Q${300-span} ${y+10} 300 ${y+13} Q${300+span} ${y+10} ${300+span} ${y+4} Q${300+span} ${y-8} 300 ${y}`,bone,4);}
    shape(ctx,'M270 181 Q283 171 300 185 Q317 171 330 181 L323 201 Q300 213 277 201 Z',bone,shadow,1.8);
    for(const side of [-1,1]){
      const swing=Math.sin(t*3)*10*side;
      line(ctx,`M300 113 Q${300+side*32} 99 ${300+side*48} 114 M${300+side*48} 114 L${300+side*61} 155 L${300+side*66+swing} 196`,bone,9);
      line(ctx,`M${300+side*66+swing} 196 l${side*9} 18 m${-side*5} -16 l${side*8} 18`,bone,3);
      line(ctx,`M${300+side*17} 198 L${300+side*23} 237 L${300+side*17+swing/2} 274 l${side*14} 0`,bone,10);
      for(const [x,y] of [[300+side*48,114],[300+side*61,155],[300+side*17,198],[300+side*23,237]])ellipse(ctx,x,y,6,6,copper);
    }
    ctx.restore();
  }
  function body(ctx,t,scenery){
    if(scenery){backdrop(ctx);ellipse(ctx,300,281,79,7,'#111c1680');}
    const arm=15*Math.sin(t*2.4),breath=1+.025*Math.sin(t*3);
    ctx.save();ctx.translate(300,157);ctx.scale(breath,1);ctx.translate(-300,-157);
    ellipse(ctx,300,49,24,29,skin);
    shape(ctx,'M277 45 Q273 14 298 18 Q327 14 323 45 Q304 25 277 45 Z','#5e5140');
    shape(ctx,'M290 72 L310 72 L315 86 Q338 89 345 110 L331 179 Q300 192 269 179 L255 110 Q261 90 285 86 Z',bronze,copper,2);
    line(ctx,'M300 91 V169 M272 117 Q300 132 328 117 M277 160 Q300 169 323 160','#e8bd895f',2);
    for(const side of [-1,1]){
      limb(ctx,`M${300+side*35} 111 L${300+side*(54+arm)} 151 L${300+side*(47+2*arm)} 197`,16);
      limb(ctx,`M${300+side*17} 178 L${300+side*20} 226 L${300+side*23} 270 l${side*14} 0`,21);
    }
    line(ctx,'M290 48 h4 m12 0 h4 M295 60 q5 3 10 0',dark,1.3);ctx.restore();
  }
  function run(ctx,t,scenery){
    if(scenery){backdrop(ctx);floor(ctx);for(let i=0;i<7;i++){const x=(i*151-t*100+600)%600;line(ctx,`M${x} ${233+i%3*12} h${17+i%4*11}`,'#d8bd7e60',1.5);}}
    const x=210+181*ramp(t,0,3.35),p=t*9.5,y=235-14*Math.abs(Math.cos(p));
    walker(ctx,x,y,1.04,p,.48,false,true);
  }
  function age(ctx,t,scenery){
    if(scenery){backdrop(ctx,'#41463a');floor(ctx);ellipse(ctx,315,241,83,8,'#141b1580');}
    const step=32*ramp(t,0,3.35);walker(ctx,280+step,240,1.11,t*2.7,.50,true);
  }
  function hand(ctx,t,scenery){
    if(scenery) backdrop(ctx,'#414439');
    const close=ramp(t,.3,1.65)-.6*ramp(t,2.05,3.3);
    ctx.save();ctx.translate(300,145);ctx.rotate(Math.PI-.18-.1*Math.sin(t*2.2));ctx.scale(.84,.84);
    // Turn the back of the hand towards the viewer with fingers pointing down,
    // as an illustrative reading of 覆手 rather than a reconstructed glyph.
    const fingers=[[-47,-62,-70,-111],[-22,-80,-36,-140],[5,-84,6,-148],[31,-77,43,-129]];
    for(const [baseX,baseY,endX,endY] of fingers){const tipX=endX+(baseX-endX)*close*.6,tipY=endY+48*close;limb(ctx,`M${baseX} ${baseY+22} Q${endX} ${endY+29} ${tipX} ${tipY}`,21);ellipse(ctx,tipX,tipY+3,7,9,'#dfba95');}
    shape(ctx,'M-41 133 L-38 77 Q-68 48 -67 11 L-59 -55 Q-52 -77 -26 -79 L34 -77 Q55 -63 58 -39 L57 17 Q54 51 34 76 L38 133 Z',skin,copper,2);
    limb(ctx,`M48 11 Q77 -5 ${76+12*close} ${-41+17*close}`,26);
    line(ctx,'M-32 -52 Q-21 -25 -16 36 M-6 -55 Q1 -23 0 45 M18 -54 Q24 -17 17 38 M-31 75 Q0 86 34 75','#ac8766',2);
    line(ctx,'M-26 -59 l8 -4 m11 -3 h10 m12 1 l8 4', '#e9c8a1', 2.1);
    ctx.restore();
  }
  const subjects = {'休':rest,'從':follow,'盥':wash,'眉':(c,t,s)=>face(c,t,s,'眉'),'舌':(c,t,s)=>face(c,t,s,'舌'),'骨':skeleton,'齒':(c,t,s)=>face(c,t,s,'齒'),'身':body,'走':run,'老':age,'爪':hand};
  Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, Object.fromEntries(Object.entries(subjects).map(([character, subject])=>['u'+character.codePointAt(0).toString(16),{draw(ctx,t){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';subject(ctx,t,true);ctx.restore();},drawSubject(ctx,t){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';subject(ctx,t,false);ctx.restore();}}])));
})();
