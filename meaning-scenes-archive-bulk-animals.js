'use strict';

(() => {
  const { dark, bone, copper, turn, shape, ellipse, ramp, backdrop } = window.ZimaiArchiveSceneKit;
  const ink = '#493b2b';
  const highlight = '#e5c69a';

  function meadow(ctx, t, tone = '#3b4637') {
    backdrop(ctx, tone);
    shape(ctx, 'M0 235 Q95 216 207 235 T415 232 T600 217 V300 H0 Z', '#344139');
    shape(ctx, 'M0 247 Q150 233 300 249 T600 232', null, '#79836c88', 1.3);
    for (let i = 0; i < 12; i++) {
      const x = 20 + i * 49;
      const y = 245 + (i * 7) % 18;
      const sway = Math.sin(t * 1.6 + i) * 3;
      shape(ctx, `M${x} ${y} l${-4 + sway} -10 M${x} ${y} l${5 + sway} -15`, null, '#89907690', 1.2);
    }
  }

  function paw(ctx, x, y, color, swing = 0, length = 58, width = 10) {
    shape(ctx, `M${x} ${y} q${swing * .52} ${length * .6} ${swing} ${length}`, null, color, width);
    ellipse(ctx, x + swing + 4, y + length, width * .82, width * .45, color);
  }

  function eye(ctx, x, y) {
    ellipse(ctx, x, y, 3.1, 3.3, '#221f1b');
    ellipse(ctx, x + .7, y - 1.1, .9, .9, bone);
  }

  function rabbit(ctx, t, scenery = true) {
    const leap = Math.max(0, Math.sin(t * 4.4));
    const advance = (t - 1.65) * 17;
    if (scenery) {
      meadow(ctx, t);
      ellipse(ctx, 300 + advance, 247, 88 - leap * 12, 7, '#17231eaa');
    }
    ctx.save();
    ctx.translate(advance, -leap * 23);
    const fur = '#b9a48b';
    const shade = '#847463';
    const earTilt = Math.sin(t * 5) * 7;
    ellipse(ctx, 236, 186, 17, 17, '#e5d7ba');
    shape(ctx, 'M242 206 Q213 165 247 141 Q286 113 334 149 Q352 163 339 199 Q321 226 278 221 Z', fur, highlight, 1.5);
    ellipse(ctx, 270, 197, 32, 26, shade);
    shape(ctx, `M318 139 Q${295 + earTilt} 90 ${309 + earTilt} 54 Q${329 + earTilt} 48 335 130 Z`, shade, highlight, 1.3);
    shape(ctx, `M332 139 Q${325 - earTilt} 77 ${350 - earTilt} 48 Q${366 - earTilt} 52 348 139 Z`, fur, highlight, 1.5);
    shape(ctx, `M339 120 Q${339 - earTilt} 69 ${351 - earTilt} 59 L346 123 Z`, '#bd806e');
    shape(ctx, 'M311 144 Q330 119 356 132 Q379 144 380 165 Q363 190 328 183 Z', fur, highlight, 1.5);
    ellipse(ctx, 372, 162, 5, 4, '#584738');
    eye(ctx, 351, 148);
    shape(ctx, 'M366 171 l-16 2 M369 174 l-17 7', null, '#e3d3b2', 1);
    paw(ctx, 326, 195, shade, leap * 18, 34, 9);
    shape(ctx, `M278 205 Q${267 - leap * 13} 222 ${298 + leap * 16} 231 H${320 + leap * 16}`, null, '#a28f75', 13);
    ctx.restore();
  }

  function bear(ctx, t, scenery = true) {
    const walk = Math.sin(t * 4), x = (t - 1.7) * 14, bob = Math.abs(walk) * 3;
    if (scenery) { meadow(ctx, t, '#344037'); ellipse(ctx, 305 + x, 247, 130, 8, '#17231eaa'); }
    ctx.save(); ctx.translate(x, -bob);
    const fur = '#826344', light = '#ae8961';
    paw(ctx, 247, 185, '#5c4935', -walk * 17, 56, 23);
    paw(ctx, 354, 185, '#5c4935', walk * 16, 56, 22);
    shape(ctx, 'M182 169 Q175 124 226 107 Q258 92 290 106 Q340 90 378 121 Q414 150 397 193 Q370 218 272 215 Q204 218 182 169 Z', fur, light, 1.7);
    ellipse(ctx, 190, 164, 13, 16, '#786047');
    paw(ctx, 223, 183, fur, walk * 20, 57, 25);
    paw(ctx, 365, 178, fur, -walk * 18, 61, 24);
    ellipse(ctx, 376, 113, 17, 17, fur); ellipse(ctx, 376, 113, 9, 9, '#59452e');
    ellipse(ctx, 414, 118, 15, 15, fur);
    shape(ctx, 'M355 138 Q374 108 406 121 Q433 130 439 157 L458 166 Q462 185 432 191 Q389 196 362 180 Z', fur, light, 1.5);
    ellipse(ctx, 437, 175, 25, 17, '#bb986b');
    ellipse(ctx, 457, 168, 8, 6, '#3b3025');
    eye(ctx, 418, 148);
    shape(ctx, 'M435 184 q-9 4 -17 0', null, ink, 1.8);
    ctx.restore();
  }

  const canids = {
    fox: { body: '#bf8051', shade: '#72513d', light: '#f0ce9d', head: 'M336 151 L349 104 L369 127 L389 119 L400 146 L439 156 L416 174 Q383 192 352 174 Z', ears: 'M350 111 L357 137 L370 130 Z', tail: 'M210 171 Q128 131 105 166 Q116 207 181 206 L223 189 Z', tailTip: 'M105 166 Q111 147 141 153 Q142 174 157 195 Q122 193 105 166 Z', long: 48 },
    wolf: { body: '#a49c89', shade: '#65675f', light: '#d6c8af', head: 'M326 150 L338 99 L358 127 L380 113 L392 140 L431 151 L412 172 Q378 185 344 173 Z', ears: 'M341 107 L348 139 L360 130 Z', tail: 'M207 175 Q164 187 137 228 Q170 236 205 200 L224 186 Z', tailTip: '', long: 60 }
  };

  function canid(ctx, t, scenery, animal) {
    const p = canids[animal], walk = Math.sin(t * 5), x = (t - 1.65) * 33;
    if (scenery) { meadow(ctx, t); ellipse(ctx, 288 + x, 248, 123, 7, '#17231eaa'); }
    ctx.save(); ctx.translate(x, -Math.abs(walk) * 4);
    ctx.save(); ctx.translate(214, 176); ctx.rotate(Math.sin(t * 3.6) * .12); ctx.translate(-214, -176);
    shape(ctx, p.tail, p.body, p.shade, 1.6);
    if (p.tailTip) shape(ctx, p.tailTip, p.light);
    ctx.restore();
    paw(ctx, 244, 181, p.shade, -walk * 25, p.long, 11);
    paw(ctx, 343, 180, p.shade, walk * 26, p.long, 11);
    shape(ctx, 'M205 173 Q233 132 282 145 Q319 139 347 151 Q374 167 360 193 Q312 211 259 203 Q222 202 205 173 Z', p.body, p.light, 1.3);
    shape(ctx, 'M274 188 Q309 192 333 167 L348 187 L311 204 L274 204 Z', p.light);
    paw(ctx, 231, 183, p.body, walk * 29, p.long, 12);
    paw(ctx, 349, 181, p.body, -walk * 26, p.long, 12);
    shape(ctx, p.head, p.body, p.shade, 1.5);
    shape(ctx, p.ears, p.shade);
    shape(ctx, 'M373 161 L427 157 L410 175 Q388 182 373 170 Z', p.light);
    eye(ctx, 391, 149);
    ellipse(ctx, 432, 156, 5, 4, ink);
    ctx.restore();
  }

  function tiger(ctx, t, scenery = true) {
    const walk = Math.sin(t * 4.5), x = (t - 1.65) * 27;
    if (scenery) { meadow(ctx, t, '#414637'); ellipse(ctx, 296+x, 247, 134, 8, '#17231eaa'); }
    ctx.save(); ctx.translate(x, -Math.abs(walk)*3);
    const fur = '#c39456', shade = '#805d38', stripe = '#4a3828';
    ctx.save(); ctx.translate(208, 170); ctx.rotate(Math.sin(t*3)*.19); ctx.translate(-208,-170);
    shape(ctx, 'M210 171 Q144 192 133 146 Q127 121 151 110', null, fur, 13);
    shape(ctx, 'M175 178 l-5 -12 M151 171 l8 -12 M136 148 l13 -4 M143 115 l9 8', null, stripe, 7);
    ctx.restore();
    paw(ctx, 239, 183, shade, -walk * 23, 55, 18);
    paw(ctx, 351, 183, shade, walk * 22, 55, 18);
    shape(ctx, 'M201 165 Q220 121 286 133 Q342 125 378 149 Q393 169 370 197 Q324 213 248 207 Q209 202 201 165 Z', fur, '#ead2a6', 1.7);
    shape(ctx, 'M248 193 Q303 207 365 188 Q349 208 285 209 Z', '#e8cda0');
    for (let i=0;i<5;i++) {
      const sx = 230+i*26;
      shape(ctx, `M${sx} 139 l12 8 l-7 39 l-8 -18 Z`, stripe);
    }
    paw(ctx, 232, 186, fur, walk*24, 52, 19);
    paw(ctx, 366, 180, fur, -walk*23, 57, 19);
    ellipse(ctx, 376, 125, 13, 13, stripe);
    ellipse(ctx, 413, 129, 13, 13, stripe);
    shape(ctx, 'M350 154 Q357 127 394 130 Q426 128 439 156 Q449 185 418 194 Q385 207 361 192 Q346 183 350 154 Z', fur, '#e8cda0', 1.5);
    shape(ctx, 'M355 148 l19 7 l-12 8 M354 177 l20 -4 M392 132 l-6 15 l14 -15 M423 137 l-12 14 l15 0 M433 157 l-15 7 M434 177 l-15 -2', null, stripe, 5);
    ellipse(ctx, 418, 179, 23, 13, '#e8d4ac');
    ellipse(ctx, 437, 169, 8, 5, stripe);
    eye(ctx, 410, 154);
    shape(ctx, 'M429 178 l-15 9 M429 180 l-11 13', null, ink, .9);
    ctx.restore();
  }

  function pig(ctx, t, scenery = true) {
    const walk = Math.sin(t * 4.5), x = (t - 1.65) * 19;
    if (scenery) { meadow(ctx, t, '#454436'); ellipse(ctx, 290+x, 247, 115, 8, '#17231eaa'); }
    ctx.save(); ctx.translate(x,-Math.abs(walk)*2);
    const hide = '#a99380', shade = '#77665c', light = '#d9b9a0';
    ctx.save(); ctx.translate(199,164); ctx.rotate(Math.sin(t*5)*.14);
    shape(ctx, 'M0 0 Q-26 -12 -28 -28 Q-29 -42 -15 -36 Q-6 -30 -16 -23', null, light, 3.5);
    ctx.restore();
    paw(ctx, 248, 189, shade, -walk*15, 48, 13);
    paw(ctx, 344, 190, shade, walk*15, 47, 13);
    shape(ctx, 'M179 166 Q185 117 265 112 Q342 109 378 151 Q403 199 326 211 Q237 225 190 195 Z', hide, light, 1.5);
    paw(ctx, 224, 191, hide, walk*16, 46, 15);
    paw(ctx, 353, 188, hide, -walk*16, 49, 15);
    shape(ctx, 'M340 147 Q351 115 373 132 L393 146 Q430 145 446 169 Q439 194 403 195 Q365 202 349 179 Z', hide, light, 1.4);
    shape(ctx, 'M349 144 L352 115 L382 136 L364 161 Z', '#b98f7b', shade, 1.1);
    ellipse(ctx, 439, 174, 19, 15, '#c69a89');
    ellipse(ctx, 445, 170, 3.3, 3, shade); ellipse(ctx, 445, 179, 3.3, 3, shade);
    eye(ctx, 399, 156);
    ctx.restore();
  }

  function mouse(ctx, t, scenery = true) {
    const walk = Math.sin(t * 7), x = (t - 1.65) * 27;
    if(scenery){meadow(ctx,t);ellipse(ctx,300+x,246,75,6,'#17231eaa');}
    ctx.save();ctx.translate(x,-Math.abs(walk)*5);
    const fur='#9b9586', shade='#706c60', light='#d5c4ae';
    shape(ctx, `M253 204 Q192 ${235-8*walk} 146 216 Q103 195 119 ${170+walk*10}`,null,'#b68b76',5);
    ellipse(ctx,279,196,51,33,fur);
    ellipse(ctx,271,216,25,12,shade);
    paw(ctx,302,213,shade,walk*8,21,7);
    shape(ctx,'M292 183 Q313 155 340 172 Q350 180 374 197 L352 210 Q325 218 298 204 Z',fur,light,1.3);
    ellipse(ctx,315,166,19,22,fur);ellipse(ctx,315,166,12,14,'#bf9587');
    ellipse(ctx,338,169,14,17,fur);ellipse(ctx,338,169,8,11,'#b2867a');
    eye(ctx,347,187);ellipse(ctx,373,197,5,4,'#5c453e');
    shape(ctx,'M366 201 l24 -5 M368 204 l23 3 M366 207 l19 8',null,light,1);
    ctx.restore();
  }

  function swallow(ctx, t, scenery = true) {
    const fly = Math.sin(t*4.4), x=(t-1.65)*58, y=Math.sin(t*2)*19;
    if(scenery){
      backdrop(ctx,'#41504b');
      shape(ctx,'M0 235 Q115 177 205 227 Q326 166 425 218 Q526 188 600 225 V300 H0 Z','#37453d');
      shape(ctx,'M0 248 Q130 234 300 248 T600 239',null,'#8d998080',1.2);
    }
    ctx.save();ctx.translate(x,y);
    const blue='#798b89', darkWing='#465c5e';
    shape(ctx,'M287 166 L172 211 L231 164 L179 124 L292 145 Z',darkWing,'#aab5a7',1.5);
    shape(ctx,`M290 151 Q244 ${70+fly*51} 132 ${76+fly*38} Q173 ${94+fly*47} 217 144 L277 171 Z`,darkWing,'#a9b3a1',1.6);
    shape(ctx,`M303 150 Q334 ${77-fly*40} 411 ${50-fly*29} Q380 ${107-fly*31} 342 165 L317 180 Z`,blue,'#c1c9b3',1.6);
    shape(ctx,'M244 157 Q291 124 333 136 Q372 130 381 155 L411 159 L382 171 Q352 197 300 188 Q271 178 244 157 Z',blue,'#bac4b4',1.2);
    shape(ctx,'M301 173 Q344 181 379 164 Q359 197 318 191 Z','#e2c8ab');
    ellipse(ctx,367,156,5,3,'#a6654d');eye(ctx,370,149);
    ctx.restore();
  }

  const birds = {
    generic: { body:'#b3a58d', wing:'#7e806d', head:'#c2b39b', tail:'M259 179 L210 160 L222 194 L269 201 Z', bill:'#d3af75', size:1, hop:7 },
    sparrow: { body:'#ae8b65', wing:'#76563e', head:'#986c46', tail:'M260 181 L207 180 L222 200 L269 204 Z', bill:'#d2ab7b', size:.83, hop:12 },
    pheasant: { body:'#b98754', wing:'#8a7751', head:'#52766b', tail:'M267 181 Q211 155 112 141 L223 201 Z', bill:'#dfbb76', size:1.07, hop:3 },
    chicken: { body:'#c49b62', wing:'#997443', head:'#d5a56a', tail:'M261 182 Q188 168 185 92 Q221 122 228 147 Q214 103 238 92 Q255 150 274 174 Z', bill:'#e0b566', size:1.12, hop:3 }
  };

  function bird(ctx,t,scenery,species){
    const p=birds[species], s=p.size, hop=Math.max(0,Math.sin(t*(species==='sparrow'?6:3.7)))*p.hop;
    const x=(t-1.65)*(species==='pheasant'?24:10), nod=Math.sin(t*4.4)*.16;
    if(scenery){meadow(ctx,t,'#3f493a');ellipse(ctx,300+x,244,77*s,5,'#17231eaa');}
    ctx.save();ctx.translate(300+x,240-hop);ctx.scale(s,s);ctx.translate(-300,-240);
    const legSwing=Math.sin(t*4)*9;
    shape(ctx,`M289 204 l${legSwing} 35 h-12 m12 0 h12 M317 203 l${-legSwing} 35 h-12 m12 0 h12`,null,'#c3a276',3.3);
    shape(ctx,p.tail,p.wing,'#b69f7a',1.3);
    if(species==='pheasant')shape(ctx,'M132 147 L211 190 M164 153 L224 188 M190 165 L240 188',null,'#d4b17b',1.6);
    if(species==='chicken')shape(ctx,'M191 107 Q207 170 251 178 M231 107 Q236 156 263 180',null,'#d8bd8a',2.2);
    shape(ctx,'M239 179 Q252 143 299 151 Q334 147 350 179 Q363 210 325 220 Q266 232 239 179 Z',p.body,'#e3c69a',1.3);
    ctx.save();ctx.translate(296,181);ctx.rotate(Math.sin(t*4.4)*.10);ctx.translate(-296,-181);
    shape(ctx,'M258 179 Q280 156 322 169 Q342 181 321 201 Q294 220 267 202 Z',p.wing,'#d0b48b',1.2);
    for(let i=0;i<3;i++)shape(ctx,`M${272+i*12} ${180+i*3} l17 13`,null,species==='sparrow'?'#e1c4a0':'#a99e79',1.8);
    ctx.restore();
    ctx.save();ctx.translate(337,168);ctx.rotate(nod);ctx.translate(-337,-168);
    shape(ctx,'M315 166 Q313 132 341 121 Q360 114 376 132 Q386 151 365 172 L351 183 Q329 181 315 166 Z',p.head,'#ddc8a1',1.2);
    if(species==='sparrow'){
      ellipse(ctx,353,150,13,11,'#e1cbb0');
      shape(ctx,'M351 145 q5 -6 11 -2 l-6 9 Z',ink);
      shape(ctx,'M341 163 q13 10 24 1',null,'#514333',4);
    }
    if(species==='pheasant'){
      shape(ctx,'M326 167 L353 169 L351 177 L326 177 Z',bone);
      ellipse(ctx,366,143,12,8,'#b96850');
    }
    if(species==='chicken'){
      shape(ctx,'M337 124 Q329 106 340 104 L345 113 Q345 99 355 102 L357 114 Q363 102 369 109 L370 126 Z','#b95d4a','#d58b65',1.2);
      ellipse(ctx,373,163,8,10,'#b95d4a');
    }
    shape(ctx,'M374 142 L396 151 L374 157 Z',p.bill,ink,1);
    eye(ctx,363,142);
    ctx.restore();ctx.restore();
  }

  function scene(paint) {
    return { draw: (ctx,t) => paint(ctx,t,true), drawSubject: (ctx,t) => paint(ctx,t,false) };
  }
  const variants = {
    兔: rabbit, 熊: bear, 燕: swallow, 狐: (c,t,s) => canid(c,t,s,'fox'),
    狼: (c,t,s) => canid(c,t,s,'wolf'), 虎: tiger, 豕: pig,
    隹: (c,t,s) => bird(c,t,s,'generic'), 雀: (c,t,s) => bird(c,t,s,'sparrow'),
    雉: (c,t,s) => bird(c,t,s,'pheasant'), 雞: (c,t,s) => bird(c,t,s,'chicken'), 鼠: mouse
  };
  Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, Object.fromEntries(
    Object.entries(variants).map(([character, paint]) => [`u${character.codePointAt(0).toString(16)}`, scene(paint)])
  ));
})();
