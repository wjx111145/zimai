'use strict';

(() => {
  const { dark, bone, copper, turn, shape, ellipse, ramp, backdrop } = window.ZimaiArchiveSceneKit;
  const sage = '#9cae91';
  const water = '#799c98';
  const ochre = '#b39a65';
  const soil = '#78604a';
  const edge = '#d3c09b';

  function stroke(ctx, d, color, width = 1) {
    shape(ctx, d, null, color, width);
  }

  function ground(ctx, t) {
    shape(ctx, 'M0 187 Q110 158 201 177 T405 167 Q505 143 600 171 V300 H0Z', '#293a2e');
    shape(ctx, 'M0 224 Q175 203 312 224 T600 209 V300 H0Z', '#202e25');
    for (let i = 0; i < 42; i++) {
      const x = (i * 173) % 600, y = 223 + i * 29 % 73;
      stroke(ctx, `M${x} ${y} q${4 + Math.sin(t + i)} -3 ${8 + i % 7} -2`, '#a2aa7840', .8);
    }
  }

  function ripple(ctx, x, y, rx, ry, t, color = '#a9d1c099') {
    for (let i = 0; i < 3; i++) {
      const p = (t * .55 + i / 3) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - p) * .75;
      ctx.beginPath();
      ctx.ellipse(x, y, rx * (.4 + p * .6), ry * (.4 + p * .6), 0, 0, turn);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  function leaf(ctx, x, y, angle, size, fill = sage) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(size, size);
    shape(ctx, 'M0 0 C8 -16 25 -17 35 -6 C22 7 8 10 0 0Z', fill, '#b9c3a080', .9);
    stroke(ctx, 'M1 0 Q17 -2 32 -6 M13 -2 L17 -10 M22 -4 L24 2', '#3c523f80', .85);
    ctx.restore();
  }

  function hill(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx);
      ground(ctx, t);
      shape(ctx, 'M0 182 Q81 121 141 159 Q208 115 270 162 Q359 132 450 167 T600 157 V220 H0Z', '#3d4d38');
    }
    const light = ramp(t, 0, 3);
    shape(ctx, 'M106 229 C153 214 164 181 207 162 C247 145 266 114 310 118 C354 118 374 149 408 168 C452 192 455 215 494 229 Q315 253 106 229Z', '#687c4e', '#b1b783', 1.6);
    shape(ctx, 'M106 229 C153 214 164 181 207 162 C247 145 266 114 310 118 C285 166 271 206 242 240 Q174 239 106 229Z', '#849163');
    shape(ctx, 'M310 118 C354 118 374 149 408 168 C452 192 455 215 494 229 Q407 243 312 240 C358 185 343 144 310 118Z', '#4b5e43');
    for (let i = 0; i < 22; i++) {
      const x = 162 + i * 13, y = 212 - 71 * Math.sin(i / 21 * Math.PI);
      const sway = Math.sin(t * 2 + i) * 4;
      stroke(ctx, `M${x} ${y} l${sway} -${7 + i % 6} m${-sway} ${7 + i % 6} l${-5 + sway} -4`, '#c8cc8e9c', 1.2);
    }
    ctx.save();
    ctx.globalAlpha = .25 + light * .3;
    stroke(ctx, 'M151 218 Q179 195 214 176 Q267 148 302 136', '#e9dcb0', 4);
    ctx.restore();
  }

  function well(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx);
      ground(ctx, t);
      ellipse(ctx, 300, 244, 130, 12, '#111d16a0');
    }
    shape(ctx, 'M190 153 Q300 183 410 153 L400 222 Q300 263 200 222Z', '#868679', edge, 1.6);
    for (let row = 0; row < 3; row++) {
      const y = 173 + row * 24;
      stroke(ctx, `M${195 + row * 2} ${y} Q300 ${y + 43} ${405 - row * 2} ${y}`, '#424e44', 2.4);
      for (let i = 0; i < 5; i++) {
        const x = 211 + i * 39 + (row % 2) * 10;
        const yy = y + 20 * Math.sin(i / 5 * Math.PI);
        stroke(ctx, `M${x} ${yy - 20} v24`, '#4a544980', 1.5);
      }
    }
    ellipse(ctx, 300, 153, 111, 36, '#b0ae93');
    ellipse(ctx, 300, 153, 87, 25, '#1f3736');
    ellipse(ctx, 300, 160, 74, 14, '#527979');
    ripple(ctx, 300, 160, 70, 12, t);
    for (const x of [211, 389]) {
      shape(ctx, `M${x-5} 149 L${x-5} 57 L${x+5} 57 L${x+5} 149Z`, '#a98d63', edge, 1);
    }
    shape(ctx, 'M199 56 H401 V67 H199Z', '#a98d63', edge, 1.4);
    const y = 146 - 59 * ramp(t, .25, 3.15);
    stroke(ctx, `M300 67 V${y}`, copper, 2);
    shape(ctx, `M284 ${y} Q300 ${y-24} 316 ${y} M281 ${y} L319 ${y} L315 ${y+23} Q300 ${y+32} 285 ${y+23}Z`, '#bd9a68', '#ead4a6', 1.7);
    for (let i = 0; i < 3; i++) {
      const p = (t * 1.7 + i / 3) % 1;
      ellipse(ctx, 291 + i * 9, y + 26 + p * Math.max(0, 157-y), 1.5, 3, '#b6d8d1');
    }
  }

  function ice(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx, '#35484a');
      ground(ctx, t);
      ellipse(ctx, 300, 228, 204, 32, '#314e50');
    }
    const f = ramp(t, .05, 2.95), y = 210;
    shape(ctx, 'M112 208 L165 176 L208 182 L259 159 L326 169 L370 156 L445 184 L488 211 L444 234 L354 238 L284 253 L213 235 L149 240Z', '#477d7f', '#9ac0be', 1.3);
    shape(ctx, 'M112 208 L165 176 L208 182 L259 159 L326 169 L370 156 L445 184 L488 211 L444 221 L354 227 L284 241 L213 223 L149 230Z', '#a0c8c0', '#dbe6d8', 1.2);
    const cracks = [
      'M112 208 L190 205 L230 188 L259 159', 'M190 205 L213 223 L200 235',
      'M230 188 L284 204 L326 169', 'M284 204 L284 241',
      'M284 204 L360 202 L370 156', 'M360 202 L444 221',
      'M360 202 L408 183 L445 184'
    ];
    for (let i = 0; i < cracks.length; i++) {
      ctx.save();
      ctx.globalAlpha = ramp(f, i / 9, (i + 2) / 9);
      stroke(ctx, cracks[i], '#476f73', 1.6);
      ctx.restore();
    }
    for (let i = 0; i < 19; i++) {
      const x = 146 + i * 17, z = y + Math.sin(i * 5) * 12;
      ctx.save();
      ctx.globalAlpha = .25 + .55 * Math.max(0, Math.sin(t * 2.5 - i * .4));
      stroke(ctx, `M${x} ${z} l${6+i%5} -4`, bone, 1.8);
      ctx.restore();
    }
    for (const [x, yy, h] of [[235,177,41],[301,183,65],[355,172,43]]) {
      const g = h * (.4 + .6*f);
      shape(ctx, `M${x-19} ${yy} L${x-15} ${yy-g*.75} L${x} ${yy-g} L${x+18} ${yy-g*.62} L${x+19} ${yy} L${x} ${yy+10}Z`, '#8fb9ba', '#d3e5da', 1);
      shape(ctx, `M${x} ${yy-g} L${x} ${yy+10} L${x+19} ${yy} L${x+18} ${yy-g*.62}Z`, '#558689');
    }
  }

  function earth(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx, '#433d2e');
      ground(ctx, t);
      ellipse(ctx, 300, 246, 151, 13, '#111a15a0');
    }
    shape(ctx, 'M162 201 L235 154 L361 157 L443 203 L434 249 L170 249Z', '#6a5140', '#c4a67c', 1.5);
    shape(ctx, 'M169 222 Q230 214 301 231 T439 221 L434 249 H170Z', '#927658');
    shape(ctx, 'M162 201 L235 154 L361 157 L443 203 L363 216 L235 217Z', '#a5845b', '#cead85', 1.3);
    shape(ctx, 'M195 199 Q226 173 245 169 Q265 169 277 145 Q287 125 310 130 Q339 140 349 161 Q379 171 408 201Z', '#b79a70', '#d0b085', 1.2);
    for (let i = 0; i < 49; i++) {
      const x = 182 + i * 73 % 234, y = 194 + i * 19 % 50;
      ellipse(ctx, x, y, 1 + i % 4, 1 + i % 2, i % 2 ? '#d0af805e' : '#342f2470');
    }
    for (let i = 0; i < 17; i++) {
      const p = ramp(t, i * .09, i * .09 + 1.2);
      const x = 305 + Math.sin(i * 14) * (14 + p * 72);
      const y = 124 + p * (55 + i % 5 * 5);
      ellipse(ctx, x, y, 2 + i % 4, 1.5 + i % 3, i % 2 ? ochre : '#c7a57b');
    }
  }

  function dawn(ctx, t, scenery = true) {
    const p = ramp(t, 0, 3.1), y = 203 - p * 92;
    if (scenery) {
      backdrop(ctx, '#5e5341');
      const glow = ctx.createRadialGradient(300, y, 3, 300, y, 145);
      glow.addColorStop(0, '#ead4a37d'); glow.addColorStop(1, '#e9b98c00');
      ellipse(ctx, 300, y, 145, 145, glow);
    }
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, 600, 195); ctx.clip();
    ellipse(ctx, 300, y, 48, 48, '#eac28e');
    ellipse(ctx, 300, y-6, 43, 41, '#f3d7a4');
    ctx.restore();
    if (scenery) {
      shape(ctx, 'M0 195 Q97 185 169 195 Q284 185 407 195 T600 194 V300 H0Z', '#314031');
      shape(ctx, 'M0 224 Q155 201 306 225 T600 215 V300 H0Z', dark);
      for (let i = 0; i < 15; i++) {
        const x = 199 + i * 13, yy = 203 + i * 19 % 34;
        stroke(ctx, `M${x} ${yy} h${8 + i % 5 * 3}`, '#d5c09966', 1);
      }
    }
    shape(ctx, 'M117 195 Q300 191 483 195 L483 202 Q300 199 117 202Z', '#84936c', '#c5bf91', 1.2);
  }

  function spring(ctx, t, scenery = true) {
    if (scenery) { backdrop(ctx, '#384a40'); ground(ctx, t); }
    shape(ctx, 'M158 217 L184 141 L222 99 L264 110 L304 71 L351 100 L401 122 L440 217 Q300 246 158 217Z', '#637265', '#a1ab91', 1.4);
    shape(ctx, 'M184 141 L222 99 L264 110 L243 157 L201 205 L158 217Z', '#939981');
    shape(ctx, 'M304 71 L351 100 L401 122 L440 217 L356 230 L330 164Z', '#43584e');
    shape(ctx, 'M270 136 Q297 111 326 136 L316 155 H280Z', '#203c3b');
    shape(ctx, 'M280 144 Q310 137 319 146 C319 167 331 181 358 192 Q403 209 409 232 Q308 265 189 233 Q203 205 259 190 Q295 171 280 144Z', '#6f9e99', '#b2d0be', 1.6);
    for (let i = 0; i < 13; i++) {
      const p = (t * .65 + i / 13) % 1;
      const x = 298 + 16 * Math.sin(p * 12 + i % 2), y = 145 + p * 85;
      stroke(ctx, `M${x} ${y} q5 5 3 11`, '#d5e7d1c0', 1.5);
    }
    ripple(ctx, 306, 229, 95, 16, t);
  }

  function valley(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx);
      shape(ctx, 'M0 106 L116 66 L205 109 L280 146 L349 140 L435 87 L510 71 L600 105 V300 H0Z', '#435344');
    }
    shape(ctx, 'M0 116 L89 82 L174 127 L242 181 L280 214 L232 255 L0 272Z', '#687b50', '#a4ad7b', 1.3);
    shape(ctx, 'M600 106 L516 64 L457 103 L376 147 L340 210 L393 258 L600 272Z', '#536b4b', '#a0b28a', 1.3);
    shape(ctx, 'M288 137 Q287 153 301 166 Q325 186 286 209 Q245 239 221 273 L393 273 Q361 241 333 223 Q311 207 336 186 Q362 159 312 137Z', '#72a19b', '#b5cfc0', 1.2);
    for (let i = 0; i < 11; i++) {
      const p = (t * .4 + i / 11) % 1;
      const x = 305 + 15 * Math.sin(p*11) + (i % 2 ? 1 : -1) * 15 * p, y = 138 + p * 135;
      stroke(ctx, `M${x} ${y} q${p*12} 4 ${3+p*8} ${4+p*8}`, '#d5e5cf', 1.5);
    }
    for (let i = 0; i < 13; i++) {
      const z = 144 + i * 9;
      stroke(ctx, `M${i * 13} ${z} l${40 + i*3} 13 M${600-i*13} ${z} l${-40-i*3} 13`, '#c5c3a34d', 1.2);
    }
  }

  function cloud(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx, '#3b5151');
      ground(ctx, t);
      for (let i = 0; i < 8; i++) {
        const x = 55 + i*78;
        stroke(ctx, `M${x} ${207+i%3*6} q20 -6 40 0`, '#a0b6a636', 1);
      }
    }
    const x = 265 + 31 * Math.sin(t * .7), y = 146 - 9 * Math.sin(t);
    ctx.save();
    ctx.translate(x-300,y-146);
    shape(ctx, 'M113 159 C116 137 143 127 172 132 C163 96 204 69 240 89 C250 48 318 49 339 90 C380 70 419 98 416 132 C463 126 491 151 481 176 C472 195 425 203 386 199 C350 222 292 208 274 199 C228 220 192 205 174 195 C143 205 105 185 113 159Z', '#c1ccbd', '#e0e5d4', 1.3);
    shape(ctx, 'M113 159 Q168 176 210 165 Q259 188 312 170 Q367 192 416 167 Q462 178 481 176 C472 195 425 203 386 199 C350 222 292 208 274 199 C228 220 192 205 174 195 C143 205 105 185 113 159Z', '#879f96');
    stroke(ctx, 'M173 132 Q205 119 232 137 M240 89 Q286 81 303 120 M339 90 Q353 105 346 129 M386 154 Q409 134 439 145', '#edf0d9', 3);
    ctx.restore();
  }

  function wind(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx); ground(ctx, t);
      stroke(ctx, 'M66 237 Q72 145 113 96 M74 187 Q57 148 30 135 M82 150 Q124 139 146 113', '#aa9770', 7);
      for (let i=0;i<6;i++) leaf(ctx, 60+i*13, 128+i%3*17, -1.5+i*.47+Math.sin(t*4)*.15, .7);
    }
    for (let i=0;i<7;i++) {
      const p = (t*.45+i/7)%1;
      const x = 82 + 420*p;
      const y = 100 + i*17 + 17*Math.sin(p*9+i);
      leaf(ctx,x,y,p*turn+i,.72+i%3*.16,i%2? '#c2b17a' : sage);
      stroke(ctx, `M${x-56} ${y+5} q18 -8 39 -3`, '#d5e5ca80', 1.6);
    }
    for (let i = 0; i < 5; i++) {
      const x=100+((t*70+i*87)%300), y=91+i*29;
      stroke(ctx,`M${x} ${y} q60 -17 105 -2`, '#c3d3bd65', 1.6);
    }
  }

  function branchTree(ctx, t, type, x=300, base=246, scale=1) {
    ctx.save(); ctx.translate(x,base);ctx.scale(scale,scale);
    const sway = Math.sin(t*1.8) * 4;
    shape(ctx,'M-13 0 Q-5 -76 -8 -130 L2 -173 L12 -169 Q2 -115 9 -72 L22 0 Q3 10 -13 0Z','#907554','#d6b88b',1.3);
    const tips=[[-87,-150],[-59,-195],[14,-208],[74,-185],[98,-132],[-110,-103],[72,-105]];
    tips.forEach(([xx,yy],i)=>{
      const dx=xx+sway*(i%3+1)*.4;
      stroke(ctx,`M${(i-3)*2} ${-64-i%3*24} Q${dx*.55} ${yy+50} ${dx} ${yy}`, '#ab9369', 7-i%3);
      stroke(ctx,`M${dx*.78} ${yy+19} l${i%2?20:-18} -26`, '#b39a72', 3);
      if(type==='forest'){
        for(let k=0;k<5;k++){
          const a=k*turn/5;
          ellipse(ctx,dx+Math.cos(a)*18,yy+Math.sin(a)*14,24,18,k%2?'#637d53':'#758b5e');
        }
      } else if(type==='mulberry') {
        for (let k=0;k<5;k++) {
          ctx.save();ctx.translate(dx+(k-2)*11,yy+(k%2)*13);ctx.rotate((k-2)*.55+sway*.04);
          shape(ctx,'M0 10 C-8 1 -22 -1 -19 -15 Q-18 -25 -7 -27 Q-15 -36 0 -45 Q15 -36 7 -27 Q18 -25 19 -15 C22 -1 8 1 0 10Z','#89a36c','#c3ca92',1);
          stroke(ctx,'M0 10 V-37 M0 -12 l-13 -10 M0 -17 l13 -10','#4c6944',1.4);
          ctx.restore();
        }
      } else {
        for(let k=0;k<4;k++) leaf(ctx, dx+(k-1.5)*12, yy+(k%2)*14, k*1.57+sway*.04,.8,type==='apricot'?'#98aa75':'#799865');
        const fruitColor=type==='plum'?'#a17e85':'#e4b675';
        for(let k=0;k<2;k++){
          const fx=dx+9+k*18, fy=yy+27+k%2*12+Math.sin(t*2+i+k)*2;
          stroke(ctx,`M${fx-3} ${fy-15} l3 8`, '#877a55', 1.2);
          ellipse(ctx,fx,fy,9, type==='plum'?11:9,fruitColor);
          ellipse(ctx,fx-3,fy-4,3,2,'#f6d6ae9c');
          if(type==='apricot') stroke(ctx,`M${fx} ${fy-7} q4 8 0 14`,'#bd894e',.75);
        }
      }
    });
    ctx.restore();
  }

  function plum(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#414639'); ground(ctx,t);ellipse(ctx,300,247,127,10,'#161d16a0');}
    branchTree(ctx,t,'plum',300,248,.92);
  }
  function apricot(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#4c4936'); ground(ctx,t);ellipse(ctx,300,247,127,10,'#161d16a0');}
    branchTree(ctx,t,'apricot',300,248,.98);
    for(let i=0;i<4;i++) {
      const p=(t*.3+i*.23)%1;
      const xx=237+i*35+Math.sin(p*9+i)*10, yy=112+p*120;
      ellipse(ctx,xx,yy,2.2,3.7,'#eac89b');
    }
  }
  function mulberry(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#384936');ground(ctx,t);}
    branchTree(ctx,t,'mulberry',242,246,.87);
    ctx.save(); ctx.translate(397,207);ctx.rotate(-.32);
    shape(ctx,'M-91 15 C-75 -14 -98 -45 -65 -64 Q-35 -87 -21 -62 Q0 -104 25 -81 Q51 -87 46 -54 Q89 -69 100 -34 Q127 -22 102 4 Q58 42 -19 39Z','#8da16a','#c5d29b',1.4);
    stroke(ctx,'M-81 20 Q4 -7 102 -29 M-25 3 L-50 -40 M15 -8 L6 -62 M51 -17 L61 9 M4 -4 L-8 29','#4a684e',2);
    for(let i=0;i<11;i++){
      const xx=-56+i*10, yy=-15+7*Math.sin(i*.5+t*3);
      ellipse(ctx,xx,yy,8,9,'#e4dbc2');
      stroke(ctx,`M${xx-4} ${yy-7} q-3 7 0 14`,'#9e957d',.9);
    }
    ellipse(ctx,48,-15+7*Math.sin(5+t*3),7,8,'#bea990');
    ellipse(ctx,50,-18+7*Math.sin(5+t*3),1.4,1.4,dark);
    ctx.restore();
  }
  function forest(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#394d3b'); ground(ctx,t);for(let i=0;i<8;i++)branchTree(ctx,t,'forest',54+i*69,225,.44+i%3*.08);}
    branchTree(ctx,t,'forest',208,247,.81);
    branchTree(ctx,t,'forest',397,249,.88);
    branchTree(ctx,t,'forest',299,268,1.03);
  }

  function stem(ctx,t,x,y,h,millet){
    const d = Math.sin(t*2.6+x*.025)*12;
    const topX=x+d, topY=y-h;
    stroke(ctx,`M${x} ${y} Q${x-8} ${y-h*.45} ${topX} ${topY}`,'#b5aa71',2);
    for(let k=0;k<2;k++){
      const v=.3+k*.23, xx=x+d*v, yy=y-h*v;
      const s=k%2?-1:1;
      shape(ctx,`M${xx} ${yy} Q${xx+s*21} ${yy-31} ${xx+s*44} ${yy-43} Q${xx+s*18} ${yy-8} ${xx} ${yy}Z`,'#82965f','#acb57d',.8);
    }
    if(millet){
      const droop=21+6*Math.sin(t*2.6+x*.025);
      stroke(ctx,`M${topX} ${topY} Q${topX+20} ${topY-21} ${topX+droop} ${topY+22}`, '#ae985f',2.4);
      for(let k=0;k<35;k++){
        const v=k/35, xx=topX+droop*v+Math.sin(k*5)*10*(1-v), yy=topY-16*Math.sin(v*Math.PI)+v*36+Math.cos(k*8)*7;
        ellipse(ctx,xx,yy,2.8,3.4,k%2?'#d4b778':'#ba9d57');
      }
    } else {
      for(let k=0;k<6;k++){
        const yy=topY+36-k*8, xx=topX+k*d*.035;
        for(const s of [-1,1]){
          shape(ctx,`M${xx} ${yy+3} Q${xx+s*16} ${yy-1} ${xx+s*8} ${yy-13} Q${xx} ${yy-12} ${xx} ${yy+3}Z`,'#d5b980','#f0d6a4',.8);
          stroke(ctx,`M${xx+s*8} ${yy-13} l${s*8} -15`,'#e1cb94',.9);
        }
      }
    }
  }
  function wheat(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#464d36'); ground(ctx,t);for(let i=0;i<12;i++)stem(ctx,t,69+i*42,241,73+i%3*12,false);}
    for(let i=0;i<5;i++)stem(ctx,t,209+i*44,251,123+(i%3)*17,false);
  }
  function millet(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#464737');ground(ctx,t);for(let i=0;i<9;i++)stem(ctx,t,78+i*55,240,92+i%3*9,true);}
    for(let i=0;i<5;i++)stem(ctx,t,205+i*44,253,134+i%3*16,true);
    // Separate small grains have a rounded profile, unlike the long wheat ears.
    for(let i=0;i<20;i++)ellipse(ctx,260+i*31%90,244+i*17%18,3.2,2.4,i%2?'#e0c38a':'#b39a66');
  }

  function scene(paint) {
    return { draw: paint, drawSubject: (ctx,t) => paint(ctx,t,false) };
  }
  const subjects = {丘:hill,井:well,冰:ice,土:earth,旦:dawn,泉:spring,谷:valley,雲:cloud,風:wind,李:plum,杏:apricot,桑:mulberry,森:forest,麥:wheat,黍:millet};
  Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, Object.fromEntries(
    Object.entries(subjects).map(([char,paint]) => ['u'+char.codePointAt(0).toString(16),scene(paint)])
  ));
})();
