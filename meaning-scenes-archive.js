'use strict';

(() => {
  const dark = '#17231e';
  const bone = '#f3ead7';
  const copper = '#e9b98c';
  const turn = 2 * Math.PI;

  function shape(ctx, outline, fill, stroke, width = 1) {
    const path = new Path2D(outline);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
    return path;
  }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, turn);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function ramp(value, start, end) {
    const x = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return x * x * (3 - 2 * x);
  }

  function backdrop(ctx, center = '#344337') {
    const light = ctx.createRadialGradient(300, 142, 10, 300, 142, 328);
    light.addColorStop(0, center);
    light.addColorStop(1, dark);
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 600, 300);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < 122; i++) {
      const x = (i * 317 + i * i * 37) % 600;
      const y = (i * 173 + i * i * 19) % 300;
      ctx.fillStyle = i % 3 ? '#e7d6b91b' : '#101a1766';
      ctx.fillRect(x, y, 1 + i % 3, 1);
    }
  }

  function horizon(ctx, shift = 0) {
    shape(ctx, 'M0 172 Q115 126 207 153 Q331 169 399 144 Q497 121 600 154 V300 H0 Z', '#25332a');
    shape(ctx, 'M0 232 Q138 219 261 230 Q408 235 600 218 V300 H0 Z', '#1b2821');
    for (let i = 0; i < 38; i++) {
      const x = (i * 153 + 600 - shift % 600) % 600;
      const y = 232 + (i * 19) % 66;
      shape(ctx, `M${x} ${y} l${5 + i % 11} -1`, null, '#a69b7750', .85);
    }
  }

  function field(ctx, t, scenery = true) {
    const tilt = 1 - .62 * ramp(t, .06, 2.85);
    const project = (u, v) => [
      302 + (u - .5) * (255 + (v - .5) * 123 * tilt) + (v - .5) * 76 * tilt,
      157 + (v - .5) * (174 + (1 - tilt) * 30) + (u - .5) * 11
    ];
    const area = (a, b, c, d) => `M${project(a, b)} L${project(c, b)} L${project(c, d)} L${project(a, d)} Z`;
    const parcels = [
      [.025, .033, .48, .474, '#747d4c', '#bdad70'],
      [.52, .033, .975, .474, '#6b7549', '#a9aa6b'],
      [.025, .526, .48, .967, '#687b50', '#bac38b'],
      [.52, .526, .975, .967, '#82774b', '#d3b97a']
    ];
    if (scenery) {
      backdrop(ctx, '#394637');
      shape(ctx, 'M0 112 Q84 83 188 96 Q274 40 418 72 Q499 72 600 108 V300 H0 Z', '#2c3c2d');
      shape(ctx, 'M0 130 Q93 113 173 124 Q320 115 403 89 Q500 92 600 120', null, '#b3c09732', 1.6);
      shape(ctx, 'M0 178 Q115 136 206 156 Q302 212 426 174 Q529 140 600 172 V300 H0 Z', '#354431');
      shape(ctx, 'M0 262 Q116 230 208 255 Q305 278 392 234 Q507 181 600 222 V300 H0 Z', '#3f4b34');
      const [west, westY] = project(.04, .5);
      const [east, eastY] = project(.97, .5);
      const [south, southY] = project(.5, .98);
      shape(ctx, `M0 174 Q57 146 ${west} ${westY} M${east} ${eastY} Q495 141 600 166 M${south} ${southY} Q${south + 16} 280 ${south - 8} 301`, null, '#9d885e9c', 5);
      for (let i = 0; i < 39; i++) {
        const x = (i * 163) % 600;
        const y = 124 + i * 37 % 171;
        shape(ctx, `M${x} ${y} q5 -3 ${9 + i % 10} -3`, null, '#aeb38351', .9);
      }
      for (let i = 0; i < 13; i++) {
        const x = (i * 71 + t * 9) % 600;
        const y = 58 + (i * 17) % 146;
        shape(ctx, `M${x} ${y} q22 -2 44 0`, null, '#a7b49320', 1);
      }
    }
    shape(ctx, area(0, 0, 1, 1), '#ad936c', '#d3bb8e', 1.5);
    for (const [left, top, right, bottom, soil, grain] of parcels) {
      shape(ctx, area(left, top, right, bottom), soil, '#4e5c3b', 1.5);
      const stalks = new Path2D();
      for (let row = 1; row <= 8; row++) {
        const v = top + row * (bottom - top) / 9;
        const [sx, sy] = project(left + .014, v + .016);
        const [ex, ey] = project(right - .012, v + .016);
        shape(ctx, `M${sx} ${sy} Q${(sx + ex) / 2} ${(sy + ey) / 2 - 2} ${ex} ${ey}`, null, '#42493090', 1.4);
        for (let plant = 1; plant <= 11; plant++) {
          const u = left + plant * (right - left) / 12;
          const sway = Math.sin(t * 4.3 + u * 10 + v * 7) * 3;
          const [x, y] = project(u, v);
          const topX = x + sway + 2;
          const topY = y - 5 - (plant + row) % 3;
          stalks.moveTo(x, y + 2);
          stalks.quadraticCurveTo(x + 1, y - 2, topX, topY);
          stalks.moveTo(topX - 1, topY + 3);
          stalks.lineTo(topX - 4, topY + 1);
          stalks.moveTo(topX - 2, topY + 4);
          stalks.lineTo(topX + 1, topY + 2);
        }
      }
      ctx.strokeStyle = grain;
      ctx.lineWidth = 1.05;
      ctx.stroke(stalks);
    }
    for (let i = 0; i < 25; i++) {
      const [x, y] = i % 2 ? project(.494 + (i % 3) * .006, i / 25) : project(i / 25, .495 + (i % 3) * .007);
      shape(ctx, `M${x} ${y} l2 -1`, null, '#ecd3a57a', .85);
    }
  }

  function door(ctx, t, scenery = true) {
    const opened = .91 * ramp(t, .22, 2.14) - .13 * ramp(t, 2.54, 3.35);
    const slit = 15 + opened * 88;
    if (scenery) {
      backdrop(ctx, '#354233');
      shape(ctx, 'M0 230 H600 V300 H0 Z', '#243027');
      const rays = ctx.createLinearGradient(300, 223, 300, 300);
      rays.addColorStop(0, '#edbf7747');
      rays.addColorStop(1, '#e3b97902');
      shape(ctx, `M${300 - slit * .44} 230 H${300 + slit * .44} L${326 + slit} 300 H${274 - slit} Z`, rays);
      for (let i = 0; i < 28; i++) {
        const x = (i * 119 + 80) % 600;
        const y = 231 + (i * 23) % 69;
        shape(ctx, `M${x} ${y} l${5 + i % 11} -1`, null, '#bfad8255', .8);
      }
      const inside = ctx.createLinearGradient(300, 67, 300, 230);
      inside.addColorStop(0, '#b2b58a');
      inside.addColorStop(.65, '#d6b78b');
      inside.addColorStop(1, '#897451');
      shape(ctx, 'M198 67 H402 V231 H198 Z', inside);
      shape(ctx, 'M198 189 Q255 156 303 178 Q357 146 402 169 V231 H198 Z', '#58684b');
      shape(ctx, 'M288 231 Q313 215 305 205 Q301 198 325 182 Q305 197 313 205 Q331 215 320 231 Z', '#cab38b87');
    }
    shape(ctx, 'M174 228 L421 228 L433 238 Q320 244 167 239 Z', '#7e735c', '#c2ac80', 1.4);
    shape(ctx, 'M179 66 L201 67 L201 232 L177 231 Z M400 68 L423 65 L424 231 L400 232 Z', '#856749', '#d8b489', 1.6);
    shape(ctx, 'M172 55 Q291 49 429 53 L428 70 Q302 75 171 69 Z', '#bb9168', '#e4c298', 1.8);
    shape(ctx, 'M181 61 Q310 57 418 60 M186 82 L185 222 M414 82 L415 222', null, '#624d38', 1.4);
    for (const side of [-1, 1]) {
      const hinge = 300 + side * 101;
      const width = 98 * Math.cos(opened * 1.34);
      const lift = Math.sin(opened * 1.34);
      const project = (u, v) => [hinge - side * width * u, 76 + v * 146 + u * (11 - 24 * v) * lift];
      const leaf = ctx.createLinearGradient(hinge, 165, hinge - side * width, 165);
      leaf.addColorStop(0, '#73563f');
      leaf.addColorStop(1, side < 0 ? '#b98c60' : '#967353');
      shape(ctx, `M${project(0, 0)} L${project(1, 0)} L${project(1, 1)} L${project(0, 1)} Z`, leaf, '#d6ac7c', 1.6);
      for (let i = 1; i <= 8; i++) {
        const x = i / 9;
        const color = i % 2 ? '#523626a0' : '#dbb0828d';
        shape(ctx, `M${project(x, .025)} L${project(x - .012, .45)} L${project(x + .012, .97)}`, null, color, i % 2 ? 1.5 : 1);
      }
      for (const y of [.2, .77]) {
        shape(ctx, `M${project(.025, y)} L${project(.96, y)}`, null, '#745438', 8);
        shape(ctx, `M${project(.025, y - .017)} L${project(.96, y - .017)}`, null, '#daa776', .95);
        for (const x of [.12, .84]) ellipse(ctx, ...project(x, y), 1.8, 1.8, '#3d362b');
      }
      const [ringX, ringY] = project(.82, .52);
      ellipse(ctx, ringX, ringY - 4, 2.8, 2.8, '#463c29');
      ctx.beginPath();
      ctx.ellipse(ringX, ringY + 1, 2.3 + 2.9 * Math.cos(opened), 5.8, 0, 0, turn);
      ctx.strokeStyle = '#e8c794';
      ctx.lineWidth = 1.7;
      ctx.stroke();
    }
  }

  function bamboo(ctx, t, scenery = true) {
    const unfold = ramp(t, .05, 2.64);
    const spacing = 14 + 13 * unfold;
    const left = 302 - spacing * 3.5;
    const ties = [111, 188];
    if (scenery) {
      backdrop(ctx, '#443e2d');
      shape(ctx, 'M0 253 Q261 238 600 247 V300 H0 Z', '#2c3025');
      for (let i = 0; i < 20; i++) {
        const x = (i * 127) % 600;
        const y = 254 + i * 19 % 43;
        shape(ctx, `M${x} ${y} q12 -2 34 0`, null, '#b4936451', .85);
      }
      ellipse(ctx, 302, 238, 134 + 5 * unfold, 10, '#141a13a0');
      shape(ctx, 'M425 244 L495 213 Q503 212 503 216 L438 253 Z', '#8e7953', '#d3b27e75', 1);
      shape(ctx, 'M444 248 L512 225 L519 229 L457 256 Z', '#614f37', '#c79d6775', 1);
    }
    for (let i = 0; i < 8; i++) {
      const x = left + i * spacing;
      const settle = ramp(unfold, i * .04, .78 + i * .02);
      const height = [154, 174, 161, 181, 169, 176, 155, 167][i];
      const y = 148 - height / 2 + 11 * Math.sin(i * .7) * (1 - settle);
      const slant = (4 - i) * (1 - settle) * 5 + Math.sin(i * 5) * 2;
      const width = 11 + 11 * unfold;
      const edge = ctx.createLinearGradient(x - width / 2, 140, x + width / 2, 140);
      edge.addColorStop(0, '#6d4e33');
      edge.addColorStop(.2, '#aa7c4b');
      edge.addColorStop(.45, '#dabc89');
      edge.addColorStop(.81, '#cba470');
      edge.addColorStop(1, '#926741');
      shape(ctx, `M${x + slant - width / 2} ${y + 3} Q${x + slant} ${y - 1} ${x + slant + width / 2} ${y + 2} L${x + width / 2} ${y + height - 2} Q${x} ${y + height + 4} ${x - width / 2} ${y + height} Z`, edge, '#e5c79a', .9);
      for (let grain = -1; grain <= 1; grain++) {
        const offset = grain * width / 4;
        shape(ctx, `M${x + slant + offset} ${y + 7} Q${x + slant * .55 + offset + .9} ${y + height * .52} ${x + offset} ${y + height - 4}`, null, grain % 2 ? '#916b4375' : '#f8deb86b', .75);
      }
      shape(ctx, `M${x + slant * .68 - width / 2} ${y + height * .32} l${width} -1`, null, '#7b5d3c45', 1.1);
    }
    ties.forEach((y, index) => {
      const threaded = ramp(t, .48 + index * .63, 2.23 + index * .71);
      if (threaded <= 0) return;
      const start = left - 12;
      const end = start + (302 + spacing * 3.5 + 15 - start) * threaded;
      const middle = (start + end) / 2;
      shape(ctx, `M${start} ${y + 1} Q${middle} ${y - 4} ${end} ${y}`, null, '#49372a', 4.8);
      shape(ctx, `M${start} ${y} Q${middle} ${y - 5} ${end} ${y - 1}`, null, '#c8a075', 2.15);
      for (let x = start + 4; x < end - 3; x += 6) {
        const arch = Math.sin(Math.PI * (x - start) / (end - start)) * 2.3;
        shape(ctx, `M${x} ${y - arch + 1} l2 -2`, null, '#725239', .85);
      }
      const tail = (1 - threaded) * 27;
      shape(ctx, `M${end} ${y} q13 ${8 + tail} 11 ${19 + tail * .75} q-1 7 -8 4`, null, '#baa078', 2);
    });
  }

  function bow(ctx, t, scenery = true) {
    const settling = ramp(t, 2.45, 3.35);
    const flex = Math.sin(t * 6.45) * (1 - settling);
    const draw = ramp(t,.4,1.75)*(1-ramp(t,2.20,2.70));
    const pluck = Math.sin(t*24)*ramp(t,2.22,2.36)*(1-settling)*4;
    const middle = 34+44*draw+pluck;
    if (scenery) {
      backdrop(ctx);
      horizon(ctx);
      ellipse(ctx, 299, 263, 91, 9, '#0e181475');
      shape(ctx, 'M192 258 Q262 236 334 253 Q371 259 409 249', null, '#b8ac8478', .95);
      for (let i = 0; i < 20; i++) {
        const x = (i * 151 + 48) % 550 + 25;
        const y = 255 + i * 11 % 40;
        shape(ctx, `M${x} ${y} l${5 + i % 19} 0`, null, '#b8ac8455', .8);
      }
    }
    ctx.save();
    ctx.translate(307, 145);
    ctx.rotate(-.16 + .2 * ramp(t, .12, 2.85));
    ctx.scale(1.13, 1.13);
    const upper = 30 - flex * 5;
    const lower = 38 - flex * 5;
    shape(ctx, `M${upper} -99 L${middle} 0 L${lower} 99`, null, '#e5d0ab', 1.7);
    shape(ctx, `M${upper} -99 C14 -103 21 -87 5 -75 C-19 -58 -44 -45 -47 -12 Q-48 3 -44 17 C-38 47 -13 59 10 78 Q24 90 ${lower} 99 Q28 84 26 80 C9 58 -28 42 -34 15 Q-39 -3 -35 -18 C-26 -51 4 -62 20 -79 Q28 -88 ${upper} -99 Z`, '#a36e48', '#e6b682', 1.55);
    shape(ctx, 'M20 -93 Q18 -78 -4 -63 Q-47 -37 -45 -3 Q-45 36 -8 61 Q20 78 27 88', null, '#e3bc8f', 1.5);
    shape(ctx, 'M11 -70 Q-25 -49 -34 -21 M-36 18 Q-28 43 7 68', null, '#674231', 1.2);
    shape(ctx, 'M-45 -20 Q-41 -19 -35 -21 Q-38 -4 -33 14 L-44 19 Q-49 5 -45 -20 Z', '#5f4938', '#deae7e', 1.05);
    for (let y = -15; y < 17; y += 4) {
      shape(ctx, `M-45 ${y} l10 -3`, null, '#a68b6e', 1);
    }
    ellipse(ctx, upper - .4, -98.7, 2.85, 2, copper);
    ellipse(ctx, lower - 1.1, 97.9, 2.55, 1.9, copper);
    if (scenery) {
      objectHand(ctx,-38,0,Math.PI,.78);
      objectHand(ctx,middle-2+26*(1-draw),-2,-.12,.75);
    }
    ctx.restore();
  }

  function hand(ctx, t, scenery = true) {
    const extend = ramp(t, .04, 2.24);
    const x = 386 - 84 * extend;
    const rock = -.73 + .25 * extend;
    if (scenery) {
      backdrop(ctx, '#3b4333');
      ctx.save();
      ctx.translate(x, 159);
      ctx.rotate(rock);
      shape(ctx, 'M-31 67 Q-3 81 29 68 L58 199 H-31 Z', '#64694b', '#969578ac', 1.25);
      shape(ctx, 'M-31 70 Q-3 86 30 71 L34 83 Q2 97 -30 81 Z', '#9a9472', '#c8b89b', 1);
      shape(ctx, 'M-23 87 L-20 186 M19 89 L39 178', null, '#b4ab803f', 1.15);
      ctx.restore();
    }
    ctx.save();
    ctx.translate(x, 159);
    ctx.rotate(rock);
    const skin = ctx.createLinearGradient(-52, -29, 48, 54);
    skin.addColorStop(0, '#be906a');
    skin.addColorStop(.32, '#eed2aa');
    skin.addColorStop(1, '#b88363');
    const fingers = [
      [-24, -21, 62, 10, -.16, .38, .1],
      [-2, -29, 73, 10.4, -.03, .38, .19],
      [19, -25, 64, 9.6, .07, .35, .26],
      [36, -11, 48, 8.25, .22, .3, .37],
      [-34, 18, 43, 10.75, -.84, .5, .29]
    ];
    for (const [px, py, length, width, open, closed, lag] of fingers) {
      const splay = ramp(t, .2 + lag, 2.27 + lag);
      const tip = length * (.42 + .58 * splay);
      const bend = length * .44 * (1 - splay);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(open + (closed - open) * (1 - splay));
      shape(ctx, `M${-width} 9 C${-width * 1.16} 1 ${-width} ${-tip * .46} ${bend * .44 - width + 1} ${-tip * .56} Q${bend - width} ${-tip} ${bend} ${-tip} Q${bend + width} ${-tip} ${bend + width - 1} ${-tip * .82} Q${bend * .53 + width} ${-tip * .57} ${width} 9 Z`, skin, '#f0cba3', 1.12);
      shape(ctx, `M${bend * .50 - width * .43} ${-tip * .52} q${width * .49} -1 ${width * .91} 0`, null, '#9f7053', .95);
      shape(ctx, `M${bend * .78 - width * .4} ${-tip * .72} q${width * .48} -1 ${width * .86} 0`, null, '#9f70537e', .7);
      ctx.restore();
    }
    shape(ctx, 'M-31 68 Q-32 48 -44 26 Q-52 17 -43 1 L-33 -21 Q-28 -27 -22 -22 Q-14 -28 -5 -27 Q6 -32 12 -25 Q24 -29 30 -19 Q42 -14 43 -5 Q47 12 36 33 L29 66 Q1 80 -31 68 Z', skin, '#f0cba3', 1.25);
    shape(ctx, 'M-37 15 Q-15 15 -13 42 Q-17 55 -24 57 M-27 -4 Q-6 4 26 -2 M-10 15 Q10 4 33 8 M-14 62 Q2 62 12 58', null, '#9a684e', 1.6);
    shape(ctx, 'M-35 27 Q-23 35 -24 46 M19 33 Q27 27 28 18 M-21 -13 Q-13 -14 -7 -13 M-1 -14 L10 -15', null, '#a8775b9f', 1.2);
    ctx.restore();
  }

  function pawedLeg(ctx, hip, joint, paw, color, shade, width) {
    const [x, y] = paw;
    shape(ctx, `M${hip} Q${hip[0]} ${joint[1] - 11} ${joint} L${x} ${y - 4}`, null, shade, width + 2);
    shape(ctx, `M${hip} Q${hip[0]} ${joint[1] - 11} ${joint}`, null, color, width);
    shape(ctx, `M${joint} L${x} ${y - 4}`, null, color, width * .61);
    shape(ctx, `M${x - 4} ${y - 8} q6 0 11 4 l2 3 q-5 3 -14 0 Z`, color, shade, .7);
  }

  function dog(ctx, t, scenery = true) {
    const moving = 1 - ramp(t, 1.98, 2.53);
    const distance = ramp(t, -.55, 2.45);
    const phase = t * 10;
    const x = 139 + 196 * distance;
    const y = 170 + Math.cos(phase * 2) * 2.6 * moving;
    if (scenery) {
      backdrop(ctx);
      horizon(ctx, 420 * distance);
      ellipse(ctx, x + 15, 227, 87, 9, '#101a15a3');
      for (let i = 0; i < 14; i++) {
        const px = (i * 111 + 600 - 160 * distance) % 600;
        const soil = 226 + i % 6 * 4;
        shape(ctx, `M${px} ${soil} q-1 -4 -5 -8 M${px} ${soil} q1 -4 6 -5`, null, '#9f9c6a83', 1.05);
      }
    }
    ctx.save();
    ctx.translate(x, y);
    const tail = Math.sin(t * (moving > .2 ? 10 : 13)) * (4 + 5 * (1 - moving));
    shape(ctx, `M-70 -13 C-100 -13 -104 ${-27 + tail} -110 ${-46 + tail} C-120 ${-68 + tail} -142 ${-53 + tail} -132 ${-38 + tail} Q-127 ${-33 + tail} -124 ${-40 + tail} Q-136 ${-48 + tail} -125 ${-49 + tail} Q-119 ${-48 + tail} -116 ${-34 + tail} C-111 -11 -99 -1 -73 2 Z`, '#b68d65', '#e9c393', 1.3);
    const gait = Math.sin(phase) * moving;
    const backLift = Math.max(0, Math.cos(phase)) * 16 * moving;
    const frontLift = Math.max(0, -Math.cos(phase)) * 16 * moving;
    pawedLeg(ctx, [-60, 7], [-77 - gait * 9, 31], [-76 + gait * 24, 57 - frontLift], '#a48566', '#664f3d', 11);
    pawedLeg(ctx, [46, 8], [43 - gait * 9, 34], [57 - gait * 24, 57 - backLift], '#a48566', '#664f3d', 10);
    const fur = ctx.createLinearGradient(0, -25, 0, 27);
    fur.addColorStop(0, '#ecd0a8');
    fur.addColorStop(1, '#af855f');
    shape(ctx, 'M-78 -16 C-66 -28 -35 -27 -12 -21 Q15 -18 35 -30 Q53 -37 61 -29 Q65 -17 58 -3 Q51 23 34 25 C14 25 2 14 -15 15 Q-34 14 -47 25 C-69 30 -83 11 -78 -16 Z', fur, '#e9bd8e', 1.35);
    shape(ctx, 'M-70 -17 Q-53 -18 -40 -13 M-38 11 Q-18 4 -4 10 M-63 1 Q-56 4 -54 10 M29 -19 Q44 -23 49 -29', null, '#987254', 1.25);
    pawedLeg(ctx, [-62, 11], [-65 + gait * 11, 34], [-57 - gait * 28, 59 - backLift], '#d9b38a', '#a17857', 12);
    pawedLeg(ctx, [43, 10], [39 + gait * 10, 35], [46 + gait * 28, 59 - frontLift], '#e1bb92', '#a17857', 10.5);
    const look = .28 * ramp(t, 1.7, 2.12) - .52 * ramp(t, 2.24, 3.21);
    ctx.translate(45, -22);
    ctx.rotate(look);
    shape(ctx, 'M-13 20 Q-6 -9 6 -17 L14 -35 Q22 -41 32 -37 L46 -36 Q58 -34 62 -24 L81 -18 Q88 -12 81 -5 Q77 -1 64 -3 L54 -3 Q50 3 39 3 L25 2 Q20 13 15 28 Z', fur, '#edc79b', 1.35);
    shape(ctx, 'M17 -31 L18 -58 Q34 -55 38 -37 L31 -30 Z', '#bd926b', '#e5be94', 1.15);
    shape(ctx, 'M34 -35 L42 -53 Q52 -49 48 -34 L45 -31 Z', '#c69c73', '#e5be94', 1.15);
    shape(ctx, 'M21 -52 Q29 -49 32 -37 L22 -39 Z', '#836245');
    shape(ctx, 'M43 -16 Q51 -19 54 -23 M65 -9 Q75 -6 81 -10', null, '#84644c', 1.15);
    ellipse(ctx, 51, -26, 2.45, 1.85, dark);
    ellipse(ctx, 82, -15, 3.75, 2.6, '#46372c');
    ctx.restore();
  }

  function sole(ctx, x, y, angle, scale, print) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    const tone = print ? '#775e47' : '#d7ac84';
    const light = print ? '#9b7b58' : '#f2cba5';
    shape(ctx, 'M-14 62 C-29 53 -21 21 -25 4 C-29 -11 -41 -23 -36 -37 C-32 -52 -12 -58 7 -53 Q33 -51 35 -33 Q38 -18 24 -5 Q9 7 15 22 Q25 48 8 58 Q-3 66 -14 62 Z', tone, light, 1.3);
    const toes = [[-27, -56, 10, 13], [-10, -70, 7.7, 10], [5, -67, 6.2, 8.4], [17, -61, 5.5, 7.1], [27, -53, 4.5, 5.7]];
    for (const [toeX, toeY, rx, ry] of toes) {
      ellipse(ctx, toeX, toeY, rx, ry, tone);
      shape(ctx, `M${toeX - rx + 1.3} ${toeY + 1} q${rx * .53} ${-ry * .8} ${rx * 1.28} ${-ry * .44}`, null, light, .9);
    }
    shape(ctx, 'M-27 -36 Q-6 -47 16 -36 M-20 -20 Q-5 -24 8 -20 M-12 41 Q-7 29 2 38 Q7 44 1 49', null, light, 1.1);
    ctx.restore();
  }

  function foot(ctx, t, scenery = true) {
    const land = ramp(t, .04, 1.67);
    const lift = ramp(t, 1.86, 3.18);
    const contact = ramp(t, 1.32, 2.01);
    const leave = 1 - ramp(t, 2.07, 3.15);
    const angle = .27 - .42 * land;
    if (scenery) {
      backdrop(ctx, '#4c4735');
      for (let i = 0; i < 90; i++) {
        const px = (i * 297 + i * i * 31) % 600;
        const py = (i * 119 + i * i * 17) % 300;
        shape(ctx, `M${px} ${py} q2 -2 ${2 + i % 7} 0`, null, i % 4 ? '#c3a8794d' : '#151b13a8', .75);
      }
      ctx.save();
      ctx.globalAlpha = .64;
      sole(ctx, 200, 224, .45, .61, true);
      ctx.restore();
      if (contact > 0 && leave > 0) {
        for (let i = 0; i < 20; i++) {
          const radius = contact * 22 + i % 4 * 3;
          const phase = i * 2.39;
          ctx.save();
          ctx.globalAlpha = contact * leave;
          ellipse(ctx, 302 + Math.cos(phase) * (36 + radius), 179 + Math.sin(phase) * radius * .68, 1 + i % 3 * .45, .85, '#ddc08a9e');
          ctx.restore();
        }
      }
    }
    if (contact > 0) {
      ctx.save();
      ctx.globalAlpha = contact;
      sole(ctx, 302, 158, -.15, 1, true);
      ctx.restore();
    }
    if (leave > 0) {
      ctx.save();
      ctx.globalAlpha = leave;
      sole(ctx, 302 + (1 - land) * 40 + 51 * lift, 158 - 20 * (1 - land) - 105 * lift, angle + .31 * lift, 1 + .3 * (1 - land) + .09 * lift, false);
      ctx.restore();
    }
  }

  function deer(ctx, t, scenery = true) {
    const travel = ramp(t, -.35, 3.18);
    const stride = Math.sin(t * 7.8) * (1 - ramp(t, 2.53, 3.33));
    const x = 164 + 153 * travel;
    if (scenery) {
      backdrop(ctx, '#3b4b3c');
      horizon(ctx, 215 * travel);
      for (let i = 0; i < 10; i++) {
        const at = 38 + i * 61 - travel * 20;
        shape(ctx, `M${at} 229 Q${at + 9} 152 ${at + 1} ${65 + i % 3 * 16} M${at + 7} 152 l-15 -17 m15 1 l18 -28`, null, '#12201a62', 3 + i % 3);
      }
      ellipse(ctx, x, 237, 84, 7, '#101a158c');
    }
    ctx.save();
    ctx.translate(x, 164 + Math.abs(stride) * -3);
    pawedLeg(ctx, [-61, 7], [-65 - stride * 11, 40], [-62 + stride * 27, 73], '#968060', '#654f3c', 7.7);
    pawedLeg(ctx, [36, 6], [46 + stride * 11, 38], [41 - stride * 27, 73], '#968060', '#654f3c', 7.3);
    const coat = ctx.createLinearGradient(0, -47, 0, 29);
    coat.addColorStop(0, '#ddba89');
    coat.addColorStop(.57, '#be8e61');
    coat.addColorStop(1, '#b17b54');
    shape(ctx, 'M-83 -10 Q-92 -9 -100 -22 Q-88 -24 -75 -18 C-63 -28 -40 -25 -21 -23 Q7 -18 27 -25 Q43 -31 58 -55 Q64 -67 77 -67 Q90 -67 95 -58 L108 -49 Q113 -43 107 -41 Q93 -38 84 -46 Q76 -45 71 -36 L59 6 Q50 27 33 23 Q8 21 -11 17 Q-31 15 -52 24 Q-76 29 -84 10 Z', coat, '#e8bd8d', 1.4);
    shape(ctx, 'M59 -41 Q55 -25 49 -8 Q48 4 38 16 Q54 18 59 3 L74 -39 Z', '#e8cba2');
    shape(ctx, 'M-73 -16 Q-73 -3 -63 8 Q-51 3 -43 -8 M-13 12 Q6 9 24 13', null, '#946847', 1.2);
    for (let i = 0; i < 12; i++) {
      ellipse(ctx, -63 + i % 6 * 13, -15 + Math.floor(i / 6) * 10 + i % 3, 2.5, 1.35, '#ebd5ac');
    }
    shape(ctx, 'M72 -60 Q54 -64 52 -73 Q62 -76 76 -65 Z', '#cc9c72', '#efc695', 1.15);
    shape(ctx, 'M78 -64 Q68 -78 65 -89 L61 -105 M67 -83 Q54 -87 50 -100 M64 -91 Q72 -98 71 -111 M61 -96 Q52 -103 54 -113 M86 -64 Q84 -78 77 -91 L77 -107 M79 -88 Q94 -93 91 -109 M84 -97 Q97 -103 101 -113', null, '#f0c89a', 3.25);
    ellipse(ctx, 90, -56, 2.2, 1.65, dark);
    ellipse(ctx, 108, -46, 2.7, 1.6, '#4e392d');
    pawedLeg(ctx, [-61, 12], [-65 + stride * 12, 40], [-59 - stride * 30, 73 - Math.max(0, stride) * 13], '#d5ab81', '#886047', 9.6);
    pawedLeg(ctx, [41, 12], [43 - stride * 13, 38], [45 + stride * 31, 73 + Math.min(0, stride) * 12], '#e0b287', '#876047', 8.1);
    ctx.restore();
  }

  function elephant(ctx, t, scenery = true) {
    const walk = ramp(t, -.28, 3.18);
    const x = 156 + 145 * walk;
    const stride = Math.sin(t * 6.1) * (1 - ramp(t, 2.68, 3.34));
    const lift = 31 * ramp(t, 1.03, 2.82) + Math.sin(t * 4.2) * 6;
    if (scenery) {
      backdrop(ctx, '#434939');
      shape(ctx, 'M0 195 Q85 159 163 172 Q259 198 369 171 Q503 134 600 172 V300 H0 Z', '#354233');
      horizon(ctx, 112 * walk);
      ellipse(ctx, x, 242, 110, 11, '#101a15aa');
    }
    ctx.save();
    ctx.translate(x, 156 - Math.abs(stride) * 2);
    pawedLeg(ctx, [-65, 18], [-73 + stride * 9, 52], [-72 + stride * 22, 85], '#928878', '#615748', 22);
    pawedLeg(ctx, [54, 12], [59 - stride * 10, 52], [61 - stride * 22, 85], '#928878', '#615748', 23);
    shape(ctx, 'M-96 -17 Q-119 -1 -116 28 L-119 47 Q-124 52 -125 46 L-121 28 Q-125 2 -106 -20 Z', '#b6a490', '#d3bba2', 1.2);
    const hide = ctx.createLinearGradient(0, -65, 0, 53);
    hide.addColorStop(0, '#e1ceb4');
    hide.addColorStop(1, '#b7a28d');
    shape(ctx, `M-102 -22 C-93 -63 -58 -76 -19 -67 Q17 -65 47 -52 C67 -74 92 -61 103 -44 Q113 -34 114 -17 C114 21 130 ${30 - lift} 148 ${13 - lift} Q156 ${7 - lift} 156 ${-5 - lift} Q163 ${-12 - lift} 165 ${-4 - lift} C166 ${23 - lift} 148 ${41 - lift} 128 ${43 - lift} Q102 ${35 - lift / 2} 96 9 Q91 -8 85 0 Q74 21 60 20 C34 43 3 46 -27 41 Q-114 38 -102 -22 Z`, hide, '#ead1b8', 1.4);
    shape(ctx, 'M81 -20 Q108 -9 133 -23 Q124 -8 109 -4 Q96 1 79 -11 Z', bone, '#bfa389', 1);
    shape(ctx, 'M66 -53 Q40 -57 35 -43 Q28 -16 51 8 Q66 14 76 -11 Q83 -39 66 -53 Z', '#b59a86', '#dec5ab', 1.3);
    shape(ctx, 'M64 -47 Q51 -49 47 -42 Q41 -28 49 -17 M-80 -33 Q-74 -50 -55 -53 M-89 11 Q-83 21 -78 25 M105 -32 l5 7 M108 -22 l6 5', null, '#8a7561', 1.1);
    ellipse(ctx, 89, -32, 2.2, 1.7, dark);
    pawedLeg(ctx, [-66, 20], [-65 - stride * 11, 54], [-56 - stride * 23, 87 - Math.max(0, stride) * 11], '#c4ad96', '#9c8b79', 24);
    pawedLeg(ctx, [51, 17], [48 + stride * 11, 53], [46 + stride * 23, 87 + Math.min(0, stride) * 11], '#ccb59e', '#9f8a77', 25);
    ctx.restore();
  }

  function turtle(ctx, t, scenery = true) {
    const crawl = ramp(t, -.25, 2.9);
    const extend = ramp(t, .57, 2.59);
    const x = 179 + 118 * crawl;
    const step = Math.sin(8 * t) * (1 - ramp(t, 2.4, 3.33));
    if (scenery) {
      backdrop(ctx, '#3b4b3d');
      shape(ctx, 'M0 204 Q104 177 206 190 Q329 208 452 191 Q547 182 600 204 V300 H0 Z', '#486454');
      shape(ctx, 'M0 244 Q103 253 187 230 Q305 199 600 210 V300 H0 Z', '#3b4734', '#a2a57e8a', 1.3);
      for (let i = 0; i < 18; i++) {
        const px = (i * 73 + t * 12) % 215;
        const y = 196 + i % 9 * 5;
        shape(ctx, `M${px} ${y} q12 -2 25 -1`, null, '#b0c0a976', 1.2);
      }
      ellipse(ctx, x + 11, 230, 95, 9, '#15201995');
    }
    ctx.save();
    ctx.translate(x, 196 - Math.abs(step) * 1.5);
    shape(ctx, 'M-82 7 Q-99 9 -112 21 Q-94 23 -81 14 Z', '#8e9871', '#c9c492', 1.3);
    pawedLeg(ctx, [-49, 14], [-58 + step * 10, 24], [-57 - step * 6, 35], '#7d8660', '#606645', 11);
    pawedLeg(ctx, [58, 12], [69 - step * 10, 24], [69 + step * 7, 35], '#80895f', '#606645', 10);
    const neck = 91 + extend * 31;
    shape(ctx, `M62 6 Q${neck - 28} 3 ${neck - 15} -4 Q${neck - 2} -21 ${neck + 11} -17 Q${neck + 29} -14 ${neck + 27} -3 Q${neck + 23} 4 ${neck + 9} 4 Q${neck - 8} 5 ${neck - 18} 15 Q${neck - 33} 23 58 23 Z`, '#aab082', '#dad3a4', 1.4);
    shape(ctx, `M${neck - 7} 0 q7 2 11 -3 M${neck + 12} -2 l11 0`, null, '#5d674b', 1.1);
    ellipse(ctx, neck + 16, -10, 2.45, 1.8, dark);
    const shell = ctx.createLinearGradient(0, -73, 0, 25);
    shell.addColorStop(0, '#b5aa78');
    shell.addColorStop(.54, '#8c8457');
    shell.addColorStop(1, '#655e42');
    shape(ctx, 'M-91 5 C-80 -46 -45 -71 -6 -72 Q55 -73 84 -18 Q94 -3 81 15 Q30 31 -48 22 Q-88 18 -91 5 Z', shell, '#ddd09e', 1.75);
    shape(ctx, 'M-86 1 Q-29 13 29 12 Q63 11 83 2 M-68 -46 L-52 -30 L-22 -32 L-12 -52 L-30 -68 M-12 -52 L23 -54 L41 -37 L24 -17 L-10 -17 L-22 -32 M23 -54 L27 -67 M41 -37 L65 -36 L76 -14 M24 -17 L43 9 M-10 -17 L-17 13 M-52 -30 L-61 -7 L-82 -8 M-61 -7 L-52 16', null, '#e2d3a18f', 1.75);
    shape(ctx, 'M-72 -26 Q-44 -56 -3 -63 Q30 -62 54 -47 M-45 18 Q25 24 70 12', null, '#f3dfae9e', 1.2);
    pawedLeg(ctx, [-54, 16], [-58 - step * 9, 25], [-55 + step * 10, 36], '#a5aa7a', '#757751', 13);
    pawedLeg(ctx, [57, 16], [69 + step * 9, 25], [75 - step * 10, 36], '#afb27c', '#757751', 13);
    ctx.restore();
  }

  function wheel(ctx, x, y, radius, rotation, far = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const rim = far ? '#947653' : '#c5a071';
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, turn);
    ctx.strokeStyle = '#40372a';
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.strokeStyle = rim;
    ctx.lineWidth = 5.6;
    ctx.stroke();
    for (let i = 0; i < 10; i++) {
      const a = i * turn / 10;
      shape(ctx, `M${Math.cos(a) * 6} ${Math.sin(a) * 6} L${Math.cos(a) * (radius - 3)} ${Math.sin(a) * (radius - 3)}`, null, rim, 2.6);
    }
    ellipse(ctx, 0, 0, 8, 8, '#a27f55');
    ellipse(ctx, -1, -1, 3.8, 3.8, '#e4c39b');
    ctx.restore();
  }

  function cart(ctx, t, scenery = true) {
    const x = 300 - 78 * (1 - ramp(t, .04, 3.35));
    const rotation = (x - 220) / 43;
    const bob = Math.sin(t * 8) * 1.5;
    if (scenery) {
      backdrop(ctx, '#46513a');
      horizon(ctx, t * 17);
      shape(ctx, 'M0 210 Q210 197 600 215 V275 Q292 253 0 269 Z', '#71664a');
      shape(ctx, 'M0 228 Q210 212 600 231 M0 257 Q249 237 600 259', null, '#baa47a58', 1.5);
      ellipse(ctx, x + 12, 240, 146, 8, '#141b1590');
      for (let i = 0; i < 16; i++) {
        const dust = ((i * 47 + t * 51) % 120);
        ellipse(ctx, x - 70 - dust, 232 - dust * .11 + (i % 4) * 2, 1.5 + i % 3, .9, '#d5c29260');
      }
    }
    ctx.save();
    ctx.translate(x, 170 + bob);
    wheel(ctx, 45, 22, 35, rotation, true);
    shape(ctx, 'M-65 18 L45 20', null, '#7c6244', 10);
    shape(ctx, 'M-115 -16 L-60 -35 L72 -27 L42 4 L-100 12 Z', '#b49a6b', '#ecd0a2', 1.5);
    shape(ctx, 'M-115 -16 L-100 12 L42 4 L30 -28 Z', '#876947', '#d8bc91', 1.4);
    shape(ctx, 'M-114 -16 L-122 -50 L-61 -69 L76 -53 L72 -27 L-60 -35 Z', '#b58c5e', '#ebc79b', 1.7);
    shape(ctx, 'M-122 -50 L-59 -52 L76 -53 L-61 -69 Z', '#5d4935', '#a98c61', 1.5);
    for (let i = 0; i < 8; i++) {
      const px = -116 + i * 17;
      shape(ctx, `M${px} -47 l6 25`, null, '#65483175', 1.2);
    }
    shape(ctx, 'M33 -27 L139 -2 L151 -14 L45 -41 Z', '#aa8354', '#d7b687', 1.6);
    shape(ctx, 'M136 -2 L154 -15 M122 -7 L139 -20', null, '#ebcfa1', 1.8);
    wheel(ctx, -62, 29, 43, rotation);
    ctx.restore();
  }

  function woodland(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx, '#3e5041');
      horizon(ctx);
      shape(ctx, 'M0 226 Q130 214 300 230 T600 221 V300 H0 Z', '#304232');
      for (let i = 0; i < 34; i++) {
        const x = (i * 83 + 10) % 600;
        const y = 232 + i * 31 % 62;
        shape(ctx, `M${x} ${y} q4 -7 9 -7 M${x + 3} ${y} q5 -4 12 -3`, null, '#a6b08170', 1.05);
      }
      ellipse(ctx, 300, 249, 151, 10, '#18251b88');
    }
    for (const [i, base, h] of [[0, 235, 164], [1, 365, 181]]) {
      const sway = Math.sin(t * 2.1 + i * 1.4) * 6;
      const tx = base + sway;
      const top = 247 - h;
      const wood = ctx.createLinearGradient(base - 11, 0, base + 13, 0);
      wood.addColorStop(0, '#765941');
      wood.addColorStop(.45, '#c09c6a');
      wood.addColorStop(1, '#8c7051');
      shape(ctx, `M${base - 9} 245 Q${base - 4} 200 ${tx - 5} ${top + 40} L${tx} ${top} L${tx + 5} ${top + 40} Q${base + 9} 200 ${base + 11} 244 L${base + 32} 251 L${base - 27} 251 Z`, wood, '#d7b17b', 1.4);
      for (let j = 0; j < 7; j++) {
        const side = j % 2 ? -1 : 1;
        const by = top + 28 + j * 9;
        const ex = tx + side * (26 + (j % 4) * 11) + sway * .3;
        const ey = by - 28 - (j % 3) * 8;
        shape(ctx, `M${tx} ${by + 17} Q${tx + side * 12} ${by} ${ex} ${ey}`, null, '#9b7856', 5 - j * .27);
        for (let k = 0; k < 8; k++) {
          const a = k * 2.3999 + j;
          const r = 7 + k * 2.8;
          const px = ex + Math.cos(a) * r;
          const py = ey + Math.sin(a) * r * .72;
          ellipse(ctx, px, py, 13 + k % 3 * 2, 9 + k % 4, ['#74865a', '#8da36f', '#a6b37c', '#566e50'][(k + j) % 4]);
        }
      }
      shape(ctx, `M${base - 5} 241 Q${base} 209 ${tx - 3} ${top + 56}`, null, '#edca916b', 1.55);
    }
  }

  // Subject-only drawings use the same poses as the opening scene.
  function plantLeaf(ctx, x, y, dx, dy, width, color) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(Math.atan2(dy,dx));
    const length=Math.hypot(dx,dy);
    shape(ctx,`M0 0 Q${length*.35} ${-width} ${length} 0 Q${length*.63} ${width*.65} 0 0 Z`,color,'#50694b80',.7);
    shape(ctx,`M0 0 Q${length*.5} -1 ${length*.91} 0`,null,'#c9d5a580',.8);
    ctx.restore();
  }

  function bambooSprigs(ctx,t,scenery=true) {
    if (scenery) {
      backdrop(ctx,'#344b3c'); horizon(ctx); ellipse(ctx,300,257,137,9,'#17261d88');
      for(let k=0;k<18;k++){let x=184+k*13;shape(ctx,`M${x} 256 q-8 -12 -13 -14 M${x} 256 q4 -9 13 -13`,null,'#78926255',1);}
    }
    for (const [j,base,height] of [[0,243,212],[1,359,194]]) {
      const bend=Math.sin(t*2+j*.8)*9-(j?3:-5);
      const px=f=>base+bend*f*f; const py=f=>249-height*f;
      for(let n=0;n<6;n++){
        const a=n/6,b=(n+1)/6,wa=10-n*.9,wb=wa-.9;
        const g=ctx.createLinearGradient(px(a)-wa,py(a),px(a)+wa,py(a));
        g.addColorStop(0,'#597958');g.addColorStop(.42,'#a7b778');g.addColorStop(1,'#53724d');
        shape(ctx,`M${px(a)-wa} ${py(a)} Q${px((a+b)/2)-wa} ${py((a+b)/2)} ${px(b)-wb} ${py(b)} L${px(b)+wb} ${py(b)} Q${px((a+b)/2)+wa} ${py((a+b)/2)} ${px(a)+wa} ${py(a)} Z`,g,'#53704d',.8);
        if(n){ellipse(ctx,px(a),py(a),wa+1.1,3,'#4b6248');shape(ctx,`M${px(a)-wa} ${py(a)-1} Q${px(a)} ${py(a)+2} ${px(a)+wa} ${py(a)-1}`,null,'#d1d2a0',1.4);}
      }
      for(let n=2;n<6;n++){
        const f=n/6,x=px(f),y=py(f),side=(n+j)%2?-1:1,
          tipx=x+side*(40+n*4)+Math.sin(t*2.4+n)*5,tipy=y-21-n*2;
        shape(ctx,`M${x} ${y} Q${x+side*22} ${y-9} ${tipx} ${tipy}`,null,'#a0af78',2.4);
        for(let k=0;k<5;k++){
          const f2=(k+1)/6,bx=x+(tipx-x)*f2,by=y+(tipy-y)*f2;
          plantLeaf(ctx,bx,by,side*(19+k*3),-24+k*2,6.5,['#79965e','#a6b77d','#8ca668'][k%3]);
          plantLeaf(ctx,bx,by,side*(20+k),18+k,6.3,'#9daf77');
        }
      }
      plantLeaf(ctx,px(1),py(1)+2,14+bend*.3,-18,5,'#a5b77d');
    }
  }

  function wheatStalks(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#514938');horizon(ctx);ellipse(ctx,300,259,131,8,'#17231b66');}
    for(const [k,base] of (scenery?[[-1,229],[0,300],[1,371]]:[[0,300]])){
      const scale=k?.8:1,dx=Math.sin(t*1.8+k*.7)*8;
      ctx.save();ctx.translate(base,249);ctx.scale(scale,scale);
      shape(ctx,`M0 0 Q-6 -91 ${dx} -199`,null,'#b5a06a',4);
      for(let i=0;i<9;i++){
        const y=-195+i*10;
        for(let dir of [-1,1]){
          const x=dx+dir*(7-i*.15);
          shape(ctx,`M${dx} ${y+12} Q${x+dir*12} ${y-2} ${x} ${y-10} Q${dx} ${y-4} ${dx} ${y+12}Z`,'#e0ba79','#b58a52',.7);
          shape(ctx,`M${x} ${y-7} l${dir*10} -17`,null,'#dacc92',.85);
          shape(ctx,`M${x} ${y-1} l${-dir*4} 7`,null,'#f0d69c',.8);
        }
      }
      plantLeaf(ctx,-2,-44,-43,-58,9,'#99a36d');plantLeaf(ctx,0,-79,45,-55,8,'#a5ad73');
      ctx.restore();
    }
  }

  // The old form of 來 resembles a single wheat plant; focus on the
  // root/central stem and branching outline, rather than repeating a
  // harvest of multiple ripe spikes.
  function comingPlant(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#414c36');horizon(ctx);shape(ctx,'M137 237 Q300 227 463 237',null,'#9b925f88',1.4);}
    const sway=Math.sin(t*2.1)*7;
    shape(ctx,`M300 231 Q295 155 ${300+sway} 57`,null,'#b6a466',4.6);
    for(let i=0;i<5;i++){
      let y=78+i*26,x=300+sway*(1-y/235),dir=i%2?-1:1;
      plantLeaf(ctx,x,y,dir*(32+i*4),-34+i*2,8,'#a4b37a');
      plantLeaf(ctx,x,y+8,-dir*(29+i*4),-19+i,7,'#839b63');
    }
    for(let i=0;i<8;i++){
      let y=56+i*7,x=300+sway+(i%2?5:-5);
      ctx.save();ctx.translate(x,y);ctx.rotate(i%2?.35:-.35);ellipse(ctx,0,0,4.3,7.2,'#d6b772');ctx.restore();
    }
    for(let i=-2;i<=2;i++)shape(ctx,`M300 229 Q${300+i*9} 247 ${300+i*15} ${274-Math.abs(i)*5}`,null,'#a18f61',2.2);
  }

  // Historical woodworking-tool still life, purely an illustrative meaning opener.
  function objectFinish(ctx,x0,y0,x1,y1,stops) {
    const g=ctx.createLinearGradient(x0,y0,x1,y1);
    for(const [pos,color] of stops) g.addColorStop(pos,color);
    return g;
  }
  function objectHand(ctx,x,y,rotation=0,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.scale(scale,scale);
    shape(ctx,'M98 -22 L55 -18 Q40 -24 26 -20 L8 -16 Q-2 -12 0 -7 Q2 -3 16 -6 L25 -8 L9 2 Q0 8 5 13 Q9 17 19 12 L29 6 L17 18 Q13 24 19 27 Q23 30 32 23 L45 12 Q60 20 98 15 Z','#d0ae84','#ab805c',1.5);
    shape(ctx,'M62 -19 Q72 -2 65 17 L98 15 L98 -22 Z','#8e7355','#c09c71',1.5);
    shape(ctx,'M29 6 Q34 0 42 -1 M45 12 Q50 7 54 5 M14 -7 L20 -9',null,'#9b7255',1.2);
    ctx.restore();
  }
  function jin(ctx,t,scenery=true) {
    const strike=ramp(t,.65,1.42),rebound=ramp(t,1.55,2.25);
    if(scenery) {
      backdrop(ctx,'#394637');horizon(ctx);
      ellipse(ctx,300,263,154,14,'#0d19174f');
      shape(ctx,'M172 221 Q172 197 203 190 L388 191 Q422 205 420 249 L202 256 Q174 249 172 221 Z','#7e583b','#c5a46f',2);
      shape(ctx,'M198 192 L389 192 Q413 199 406 218 L208 226 Q184 215 198 192 Z','#c09a63','#e0c392',2);
      ellipse(ctx,202,222,22,31,'#bc9768');ellipse(ctx,202,222,14,21,'#8d653f');ellipse(ctx,202,222,8,11,'#c29a67');
      for(let i=0;i<5;i++)shape(ctx,`M226 ${200+i*9} Q295 ${195+i*10} 399 ${204+i*8}`,null,'#946d47',1.5);
      if(t>1.37 && t<2.35)for(let i=0;i<8;i++){const dt=t-1.37,x=290+(i-3.5)*12*dt,y=207-(16+i%3*12)*dt+30*dt*dt;shape(ctx,`M${x-3} ${y} l8 -4 l-3 8 Z`,'#d1ac75');}
    }
    ctx.save();ctx.translate(417,192);ctx.rotate(-.30-1.04*strike+.32*rebound);ctx.translate(0,-76);
    shape(ctx,'M-11 98 Q-8 12 15 -59 Q20 -73 13 -83 Q27 -93 36 -77 Q40 -65 30 -47 Q15 24 9 102 Z',objectFinish(ctx,-12,0,28,0,[[0,'#80603d'],[.5,'#cca574'],[1,'#946b41']]),'#d2ac79',1.5);
    shape(ctx,'M15 -88 Q-26 -100 -65 -74 L-56 -43 Q-13 -58 21 -58 L35 -78 Z',objectFinish(ctx,-60,-70,26,-68,[[0,'#b6b4a0'],[.4,'#7e8275'],[1,'#a19c80']]),'#dfd0ab',2);
    shape(ctx,'M-62 -71 L-56 -45 M-54 -74 Q-13 -91 19 -80',null,'#e7dabc',1.7);
    for(let i=0;i<4;i++)shape(ctx,`M11 ${-81+i*6} L29 ${-78+i*6}`,null,'#886d48',2);
    if(scenery)objectHand(ctx,3,76,.76,.77);
    ctx.restore();
  }

  function pickingFruit(ctx,t,scenery=true) {
    if (scenery) { backdrop(ctx,'#344b3b'); horizon(ctx); ellipse(ctx,213,260,86,8,'#15251b77'); }
    const approach=ramp(t,.15,1.25), close=ramp(t,1.05,1.65), pull=ramp(t,1.68,2.85);
    const bend=close*(1-pull)*8, stemX=287+bend, stemY=125+bend*.7;
    const trunk=ctx.createLinearGradient(170,0,205,0);trunk.addColorStop(0,'#775b3d');trunk.addColorStop(.5,'#bc996a');trunk.addColorStop(1,'#816343');
    shape(ctx,`M160 263 Q169 190 197 143 Q214 98 ${257+bend} 100 L${291+bend} 104 L${293+bend} 112 Q231 112 213 149 Q188 196 183 263 L207 268 L145 269 Z`,trunk,'#d4b287',1.4);
    for(let k=0;k<9;k++){
      const x=200+(k%4)*24+bend*.5,y=94-Math.floor(k/4)*15;
      plantLeaf(ctx,x,y, k%2?35:-31,-13+(k%3)*9,11,['#6c8a5e','#a2b779','#829b69'][k%3]);
    }
    if(pull<.11) shape(ctx,`M${stemX-2} 109 Q${stemX+3} 117 ${stemX} ${stemY}`,null,'#796a41',2.6);
    else shape(ctx,`M${stemX-2} 109 q1 8 -2 9`,null,'#796a41',2.6);
    const fx=287+(pull*62)+bend, fy=143-(pull*46)+bend*.7;
    const fruit=ctx.createRadialGradient(fx-6,fy-9,2,fx,fy,25);fruit.addColorStop(0,'#edbe83');fruit.addColorStop(.65,'#c8874d');fruit.addColorStop(1,'#87503a');
    shape(ctx,`M${fx} ${fy-13} C${fx+24} ${fy-23} ${fx+26} ${fy+21} ${fx+1} ${fy+23} C${fx-25} ${fy+23} ${fx-26} ${fy-17} ${fx} ${fy-13} Z`,fruit,'#e3af78',1);
    shape(ctx,`M${fx} ${fy-12} l3 -9`,null,'#7d6844',2.3);
    // Wrist and two grasping fingers, connected to the fruit at closure and extraction.
    const hx=287+(1-approach)*104+pull*62+bend, hy=143-(1-approach)*23-pull*46+bend*.7, spread=(1-close)*16;
    ctx.save();ctx.translate(hx,hy);
    const skin=ctx.createLinearGradient(0,-40,55,25);skin.addColorStop(0,'#ebc9a0');skin.addColorStop(1,'#b18a69');
    shape(ctx,`M205 -78 L98 -49 Q75 -47 49 -28 L20 -19 Q15 -16 5 ${-17-spread} Q-5 ${-23-spread} -12 ${-16-spread} Q-17 ${-8-spread} -5 ${-4-spread} L21 -4
      Q26 3 19 12 L4 ${15+spread} Q-7 ${22+spread} -2 ${29+spread} Q4 ${35+spread} 17 ${25+spread} L43 13 Q67 25 91 2 L124 -17 L216 -47 Z`,skin,'#9a775b',1.5);
    for(let j=0;j<3;j++)shape(ctx,`M${43+j*5} ${-4+j*5} Q${58+j*5} ${-8+j*6} ${64+j*4} ${-16+j*6}`,null,'#bd9778',1.1);
    shape(ctx,'M-10 -9 q5 3 9 1',null,'#f4d7ae',1.1);ctx.restore();
  }

  function holdingGrain(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#454735');horizon(ctx);ellipse(ctx,298,254,103,8,'#14221b66');}
    const take=ramp(t,.35,1.7),lift=ramp(t,1.65,2.9)*35;
    // Three ears visible as a bundle, gathered into a single grip with
    // the original stalks crossing the palm.
    const gripX=295,gripY=209-lift;
    for(let j=-1;j<=1;j++){
      const tipx=gripX+j*(31-12*take)+Math.sin(t*2+j)*5, tipy=74+Math.abs(j)*17-lift;
      const base=gripX+j*(20-18*take);
      shape(ctx,`M${base} ${249-lift} Q${base+j*14} ${166-lift} ${tipx} ${tipy}`,null,'#aa965b',3.5);
      for(let n=0;n<6;n++){
        const y=tipy+n*8,x=tipx+(n%2?5:-5);
        ctx.save();ctx.translate(x,y);ctx.rotate((n%2?.45:-.45));ellipse(ctx,0,0,4.6,8,['#d8b575','#c9a36a','#eac986'][n%3]);ctx.restore();
        shape(ctx,`M${x} ${y-5} l${n%2?7:-7} -10`,null,'#d6c18b',.85);
      }
      plantLeaf(ctx,base,201-lift,j>0?24:-25,-32,6.5,'#91a06b');
    }
    const x=gripX+(1-take)*91,y=gripY;
    ctx.save();ctx.translate(x,y);
    const skin=ctx.createLinearGradient(0,-30,0,30);skin.addColorStop(0,'#e3c49b');skin.addColorStop(1,'#ae8b6d');
    // Fingers progressively curl around the stems. Thumb crosses palm.
    shape(ctx,`M230 40 L98 26 Q73 20 54 1 L26 -12 Q14 -26 -1 -27 Q-14 -26 -15 -17 Q-12 -9 8 -6 L19 3
      Q3 ${2-17*(1-take)} -10 ${0-27*(1-take)} Q-21 ${5-27*(1-take)} -18 ${16-22*(1-take)}
      Q-9 24 9 29 L41 36 Q75 48 101 47 L219 72 Z`,skin,'#a98668',1.5);
    shape(ctx,'M-8 -19 Q10 -14 18 -4 Q27 3 35 3',null,'#f0d2aa',2);
    for(let n=0;n<3;n++)shape(ctx,`M${-10+n*7} ${14+n*5} q11 7 24 6`,null,'#b28b6e',1.4);
    ctx.restore();
  }

  function treeStump(ctx,t,scenery=true) {
    if(scenery){
      backdrop(ctx,'#464332');horizon(ctx);ellipse(ctx,300,254,132,10,'#15221988');
      for(let i=0;i<22;i++){const x=170+i*12,y=242+i*7%26;shape(ctx,`M${x} ${y} q4 -7 9 -8`,null,'#7f8f5955',1);}
    }
    const wood=ctx.createLinearGradient(235,0,367,0);wood.addColorStop(0,'#6c4c33');wood.addColorStop(.43,'#ba8e5e');wood.addColorStop(.73,'#9f6e48');wood.addColorStop(1,'#6b4b36');
    shape(ctx,'M251 114 Q264 158 253 204 Q241 234 213 249 L247 249 L271 239 L293 264 L320 244 L348 252 L385 248 Q351 228 347 202 Q338 151 350 114 Z',wood,'#d9b48a',2);
    ellipse(ctx,300,114,50,19,'#d3ae7d');ellipse(ctx,300,114,45,15,'#ac8358');
    for(let j=0;j<5;j++){ctx.beginPath();ctx.ellipse(302,114,8+j*8,3+j*2.5,0,0,Math.PI*2);ctx.strokeStyle=j%2?'#ddb98d':'#805d3e';ctx.lineWidth=1.5;ctx.stroke();}
    for(let j=0;j<9;j++){let x=260+j*10;shape(ctx,`M${x} 137 Q${x+5-j} 179 ${x-12+j*2} 217 Q${x-17+j} 234 ${x-22+j*1.5} 240`,null,j%2?'#765137':'#e0b48388',1.7);}
    shape(ctx,'M277 139 Q277 180 261 206 Q246 231 231 244 M325 143 Q321 177 333 210 L364 243',null,'#63462f',3.2);
    if(scenery){
      // Brief warm accent draws the viewer to the middle of the trunk,
      // then leaves the ordinary feature intact before the glyph.
      const a=.6*Math.sin(Math.PI*ramp(t,.65,2.9));ctx.save();ctx.globalAlpha=a;
      shape(ctx,'M262 184 Q300 193 343 184',null,'#e6b27e',4);ctx.restore();
    }
  }
  function tiedSack(ctx,t,scenery=true) {
    if(scenery){
      backdrop(ctx,'#4a4534');horizon(ctx);
      ellipse(ctx,300,244,174,16,'#17231b88');
    }
    // A stuffed cloth sack lies on its side. Two bands tighten over the
    // gathered fabric, leaving irregular folds rather than stiff flared ends.
    const tight=ramp(t,.35,2.15),a=185+16*tight,b=415-16*tight,
      narrow=29-15*tight, pull=ramp(t,1.3,2.15);
    ctx.save();ctx.translate(300,172);ctx.rotate(-.085);ctx.translate(-300,-172);
    const cloth=ctx.createLinearGradient(0,100,0,239);
    cloth.addColorStop(0,'#d5bc86');cloth.addColorStop(.44,'#b4a071');cloth.addColorStop(.77,'#9a835d');cloth.addColorStop(1,'#725d45');
    const outline=`M139 139 Q153 126 166 139 L${a} ${160-narrow}
      Q215 126 246 117 Q276 106 309 114 Q350 110 374 134 L${b} ${160-narrow}
      Q428 132 446 139 L454 148 L446 158 L457 166 L447 178 L452 190
      Q427 187 ${b} ${160+narrow}
      Q372 211 347 222 Q317 232 280 225 L247 230 Q212 211 ${a} ${160+narrow}
      Q167 184 144 188 L150 177 L141 171 L151 162 Q140 153 139 139 Z`;
    shape(ctx,outline,cloth,'#dfc799',1.6);
    // Fine, low contrast warp/weft caught by the lit surface, clipped to
    // the sack silhouette so texture is also part of the cloth subject.
    ctx.save();ctx.clip(new Path2D(outline));
    for(let n=0;n<55;n++){
      const x=145+n*5;shape(ctx,`M${x} 125 q4 50 -1 107`,null,'#eedbb633',.8);
    }
    for(let n=0;n<20;n++){
      const y=125+n*5;shape(ctx,`M135 ${y} q162 8 326 -2`,null,'#735e4230',1);
    }
    for(let k=0;k<7;k++){
      const y=131+k*14, width=(k%3+1)*12;
      shape(ctx,`M${a} ${160+(k-3)*narrow/3.6} Q${220+width} ${y-8} ${257+width} ${y} Q${343-width} ${y+8} ${b} ${160+(k-3)*narrow/3.6}`,null,k%2?'#d8bd8b':'#876b4b',k%2?1.6:1.2);
    }
    shape(ctx,`M145 141 Q166 151 ${a} 160 M147 174 Q164 168 ${a} 162 M446 143 Q426 151 ${b} 160 M449 181 Q430 167 ${b} 162`,null,'#80694b',2);
    // Uneven stitches suggest a joined textile seam, not a paper wrapper.
    for(let i=0;i<17;i++){let x=231+i*8,y=215+Math.sin(i*.35)*4;shape(ctx,`M${x} ${y} l4 2`,null,'#d7c29b',1.5);}
    ctx.restore();
    for(const [x,dir] of [[a,-1],[b,1]]){
      // Three visible rope coils wrap the narrowed cloth. As the cinch
      // closes they become short, compressed, overlapping bands.
      for(let j=0;j<3;j++){
        let xx=x-7+j*6;
        shape(ctx,`M${xx} ${160-narrow-4} Q${xx-4} 160 ${xx} ${160+narrow+4}`,null,'#604426',6.3);
        shape(ctx,`M${xx-1} ${160-narrow-5} Q${xx-4} 160 ${xx-1} ${160+narrow+2}`,null,'#c49a62',3.2);
        for(let k=0;k<4;k++){let y=160-narrow+k*(narrow*.5+2);shape(ctx,`M${xx-2} ${y} l3 2`,null,'#e2c39a',.9);}
      }
      const knot=ramp(t,1.3,2.45);
      // Loose cord pulled by a hand; two distinct loops become a knot.
      if(t<2.8){
        const endX=x+dir*(48+37*pull),endY=147-9*pull;
        shape(ctx,`M${x} ${160-narrow} Q${x+dir*27} ${142-15*pull} ${endX} ${endY}`,null,'#6f4f30',6);
        shape(ctx,`M${x} ${160-narrow} Q${x+dir*27} ${142-15*pull} ${endX} ${endY}`,null,'#d9b47b',3.4);
        if(scenery){
          ctx.save();ctx.globalAlpha=1-ramp(t,2.3,2.8);ctx.translate(endX,endY);ctx.scale(dir,1);
          shape(ctx,'M91 -31 L39 -19 Q22 -21 8 -7 L-4 -1 Q-11 6 -4 13 L8 10 Q9 22 23 20 L54 7 L91 -4 Z','#d6b38d','#ad896b',1.3);
          shape(ctx,'M4 1 q10 -6 17 0 M7 8 q9 -5 18 2 M15 15 q8 -3 14 0',null,'#a57b60',1);
          ctx.restore();
        }
      }
      if(knot>0){
        ctx.save();ctx.globalAlpha=knot;
        shape(ctx,`M${x} ${160-narrow} q${dir*20} -26 ${dir*31} -13 q${dir*5} 13 ${-dir*28} 16 M${x} ${160-narrow} q${-dir*17} -23 ${-dir*27} -9 q${-dir*3} 11 ${dir*22} 12`,null,'#6e4f30',5);
        shape(ctx,`M${x} ${160-narrow} q${dir*20} -26 ${dir*31} -13 q${dir*5} 13 ${-dir*28} 16 M${x} ${160-narrow} q${-dir*17} -23 ${-dir*27} -9 q${-dir*3} 11 ${dir*22} 12`,null,'#d9b47b',2.6);
        ellipse(ctx,x,160-narrow,6,4.5,'#ab8251');
        shape(ctx,`M${x} ${160-narrow} q${dir*9} 20 ${dir*26} 24 M${x} ${160-narrow} q${-dir*5} 15 ${-dir*13} 25`,null,'#d2ab72',3);
        ctx.restore();
      }
    }
    ctx.restore();
  }
  function evergreenCypress(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#32483e');horizon(ctx);ellipse(ctx,300,255,99,9,'#18261e88');}
    const sway=Math.sin(t*1.9)*5;
    const wood=ctx.createLinearGradient(289,0,312,0);wood.addColorStop(0,'#745b45');wood.addColorStop(.45,'#b0946b');wood.addColorStop(1,'#79644a');
    shape(ctx,`M291 250 Q294 158 ${299+sway} 43 L${304+sway} 46 Q306 163 312 250 L333 258 L270 258 Z`,wood,'#b89a76',1);
    // Cypress sprays taper in irregular, overlapping flattened fans.
    for(let j=0;j<9;j++){
      const y=54+j*20,width=19+j*7,x=300+sway*(1-y/235);
      for(const side of [-1,1]){
        const tipx=x+side*width+Math.sin(t*2+j)*3,tipy=y-11;
        shape(ctx,`M${x} ${y+21} Q${x+side*width*.6} ${y+2} ${tipx} ${tipy}`,null,'#927d56',2.4);
        for(let k=1;k<6;k++){
          const f=k/6,bx=x+(tipx-x)*f,by=y+21+(tipy-y-21)*f;
          for(let n=0;n<5;n++){
            const ex=bx+side*(13+(5-n)*2),ey=by-10+n*4;
            shape(ctx,`M${bx} ${by} Q${bx+side*9} ${ey} ${ex} ${ey-2}`,null,['#527654','#739664','#93ad75','#6c905c'][(j+k+n)%4],5.5-n*.55);
            shape(ctx,`M${ex-3*side} ${ey} l${side*3} -2`,null,'#b0bf85',.85);
          }
        }
      }
    }
    shape(ctx,`M${300+sway} 43 q-5 -14 0 -17 q5 12 2 19`,null,'#91ac72',4);
  }
  function milletPanicle(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#4b4835');horizon(ctx);ellipse(ctx,300,258,121,9,'#16231a77');}
    // The panicle spreads into many nodding tassels, rather than the
    // compact upright wheat spike. Only the central diagnostic stalk
    // is used as the morph subject.
    for(const [k,base] of (scenery?[[-1,221],[0,300],[1,379]]:[[0,300]])){
      const scale=k?.78:1, sway=Math.sin(t*1.9+k)*7;
      ctx.save();ctx.translate(base,253);ctx.scale(scale,scale);
      shape(ctx,`M0 0 Q-4 -98 ${sway} -207`,null,'#b5a06a',4.4);
      for(let j=0;j<7;j++){
        const y=-202+j*12,x=sway*(1-j/14),reach=16+j*4;
        for(let side of [-1,1]){
          const tx=x+side*reach,ty=y+32+j*2;
          shape(ctx,`M${x} ${y} Q${tx} ${y-1} ${tx} ${ty}`,null,'#b29b63',1.7);
          for(let n=0;n<5;n++){
            const f=(n+1)/6,gx=x+(tx-x)*Math.sin(f*Math.PI/2),gy=y+(ty-y)*f*f;
            ellipse(ctx,gx+(n%2?2:-2),gy,3.3,3.8,['#d1aa67','#e0bd7a','#bc9d65'][n%3]);
            ellipse(ctx,gx-3*side,gy+2,2.5,2.8,'#cdaf69');
          }
        }
      }
      plantLeaf(ctx,0,-55,-49,-54,10,'#8f9d67');plantLeaf(ctx,-2,-90,46,-50,9,'#a5af73');
      ctx.restore();
    }
  }


  function workTool(ctx,t,scenery=true) {
    const x=240+95*ramp(t,.25,2.55);
    if(scenery){
      backdrop(ctx,'#464233');horizon(ctx);
      ellipse(ctx,303,260,188,13,'#10191666');
      shape(ctx,'M145 191 L448 191 L476 217 L170 222 Z','#b99364','#e0c18d',2);
      shape(ctx,'M170 222 L476 217 L469 234 L174 241 Z','#765337','#ae8155',2);
      for(const xx of [192,425])shape(ctx,`M${xx} 240 l-8 37 l17 0 l9 -38 Z`,'#936e46','#c39d6c',1.5);
      shape(ctx,'M178 168 L406 168 L430 193 L197 201 Z','#c8a575','#f0d39e',2);
      shape(ctx,'M197 201 L430 193 L430 206 L197 214 Z','#947049','#cba16e',1.5);
      for(let i=0;i<6;i++)shape(ctx,`M${190+i*4} ${174+i*4} L${409+i*3} ${175+i*3}`,null,'#987249',1);
      shape(ctx,'M255 174 L255 199 M311 174 L311 197 M367 174 L367 195',null,'#6a523e',1.8);
    }
    // A carpenter checks a piece of wood with a simple right-angle rule: a scene
    // of workmanship, not an assertion that 工 originally depicted this tool.
    ctx.save();ctx.translate(x,156);
    shape(ctx,'M-50 4 L56 0 L76 14 L-31 24 Z','#a37b4e','#e9c898',1.8);
    shape(ctx,'M-50 4 L-39 -74 L-20 -76 L-27 21 L-31 24 Z',objectFinish(ctx,-50,0,-20,0,[[0,'#a57a4e'],[.55,'#d4b07c'],[1,'#95704a']]),'#e5c18b',2);
    for(let i=0;i<7;i++)shape(ctx,`M${-16+i*12} ${9-i*.35} l-1 6`,null,'#77583a',1);
    if(scenery)objectHand(ctx,36,-3,-.55,.85);
    ctx.restore();
  }

  function foodVessel(ctx,t,scenery=true) {
    const lift=45*ramp(t,.15,1.5),dx=26*ramp(t,.6,1.6);
    if(scenery){backdrop(ctx,'#4a4033');horizon(ctx);ellipse(ctx,300,260,117,12,'#111a1766');
      shape(ctx,'M128 237 Q300 224 475 239 L483 260 L126 260 Z','#6a5037','#ae8e61',2);
      for(let i=0;i<5;i++)shape(ctx,`M136 ${241+i*4} Q300 ${236+i*4} 472 ${243+i*4}`,null,'#93734f',1.2);}
    ellipse(ctx,300,237,62,12,'#594e38');
    shape(ctx,'M239 226 Q253 215 277 211 L277 155 L323 155 L323 211 Q349 215 362 226 L362 235 Q300 258 239 235 Z',objectFinish(ctx,239,0,362,0,[[0,'#776b4d'],[.36,'#c4aa74'],[.65,'#a28f5c'],[1,'#6e6347']]),'#d9bf86',2);
    ellipse(ctx,300,226,61,9,'#b7a16e');
    shape(ctx,'M209 132 Q218 185 300 189 Q382 185 391 132 Z',objectFinish(ctx,209,0,391,0,[[0,'#746b4b'],[.42,'#b9a371'],[.7,'#9a895b'],[1,'#695d40']]),'#e0c38b',2);
    ellipse(ctx,300,132,92,21,'#c8ae78');ellipse(ctx,300,132,79,15,'#504d33');
    for(let i=0;i<13;i++){const xx=249+i%7*17,yy=127+Math.floor(i/7)*9;ellipse(ctx,xx,yy,6,3.8,i%3?'#98a162':'#bfa66f');}
    shape(ctx,'M226 151 Q300 180 374 151 M243 168 Q300 189 357 168',null,'#e0be80',1.5);
    for(let i=0;i<8;i++)shape(ctx,`M${244+i*16} 159 l5 5 l5 -4 l-5 -4 Z`,null,'#cab37d',1.1);
    ctx.save();ctx.translate(dx,-lift);
    shape(ctx,'M209 123 Q209 93 264 88 Q277 65 300 69 Q323 65 336 88 Q391 93 391 123 Q300 143 209 123 Z',objectFinish(ctx,209,0,391,0,[[0,'#7f6b48'],[.4,'#bc9d64'],[1,'#74623f']]),'#dfc28c',2);
    shape(ctx,'M222 119 Q300 135 378 119 M244 101 Q300 110 356 101',null,'#e3c48e',1.4);
    ellipse(ctx,300,75,17,8,'#c4aa73');
    if(scenery)objectHand(ctx,303,72,-.35,.68);
    ctx.restore();
  }

  function wineVessel(ctx,t,scenery=true) {
    const tip=.24*ramp(t,.7,2.7);
    if(scenery){backdrop(ctx,'#4b4a36');horizon(ctx);ellipse(ctx,300,257,121,12,'#111a1766');
      shape(ctx,'M100 245 Q300 233 497 246 L497 263 H100 Z','#705338','#b49565',1.7);}
    ctx.save();ctx.translate(300,146);ctx.rotate(-tip);
    shape(ctx,'M-48 30 L-82 104 L-65 102 L-27 38 M35 31 L74 101 L91 102 L59 8 M-8 36 L-3 111 L13 111 L25 38','#8c7950','#d8b77a',2);
    shape(ctx,'M-132 -55 Q-81 -33 -56 -44 Q24 -77 110 -48 L77 -19 Q72 32 15 47 Q-47 46 -61 -16 Z',objectFinish(ctx,-96,0,110,0,[[0,'#867248'],[.32,'#c1a36a'],[.7,'#a38854'],[1,'#6b6245']]),'#e4c58a',2);
    shape(ctx,'M-131 -55 Q-70 -38 -53 -44 Q17 -69 110 -48 Q63 -22 13 -21 Q-48 -22 -78 -38 Z','#60553a','#e3c48c',2);
    shape(ctx,'M84 -14 Q143 -34 139 10 Q127 41 76 21',null,'#bca16c',11);
    shape(ctx,'M-56 -10 Q6 10 70 -6 M-49 14 Q10 32 63 15',null,'#d7b77b',2);
    for(let i=0;i<7;i++){const x=-40+i*15;shape(ctx,`M${x} 2 l5 7 l5 -5 l-5 -6 Z`,null,'#ead29c',1);}
    for(const x of [-45,23]){shape(ctx,`M${x} -41 L${x} -88`,null,'#b99c68',6);ellipse(ctx,x,-91,11,5,'#d1b37a');}
    if(scenery)objectHand(ctx,124,-1,-.06,.7);
    ctx.restore();
    if(scenery && t>1.4) {
      const a=ramp(t,1.4,2.5);
      shape(ctx,`M${300-132*Math.cos(tip)-55*Math.sin(tip)} ${146+132*Math.sin(tip)-55*Math.cos(tip)} Q141 ${150+a*38} 143 218`,null,'#d6b77d',2.5*a+.5);
      ellipse(ctx,143,230,29,7,'#c6a76d');
      shape(ctx,'M114 229 Q115 248 143 249 Q170 248 172 229 Z','#a28a5d','#dabd86',1.5);
      ellipse(ctx,143,229,29,7,'#d7b77e');ellipse(ctx,143,227,22,3,'#8a6f43');
    }
  }

  function clothHanging(ctx,t,scenery=true) {
    const sway=12*Math.sin(t*1.7);
    if(scenery){
      backdrop(ctx,'#484637');horizon(ctx);
      // Waist and robe establish the sense of a hanging cloth.
      shape(ctx,'M184 15 Q250 -10 300 24 Q349 -10 416 15 L442 77 L402 106 L389 281 L211 281 L198 106 L158 77 Z','#696e56','#a8a787',2);
      shape(ctx,'M231 24 L300 101 L369 24 M300 101 V281 M209 119 L390 119',null,'#b6ac87',3);
      shape(ctx,'M204 100 Q300 119 396 100 L399 122 Q300 147 201 122 Z','#9c805d','#d0af7d',2);
      for(let i=0;i<5;i++)shape(ctx,`M${222+i*38} 133 l${-4+i*2} 125`,null,'#565e4b',1.8);
    }
    shape(ctx,'M264 109 Q300 116 335 109 L339 124 Q300 132 260 124 Z','#9d7754','#e3bc88',1.4);
    shape(ctx,`M251 122 Q300 132 349 122 Q${365+sway} 185 ${344+sway} 255 Q300 243 ${254+sway} 256 Q237 187 251 122 Z`,objectFinish(ctx,247,0,352,0,[[0,'#9b6650'],[.22,'#c39370'],[.68,'#ba805e'],[1,'#94634c']]),'#e5bd97',2);
    shape(ctx,`M260 130 Q300 141 340 130 M${259+sway} 244 Q300 236 ${340+sway} 244`,null,'#e0b38a',2);
    for(let i=0;i<5;i++)shape(ctx,`M${266+i*16} 137 Q${265+i*17+sway} 188 ${266+i*16+sway} 239`,null,i%2?'#8e5f4c':'#e0ad83',1.4);
    for(let i=0;i<12;i++)shape(ctx,`M${255+i*8+sway} 252 l-1 8`,null,'#d7ad88',1.7);
  }

  function jadeString(ctx,t,scenery=true) {
    const sway=Math.sin(t*1.6)*9;
    if(scenery){backdrop(ctx,'#2e4940');horizon(ctx);ellipse(ctx,300,260,102,10,'#14221b44');}
    shape(ctx,`M300 30 Q${300+sway} 151 300 260`,null,'#ddc69e',2.6);
    for(let i=0;i<5;i++){
      const lift=i===4?16*(1-ramp(t,.15,1.65)):0;
      const x=300+sway*Math.sin((i+1)/6*Math.PI),y=57+i*43+lift;
      const w=36-(i%2)*4;
      shape(ctx,`M${x-w} ${y-8} Q${x} ${y-21} ${x+w} ${y-8} L${x+w-2} ${y+12} Q${x} ${y+22} ${x-w+1} ${y+11} Z`,'#688e7a','#afd1ad',1.5);
      shape(ctx,`M${x-w} ${y-8} Q${x} ${y-21} ${x+w} ${y-8} Q${x+w-2} ${y+6} ${x} ${y+9} Q${x-w+3} ${y+5} ${x-w} ${y-8} Z`,objectFinish(ctx,x-w,y-10,x+w,y+10,[[0,'#73a893'],[.37,'#c4d7af'],[.72,'#92b59c'],[1,'#679586']]),'#e2e4c2',1.5);
      ellipse(ctx,x,y-4,5,4,'#46695b');
      shape(ctx,`M${x} ${y-8} l0 8 M${x-w+8} ${y-7} Q${x-8} ${y-16} ${x+w-7} ${y-4}`,null,'#e7eac8',1.1);
    }
    if(scenery)objectHand(ctx,304,37,-.9,.65);
  }

  function broomSweep(ctx,t,scenery=true) {
    const swing=.48*Math.sin(t*2.2);
    if(scenery){
      backdrop(ctx,'#464535');horizon(ctx);
      shape(ctx,'M0 212 L600 212 L600 300 H0 Z','#65503a');
      for(let i=0;i<7;i++)shape(ctx,`M0 ${222+i*12} H600 M${i*92} 212 l48 88`,null,'#ad9064',.9);
      for(let i=0;i<23;i++){const move=40*ramp(t,.4,2.4),x=232+(i*23)%118+move,y=252+(i*9)%23;shape(ctx,`M${x} ${y} l9 -4 l4 5 l-8 4 Z`,i%2?'#b99d6c':'#9a8d60');}
    }
    ctx.save();ctx.translate(300,155);ctx.rotate(swing);
    shape(ctx,'M-7 -119 Q0 -125 7 -119 L8 39 L-6 39 Z',objectFinish(ctx,-8,0,8,0,[[0,'#846442'],[.55,'#d3b17c'],[1,'#9d794c']]),'#e0c597',1.5);
    for(let i=0;i<25;i++){let x=(i-12)*4.1;
      shape(ctx,`M${(i-12)*1.5} 19 Q${x*.48} 60 ${x} ${103-Math.abs(i-12)*.5}`,null,i%3?'#a7a56f':'#d3bf83',2.7);
    }
    shape(ctx,'M-25 29 Q0 36 25 29 M-25 37 Q0 44 25 37 M-24 45 Q0 52 24 45',null,'#b58b58',4);
    if(scenery)objectHand(ctx,4,-60,.1,.8);
    ctx.restore();
  }

  function layeredTree(ctx,t,scenery=true) {
    if(scenery){
      backdrop(ctx,'#3f4b39');horizon(ctx);shape(ctx,'M100 246 Q300 238 500 246',null,'#777d5355',1.4);
    }
    const sway=Math.sin(t*1.7)*7;
    const wood=ctx.createLinearGradient(283,0,314,0);wood.addColorStop(0,'#72563a');wood.addColorStop(.48,'#bc9869');wood.addColorStop(1,'#846b4d');
    shape(ctx,`M287 244 Q293 186 ${296+sway*.4} 128 L${300+sway} 37 L${307+sway} 41 Q311 130 312 212 L319 245 L352 261 L310 255 L292 265 L250 260 Z`,wood,'#d6b082',1.2);
    for(const [j,y,w] of [[0,72,49],[1,121,87],[2,175,115]]){
      const x=300+sway*(1-y/220);
      for(const side of [-1,1]){
        const tx=x+side*w+Math.sin(t*2+j+side)*4,ty=y-22;
        shape(ctx,`M${x} ${y+19} Q${x+side*w*.48} ${y-2} ${tx} ${ty}`,null,'#ac895f',7-j*.9);
        for(let k=0;k<5;k++){
          const f=(k+1)/6,xx=x+(tx-x)*f,yy=y+18+(ty-y-18)*f;
          shape(ctx,`M${xx} ${yy} q${side*13} -17 ${side*24} -23`,null,'#9c8b60',2.4);
          plantLeaf(ctx,xx+side*13,yy-17,side*(23-j),-10-k*2,8,'#93aa75');
          plantLeaf(ctx,xx,yy,side*32,8,8,['#78945f','#a7b783','#69875b'][k%3]);
        }
      }
    }
    shape(ctx,'M291 242 Q267 251 248 272 M310 243 Q334 252 356 272 M299 247 L293 277',null,'#a78d61',3);
    if(scenery){ const pulse=.25+.2*Math.sin(t*3);ctx.save();ctx.globalAlpha=pulse;shape(ctx,`M242 84 Q300 62 358 85 M204 139 Q300 116 396 139`,null,'#d8c78c',1.2);ctx.restore();}
  }
  function clusteredShrubs(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#3b4b36');horizon(ctx);ellipse(ctx,300,253,139,8,'#15251c88');}
    // Two separate woody growths. Fine spines and twig forks distinguish
    // a thorny thicket from grass or flower stalks.
    for(const [j,base,h] of [[0,238,142],[1,363,161]]){
      const sway=Math.sin(t*1.8+j)*6;
      for(let k=-2;k<=2;k++){
        const tip=base+k*29+sway,y=251-h+Math.abs(k)*20,
          mid=base+k*14;
        shape(ctx,`M${base+(k*4)} 248 Q${mid} 180 ${tip} ${y}`,null,k%2?'#a58960':'#806747',7-Math.abs(k));
        for(let n=1;n<=4;n++){
          let f=n/5,x=mid+(tip-mid)*f,y2=202+(y-202)*f,side=(n+k)%2?-1:1;
          const ex=x+side*28,ey=y2-23;
          shape(ctx,`M${x} ${y2} Q${x+side*11} ${y2-15} ${ex} ${ey}`,null,'#ab9062',2.4);
          shape(ctx,`M${x+side*3} ${y2-3} l${side*9} 3 l${-side*4} -9 Z`,'#d2be83');
          plantLeaf(ctx,ex,ey+2,side*23,-10,6.5,['#6b8d63','#9bb17b','#849f6c'][n%3]);
          plantLeaf(ctx,ex-4*side,ey+6,-side*15,-12,6,'#8ba371');
        }
      }
      shape(ctx,`M${base-6} 244 Q${base-23} 254 ${base-43} 257 M${base+5} 244 Q${base+23} 255 ${base+37} 257`,null,'#b2905f',5);
    }
  }
  function poundingGrain(ctx,t,scenery=true) {
    if(scenery){
      backdrop(ctx,'#504836');horizon(ctx);ellipse(ctx,300,258,139,9,'#17231b88');
    }
    const rise=Math.sin(t*4.9)*.5+.5,lift=43*(1-Math.pow(1-rise,3))*(1-ramp(t,2.8,3.2));
    // Broad wooden mortar, an identifiable pile of grain and the pestle
    // gripped with both hands. A small burst of kernels marks the impact.
    const bowl=ctx.createLinearGradient(0,186,0,250);bowl.addColorStop(0,'#bd9b69');bowl.addColorStop(1,'#71563e');
    shape(ctx,'M231 192 Q300 172 369 192 L352 241 Q300 267 248 241 Z',bowl,'#c7a77a',2.2);
    ellipse(ctx,300,191,69,19,'#d8b783');ellipse(ctx,300,189,52,12,'#514838');
    for(let j=0;j<21;j++)ellipse(ctx,259+(j*21%83),184+(j*13%13),2.8,1.7,['#d6b576','#f2d496','#ac8854'][j%3]);
    const pestle=ctx.createLinearGradient(284,0,316,0);pestle.addColorStop(0,'#84603f');pestle.addColorStop(.48,'#cfaa78');pestle.addColorStop(1,'#917049');
    shape(ctx,`M287 ${38-lift*.45} Q300 ${32-lift*.45} 311 ${38-lift*.45} L313 ${176-lift} Q300 ${188-lift} 286 ${176-lift} Z`,pestle,'#d9ba91',1.4);
    // Both forearms lead to closed grips around the shaft, following it.
    for(const [dir,offset] of [[-1,0],[1,22]]){
      ctx.save();ctx.translate(300,91-lift*.8+offset);ctx.scale(dir,1);
      const sg=ctx.createLinearGradient(0,-15,0,26);sg.addColorStop(0,'#e8c79e');sg.addColorStop(1,'#b1906e');
      shape(ctx,'M235 -35 L102 -10 Q81 -3 46 -13 L19 -20 Q5 -27 -6 -18 Q-14 -12 -8 -3 L10 2 Q-8 7 -5 17 Q4 26 21 22 L67 18 Q90 20 109 11 L235 -3 Z',sg,'#ad8768',1.3);
      for(let k=0;k<3;k++)shape(ctx,`M${3+k*3} ${5+k*5} q12 -2 18 -4`,null,'#b48e70',1.4);
      ctx.restore();
    }
    if(scenery && rise<.3){
      for(let j=0;j<10;j++){const d=(.3-rise)*100;ellipse(ctx,300+Math.sin(j*2.8)*d,180-d*.8*Math.abs(Math.cos(j)),2.4,1.5,'#e4c17d');}
    }
    // The seed-bearing stalks are recognizable in the scene and the final
    // mask, reflecting the proposed grain component of the ancient glyph.
    for(const [base,dir] of [[213,-1],[387,1]]){
      const x=base+dir*16+Math.sin(t*2)*3;
      shape(ctx,`M${base} 243 Q${base} 177 ${x} 149`,null,'#b09e63',3.3);
      for(let k=0;k<5;k++)ellipse(ctx,x+(k%2?5:-5),150+k*8,4.5,7,'#c6aa6d');
      plantLeaf(ctx,base,209,dir*24,-31,7,'#8d9e6a');
    }
  }


  // The silhouettes and gestures are independent of the attested glyphs.
  function animalTone(ctx,top,bottom,y1=-55,y2=45) {
    const tone=ctx.createLinearGradient(0,y1,0,y2);
    tone.addColorStop(0,top); tone.addColorStop(1,bottom); return tone;
  }

  function furFeather(ctx,x,y,angle,length,width,fill,edge,shaft) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,`M0 0 Q${length*.35} ${-width*.95} ${length*.78} ${-width*.57} Q${length*1.05} ${-width*.1} ${length} ${width*.2} Q${length*.75} ${width*.75} ${length*.43} ${width*.57} Q${length*.17} ${width*.33} 0 0Z`,fill,edge,.75);
    shape(ctx,`M3 0 Q${length*.55} ${-width*.1} ${length*.94} 0`,null,shaft,.8);
    ctx.restore();
  }

  function rabbit(ctx,t,scenery=true) {
    const travelling=1-ramp(t,2.05,2.6),distance=ramp(t,-.15,2.54);
    const p=t*7,hop=Math.max(0,Math.sin(p))*29*travelling,stretch=Math.sin(p)*travelling;
    const x=170+170*distance,y=187-hop;
    if(scenery){backdrop(ctx,'#3b493b');horizon(ctx,distance*235);ellipse(ctx,x+7,239,64-hop*.9,7,'#101a1688');}
    ctx.save();ctx.translate(x,y);ctx.scale(1.14,1.14);
    const coat=animalTone(ctx,'#e0c7aa','#9e8268');
    // Tucked rear foot extends during the leap, while the small forefeet reach forward.
    const rear=23*stretch,front=25*Math.max(0,stretch);
    shape(ctx,`M-48 11 Q-70 17 -79 ${30+rear*.25} Q-69 ${44+rear*.25} -32 ${37+rear*.25} L-19 27 Z`,'#87705b','#bb9f83',1);
    shape(ctx,`M29 8 Q36 27 64 ${35-front*.45} Q75 ${43-front*.45} 44 ${42-front*.45} L15 26 Z`,'#9e8469','#c8b093',1);
    shape(ctx,`M-65 -14 Q-52 -46 -17 -38 Q13 -33 35 -14 Q45 0 27 19 Q8 35 -34 34 Q-66 29 -70 7 Z`,coat,'#e7caaa',1.4);
    ellipse(ctx,-66,-18,15,13,'#d9c9b3');
    shape(ctx,`M-37 -8 Q-65 3 -46 29 Q-43 36 ${-40-rear} ${40+rear*.25} Q-27 ${49+rear*.2} -12 ${39+rear*.2} L-13 34 Q-2 9 -20 -7 Z`,'#b89b7f','#e2c1a0',1.15);
    shape(ctx,`M19 8 Q15 30 ${33+front} ${35-front*.22} Q${44+front} ${38-front*.22} ${52+front} ${34-front*.22} Q${55+front} 27 ${39+front} 28 L32 8Z`,'#d8b99a','#967962',1);
    const look=-.12*Math.sin(p)*travelling;
    ctx.translate(29,-17);ctx.rotate(look);
    shape(ctx,'M-19 -5 Q-23 -26 -6 -34 Q14 -41 28 -23 L42 -11 Q48 -3 34 5 L16 9 Q8 23 -10 18 Q-25 12 -19 -5Z',coat,'#e5caa8',1.2);
    const earFall=stretch*.14;
    ctx.save();ctx.translate(-2,-27);ctx.rotate(-.21+earFall);
    shape(ctx,'M-7 2 Q-18 -42 -8 -65 Q4 -80 12 -60 Q17 -37 7 1Z','#bd9a80','#d8bba1',1.3);
    shape(ctx,'M-4 -3 Q-10 -39 -5 -60 Q3 -67 5 -55 Q9 -32 2 -4Z','#bd8580');ctx.restore();
    ctx.save();ctx.translate(10,-30);ctx.rotate(.13+earFall);
    shape(ctx,'M-8 4 Q-14 -44 -3 -71 Q7 -83 14 -60 Q20 -34 8 4Z','#d9b99b','#eed6bb',1.3);
    shape(ctx,'M-4 -3 Q-7 -40 0 -65 Q8 -72 9 -57 Q14 -34 4 -3Z','#c9918b');ctx.restore();
    ellipse(ctx,20,-22,4.1,4.6,'#30271f');ellipse(ctx,21,-23,1.2,1.2,'#ead8bd');ellipse(ctx,42,-6,4,3,'#7d534c');
    shape(ctx,'M39 -3 Q34 1 30 0 M35 -2 l17 -3 M34 2 l16 3',null,'#8c6f5e',.9);ctx.restore();
  }

  function tiger(ctx,t,scenery=true) {
    const travel=ramp(t,-.35,2.66),moving=1-ramp(t,2.18,2.9),p=t*6.8;
    const x=195+149*travel,y=166+2*Math.cos(p*2)*moving,gait=Math.sin(p)*moving;
    const lift=Math.max(0,Math.cos(p))*13*moving,lift2=Math.max(0,-Math.cos(p))*13*moving;
    if(scenery){backdrop(ctx,'#3c4938');horizon(ctx,travel*260);ellipse(ctx,x+6,234,92,9,'#111a16aa');
      for(let i=0;i<7;i++){const a=(i*119+600-140*travel)%600;shape(ctx,`M${a} 234 q4 -7 -2 -13 m2 13 l7 -9`,null,'#868b6370',1.05);}}
    ctx.save();ctx.translate(x,y);
    const coat=animalTone(ctx,'#e4b373','#ae743e');
    // Striped, long flexible tail and a stocky four-legged gait.
    const tail=Math.sin(p*.45)*12;
    shape(ctx,`M-90 -17 C-126 -17 -124 ${-48+tail} -154 ${-48+tail} Q-178 ${-48+tail} -176 ${-24+tail} Q-170 ${-20+tail} -165 ${-30+tail} Q-161 ${-43+tail} -147 ${-35+tail} C-130 ${-26+tail} -128 4 -91 1Z`,coat,'#d4a16a',1.35);
    for(let i=0;i<5;i++){const xx=-157+i*11,yy=(-36+i*i*1.5)+tail*(1-i/5);shape(ctx,`M${xx} ${yy-4} q5 5 4 11`,null,'#513b2d',4);}
    pawedLeg(ctx,[-71,11],[-78-gait*9,37],[-82+gait*23,64-lift2],'#ad7545','#614932',17);
    pawedLeg(ctx,[53,9],[56-gait*12,39],[61-gait*23,64-lift],'#b2814f','#614932',17);
    shape(ctx,'M-98 -16 Q-89 -43 -53 -39 Q-7 -44 24 -37 Q54 -44 75 -19 Q91 4 58 27 Q30 32 1 23 Q-35 31 -68 25 Q-97 20 -98 -16Z',coat,'#f0c087',1.6);
    shape(ctx,'M-83 13 Q-41 30 -8 19 Q21 28 53 13 L60 24 Q18 38 -18 27 Q-72 36 -83 13Z','#d8b78e');
    const stripes=[[-78,-34],[-53,-39],[-23,-39],[6,-40],[37,-38],[61,-31]];
    for(const [xx,yy] of stripes)shape(ctx,`M${xx} ${yy} q11 5 12 24 q-7 4 -7 13 q-4 -20 -11 -31Z`,'#52392b');
    shape(ctx,'M-90 7 Q-77 2 -66 16 Q-79 9 -85 23 M-30 26 Q-21 14 -7 11 M29 22 Q17 12 16 4',null,'#52392b',3.6);
    pawedLeg(ctx,[-70,10],[-67+gait*10,38],[-59-gait*27,66-lift],'#d3a068','#855b39',19);
    pawedLeg(ctx,[47,8],[49+gait*10,38],[58+gait*27,66-lift2],'#d9a66f','#855b39',18);
    shape(ctx,`M${-67+gait*10} 36 l9 3 M${49+gait*10} 36 l10 3`,null,'#54392a',4.5);
    ctx.translate(64,-24);ctx.rotate(.12*Math.sin(p)*moving+.19*ramp(t,2.2,3.3));
    shape(ctx,'M-18 16 Q-24 -12 -11 -29 Q9 -43 36 -34 Q52 -26 56 -11 L72 -4 Q80 4 65 12 L49 12 Q41 24 20 23 L6 20 Q-7 32 -17 24Z',coat,'#edbb83',1.5);
    ellipse(ctx,1,-31,12,11,'#b98048');ellipse(ctx,29,-35,11,10,'#bd8249');ellipse(ctx,1,-33,5,6,'#644936');
    shape(ctx,'M25 -8 Q40 -13 55 -5 Q60 -5 70 2 Q65 14 48 13 Q34 22 22 13Z','#edd8b8');
    for(const d of ['M2 -29 Q3 -15 15 -12 L9 -24Z','M24 -34 L18 -22 L30 -23Z','M48 -22 Q36 -11 28 -10 L39 -20Z','M-8 -5 Q6 -2 11 6 L-4 3Z','M43 1 Q38 5 31 7'])shape(ctx,d,'#50382a');
    ellipse(ctx,43,-15,3.5,2.6,'#2a231c');ellipse(ctx,68,-3,5.7,4.4,'#432c26');
    shape(ctx,'M66 1 Q60 7 52 6 M56 4 l21 -5 M56 8 l19 4',null,'#7e6450',.9);ctx.restore();
  }

  function pig(ctx,t,scenery=true) {
    const d=ramp(t,-.2,2.02),walk=1-ramp(t,1.7,2.35),p=t*7.8;
    const x=180+d*142,y=166+Math.cos(p*2)*2*walk,gait=Math.sin(p)*walk;
    if(scenery){backdrop(ctx,'#464d3d');horizon(ctx,d*190);ellipse(ctx,x+10,237,94,10,'#141c1788');for(let i=0;i<6;i++){const a=x+85+i*8;shape(ctx,`M${a} 235 q-2 -5 1 -8`,null,'#a59c746a',1.2);}}
    ctx.save();ctx.translate(x,y);
    const coat=animalTone(ctx,'#c5b09a','#9b7f6c'),darkLeg='#8d7364';
    const trot=(side,x0,color)=>{const g=gait*side,up=Math.max(0,Math.cos(p)*side)*8*walk;
      shape(ctx,`M${x0-13} 9 Q${x0-15} 32 ${x0-5+g*9} ${55-up} L${x0+11+g*9} ${55-up} Q${x0+9} 28 ${x0+13} 8Z`,color,'#69554a',1.15);
      shape(ctx,`M${x0-5+g*9} ${51-up} l16 0 l-1 8 l-14 0Z`,'#584438');};
    trot(-1,-76,darkLeg);trot(1,53,darkLeg);
    shape(ctx,'M-96 -13 Q-84 -50 -36 -51 Q17 -59 52 -36 Q82 -24 77 9 Q64 37 22 41 Q-27 51 -65 39 Q-102 32 -96 -13Z',coat,'#ddc5ac',1.5);
    shape(ctx,'M-73 -34 Q-30 -46 8 -42 M-65 31 Q-37 38 -6 33',null,'#e0c6ac',2);
    for(let i=0;i<15;i++)shape(ctx,`M${-72+i*8} ${-41-4*Math.sin(i*.31)} l-2 -5`,null,'#9c836f',1.1);
    trot(1,-65,'#c3a58d');trot(-1,43,'#c3a58d');
    const root=.34*ramp(t,1.8,2.55)-.10*Math.sin(t*8)*ramp(t,2.45,3.1);
    ctx.translate(51,-13);ctx.rotate(root);
    shape(ctx,'M-6 -26 Q20 -40 45 -16 Q55 -4 69 -2 L91 3 Q103 15 90 25 L71 25 Q45 38 18 21 Q9 18 -4 7Z',coat,'#d5baa3',1.4);
    shape(ctx,'M9 -25 Q3 -47 16 -49 Q37 -39 40 -19 Q25 -15 17 -12Z','#ab907a','#ddc3ab',1.3);
    shape(ctx,'M14 -43 Q28 -31 28 -23 L17 -22Z','#8c6a5f');
    ellipse(ctx,89,13,16,11,'#cda69b');ellipse(ctx,83,10,3.2,4,'#6d504a');ellipse(ctx,96,12,2.8,3.5,'#735449');
    ellipse(ctx,43,-9,3.7,3.4,'#29241f');ellipse(ctx,43,-10,1,1,'#eee1c8');
    shape(ctx,'M67 24 Q56 28 47 21',null,'#8a7061',1);ctx.restore();
    ctx.save();ctx.translate(x-95,y-18);
    const sway=4*Math.sin(t*4);
    shape(ctx,`M0 0 Q-15 5 -18 18 Q${-21+sway} 30 ${-17+sway} 37`,null,'#bb9f85',5);
    shape(ctx,`M-1 1 Q-12 7 -15 20`,null,'#d2b79e',1.15);ctx.restore();
  }

  function snake(ctx,t,scenery=true,thick=false) {
    const travel=ramp(t,0,2.5),x=110+80*travel,phase=t*3.1;
    const length=286,headX=x+length,headY=140+10*Math.sin(phase);
    if(scenery){backdrop(ctx,'#3b4738');horizon(ctx,travel*100);
      for(let i=0;i<8;i++){const q=(39+i*89)%600;shape(ctx,`M${q} 238 q8 -12 4 -21 m-4 21 q7 -5 11 -13`,null,'#9ea77c77',1.2);}}
    const pts=[];for(let i=0;i<=44;i++){const k=i/44;pts.push([x+k*length,190-50*k+31*Math.sin(k*10-phase)*(1-ramp(k,.84,1))]);}
    pts[44][1]=headY;
    const left=[],right=[];
    for(let i=0;i<pts.length;i++){
      const p=pts[i],j=Math.max(0,i-1),k=Math.min(44,i+1),dx=pts[k][0]-pts[j][0],dy=pts[k][1]-pts[j][1],m=Math.hypot(dx,dy),r=(thick?17:10)*Math.sin(Math.PI*Math.min(.8,i/44)*.85)+1;
      left.push([p[0]-dy/m*r,p[1]+dx/m*r]);right.push([p[0]+dy/m*r,p[1]-dx/m*r]);
    }
    const outline='M'+left.map(p=>p.join(' ')).join(' L')+' L'+right.reverse().map(p=>p.join(' ')).join(' L')+'Z';
    const tone=ctx.createLinearGradient(0,120,0,232);tone.addColorStop(0,thick?'#b4a36c':'#a7ac7e');tone.addColorStop(1,thick?'#716044':'#637452');
    shape(ctx,outline,tone,thick?'#d5bd87':'#c5cb9d',1.35);
    ctx.save();ctx.clip(new Path2D(outline));
    for(let i=5;i<43;i+=3){const [a,b]=pts[i];
      if(thick)shape(ctx,`M${a-10} ${b-17} l12 9 l-8 13 l15 10 l8 -12 l-12 -11 l7 -13Z`,'#6a573d88');
      else shape(ctx,`M${a-7} ${b-9} q8 -5 13 0 q-8 4 -10 9Z`,'#62764d90');
    }ctx.restore();
    shape(ctx,`M${headX-12} ${headY-8} Q${headX+4} ${headY-17} ${headX+22} ${headY-8} Q${headX+35} ${headY} ${headX+21} ${headY+8} Q${headX+3} ${headY+14} ${headX-13} ${headY+8}Z`,thick?'#aa9466':'#a6ad77',thick?'#cfb47e':'#c5cb9e',1.25);
    ellipse(ctx,headX+19,headY-5,3.2,2.6,'#e5d6a2');ellipse(ctx,headX+20,headY-5,1.1,2.2,'#28271c');
    shape(ctx,`M${headX+23} ${headY+4} l8 -1`,null,'#584b37',1);
    if(Math.sin(t*5)>-.1)shape(ctx,`M${headX+28} ${headY+1} l17 1 m-3 0 l6 -5 m-6 5 l6 5`,null,'#c88c7d',1.45);
  }

  function dragon(ctx,t,scenery=true) {
    const rise=ramp(t,0,2.9),phase=t*2.7,ox=19+31*rise,oy=20-28*rise;
    if(scenery){backdrop(ctx,'#40524b');for(let i=0;i<5;i++){let x=(i*141+t*10)%650,y=67+(i*53)%178;shape(ctx,`M${x-100} ${y} q39 -25 83 -4 q36 -15 69 2 q-47 18 -103 13Z`,'#b6c7bd17');}}
    ctx.save();ctx.translate(ox,oy);
    const pts=[];for(let i=0;i<=48;i++){const q=i/48;pts.push([95+q*332,215-q*112+43*Math.sin(q*10-phase)*(1-ramp(q,.8,1))]);}
    const a=[],b=[];for(let i=0;i<pts.length;i++){const p=pts[i],u=pts[Math.max(0,i-1)],v=pts[Math.min(48,i+1)],dx=v[0]-u[0],dy=v[1]-u[1],m=Math.hypot(dx,dy),r=3+17*Math.sin(Math.PI*i/84);a.push([p[0]-dy/m*r,p[1]+dx/m*r]);b.push([p[0]+dy/m*r,p[1]-dx/m*r]);}
    const body='M'+a.map(p=>p.join(' ')).join('L')+'L'+b.slice().reverse().map(p=>p.join(' ')).join('L')+'Z';
    // Tail, dorsal ridge, and scaled serpentine body.
    for(let i=3;i<43;i+=3){const p=b[i],q=b[i+2];shape(ctx,`M${p} Q${p[0]-13} ${p[1]-21} ${q[0]+4} ${q[1]+1}Z`,'#a17e4e','#e1c48d',.8);}
    const gold=animalTone(ctx,'#e5c68c','#a47c45',95,240);
    shape(ctx,body,gold,'#e0c491',1.6);
    ctx.save();ctx.clip(new Path2D(body));
    for(let i=5;i<47;i+=2){const p=pts[i],next=pts[i+1],angle=Math.atan2(next[1]-p[1],next[0]-p[0]);ctx.save();ctx.translate(...p);ctx.rotate(angle);
      for(let j=-1;j<=1;j++)shape(ctx,`M${-5+(j&1)*3} ${j*10-6} q10 0 10 9 q-5 5 -10 0`,null,'#8f6b45b0',.8);ctx.restore();}
    ctx.restore();
    for(const i of [21,35]){const [x,y]=pts[i],kick=Math.sin(phase+i)*9;
      shape(ctx,`M${x} ${y+7} Q${x-26} ${y+27} ${x-13+kick} ${y+41} L${x+6+kick} ${y+31}`,null,'#be965c',9);
      for(let j=0;j<3;j++)shape(ctx,`M${x+4+kick} ${y+32} l${7+j*5} ${5-j*6}`,null,'#e8ce9c',2.7);}
    const [hx,hy]=pts.at(-1);
    ctx.save();ctx.translate(hx-6,hy);ctx.rotate(-.18+Math.sin(phase)*.08);
    // Branching antlers, whiskers and an elongated muzzle make the legendary creature legible.
    shape(ctx,'M-19 -15 Q-45 -27 -35 -51 L-27 -41 M-35 -49 Q-39 -60 -23 -69 M-34 -41 L-50 -49 M0 -22 Q-7 -43 10 -58 M-5 -42 L-18 -51 M7 -55 L22 -60',null,'#d5c39e',4.8);
    shape(ctx,'M-20 8 Q-51 0 -46 -20 L-35 -14 L-39 -36 L-23 -29 L-16 -44 L-7 -24 Q16 -29 29 -15 L48 -12 Q63 -4 54 7 L36 11 Q46 17 37 24 Q12 33 -9 18 L-33 26 L-27 11Z','#bd975b','#f0d39b',1.5);
    shape(ctx,'M-17 -13 Q8 -24 25 -15 Q38 -12 51 -5 L41 4 L20 3 Q15 19 -6 14Z','#d9b579');
    shape(ctx,'M9 -7 L29 -14 L24 -5Z','#80613b');ellipse(ctx,19,-8,4.5,3.2,'#262720');ellipse(ctx,19,-9,1.3,1.2,'#fff0cb');
    ellipse(ctx,48,-5,3.6,2.4,'#64513b');shape(ctx,'M50 9 Q32 17 13 10 M38 15 l-3 6 l-5 -5',null,'#614c36',1.8);
    const wv=Math.sin(phase)*10;
    shape(ctx,`M43 5 Q75 ${-10+wv} 81 ${9+wv} Q86 28 103 16 M37 10 Q65 ${26-wv} 84 ${17-wv} Q95 7 97 -4`,null,'#e4d0a4',1.6);
    shape(ctx,'M-7 18 l-6 22 l12 -9 l3 12 l7 -16', '#a17a48','#e1c38e',.9);ctx.restore();ctx.restore();
  }

  function phoenix(ctx,t,scenery=true) {
    const lift=Math.sin(t*4.1),flow=ramp(t,0,3.1);
    if(scenery){backdrop(ctx,'#554a39');for(let i=0;i<6;i++){const x=(i*119-t*12+680)%680,y=78+i*28;shape(ctx,`M${x-130} ${y} q44 -21 81 -6 q42 -6 76 4 q-73 14 -110 7Z`,'#e1c5a51e');}}
    ctx.save();ctx.translate(270+62*flow,164-17*flow+11*lift);
    const orange=animalTone(ctx,'#e4c18b','#ae764b',-60,50);
    // Long individually curved tail feathers, not a paper-plane triangle.
    for(let i=0;i<7;i++){const a=2.57+i*.143+.11*Math.sin(t*2.9+i*.55),len=166-11*Math.abs(i-3);
      furFeather(ctx,-38,5,a,len,i%2===0?16:12,i%2===0?'#be905e':'#927d53','#e3c696','#dfb77e');
      ctx.save();ctx.translate(-38,5);ctx.rotate(a);
      ellipse(ctx,len*.78,0,10,4.4,'#a6724c');ellipse(ctx,len*.78,0,5,2.7,'#e5c58c');ctx.restore();}
    const wing=(angle,far)=>{
      ctx.save();ctx.translate(far?15:-3,far?-12:-14);ctx.rotate(angle);
      for(let i=0;i<9;i++){const a=-2.21+i*.13,len=115-5*Math.abs(i-4);furFeather(ctx,0,-7,a,len,13,far?'#b69765':i%2?'#c99158':'#dbad73','#e9c998','#f2d7a5');}
      shape(ctx,'M-12 10 Q-45 -23 -29 -57 Q-3 -87 11 -61 Q17 -24 19 1Z',far?'#9c845e':'#d3a068','#e2c18d',1.2);
      for(let i=0;i<5;i++)shape(ctx,`M${-24+i*8} ${-52+i*4} q-4 -4 -7 -12`,null,'#a37b4e',1.2);ctx.restore();
    };
    wing(-.88+lift*.80,true);
    shape(ctx,'M-51 5 Q-30 -32 12 -25 Q38 -32 54 -18 Q75 -14 69 0 Q61 24 25 30 Q-19 37 -51 5Z',orange,'#f1d5a3',1.3);
    wing(.20+lift*1.15,false);
    shape(ctx,'M37 -12 Q34 -45 53 -56 Q72 -63 85 -48 L97 -39 L87 -30 Q79 -22 73 -7 Q64 12 51 19Z',orange,'#eed2a0',1.25);
    // Phoenix crest and eye.
    for(let i=0;i<4;i++)furFeather(ctx,64,-53,-2.4+i*.3,28+i*5,4,'#c48b54','#f0cf97','#d6ac76');
    shape(ctx,'M86 -45 L106 -38 L88 -34Z','#e7c58a','#9c7645',.8);ellipse(ctx,79,-45,3.7,3.3,'#35291e');ellipse(ctx,79,-46,.9,1,'#f8e7c4');
    for(let i=0;i<5;i++)shape(ctx,`M${51+i*3} ${-27+i*3} q7 4 11 0`,null,'#9e714d',1);
    shape(ctx,'M17 25 q22 18 38 5 m-4 2 l14 1',null,'#c2a16b',2.7);ctx.restore();
  }

  function chicken(ctx,t,scenery=true) {
    const crow=ramp(t,.7,1.2)-ramp(t,2.15,2.75),bill=(Math.sin(t*13)*.5+.5)*crow;
    const nod=.1*Math.sin(t*3)-.42*crow,x=281+22*ramp(t,0,2);
    if(scenery){backdrop(ctx,'#4b4d37');horizon(ctx);ellipse(ctx,x,245,66,8,'#17221a88');}
    ctx.save();ctx.translate(x,179);
    const plumage=animalTone(ctx,'#d9b27c','#926640');
    // Layered sickle feathers and alternating toe stance.
    for(let i=0;i<7;i++)furFeather(ctx,-43,-10,-2.8+i*.13+.07*Math.sin(t*3+i),91+i*3,10,i%2?'#7f8468':'#696e58','#bcbd91','#a9a281');
    const step=Math.sin(t*5)*5;
    for (const [x0,k] of [[-22,step],[18,-step]]) {
      shape(ctx,`M${x0} 29 l${k} 31 l4 1 m-4 -1 l-15 6 m15 0 l13 1`,null,'#d0ad75',4);
    }
    shape(ctx,'M-67 -16 Q-35 -47 7 -39 Q41 -43 54 -15 Q67 13 37 34 Q17 48 -28 32 Q-60 23 -67 -16Z',plumage,'#e8c898',1.4);
    shape(ctx,'M-34 -23 Q9 -31 25 -7 Q11 30 -31 16 Q-53 7 -34 -23Z','#ad815b','#e3b987',1.1);
    for(let i=0;i<6;i++)furFeather(ctx,4,-6,2.5+i*.12,43+i*2,5,i%2?'#c79a68':'#b88b5d','#eac393','#d5b682');
    ctx.translate(34,-24);ctx.rotate(nod);
    shape(ctx,'M-21 27 Q-14 2 -11 -25 Q-8 -46 10 -48 Q33 -50 45 -32 L49 -14 Q41 6 22 30 Q7 36 -21 27Z',animalTone(ctx,'#ead3a8','#ba8f5e',-51,35),'#f2d9b2',1.4);
    for(let i=0;i<7;i++)shape(ctx,`M${-4+i*4} ${-21+i*1.8} q-2 24 6 32`,null,'#a47c52',1);
    shape(ctx,'M3 -47 Q-1 -62 8 -65 L16 -57 L24 -72 L29 -57 L42 -61 L43 -45Z','#a45640','#d38560',1);
    shape(ctx,'M37 -25 Q58 -20 42 -9 Q32 -3 34 -16Z','#b66948');
    shape(ctx,'M41 -34 L66 -25 L44 -28Z','#e1bd78','#a98650',1);
    shape(ctx,`M44 -26 L${66-bill*1.5} ${-25+bill*17} L43 -19Z`,'#d3a76a','#a98650',1);
    ellipse(ctx,37,-36,3.7,3.3,'#33281c');ellipse(ctx,37,-37,.9,.9,'#fff2c9');ctx.restore();
  }

  function singleDoor(ctx,t,scenery=true) {
    const turn=ramp(t,.22,2.85),w=129*(1-.78*turn);
    if(scenery){
      backdrop(ctx,'#4b4532');horizon(ctx);
      shape(ctx,'M111 72 L220 72 V245 H111 Z M384 72 H489 V245 H384 Z','#8e7955','#c8af80',2);
      for(let i=0;i<7;i++){const yy=86+i*23;shape(ctx,`M111 ${yy} H220 M384 ${yy} H489 M${134+i%2*35} ${yy-14} v14 M${411+i%2*35} ${yy-14} v14`,null,'#a99469',1.6);}
      shape(ctx,'M96 74 L185 41 H415 L504 74 Z','#735a3b','#c4a674',2);
      for(let i=0;i<10;i++)shape(ctx,`M${185+i*25} 42 l${-85+i*18} 32`,null,'#a18352',2);
      shape(ctx,'M229 73 H370 V244 H229 Z','#b9af80');
      shape(ctx,'M229 179 Q271 145 299 176 Q349 147 370 167 V244 H229 Z','#75805d');
      shape(ctx,'M298 245 Q315 205 302 174 Q320 192 330 198 Q321 221 340 244 Z','#a6a47b');
      shape(ctx,'M190 249 H409 L438 285 H162 Z','#ac956c','#d0b485',2);
    }
    shape(ctx,'M214 61 H386 V250 H214 Z',null,'#c4a06d',11);
    shape(ctx,'M222 67 V244 M378 67 V244 M222 68 H378',null,'#795b3c',3);
    shape(ctx,`M228 73 L${228+w} ${83+14*turn} L${228+w} ${230-10*turn} L228 244 Z`,objectFinish(ctx,228,0,228+w+1,0,[[0,'#b48c55'],[.4,'#926b42'],[1,'#d0ad73']]),'#e6c491',2);
    for(let i=1;i<6;i++)shape(ctx,`M${228+w*i/6} ${73+(10+14*turn)*i/6} L${228+w*i/6} ${244-(14+10*turn)*i/6}`,null,'#e0b985',1.25);
    for(let yy of [115,193])shape(ctx,`M230 ${yy} L${228+w} ${yy+(yy<150?9:-6)*turn}`,null,'#6e5036',7);
    ellipse(ctx,224+w*.75,154,5,7,'#dfbf84');
    shape(ctx,'M225 84 V234',null,'#5d4932',4);
  }

  function dipper(ctx,t,scenery=true) {
    const low=30*(1-ramp(t,.1,1.5)),tip=.34*ramp(t,1.8,3);
    if(scenery){backdrop(ctx,'#405044');horizon(ctx);
      shape(ctx,'M112 189 Q111 251 209 262 Q307 251 306 189 Z','#756047','#c5a878',2);
      ellipse(ctx,209,189,97,22,'#bfa16f');ellipse(ctx,209,187,84,15,'#728f84');
      for(let i=0;i<3;i++)shape(ctx,`M${137+i*14} ${186+i*3} Q209 ${173+i*8} ${278-i*10} ${187+i*3}`,null,'#b4c4ad',1.2);
    }
    ctx.save();ctx.translate(300,139+low);ctx.rotate(-tip);
    shape(ctx,'M48 -6 Q113 -58 151 -60 Q166 -64 166 -52 L149 -39 Q99 -23 52 13 Z',objectFinish(ctx,48,-10,150,-55,[[0,'#906b44'],[.55,'#d2ac73'],[1,'#9c754a']]),'#e9ca96',2);
    shape(ctx,'M-89 -2 Q-83 51 -29 63 Q20 66 54 14 L55 -2 Z',objectFinish(ctx,-88,0,55,0,[[0,'#8b6947'],[.4,'#bd986a'],[1,'#94724c']]),'#e5c99a',2);
    ellipse(ctx,-18,-4,73,17,'#d2b282');ellipse(ctx,-18,-5,62,10,'#809d91');
    shape(ctx,'M-76 -7 Q-25 -17 31 -5 M-70 20 Q-28 50 32 25',null,'#ead0a3',1.6);
    if(scenery)objectHand(ctx,139,-49,-.55,.7);
    ctx.restore();
    if(scenery && t>2.1){for(let i=0;i<3;i++)ellipse(ctx,212-i*7,159+(t-2.1)*45+i*9,2.5,5,'#bdd4be');}
  }

  function wineJar(ctx,t,scenery=true) {
    const move=ramp(t,.3,2.3);
    if(scenery){backdrop(ctx,'#454c35');horizon(ctx);
      // Partially buried vessel, as used for storing liquids.
      shape(ctx,'M94 228 Q148 205 203 228 Q266 245 326 230 Q414 214 499 226 L499 300 H94 Z','#796144','#b08e64',1.5);
      ellipse(ctx,300,245,100,12,'#49392977');
    }
    shape(ctx,'M235 63 Q242 117 213 158 Q208 207 283 251 L317 251 Q392 207 387 158 Q358 117 365 63 Z',objectFinish(ctx,213,0,387,0,[[0,'#827353'],[.34,'#c4ad78'],[.64,'#aa9564'],[1,'#74674b']]),'#e3c991',2);
    ellipse(ctx,300,63,66,16,'#cbb37b');ellipse(ctx,300,63,54,11,'#514934');ellipse(ctx,300,67,48,7,'#987448');
    shape(ctx,'M223 154 Q300 174 377 154 M222 163 Q300 183 379 163 M226 182 Q300 201 374 182',null,'#847452',2);
    for(let i=0;i<9;i++){const x=231+i*15;shape(ctx,`M${x} 171 l5 6 l5 -4 l-5 -6 Z`,null,'#d1b67f',1);}
    shape(ctx,'M243 81 Q246 120 231 145 M365 85 Q362 123 372 143',null,'#e5ca98',2);
    if(scenery){
      shape(ctx,'M96 257 Q159 232 221 245 Q273 264 320 252 Q414 231 499 256 L499 300 H96 Z','#8f724c');
      for(let i=0;i<20;i++)ellipse(ctx,105+(i*49)%385,263+i%4*6,3,1.2,'#c1a075');
      ctx.save();ctx.translate(394-36*move,46+24*move);ctx.rotate(-.3-.6*move);
      shape(ctx,'M-29 -24 Q0 -35 29 -24 L22 8 Q0 22 -22 8 Z','#b39768','#e0c38b',1.6);ellipse(ctx,0,-24,29,8,'#d5b77a');ellipse(ctx,0,-23,23,5,'#8a6945');objectHand(ctx,24,-10,-.12,.63);ctx.restore();
      if(t>1.2){shape(ctx,`M${370-21*move} ${52+9*move} Q331 58 316 63`,null,'#d0ad76',3);}
    }
  }

  function clayJar(ctx,t,scenery=true) {
    const lift=48*ramp(t,.3,1.8),side=44*ramp(t,.6,2.1);
    if(scenery){
      backdrop(ctx,'#50473a');horizon(ctx);
      ellipse(ctx,300,260,116,10,'#15201966');
      shape(ctx,'M173 248 Q301 239 425 248 L432 260 H166 Z','#6d5139','#b49568',1.5);
    }
    shape(ctx,'M262 89 Q261 124 223 160 Q193 208 249 242 Q300 260 351 242 Q407 208 377 160 Q339 124 338 89 Z',objectFinish(ctx,217,0,384,0,[[0,'#855b42'],[.34,'#c79c72'],[.65,'#ae8059'],[1,'#775239']]),'#e5c092',2);
    for(let i=0;i<4;i++)shape(ctx,`M${234-i*4} ${160+i*10} Q300 ${174+i*10} ${366+i*4} ${160+i*10}`,null,i%2?'#946b4b':'#d4ac80',1.7);
    shape(ctx,'M254 119 Q232 156 230 177 M230 187 Q228 218 269 236',null,'#efd0a4',1.5);
    ellipse(ctx,300,92,40,10,'#d6ae78');ellipse(ctx,300,92,32,6,'#5d4635');ellipse(ctx,300,94,27,3.7,'#79988a');
    ctx.save();ctx.translate(side,-lift);
    shape(ctx,'M254 87 Q271 70 287 66 Q300 56 313 66 Q329 70 346 87 Z',objectFinish(ctx,254,0,346,0,[[0,'#947052'],[.46,'#c7a275'],[1,'#79573c']]),'#e1be8b',2);
    ellipse(ctx,300,62,12,6,'#c8a371');
    shape(ctx,'M259 83 Q300 91 341 83',null,'#e6c69a',1.4);
    if(scenery)objectHand(ctx,304,60,-.35,.65);
    ctx.restore();
  }

  function splittingWood(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#4d4534');horizon(ctx);ellipse(ctx,300,264,145,12,'#17231b88');}
    const strike=ramp(t,.65,1.45), split=ramp(t,1.43,2.25), release=ramp(t,2.3,3.2);
    if(scenery){
      // Low chopping block under the log.
      shape(ctx,'M204 241 Q300 223 395 241 L392 261 Q300 280 208 261 Z','#795b40','#b38e62',1.5);
      ellipse(ctx,300,241,96,16,'#b79868');
      for(let n=0;n<3;n++){ctx.beginPath();ctx.ellipse(300,241,30+n*21,5+n*3,0,0,Math.PI*2);ctx.strokeStyle='#896845';ctx.lineWidth=1.2;ctx.stroke();}
    }
    // Solid log at rest; after the blade enters the top-centre, two
    // halves move apart, cant away from the seam, and expose split grain.
    for(const side of [-1,1]){
      ctx.save();
      ctx.translate(300+side*split*35,239);ctx.rotate(side*split*.18);
      const bark=ctx.createLinearGradient(-52,0,52,0);
      bark.addColorStop(0,'#6d4d34');bark.addColorStop(.46,'#b88a58');bark.addColorStop(1,'#755338');
      shape(ctx,`M0 -88 Q${side*58} -99 ${side*57} -73 L${side*55} -12 Q${side*44} 3 0 1 Z`,bark,'#c4a071',1.5);
      for(let n=0;n<6;n++){
        const x=side*(9+n*8);
        shape(ctx,`M${x} -70 q${side*3} 24 -1 47 q2 13 -2 18`,null,n%2?'#d2ac78':'#7c5638',1.35);
      }
      if(split>0){
        const inner=ctx.createLinearGradient(0,-70,side*24,-10);inner.addColorStop(0,'#edcb90');inner.addColorStop(1,'#b5824c');
        shape(ctx,`M0 -88 L${side*17*split} -74 L${side*12*split} -8 L0 1 Z`,inner,'#e2ba82',1);
        shape(ctx,`M${side*4} -73 Q${side*9} -44 ${side*5} -7`,null,'#956a42',1.5);
      }
      // A half of the circular end grain; both halves share one ring pattern.
      shape(ctx,`M0 -89 Q${side*54} -103 ${side*57} -75 Q${side*45} -63 0 -63 Z`,'#d2aa74','#e3bf8d',1.5);
      for(let j=1;j<=4;j++){
        shape(ctx,`M0 ${-77-j*2.3} Q${side*(13*j)} ${-79-j*3} ${side*(12*j)} -76 Q${side*(10*j)} ${-76+j*2.6} 0 ${-76+j*2.8}`,null,j%2?'#9d784e':'#e1bc84',1.1);
      }
      ctx.restore();
    }
    if(scenery && strike>.9 && split<.8){
      for(let j=0;j<7;j++){
        const q=split*(12+j*9),x=300+(j%2?1:-1)*q,y=151-q*.5+Math.sin(j)*9;
        shape(ctx,`M${x} ${y} l${j%2?6:-6} -7 l-2 8 Z`,'#d5b17b');
      }
    }
    // The axe head travels from above-right down onto the central seam.
    // The cutting edge is the low tapered lip, not the wooden handle.
    const headX=333-33*strike+release*13,headY=96+45*strike-release*26,
      angle=-.24+.24*strike-.17*release;
    ctx.save();ctx.translate(headX,headY);ctx.rotate(angle);
    const handle=ctx.createLinearGradient(0,-8,0,10);handle.addColorStop(0,'#d6b384');handle.addColorStop(.5,'#ae8659');handle.addColorStop(1,'#775435');
    shape(ctx,'M-5 -4 Q51 -26 142 -53 L151 -40 Q83 -14 8 12 Z',handle,'#d4b18a',1.4);
    const blade=ctx.createLinearGradient(0,-21,0,37);blade.addColorStop(0,'#81796a');blade.addColorStop(.62,'#a5a39a');blade.addColorStop(1,'#ddd1b2');
    shape(ctx,'M-13 -21 Q9 -25 23 -9 L15 9 Q12 19 20 30 Q0 41 -25 27 Q-14 13 -17 4 L-26 -8 Z',blade,'#d4c3a5',1.7);
    shape(ctx,'M-25 27 Q0 41 20 30',null,'#f0e0be',2.2);
    shape(ctx,'M15 -9 L26 -14 L24 2 L16 9', '#695743','#bca581',1.2);
    // Forearm from the right joins a closed hand around the handle.
    const skin=ctx.createLinearGradient(91,-57,125,-17);skin.addColorStop(0,'#e4c098');skin.addColorStop(1,'#b18a69');
    shape(ctx,'M247 -94 L182 -70 Q166 -67 144 -66 L128 -71 Q117 -75 110 -67 Q104 -60 111 -55 L125 -51 Q111 -46 117 -37 Q124 -29 138 -34 L153 -44 Q171 -43 195 -48 L247 -62 Z',skin,'#a78365',1.6);
    for(let j=0;j<3;j++)shape(ctx,`M${118+j*7} ${-47+j*3} q6 6 13 5`,null,'#b28a6a',1.2);
    ctx.restore();
  }
  function arrangingHair(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#494735');horizon(ctx);ellipse(ctx,300,258,105,10,'#17231b88');}
    const gather=ramp(t,.45,2.75);
    const robe=ctx.createLinearGradient(242,129,362,246);robe.addColorStop(0,'#ccb893');robe.addColorStop(1,'#938364');
    // Kneeling posture: broad knees rest on the ground, with discernible
    // tucked feet. The head stays fully visible while hands touch the hair.
    shape(ctx,'M267 137 Q300 121 332 137 Q347 155 343 182 L355 204 Q382 209 388 235 Q390 250 366 255 L316 246 L300 239 L284 246 L234 255 Q210 250 212 235 Q218 209 245 204 L257 182 Q253 155 267 137 Z',robe,'#d7c6a5',1.7);
    shape(ctx,'M268 147 Q282 163 300 182 Q319 158 331 147 M247 209 Q274 213 285 244 M353 209 Q326 213 315 244 M300 183 Q308 210 300 237',null,'#7b6b52',1.8);
    shape(ctx,'M231 245 Q213 241 204 248 Q212 259 235 255 M369 245 Q387 241 396 248 Q388 259 365 255','#d2b08a','#a98a6b',1.2);
    const skin=ctx.createLinearGradient(269,66,331,134);skin.addColorStop(0,'#e6c8a0');skin.addColorStop(1,'#b99672');
    // Hair lies behind the face in a moving silhouette, then narrows.
    const h=24-14*gather;
    shape(ctx,`M268 88 Q255 59 300 49 Q345 59 332 88 L${333+h*.7} 148 Q326 156 316 134 L284 134 Q274 156 ${267-h*.7} 148 Z`,'#3a342a','#695441',1.4);
    shape(ctx,'M286 120 L285 139 Q300 150 315 139 L314 120 Z',skin,'#ad8b6e',1.2);
    shape(ctx,'M272 80 Q276 60 300 59 Q324 60 328 80 L327 99 Q325 121 300 132 Q275 121 273 99 Z',skin,'#a78667',1.4);
    ellipse(ctx,272,98,4,8,'#cfaa86');ellipse(ctx,328,98,4,8,'#cfaa86');
    shape(ctx,'M272 81 Q273 54 300 55 Q327 54 328 81 Q312 69 303 76 Q286 65 272 81 Z','#40372b');
    shape(ctx,'M281 91 q7 -4 13 0 M306 91 q6 -4 13 0 M300 93 L297 107 Q300 110 304 107 M293 117 Q300 120 307 117',null,'#745a43',1.4);
    ellipse(ctx,288,96,2,2,'#42352a');ellipse(ctx,312,96,2,2,'#42352a');
    // Loose locks, visible on each side and progressively drawn together.
    for(const side of [-1,1]){
      for(let j=0;j<5;j++){
        const xx=300+side*(29+j*2),ex=300+side*(33+j*3-gather*(8+j*2));
        shape(ctx,`M${xx} 77 Q${300+side*(48+j*2-12*gather)} 108 ${ex} ${146+j*2-20*gather}`,null,j%2?'#564535':'#80684e',2.7);
      }
      // Each raised arm is connected to the shoulder, with fingers
      // curving in at the scalp. Hands move along the loose locks.
      const hx=300+side*(43-10*gather),hy=72+gather*32,
        ex=300+side*(70-4*gather),ey=115+gather*8;
      shape(ctx,`M${300+side*34} 151 Q${ex+side*11} 137 ${ex+side*9} ${ey-4}
        L${hx+side*8} ${hy+8} Q${hx+side*8} ${hy-6} ${hx} ${hy-13}
        Q${hx-side*4} ${hy-16} ${hx-side*6} ${hy-9}
        Q${hx-side*12} ${hy-7} ${hx-side*7} ${hy+4}
        L${hx-side*2} ${hy+15} L${ex-side*5} ${ey}
        Q${ex-side*7} 130 ${300+side*25} 140 Z`,skin,'#a9896c',1.35);
      shape(ctx,`M${hx-side*5} ${hy-9} l${side*4} 10 M${hx-side*1} ${hy-12} l${side*4} 10`,null,'#b18a68',1.05);
    }
  }


  function sparrow(ctx,t,scenery=true,singing=false) {
    const hop=singing?0:Math.max(0,Math.sin((t-.25)*6))*21*(1-ramp(t,2.25,2.8));
    const move=singing?0:36*ramp(t,.2,2.2);
    const call=singing?(.6+.4*Math.sin(t*9))*(ramp(t,.15,.5)-ramp(t,2.7,3.25)):0;
    if(scenery){backdrop(ctx,'#3f4d3b');shape(ctx,'M0 235 Q180 209 334 234 Q484 226 600 204',null,'#7e674b',14);
      shape(ctx,'M5 229 Q173 208 335 229 Q481 221 600 199',null,'#c5a37b',2.3);
      shape(ctx,'M455 222 Q466 188 487 177 M465 196 Q487 193 497 180',null,'#93845e',2);}
    ctx.save();ctx.translate(274+move,172-hop-call*16);ctx.scale(1.14,1.14);
    const coat=animalTone(ctx,'#ccb28c','#9b8165',-48,42);
    const d=Math.sin(t*3)*3;
    shape(ctx,'M-34 4 Q-67 20 -96 39 L-79 41 L-43 23 Q-43 35 -69 49 L-50 46 L-19 24Z','#766650','#b7a184',1);
    for(const x of [-8,15])shape(ctx,`M${x} 23 l-3 ${27+hop*.45+call*14} l-13 2 m13 -2 l10 1`,null,'#b89572',2.7);
    shape(ctx,'M-48 -16 Q-29 -42 2 -34 Q24 -39 41 -15 Q58 8 34 24 Q7 42 -28 24 Q-50 16 -48 -16Z',coat,'#e4caac',1.25);
    shape(ctx,'M-27 -28 Q1 -34 28 -14 Q20 14 -17 21 Q-39 3 -27 -28 Z','#887053','#c0a07b',1.05);
    for(let i=0;i<5;i++)furFeather(ctx,10,-14,2.55+i*.08,29+i*3,4,i%2?'#a78c67':'#8e7355','#d9b88d','#c5a67d');
    const look=singing?-.43*call:-.15*Math.sin(t*3);ctx.translate(32,-20+d-call*8);ctx.rotate(look);
    shape(ctx,`M-22 6 Q-31 -17 -13 -34 Q2 -43 18 -35 Q36 -29 41 -10 Q45 7 26 ${17+call*7} Q15 ${23+call*8} -1 18Z`,'#c6aa83','#e5cba9',1.2);
    shape(ctx,'M-20 -20 Q-13 -39 7 -37 Q30 -38 36 -17 Q13 -24 4 -14 Q-6 -15 -20 -14Z','#8f674d');
    shape(ctx,'M17 -11 Q29 -18 39 -8 L37 2 Q26 15 18 7 Z','#e0c7a3');ellipse(ctx,26,1,4.5,3.2,'#765843');
    ellipse(ctx,27,-14,4,3.8,'#23251c');ellipse(ctx,27,-15,1,1,'#f3e3c6');
    shape(ctx,'M38 -11 L54 -4 L39 -2Z','#c5a06f','#856644',.75);
    shape(ctx,`M39 -2 L${54-call*2} ${-4+call*16} L38 7Z`,'#b79265','#856644',.75);
    if(singing&&scenery)for(let i=0;i<3;i++){const r=20+i*20+(t*27)%20;shape(ctx,`M${54+r*.82} ${-3-r*.57} Q${54+r*1.18} -3 ${54+r*.82} ${-3+r*.57}`,null,'#e5d5a288',1.8);}
    ctx.restore();
  }

  function netFishBody(ctx,x,y,angle,scale,t){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    const body=ctx.createLinearGradient(0,-15,0,16);body.addColorStop(0,'#819d91');body.addColorStop(.52,'#c1c8a3');body.addColorStop(1,'#817e5f');
    shape(ctx,'M-44 0 Q-18 -21 15 -13 Q35 -8 43 0 Q35 8 15 13 Q-18 19 -44 0 Z',body,'#e2d7b2',1.1);
    shape(ctx,`M-42 0 L${-63+3*Math.sin(t*6)} -18 L-59 0 L${-63-3*Math.sin(t*6)} 18 Z`,'#93ad99','#d0cda8',1);
    shape(ctx,'M-9 -12 Q2 -27 15 -13 M-8 12 Q5 26 14 12', '#829b87','#b8be9c',.8);
    shape(ctx,'M29 -8 Q23 0 29 8 M38 3 l5 -2',null,'#6f7a64',1.2);
    ellipse(ctx,35,-3,3.7,3.5,'#e2d9b4');ellipse(ctx,36,-3,1.8,1.9,'#2b3026');
    for(let n=0;n<6;n++){let xx=-27+n*9;for(let j=-1;j<=1;j++)shape(ctx,`M${xx+(j%2?4:0)} ${j*5-3} q5 3 0 6`,null,'#7d9a8188',.65);}
    ctx.restore();
  }
  function fishingNet(ctx,t,scenery=true){
    if(scenery){
      backdrop(ctx,'#304d46');horizon(ctx);
      shape(ctx,'M0 186 Q125 174 290 185 T600 181 L600 300 L0 300 Z','#456b665e');
      for(let r=0;r<16;r++){let x=(r*97+t*9)%600,y=185+r*13%110;shape(ctx,`M${x} ${y} q22 -3 43 0`,null,'#b1c4ae45',1.3);}
    }
    const lift=ramp(t,.65,2.7),y=176-82*lift;
    // Two hands grasp the bamboo shaft; it raises the circular net
    // from below the water so clearly visible fish travel up with it.
    const shaft=ctx.createLinearGradient(0,y-39,0,y-18);shaft.addColorStop(0,'#bba77a');shaft.addColorStop(1,'#8a7351');
    shape(ctx,`M302 ${y-8} Q404 ${y-33} 535 ${y-81} L543 ${y-67} Q420 ${y-22} 304 ${y+4}Z`,shaft,'#d3b98a',1.5);
    const outer=ctx.createLinearGradient(0,y,0,y+127);outer.addColorStop(0,'#a6a68a55');outer.addColorStop(1,'#656c5f99');
    const net=`M162 ${y+3} Q300 ${y-46} 438 ${y+3} Q416 ${y+91} 338 ${y+125} Q300 ${y+139} 262 ${y+125} Q184 ${y+91} 162 ${y+3}Z`;
    shape(ctx,net,outer,'#d2c39a',1.7);
    // Captured fish are inside the basket. The mesh is drawn over them.
    for(const [i,x,off,k] of [[0,257,63,.82],[1,347,78,.72],[2,308,42,.65]]){
      const wriggle=6*Math.sin(t*5+i),angle=i%2?2.85:0.15;
      netFishBody(ctx,x+wriggle,y+off+Math.sin(t*5+i)*4,angle,k,t);
    }
    ctx.save();ctx.clip(new Path2D(net));
    for(let i=-18;i<=18;i++){
      const x=300+i*16;
      shape(ctx,`M${x-85} ${y-8} L${x+75} ${y+145} M${x+85} ${y-8} L${x-75} ${y+145}`,null,'#dbcaa17d',1.25);
    }
    ctx.restore();
    ctx.beginPath();ctx.ellipse(300,y+3,138,24,0,0,Math.PI*2);ctx.strokeStyle='#d2b786';ctx.lineWidth=6;ctx.stroke();
    ctx.beginPath();ctx.ellipse(300,y+3,138,24,0,0,Math.PI*2);ctx.strokeStyle='#e5cb9c';ctx.lineWidth=1.3;ctx.stroke();
    const skin=ctx.createLinearGradient(0,y-100,0,y-28);skin.addColorStop(0,'#e2c39d');skin.addColorStop(1,'#aa8666');
    for(const [i,x] of [[0,419],[1,490]]){
      const hy=y-35-i*24;
      shape(ctx,`M600 ${hy-62+i*6} L${x+49} ${hy-27} Q${x+25} ${hy-26} ${x+13} ${hy-15} L${x-3} ${hy-12}
        Q${x-10} ${hy-5} ${x+1} ${hy} L${x+10} ${hy-1}
        Q${x+1} ${hy+5} ${x+6} ${hy+13} Q${x+15} ${hy+22} ${x+35} ${hy+12}
        L${x+58} ${hy-1} L600 ${hy-31+i*6}Z`,skin,'#a68264',1.25);
      for(let k=0;k<3;k++)shape(ctx,`M${x+8+k*5} ${hy+4+k*3} q9 2 15 -2`,null,'#a37e60',1);
    }
    if(scenery && lift<.72){
      ctx.save();ctx.globalAlpha=(1-lift)*.30;ctx.fillStyle='#466c65';ctx.fillRect(0,186,600,114);
      ctx.restore();
      ctx.save();ctx.globalAlpha=(1-lift)*.72;
      shape(ctx,'M115 185 Q211 181 302 185 T476 185',null,'#adc5b2',1.6);
      for(let k=0;k<5;k++){const x=180+k*57;shape(ctx,`M${x-13} 197 q12 -5 25 0`,null,'#c4d3b45f',1.2);}
      ctx.restore();
    }
    if(scenery && lift>.2){
      for(let k=0;k<14;k++){
        let x=176+k*18,drop=(t*68+k*11)%74,yy=y+108+drop;
        if(yy<290)shape(ctx,`M${x} ${yy} q-4 7 0 10 q4 -3 0 -10Z`,'#c7ddc77f');
      }
    }
  }
  function discardingOldObjects(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#4b4837');horizon(ctx);ellipse(ctx,300,259,147,12,'#18251b88');}
    // Broken pieces of pottery, not a depiction of the ancient
    // interpretation involving an infant. A semantic scene of disposal.
    const tip=ramp(t,.55,1.85),fall=ramp(t,1.62,2.8);
    // A woven tray tips toward the right, physically held by both hands.
    ctx.save();ctx.translate(252,149);ctx.rotate(-.07+.64*tip);
    const basket=ctx.createLinearGradient(0,-22,0,44);basket.addColorStop(0,'#c6ad7c');basket.addColorStop(1,'#91774f');
    const outline='M-100 -14 Q0 -35 100 -14 L76 39 Q0 51 -76 39 Z';
    shape(ctx,outline,basket,'#dfc79a',1.6);
    ctx.save();ctx.clip(new Path2D(outline));
    for(let k=0;k<30;k++){const x=-110+k*8;shape(ctx,`M${x} -30 L${x+15} 49`,null,'#735e4055',1.7);}
    for(let k=0;k<9;k++){const y=-14+k*6;shape(ctx,`M-110 ${y} Q0 ${y+8} 110 ${y}`,null,'#e7ce9a77',1.2);}
    ctx.restore();
    shape(ctx,'M-100 -14 Q0 7 100 -14',null,'#ddc193',6);
    // Rims remain readable through both grasping hands.
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      shape(ctx,'M174 -28 L117 -8 Q108 -15 98 -8 L83 -2 Q75 8 83 12 L98 9 Q90 17 98 24 Q112 28 132 14 L177 3 Z','#d8b28c','#a58464',1.4);
      shape(ctx,'M88 7 q12 4 18 -3 M98 16 q10 4 14 -3',null,'#a78364',1.2);
      ctx.restore();
    }
    ctx.restore();
    const pieces=[[-31,-15,15],[-10,-18,12],[13,-12,15],[34,-16,13],[-42,-8,10]];
    for(const [i,v] of pieces.entries()){
      const [px,py,size]=v,angle=-.07+.64*tip;
      // While the tray turns, the shards first slide to its lower lip.
      const slide=ramp(t,1.0,1.67),sx=px+slide*(80-px);
      const startX=252+sx*Math.cos(angle)-py*Math.sin(angle),
        startY=149+sx*Math.sin(angle)+py*Math.cos(angle)+5;
      const f=ramp(t,1.66+i*.055,2.65+i*.055),targetX=394+i*20,targetY=249+(i%3)*8;
      const x=startX+(targetX-startX)*f,y=startY+(targetY-startY)*f-Math.sin(Math.PI*f)*18;
      ctx.save();ctx.translate(x,y);ctx.rotate(-.11+i*.38+1.1*f);
      const shard=ctx.createLinearGradient(-size,-size,size,size);shard.addColorStop(0,'#d5a77b');shard.addColorStop(1,'#9b714d');
      shape(ctx,`M${-size} -8 Q0 ${-size-2} ${size} -4 L${size*.3} ${size} L-5 ${size*.7} Z`,shard,'#e3bb8d',1.2);
      shape(ctx,`M${-size*.8} -5 Q1 ${-size*.8} ${size*.75} -2`,null,'#684d37',2);
      ctx.restore();
    }
    if(scenery)shape(ctx,'M289 260 Q365 239 458 259',null,'#a4946955',1.3);
  }
  function cutFodder(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#435038');horizon(ctx);ellipse(ctx,300,254,145,13,'#1d2a1b66');}
    const hold=ramp(t,.15,1.0),cut=ramp(t,1.1,1.82),lift=ramp(t,1.84,2.95);
    // Stubble stays on the ground after the blade reaches the same
    // cut-line. The gathered upper portions rise together in the hand.
    const cx=300,gy=242,dy=-49*lift;
    for(let k=0;k<11;k++){
      const bx=246+k*11,baseX=bx+(cx-bx)*hold*.55,topX=baseX+(k-5)*6*(1-hold)+Math.sin(t*2+k)*5,topY=76+(k%4)*14;
      if(scenery || cut<.95){
        shape(ctx,`M${bx} ${gy} Q${bx-3} ${gy-22} ${baseX} ${gy-30}`,null,'#9aad71',3.3);
        plantLeaf(ctx,bx,gy-10,k%2?11:-14,-23,3.5,'#a4b378');
      }
      shape(ctx,`M${baseX} ${gy-30+dy} Q${baseX-6} ${174+dy} ${topX} ${topY+dy}`,null,['#a9b873','#819963','#ccd099'][k%3],3.2);
      for(let j=0;j<3;j++){
        const fy=topY+32+j*24+dy,fx=topX+(baseX-topX)*((j+1)/4),side=(j+k)%2?-1:1;
        plantLeaf(ctx,fx,fy,side*(23+j*4),-35,4.8,['#78945f','#a4b977','#c3c88a'][j]);
      }
    }
    // Left hand gathers and holds the blade-side stems at their midpoint.
    const gx=294-75*(1-hold),hy=176+dy;
    ctx.save();ctx.translate(gx,hy);
    const skin=ctx.createLinearGradient(0,-21,0,23);skin.addColorStop(0,'#e1be94');skin.addColorStop(1,'#b28c69');
    shape(ctx,'M-215 -45 L-101 -23 Q-70 -16 -40 -18 L-17 -28 Q-3 -32 9 -22 Q14 -13 4 -9 L-7 -7 Q14 -3 13 7 Q10 16 -4 16 L-25 13 Q-62 24 -95 6 L-215 -14 Z',skin,'#a58061',1.45);
    for(let i=0;i<3;i++)shape(ctx,`M${-9+i*6} ${-3+i*6} q-8 3 -17 0`,null,'#9d785b',1.2);
    ctx.restore();
    // Right hand holds a harvesting sickle; its curved edge sweeps
    // across the stems at the visible break, then withdraws.
    const bladeX=380-88*cut+105*lift,bladeY=212+4*lift;
    ctx.save();ctx.translate(bladeX,bladeY);ctx.rotate(-.15+.15*cut);
    shape(ctx,'M2 -3 L102 -14 L104 1 L5 9 Z','#ab8554','#d6b788',1.4);
    const metal=ctx.createLinearGradient(-48,-27,12,15);metal.addColorStop(0,'#d6d2b4');metal.addColorStop(1,'#7f8274');
    shape(ctx,'M10 1 Q-24 -43 -67 -25 Q-45 -29 -35 -8 Q-17 17 6 11 Z',metal,'#e4d5b2',1.2);
    shape(ctx,'M-67 -25 Q-44 -28 -35 -8 Q-17 17 6 11',null,'#f1e1bd',1.8);
    const palm=ctx.createLinearGradient(75,-29,75,24);palm.addColorStop(0,'#e3c198');palm.addColorStop(1,'#b18a69');
    shape(ctx,'M215 -36 L125 -24 Q109 -24 94 -18 L79 -22 Q67 -22 65 -13 Q70 -5 80 -6 L78 2 Q71 7 76 15 Q87 23 106 12 L133 2 L215 -8 Z',palm,'#a98568',1.3);
    shape(ctx,'M78 0 q7 4 17 0 M78 7 q7 4 17 -1',null,'#a78364',1.1);
    ctx.restore();
    if(scenery && cut>.72 && lift<.7){
      for(let k=0;k<8;k++){let x=270+k*8,y=208-11*Math.sin(k*2.4)-lift*15;shape(ctx,`M${x} ${y} l${k%2?3:-5} -5`,null,'#c4c891',1.4);}
    }
  }
  function wildPear(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#40523e');horizon(ctx);ellipse(ctx,300,260,126,8,'#18271c77');}
    const sway=Math.sin(t*1.8)*6;
    const trunk=ctx.createLinearGradient(282,0,322,0);trunk.addColorStop(0,'#6c503b');trunk.addColorStop(.44,'#b59369');trunk.addColorStop(1,'#816347');
    shape(ctx,`M289 251 Q294 194 289 145 Q297 111 ${302+sway} 66 L${307+sway} 69 Q306 126 309 174 L318 249 L348 258 L310 254 L289 264 L253 260 Z`,trunk,'#cfb085',1.4);
    // Wild pear bearing small five-petal white blossoms. Fruit is
    // deliberately not shown simultaneously in bloom.
    for(const [i,side,y,w] of [[0,-1,125,96],[1,1,137,104],[2,-1,89,59],[3,1,83,57],[4,-1,156,78],[5,1,168,74]]){
      const bx=300+sway*.32,ex=bx+side*w+sway,ey=y-37;
      shape(ctx,`M${bx} ${y+18} Q${bx+side*w*.35} ${y-5} ${ex} ${ey}`,null,'#a18760',6-i*.58);
      for(let k=1;k<=4;k++){
        const f=k/5,x=bx+(ex-bx)*f,yy=y+18+(ey-y-18)*f,tx=x+side*(21+k*3),ty=yy-22;
        shape(ctx,`M${x} ${yy} Q${x+side*15} ${yy-11} ${tx} ${ty}`,null,'#9e875e',2.3);
        for(let j=0;j<3;j++){
          const px=tx+side*(j*9-6)+Math.sin(k*2.3+j*1.7)*5,py=ty+j*7-Math.cos(i+j)*6;
          plantLeaf(ctx,px,py,side*(20+j*3),-14+j*8,9.5,'#93aa75');
          if(j%2===0)plantLeaf(ctx,px-4,py+4,-side*22,11,7.5,'#6d925f');
          for(let q=0;q<5;q++){
            const a=q*Math.PI*2/5;ellipse(ctx,px+Math.cos(a)*5.2,py+Math.sin(a)*5.2,4.4,4.2,['#ebe4cc','#e7d8bd','#f2e8d0'][q%3]);
          }
          ellipse(ctx,px,py,2.7,2.7,'#c8a363');
        }
      }
    }
    if(scenery){
      for(let q=0;q<6;q++){const d=(t*15+q*31)%115,x=234+q*31+Math.sin(d*.1)*7;ellipse(ctx,x,98+d,3.3,2,'#e8ddc466');}
      shape(ctx,'M150 254 Q300 246 450 254',null,'#a3956655',1.4);
    }
    shape(ctx,'M292 251 q-24 5 -39 13 M310 251 q26 5 37 10',null,'#bd9a6e',2);
  }
  function wolfberryShrub(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#40503a');horizon(ctx);ellipse(ctx,300,258,139,10,'#1a251b88');}
    // The diagnostic red elongated berries dangle on slender arching
    // twigs; the leaves are narrow, not round generic circles.
    const sway=Math.sin(t*1.9)*7;
    for(let k=0;k<6;k++){
      const side=k%2?-1:1,x=300+side*(36+k*13),y=71+k*18,
        ex=x+sway,base=300+(k-2.5)*8;
      shape(ctx,`M${base} 251 Q${base+side*22} 148 ${ex} ${y} Q${ex+side*21} ${y-5} ${ex+side*43} ${y+26}`,null,'#a58a61',4.3-k*.2);
      for(let j=0;j<6;j++){
        let f=(j+1)/7,bx=base+(ex-base)*f,by=251+(y-251)*f,tx=bx+side*(25+(j%3)*4),ty=by-5;
        shape(ctx,`M${bx} ${by} Q${tx-8*side} ${by-9} ${tx} ${ty}`,null,'#9e885e',1.9);
        plantLeaf(ctx,tx,ty,side*(26+j%3*4),-13+j%2*13,6.7,['#859f67','#b0bd82','#6f905d'][j%3]);
        plantLeaf(ctx,tx,ty,-side*18,14+j%2*5,6.5,'#8ba16b');
        plantLeaf(ctx,bx,by,-side*(22+j%3*4),-9,6,['#63865d','#a9ba78','#91a971'][j%3]);
        if(j%2===1)plantLeaf(ctx,tx-5*side,ty+3,side*18,15,5.8,'#91a86c');
        if(j>0&&j%2===0){
          const fx=tx+3*Math.sin(t*2+k+j),fy=ty+17;
          shape(ctx,`M${tx} ${ty} q${side*4} 4 ${fx-tx} 11`,null,'#aab47b',1.3);
          const berry=ctx.createRadialGradient(fx-3,fy-3,1,fx,fy,13);
          berry.addColorStop(0,'#e89a6e');berry.addColorStop(.62,'#bf6749');berry.addColorStop(1,'#8e4737');
          shape(ctx,`M${fx} ${fy-9} C${fx+8} ${fy-8} ${fx+8} ${fy+12} ${fx} ${fy+15} C${fx-8} ${fy+11} ${fx-8} ${fy-8} ${fx} ${fy-9}Z`,berry,'#e7a17b',.8);
          shape(ctx,`M${fx-4} ${fy-8} L${fx} ${fy-10} L${fx+4} ${fy-8}`,null,'#829660',1.8);
        }
      }
      plantLeaf(ctx,ex+side*40,y+26,side*17,-5,4.4,'#a5b576');
    }
    shape(ctx,'M284 248 Q263 256 244 258 M319 248 Q341 256 356 259',null,'#c4a278',2.5);
  }

  // Fine silk and silk are related historical forms: a single gathering
  // of strands versus the paired bundles seen in 絲.
  function objectSilkSkein(ctx,x,y,spread,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    const color=['#e8d4ab','#cfb68c','#efe2c5','#b49b71'];
    for(let i=0;i<17;i++){
      const k=(i-8)*1.5,w=(i-8)*spread/8,side=i<8?-1:1;
      shape(ctx,`M${w*.75} -108 Q${k*.5} -85 ${k*.18} -65
        C${side*29+k*.4} -51 ${side*34+k*.4} -18 ${k*.2} -5
        C${side*31+k*.25} 11 ${side*33+k*.35} 44 ${k*.25} 60
        Q${k} 78 ${w} 107`,null,color[i%4],1.7);
    }
    for(const yy of [-65,-5,60]){
      shape(ctx,`M-8 ${yy-4} Q0 ${yy+5} 8 ${yy-4} M-9 ${yy} Q0 ${yy+7} 9 ${yy}`,null,'#a68559',2.1);
    }
    ctx.restore();
  }
  function fineSilk(ctx,t,scenery=true){
    const q=ramp(t,.2,2.5),spread=39-17*q;
    if(scenery){
      backdrop(ctx,'#464435');horizon(ctx);
      shape(ctx,'M110 242 Q300 227 490 242 L490 266 H110 Z','#715439','#b09165',1.8);
      for(let i=0;i<5;i++)ellipse(ctx,155+i*13,239+i%2*7,9,5,'#d8bc89');
      for(let k=0;k<5;k++)shape(ctx,`M133 ${242+k*3} q18 -4 40 -1 M143 ${243+k*4} l22 2`,null,'#9b815e',.8);
    }
    objectSilkSkein(ctx,300,147,spread,.95);
    if(scenery){
      objectHand(ctx,300,48-5*q,-.45,.73);
      objectHand(ctx,300,245+8*q,2.88,.73);
    }
  }
  function silk(ctx,t,scenery=true){
    const q=ramp(t,.2,2.6),spread=30-12*q,space=84-30*q;
    if(scenery){
      backdrop(ctx,'#51483a');horizon(ctx);
      shape(ctx,'M105 241 Q300 233 495 241 V264 H105 Z','#705439','#baa175',1.8);
      shape(ctx,'M124 249 H474 M124 256 H474',null,'#ad8c60',1.2);
      const linen=objectFinish(ctx,117,0,196,0,[[0,'#b19a73'],[.55,'#d8c399'],[1,'#b39972']]);
      shape(ctx,'M112 226 Q151 216 187 228 V249 Q151 241 112 250 Z',linen,'#decaa2',1.2);
      for(let i=0;i<4;i++)shape(ctx,`M118 ${229+i*5} Q151 ${223+i*5} 182 ${230+i*5}`,null,'#a78d67',1);
    }
    objectSilkSkein(ctx,300-space,147,spread,.94);
    objectSilkSkein(ctx,300+space,147,spread,.94);
    if(scenery){
      objectHand(ctx,302-space,51,-.55,.7);
      objectHand(ctx,298+space,48,-2.78,.7);
    }
  }
  function strength(ctx,t,scenery=true){
    const press=ramp(t,.25,1.05),lever=ramp(t,1.08,2.55),recoil=ramp(t,2.6,3.25);
    // One proposed form of the old farming implement, shown during soil work.
    const tx=306-18*lever,ty=185+37*press,angle=-.24+.54*lever-.11*recoil;
    const gx=tx+130*Math.sin(angle),gy=ty-130*Math.cos(angle);
    const stepX=tx+21*Math.cos(angle)+38*Math.sin(angle),stepY=ty+21*Math.sin(angle)-38*Math.cos(angle);
    if(scenery){
      backdrop(ctx,'#46523c');horizon(ctx);
      shape(ctx,'M0 219 Q159 204 284 220 Q418 205 600 223 V300 H0 Z','#69503a','#a58a61',2);
      for(let i=0;i<8;i++)shape(ctx,`M${30+i*80} 247 q36 -14 77 -3 M${18+i*80} 279 q31 -16 75 -2`,null,'#9e8259',1.6);
      // A small field ridge yields and clods tumble as the soil is raised.
      const dirt=ramp(t,1.15,2.3);
      shape(ctx,`M${271-13*dirt} 220 Q285 ${195-17*dirt} 313 ${213-7*dirt}
       L341 234 Q302 244 276 236 Z`,'#967052','#c8a97a',1.6);
      for(let i=0;i<7;i++)ellipse(ctx,272+(i%4)*14-dirt*(i%3)*8,221+i%3*7-dirt*(9+i*5),3.2,2.1,'#c5a172');
      // The human weight visibly shifts through bent knee and foot.
      const hx=363-19*lever,hy=81+11*press;
      ellipse(ctx,hx,hy,20,26,'#d9b58c');
      ellipse(ctx,hx-8,hy-4,2.3,2.2,'#493b2d');
      shape(ctx,`M${hx-12} ${hy+1} l-4 5 l7 2 M${hx-11} ${hy+13} q5 2 8 0`,null,'#977554',1.25);
      shape(ctx,`M${hx-20} ${hy-4} Q${hx-21} ${hy-35} ${hx+3} ${hy-31} Q${hx+27} ${hy-29} ${hx+21} ${hy-4}
       L${hx+15} ${hy-17} L${hx-10} ${hy-14} Z`,'#564330','#997f5d',1.1);
      const kneeX=350+3*press,kneeY=183-8*press;
      shape(ctx,`M${hx-9} ${hy+23} Q${hx+14} ${hy+22} ${hx+25} 136
        L394 184 Q365 198 330 178 L${hx-14} 141 Z`,'#ab956a','#dac097',1.6);
      shape(ctx,`M350 177 Q371 170 379 185 L${kneeX} ${kneeY}
        L${stepX+8} ${stepY-10} L${stepX-8} ${stepY-10} L${stepX-10} ${stepY-2} L${stepX+12} ${stepY+1}
        L${kneeX+18} ${kneeY+10} Z`,'#9b815e','#cbb38a',1.5);
      shape(ctx,'M377 180 L395 187 L411 240 L430 243 Q437 251 418 252 L397 249 L372 211 Z','#9a805d','#c4ac82',1.5);
      // Arms bend toward the handle in a continuous push.
      shape(ctx,`M${hx-10} ${hy+32} Q${hx-28} ${hy+23} ${gx+12} ${gy+14}
       L${gx+4} ${gy+8} L${gx-7} ${gy+15} Q${gx+17} ${gy+32} ${hx-16} ${hy+49}
       Q${hx-4} ${hy+49} ${hx+4} ${hy+40} Z`,'#d4ad84','#b48d67',1.5);
    }
    ctx.save();ctx.translate(tx,ty);ctx.rotate(angle);
    shape(ctx,'M-7 -155 Q1 -161 8 -155 L7 2 L-6 3 Z',objectFinish(ctx,-8,0,8,0,[[0,'#906e48'],[.5,'#ceaa77'],[1,'#896742']]),'#e1bf8c',1.7);
    shape(ctx,'M-23 -38 Q0 -45 28 -41 L28 -32 L-23 -32 Z','#b88a55','#dcbc87',1.7);
    shape(ctx,'M-7 -11 Q0 -18 10 -12 L14 13 L-2 29 L-16 14 Z','#9e815c','#d4ae7a',1.5);
    shape(ctx,'M-7 3 L-3 21',null,'#e2c394',1.6);
    if(scenery){ellipse(ctx,3,-127,9,11,'#d3ac82');for(let i=0;i<3;i++)shape(ctx,`M-4 ${-134+i*5} q7 -2 12 2`,null,'#a77e5b',1);}
    ctx.restore();
    if(scenery)shape(ctx,`M${stepX-11} ${stepY-7} Q${stepX-9} ${stepY-13} ${stepX+2} ${stepY-11} L${stepX+13} ${stepY-8} L${stepX+12} ${stepY} H${stepX-11} Z`,'#b49c72','#d0b38b',1.3);
  }
  function divination(ctx,t,scenery=true){
    const q=ramp(t,.2,2.2),x=412-8*q,y=146;
    if(scenery){
      backdrop(ctx,'#464037');horizon(ctx);
      // One continuous display surface, two distinct object positions.
      shape(ctx,'M88 230 Q300 216 512 230 L505 267 H95 Z','#735439','#b39368',1.7);
      ellipse(ctx,177,246,90,10,'#352c215f');
      shape(ctx,'M350 192 Q412 186 463 192 L479 228 Q412 239 334 229 Z','#9b8564','#c8ae85',1.3);
      shape(ctx,'M355 191 Q412 184 460 191 L471 198 Q412 208 343 199 Z','#b9a07a','#d5b68c',1.2);
    }
    // The bronze vessel and the crack are historical component comparisons.
    // They remain physically separate at every time, including in the morph.
    ctx.save();ctx.translate(-93,8);
    const metal=objectFinish(ctx,187,0,349,0,[[0,'#85704b'],[.45,'#b59d68'],[1,'#766248']]);
    for(const xx of [204,312])shape(ctx,`M${xx} 183 L${xx-4} 233 L${xx+10} 233 L${xx+14} 184 Z`,metal,'#d0b47f',1.8);
    shape(ctx,'M184 148 Q184 196 269 204 Q353 196 352 148 Z',metal,'#e2c18b',2);
    ellipse(ctx,268,149,84,18,'#bfa673');ellipse(ctx,268,149,68,11,'#514731');
    for(const xx of [198,333])shape(ctx,`M${xx} 140 L${xx} 112 L${xx+11} 108 L${xx+11} 142 Z`,'#b69b66','#e3c48b',1.8);
    for(let j=0;j<7;j++){let xx=205+j*18;shape(ctx,`M${xx} 172 l6 7 l6 -7 l-6 -6 Z`,null,'#dbc088',1.2);}
    ctx.restore();
    ctx.save();ctx.translate(x,y);ctx.rotate(-.14+.08*q);
    shape(ctx,'M-25 -45 Q-11 -58 28 -41 Q49 -21 27 8 L13 19 L19 37 Q14 49 1 50 L-9 30 Q-31 32 -39 9 Q-43 -16 -25 -45 Z',objectFinish(ctx,-45,0,42,0,[[0,'#b8986d'],[.45,'#e0c69b'],[1,'#a88b65']]),'#e8d0a5',2);
    shape(ctx,'M7 -36 L-3 -9 L-1 26 M-3 -9 L-21 -23',null,'#664d38',2.5);
    shape(ctx,'M-19 22 Q-8 28 2 19 M-33 -9 Q-39 12 -29 22',null,'#94795a',1.1);
    if(scenery){
      // A pointing finger moves toward the existing crack, never carries
      // the bone into the vessel or suggests a historical ritual sequence.
      ctx.save();ctx.translate(41-33*q,-16+8*q);
      shape(ctx,'M114 -26 L70 -12 Q54 -13 40 -6 L3 -2 Q-5 0 -3 5 Q-1 9 8 8 L37 7 L31 16 Q30 22 37 24 L51 17 Q67 24 85 8 L114 2 Z','#d6b38d','#ae8867',1.4);
      shape(ctx,'M84 -14 L114 -26 L114 2 L85 8 Z','#8e7355','#c09c71',1.4);
      shape(ctx,'M39 7 Q45 4 50 6 M43 14 L52 10',null,'#a27a5c',1.1);
      ctx.restore();
    }
    ctx.restore();
  }

  function showTablet(ctx,t,scenery=true){
    const q=ramp(t,.2,2.75);
    if(scenery){
      backdrop(ctx,'#484237');horizon(ctx);
      shape(ctx,'M108 211 L493 211 L498 253 H101 Z','#72513a','#b08c61',1.8);
      shape(ctx,'M112 223 H487 M106 239 H494',null,'#aa8c65',1.3);
      shape(ctx,'M160 210 Q157 194 174 191 Q191 194 190 210 Z','#aa9164','#dbc08b',1.5);
      ellipse(ctx,175,191,18,5,'#c9ad78');ellipse(ctx,175,191,13,3,'#69563e');
      for(let i=0;i<3;i++)ellipse(ctx,155+i*17,211,6,3,'#cbad73');
      // In front of the memorial object, a hand places a simple vessel.
      ctx.save();ctx.translate(393-42*q,190+5*q);
      shape(ctx,'M-29 -12 Q-27 14 0 18 Q28 14 29 -12 Z','#a89165','#ddc18b',1.7);
      ellipse(ctx,0,-12,29,8,'#c6ad79');ellipse(ctx,0,-12,22,5,'#5b4e39');
      objectHand(ctx,28,-9,-.18,.75);ctx.restore();
    }
    // One of the scholarly explanations treats this form as a stand/tablet.
    const wood=objectFinish(ctx,259,0,340,0,[[0,'#755235'],[.42,'#c4a16d'],[1,'#8d6845']]);
    shape(ctx,'M248 193 Q300 181 352 193 L354 212 H247 Z',wood,'#d7b785',2);
    shape(ctx,'M287 73 L315 73 L315 191 L286 191 Z',wood,'#deb985',1.7);
    shape(ctx,'M258 61 Q300 47 341 61 L341 89 Q300 102 258 89 Z',wood,'#dfbd89',1.8);
    shape(ctx,'M265 63 Q300 53 334 63 M265 84 Q300 94 334 84 M293 99 V180 M307 99 V180',null,'#e3c191',1.3);
    if(scenery){
      ellipse(ctx,300,211,62,7,'#c5a67866');
      const glow=(.5+.5*Math.sin(t*1.6))*.15;
      ctx.save();ctx.globalAlpha=glow;ellipse(ctx,300,73,76,34,'#f0d197');ctx.restore();
    }
  }

  // The scene describes the recorded ancient construction; it is not a glyph tracing.
  function household(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#41483b');horizon(ctx);}
    // Cutaway roof and side posts, so the animal remains visibly beneath the roof.
    const timber=animalTone(ctx,'#d9bb8b','#8d6b48',70,260);
    shape(ctx,'M104 113 L293 34 L486 113 L472 126 L293 57 L117 126Z',timber,'#e3cba6',1.7);
    // Interior shading belongs to the scenery. The gather mask isolates the roof/posts and pig.
    if(scenery) {
      shape(ctx,'M123 114 L293 48 L465 114 L457 240 L132 240Z','#585943','#b69b73',2);
      shape(ctx,'M141 119 L293 63 L447 119 L447 230 L141 230Z','#353c30');
    }
    shape(ctx,'M130 110 L293 43 L458 110 M151 116 L293 59 L433 116',null,'#d7b88b',1.2);
    for(let i=0;i<8;i++){let x=143+i*40;shape(ctx,`M${x} ${104-Math.min(i,7-i)*15} l13 0`,null,'#d9b788',1.1);}
    // Pillars are separate from the animal, but remain part of the construction silhouette.
    for(const x of [137,438]){shape(ctx,`M${x} 118 h17 v121 h-17Z`,timber,'#c5a177',1.3);shape(ctx,`M${x+4} 123 v109`,null,'#e4be8b',1);}
    shape(ctx,'M128 237 L459 237 L477 248 L113 248Z','#8a7655','#c6a777',1.3);
    if(scenery){shape(ctx,'M158 222 H425 M158 224 H425',null,'#ad976657',1);}
    // Reuse the existing anatomical pig, including downward tail; scale and place its feet on the shelter floor.
    ctx.save();ctx.translate(137,91);ctx.scale(.65,.65);pig(ctx,Math.min(t,2.2),false);ctx.restore();
    // A low foreground rail suggests livestock housing rather than a pig floating under a symbol.
    for(let i=0;i<4;i++){const x=150+i*96;shape(ctx,`M${x} 216 h7 v24 h-7Z`,'#9f8259','#c6a475',1);}
    shape(ctx,'M150 225 H445',null,'#c8a675',4);
  }

  function animalGuide(ctx,x,y,t,swing=true) {
    const phase=t*7,g=swing?Math.sin(phase)*16:0,up=swing?Math.max(0,Math.cos(phase))*13:0;
    ctx.save();ctx.translate(x,y);
    // A fully clothed person walking behind the dog, with a generic carried tool.
    shape(ctx,`M-12 34 Q-12 55 ${-11-g} 77 L${-1-g} 77 L7 35Z`,'#9e8b69','#5c5744',1.3);
    shape(ctx,`M10 34 Q9 58 ${10+g} ${77-up} L${20+g} ${77-up} L24 31Z`,'#c0a783','#8f795d',1.3);
    shape(ctx,`M${-11-g} 74 h18 l4 6 h-25Z M${10+g} ${74-up} h18 l4 6 h-25Z`,'#584e3d');
    shape(ctx,'M-26 -31 Q-9 -41 9 -30 Q24 -22 23 14 L31 43 Q0 51 -28 37 Q-18 6 -26 -31Z','#d6c299','#8c7b5d',1.4);
    shape(ctx,'M-24 -27 L-3 -5 L15 -30 M-20 16 L24 16 M-16 19 L20 19',null,'#9d7e55',2);
    shape(ctx,'M-18 -30 Q-29 -49 -17 -64 Q-4 -75 12 -62 L17 -55 L24 -48 L18 -43 L11 -42 Q8 -31 -4 -30Z','#c6a789','#7b6450',1.2);
    shape(ctx,'M-22 -49 Q-33 -65 -15 -73 Q8 -83 20 -64 L13 -56 Q2 -62 -13 -54 L-12 -46Z','#4b5240');
    ellipse(ctx,12,-51,2,1.6,'#2a2b23');shape(ctx,'M15 -42 l-6 0',null,'#7d5946',1);
    shape(ctx,`M17 -24 Q30 -17 33 -2 L49 8 L45 16 Q25 11 20 0Z`,'#ccb38b','#8e7557',1.2);
    ellipse(ctx,49,11,7,4.5,'#c3a185');
    shape(ctx,'M-32 -54 L92 42',null,'#927655',6);shape(ctx,'M-30 -55 L94 40',null,'#d1ae79',1.2);
    ctx.restore();
  }

  function trackingDog(ctx, t, scenery = true) {
    const moving = 1 - ramp(t, 2.76, 3.32);
    const distance = ramp(t, -.5, 3.3);
    const phase = t * 10.5;
    const x = 132 + 278 * distance;
    const y = 170 + Math.cos(phase * 2) * 2.6 * moving;
    if (scenery) {
      backdrop(ctx);
      horizon(ctx, 420 * distance);
      ellipse(ctx, x + 15, 227, 87, 9, '#101a15a3');
      for (let i = 0; i < 14; i++) {
        const px = (i * 111 + 600 - 160 * distance) % 600;
        const soil = 226 + i % 6 * 4;
        shape(ctx, `M${px} ${soil} q-1 -4 -5 -8 M${px} ${soil} q1 -4 6 -5`, null, '#9f9c6a83', 1.05);
      }
    }
    ctx.save();
    ctx.translate(x, y);
    const tail = Math.sin(t * (moving > .2 ? 10 : 13)) * (4 + 5 * (1 - moving));
    shape(ctx, `M-70 -13 C-100 -13 -104 ${-27 + tail} -110 ${-46 + tail} C-120 ${-68 + tail} -142 ${-53 + tail} -132 ${-38 + tail} Q-127 ${-33 + tail} -124 ${-40 + tail} Q-136 ${-48 + tail} -125 ${-49 + tail} Q-119 ${-48 + tail} -116 ${-34 + tail} C-111 -11 -99 -1 -73 2 Z`, '#b68d65', '#e9c393', 1.3);
    const gait = Math.sin(phase) * moving;
    const backLift = Math.max(0, Math.cos(phase)) * 16 * moving;
    const frontLift = Math.max(0, -Math.cos(phase)) * 16 * moving;
    pawedLeg(ctx, [-60, 7], [-77 - gait * 9, 31], [-76 + gait * 24, 57 - frontLift], '#a48566', '#664f3d', 11);
    pawedLeg(ctx, [46, 8], [43 - gait * 9, 34], [57 - gait * 24, 57 - backLift], '#a48566', '#664f3d', 10);
    const fur = ctx.createLinearGradient(0, -25, 0, 27);
    fur.addColorStop(0, '#ecd0a8');
    fur.addColorStop(1, '#af855f');
    shape(ctx, 'M-78 -16 C-66 -28 -35 -27 -12 -21 Q15 -18 35 -30 Q53 -37 61 -29 Q65 -17 58 -3 Q51 23 34 25 C14 25 2 14 -15 15 Q-34 14 -47 25 C-69 30 -83 11 -78 -16 Z', fur, '#e9bd8e', 1.35);
    shape(ctx, 'M-70 -17 Q-53 -18 -40 -13 M-38 11 Q-18 4 -4 10 M-63 1 Q-56 4 -54 10 M29 -19 Q44 -23 49 -29', null, '#987254', 1.25);
    pawedLeg(ctx, [-62, 11], [-65 + gait * 11, 34], [-57 - gait * 28, 59 - backLift], '#d9b38a', '#a17857', 12);
    pawedLeg(ctx, [43, 10], [39 + gait * 10, 35], [46 + gait * 28, 59 - frontLift], '#e1bb92', '#a17857', 10.5);
    const look = .31 * (1 - ramp(t, 2.3, 2.85)) - .20 * ramp(t, 2.35, 3.1);
    ctx.translate(45, -22);
    ctx.rotate(look);
    shape(ctx, 'M-13 20 Q-6 -9 6 -17 L14 -35 Q22 -41 32 -37 L46 -36 Q58 -34 62 -24 L81 -18 Q88 -12 81 -5 Q77 -1 64 -3 L54 -3 Q50 3 39 3 L25 2 Q20 13 15 28 Z', fur, '#edc79b', 1.35);
    shape(ctx, 'M17 -31 L18 -58 Q34 -55 38 -37 L31 -30 Z', '#bd926b', '#e5be94', 1.15);
    shape(ctx, 'M34 -35 L42 -53 Q52 -49 48 -34 L45 -31 Z', '#c69c73', '#e5be94', 1.15);
    shape(ctx, 'M21 -52 Q29 -49 32 -37 L22 -39 Z', '#836245');
    shape(ctx, 'M43 -16 Q51 -19 54 -23 M65 -9 Q75 -6 81 -10', null, '#84644c', 1.15);
    ellipse(ctx, 51, -26, 2.45, 1.85, dark);
    ellipse(ctx, 82, -15, 3.75, 2.6, '#46372c');
    ctx.restore();
  }


  function beast(ctx,t,scenery=true) {
    const travel=ramp(t,0,2.7),tracking=1-ramp(t,2.15,2.8);
    if(scenery){
      backdrop(ctx,'#364b39');horizon(ctx,travel*145);
      for(let i=0;i<5;i++){const x=65+i*116;shape(ctx,`M${x} 241 V84 q-12 -20 -25 -26 m25 41 q18 -44 42 -48`,null,'#263a2e',5);}
      ellipse(ctx,119+travel*119,251,40,5,'#101a1577');
      // A distant ridge supports the animal's feet; the nearer guide and dog remain on the lower path.
      shape(ctx,'M337 169 Q420 151 493 152 Q552 150 600 153 V218 H337Z','#2c4032');
      shape(ctx,'M337 169 Q420 151 493 152 Q552 150 600 153',null,'#70806645',1.1);
      ctx.save();ctx.globalAlpha=.76;ctx.translate(325+65*travel,53);ctx.scale(.42,.42);deer(ctx,Math.min(t*1.15+.25,3.3),false);ctx.restore();
    }
    animalGuide(ctx,112+travel*134,171,Math.min(t,3.1),tracking>.15);
    // The actual dog enters in front of its guide. It stops and lowers its head once it reaches the woodland.
    ctx.save();ctx.translate(185,73);ctx.scale(.70,.70);trackingDog(ctx,t,false);ctx.restore();
    if(scenery){for(let i=0;i<5;i++){const x=265+i*46,y=233+(i%2)*4;ellipse(ctx,x,y,3,1.8,'#b7aa7348');}}
  }

  function workingHorse(ctx,x,y,t,walking=true,graze=0,bridled=false) {
    const phase=t*8,m=walking?1:0,g=Math.sin(phase)*m,backLift=Math.max(0,Math.cos(phase))*18*m,frontLift=Math.max(0,-Math.cos(phase))*18*m;
    ctx.save();ctx.translate(x,y);
    const coat=animalTone(ctx,'#d6b58a','#977454',-55,40),darkleg='#947354';
    const tail=Math.sin(t*4)*13;
    shape(ctx,`M-88 -20 Q-121 -17 -118 15 Q-123 35 ${-104+tail} 50 Q-117 25 ${-99+tail} -3 L-82 -6Z`,'#6e6046','#c8b18a',1.4);
    const leg=(hip,k,far,lift)=>{
      const color=far?darkleg:'#c9a57d',s=k*g;
      shape(ctx,`M${hip-11} 7 Q${hip-9} 27 ${hip+s*13} 38 L${hip+s*29-2} ${73-lift} L${hip+s*29+10} ${73-lift} Q${hip+16+s*13} 48 ${hip+11} 8Z`,color,'#856b50',1.2);
      shape(ctx,`M${hip+s*29-2} ${67-lift} l12 0 l4 8 l-17 0Z`,'#4c4739');
      shape(ctx,`M${hip+s*13+1} 38 L${hip+s*29+3} ${62-lift}`,null,'#e4c19a90',1);
    };
    leg(-63,-1,true,frontLift);leg(48,1,true,backLift);
    shape(ctx,'M-99 -17 Q-95 -44 -54 -42 Q-15 -43 12 -35 Q43 -51 67 -37 Q90 -15 67 12 Q52 36 19 28 Q-23 36 -58 30 Q-96 24 -99 -17Z',coat,'#e4c297',1.5);
    shape(ctx,'M-65 -33 Q-33 -28 -22 -21 M-62 18 Q-38 13 -24 23 M35 -32 Q49 -39 60 -32',null,'#a78964',1.25);
    leg(-55,1,false,backLift);leg(43,-1,false,frontLift);
    // Articulated neck turns down toward a trough when fed.
    ctx.translate(58,-26);ctx.rotate(.82*graze-.06*Math.sin(phase)*m);
    shape(ctx,'M-20 26 Q-13 3 0 -15 Q10 -45 24 -61 Q36 -70 50 -62 Q58 -58 61 -49 Q66 -36 75 -28 Q82 -18 72 -13 L57 -17 Q44 -10 36 -6 Q28 11 18 35Z',coat,'#e6c79f',1.4);
    shape(ctx,'M-5 -19 Q2 -44 18 -61 Q25 -68 36 -69 Q19 -44 15 -15 Q10 -4 10 6 L0 10 L-8 4Z','#6c5b43','#b19473',1);
    for(let i=0;i<5;i++)shape(ctx,`M${22-i*5} ${-58+i*12} q-6 13 -13 21`,null,'#b29b76',1.15);
    shape(ctx,'M25 -62 Q24 -73 29 -76 Q36 -73 39 -64 L35 -60 M47 -61 Q52 -72 57 -72 Q61 -65 55 -56 Z','#b89972','#e2c39b',1.3);
    shape(ctx,'M29 -70 l5 8 M55 -68 l-4 9',null,'#8b6d4e',1.2);
    ellipse(ctx,49,-47,3.7,2.8,'#332a23');ellipse(ctx,50,-48,1,1,'#f8e8cc');
    shape(ctx,'M60 -31 Q66 -32 75 -27 Q81 -20 72 -16 L60 -18 Q55 -22 60 -31Z','#ac9170','#d9ba93',.8);
    ellipse(ctx,72,-25,4.2,2.4,'#5b4837');
    shape(ctx,'M67 -17 Q73 -15 80 -19',null,'#80694f',1);
    if(bridled){shape(ctx,'M55 -54 L67 -18 M67 -23 L79 -27 M55 -53 L29 -60',null,'#694b33',2.7);ellipse(ctx,66,-21,3.4,3.4,'#d7b37b');}
    else {shape(ctx,'M8 -21 L28 4',null,'#bc9e72',5);shape(ctx,'M8 -21 L28 4',null,'#e0c28c',1);}
    ctx.restore();
  }

  function livestock(ctx,t,scenery=true) {
    const feed=ramp(t,.55,1.7);
    if(scenery){backdrop(ctx,'#3d493a');horizon(ctx);}
    // Fenced ground is the lower part of the ancient construction. Rope is visibly tied to a post.
    shape(ctx,'M109 100 H467 M109 143 H467',null,'#8e7655',7);
    for(let i=0;i<5;i++){const x=111+i*87;shape(ctx,`M${x} 89 h9 v113 h-9Z`,'#a48a63','#d1b18a',1);}
    if(scenery){ellipse(ctx,302,250,115,10,'#111a1577');}
    workingHorse(ctx,276,169,t,false,feed,false);
    // Neck collar anchor + slack rope to right-hand wooden post.
    shape(ctx,`M340 ${132+feed*20} Q400 ${181+feed*22} 444 156`,null,'#d2b582',2.8);
    shape(ctx,'M443 117 h10 v126 h-10Z','#a1865e','#e2c08d',1.4);
    shape(ctx,'M440 153 q12 -9 15 4 q-13 5 -13 -3',null,'#e0c394',2.3);
    // Feed trough under the lowered muzzle, food and rim read as real objects.
    shape(ctx,'M390 207 L437 207 L429 240 L397 240Z','#997b55','#c6a778',1.4);
    ellipse(ctx,413,207,23,8,'#bfa56c');
    for(let i=0;i<7;i++){const q=393+i*6;shape(ctx,`M${q} 205 l3 -9 l4 12`,null,'#a3b682',1.4);}
    shape(ctx,'M119 248 H473',null,'#aa956b',2);
  }

  function driveHorse(ctx,t,scenery=true) {
    const d=ramp(t,0,3.15),v=t*8,x=333+85*d,y=165+2*Math.cos(v*2);
    if(scenery){backdrop(ctx,'#414a38');horizon(ctx,d*270);ellipse(ctx,x-120,247,180,10,'#111a1577');}
    // A simple chariot, its spokes rotating as it travels, and hand-held reins.
    const cx=x-194,cy=204;
    shape(ctx,`M${cx-52} ${cy-37} H${cx+53} L${cx+43} ${cy} H${cx-40} Z`,'#a78760','#e2ba89',1.4);
    for(let i=0;i<6;i++){const q=cx-38+i*13;shape(ctx,`M${q} ${cy-33} V${cy-4}`,null,'#d0ae7f',1.2);}
    shape(ctx,`M${cx+48} ${cy-19} L${x-48} ${y+9}`,null,'#b5966e',5);
    ctx.save();ctx.translate(cx,cy+5);ctx.rotate(v*.43);
    ellipse(ctx,0,0,39,39,'#6b5a44');ellipse(ctx,0,0,33,33,'#26332a');
    for(let i=0;i<8;i++){const a=i*Math.PI/4;shape(ctx,`M0 0 L${32*Math.cos(a)} ${32*Math.sin(a)}`,null,'#d1aa75',2.4);}
    ellipse(ctx,0,0,6,6,'#dfa976');ctx.restore();
    ctx.save();ctx.translate(cx+10,cy-70);
    shape(ctx,'M-18 37 Q-19 16 -15 -23 L14 -25 Q25 -11 28 32Z','#b5b087','#777b5d',1.1);
    shape(ctx,'M-11 -22 L17 -4 L26 -16 M-12 8 L20 8',null,'#777d60',2);
    shape(ctx,'M-9 -29 Q-19 -46 -10 -61 Q4 -69 17 -57 L24 -45 L18 -39 L8 -39 L5 -28Z','#c2a085','#7e6952',1.2);
    shape(ctx,'M-14 -43 Q-23 -61 -7 -69 Q12 -74 19 -59 L11 -51 Q0 -58 -13 -47Z','#48523f');ellipse(ctx,16,-47,2,1.6,'#252a21');
    shape(ctx,'M14 -18 L35 -2 L66 -10 L69 -1 L34 8 Q24 9 14 0Z','#ceba8e','#887d5c',1.1);ellipse(ctx,69,-6,7,4.5,'#c8a688');
    ctx.restore();
    ctx.save();ctx.translate(x,y);ctx.scale(.88,.88);workingHorse(ctx,0,0,t,true,0,true);ctx.restore();
    // The taut connection ends near the horse's bridle; no loose magical floating lines.
    shape(ctx,`M${cx+78} ${cy-76} Q${x-22} ${y-41} ${x+111} ${y-41}`,null,'#c7ab7e',2.1);
    shape(ctx,`M${cx+79} ${cy-73} Q${x-15} ${y-35} ${x+111} ${y-39}`,null,'#9e825e',1.0);
  }

  function singleBird(ctx,t,scenery=true) {
    const descend=ramp(t,.05,1.55),hold=ramp(t,1.47,2.3),x=258-63*(1-descend),y=132-52*(1-descend),lift=Math.sin(t*8)*(1-descend);
    if(scenery){backdrop(ctx,'#424d3e');horizon(ctx);}
    // Open palm, fingers closing slightly around the bird's feet.
    shape(ctx,'M77 204 Q121 195 165 186 Q190 178 214 184 L277 202 Q298 213 291 229 Q286 241 256 242 L201 235 Q161 233 126 246 L75 248Z','#cba88a','#ead3af',1.5);
    shape(ctx,`M195 186 Q212 ${169-hold*9} 226 ${178-hold*10} Q232 ${186-hold*9} 220 197 L251 200 Q264 212 249 218 L217 216Z`,'#e1c2a1','#ac8e72',1.2);
    shape(ctx,'M165 211 Q190 201 218 214 M179 226 L219 229 M212 208 L252 216',null,'#9e7f65',1.4);
    shape(ctx,'M66 202 L105 197 L114 247 L68 255Z','#938d68','#c7b48d',1.3);
    // Bird flight pose changes into a folded-wing perch, with the feet reaching the palm.
    ctx.save();ctx.translate(x,y);
    const coat=animalTone(ctx,'#dbbb8e','#9e825e',-40,45);
    shape(ctx,'M-30 15 Q-52 23 -66 40 L-54 43 L-34 31 L-49 49 L-33 43 L-17 34Z','#8e7859','#c8b08a',1);
    shape(ctx,'M-53 -13 Q-35 -39 4 -31 Q32 -30 50 -8 Q62 15 36 32 Q-5 49 -35 29 Q-55 21 -53 -13Z',coat,'#f0cea0',1.5);
    if(descend<.98){
      const angle=-1.8+lift*.75;ctx.save();ctx.translate(-7,-10);ctx.rotate(angle);
      for(let i=0;i<6;i++)furFeather(ctx,0,0,-1.1+i*.19,67-Math.abs(i-2)*5,9,'#bca172','#e7cba1','#d1b388');
      shape(ctx,'M-15 0 Q-22 -29 -2 -45 Q14 -37 22 -6Z','#b29368','#e1c398',1);ctx.restore();
    } else {
      shape(ctx,'M-28 -23 Q3 -30 28 -10 Q17 18 -27 21 Q-44 -2 -28 -23Z','#9a7d58','#d9b992',1.15);
      for(let i=0;i<5;i++)furFeather(ctx,9,-12,2.43+i*.11,30+i*3,5,'#b3976f','#e4c49c','#c4a47a');
    }
    shape(ctx,'M29 -9 Q18 -28 36 -43 Q55 -49 73 -30 Q84 -11 72 4 Q52 18 29 -9Z','#c9ab82','#ead0ab',1.3);
    shape(ctx,'M62 -24 L84 -15 L72 -9Z','#c6a16c','#9f825f',.8);ellipse(ctx,66,-29,3.7,3.7,'#292821');ellipse(ctx,66,-30,1.1,1.1,'#fff0ca');
    for(const [qx,k] of [[-7,0],[11,1]]){let down=16+descend*31;shape(ctx,`M${qx} 27 l${-2+k*3} ${down} l-8 3 m8 -3 l12 2`,null,'#b69869',3);}
    ctx.restore();
    if(hold>.05){
      // The fingertips gently curl up beside the landed bird's feet, not across the animal.
      shape(ctx,`M241 220 Q262 227 277 216 Q${283+hold*3} ${208-hold*7} ${285+hold*3} ${205-hold*8} Q292 ${202-hold*7} 293 ${214-hold*3} Q292 234 278 239 Q255 243 241 233Z`,'#dabc9b','#9f8165',1.05);
      shape(ctx,`M267 232 Q280 229 284 ${213-hold*5}`,null,'#aa8a6f',1);
    }
  }

  function jujubeTree(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#4d5038');horizon(ctx);ellipse(ctx,300,260,147,9,'#1c291a88');}
    const sway=Math.sin(t*2.2)*11,stem=ctx.createLinearGradient(281,0,319,0);
    stem.addColorStop(0,'#72543b');stem.addColorStop(.44,'#b09466');stem.addColorStop(1,'#765c42');
    shape(ctx,`M292 250 Q297 202 291 167 Q301 121 ${300+sway} 48 L${306+sway} 50 Q310 123 307 173 Q314 208 314 250 L344 261 L311 254 L292 264 L260 260 Z`,stem,'#d1ad7c',1.4);
    // Characteristic zig-zag branchlets with paired spines. There are
    // two prominent vertical levels of branches to make the ancient
    // doubled branch/thorn construction easier to recognize.
    for(const [tier,rootY,reach] of [[0,102,82],[1,176,113]]){
      for(const side of [-1,1]){
        const rootX=300+sway*.35,ex=rootX+side*(reach+(side>0?13:-7))+sway,ey=rootY-28+(side>0?-7:12);
        shape(ctx,`M${rootX} ${rootY+25} L${rootX+side*25} ${rootY+1} L${rootX+side*53} ${rootY-6} L${ex} ${ey}`,null,'#a88d60',6-tier*.25);
        for(let n=1;n<=5;n++){
          const f=n/6,x=rootX+(ex-rootX)*f,y=rootY+25+(ey-rootY-25)*f;
          const dx=side*(16+n*2+(n%3)*5),dy=-20+(n%2)*12+Math.sin(t*2.5+n)*3;
          shape(ctx,`M${x} ${y} q${side*6} -13 ${dx} ${dy}`,null,'#9a8056',2.65);
          for(let j=0;j<2;j++){
            const lx=x+dx*.7+side*j*10,ly=y+dy*.65+j*5;
            plantLeaf(ctx,lx,ly,side*(27+j*5),-14+j*19+Math.sin(t*3+n+j)*5,10.3,['#78935f','#a4b47a','#94ab70'][(n+j)%3]);
            plantLeaf(ctx,lx-7*side,ly+3,-side*(18+j*2),10+j*3,8.1,'#7f9c65');
            shape(ctx,`M${lx} ${ly} l${side*9} -12 l${-side*3} 13 Z`,'#bdad76');
            shape(ctx,`M${lx} ${ly+3} l${-side*7} 9 l${side*3} -11 Z`,'#a58d5b');
          }
          // Jujube has small leathery green-to-red brown oblong fruits.
          // Each fruit has a visible pedicel and broad, glossy highlight.
          if(n%2===0){
            const fx=x+side*(18+n)+Math.sin(t*2.4+n)*7,fy=y+15+n%3*8+Math.cos(t*2.4+n)*2;
            shape(ctx,`M${x+dx*.9} ${y+dy*.7} Q${fx} ${fy-22} ${fx} ${fy-10}`,null,'#a18b5e',1.9);
            const fruit=ctx.createRadialGradient(fx-4,fy-7,1,fx,fy,16);fruit.addColorStop(0,'#e1a07b');fruit.addColorStop(.6,'#ad6746');fruit.addColorStop(1,'#754935');
            shape(ctx,`M${fx} ${fy-11} C${fx+13} ${fy-12} ${fx+14} ${fy+13} ${fx} ${fy+15} C${fx-13} ${fy+13} ${fx-13} ${fy-12} ${fx} ${fy-11}Z`,fruit,'#bc8b69',1);
            shape(ctx,`M${fx-5} ${fy-4} q-2 -4 3 -6`,null,'#f0c7a0',1.4);
          }
        }
      }
    }
    shape(ctx,'M294 250 Q268 256 249 269 M309 249 Q333 257 351 264',null,'#b48f60',3);
  }
  function palmateLeaf(ctx,x,y,ang,scale,color){
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(scale,scale);
    shape(ctx,'M0 28 Q-15 20 -26 9 L-47 16 Q-38 -2 -44 -17 L-25 -9 L-21 -33 Q-4 -22 0 -46 Q13 -33 15 -14 L30 -29 L31 -8 L49 -13 Q45 4 26 12 Q13 25 0 28Z',color,'#6e8b59',.9);
    shape(ctx,'M0 42 L0 28 L0 -35 M0 21 L-29 -8 M0 18 L26 -20 M0 24 L35 -1 M0 25 L-18 6',null,'#c1cd8a',1.3);
    ctx.restore();
  }
  function parasolTree(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#3d513d');horizon(ctx);ellipse(ctx,300,261,143,9,'#18271c88');}
    const sway=Math.sin(t*2)*10;
    // Firmiana-type broad palmately lobed leaves; color and irregular
    // layering distinguish this deciduous tree from a conifer or grass.
    const trunk=ctx.createLinearGradient(275,0,325,0);trunk.addColorStop(0,'#756748');trunk.addColorStop(.42,'#b4a77a');trunk.addColorStop(1,'#7e744f');
    shape(ctx,`M284 250 Q293 188 289 133 Q298 94 ${300+sway} 39 L${308+sway} 44 Q313 117 312 180 L321 250 L349 261 L316 255 L292 264 L251 261 Z`,trunk,'#c7b88b',1.4);
    for(const [j,side,y,width] of [[0,-1,110,85],[1,1,119,91],[2,-1,152,118],[3,1,159,122],[4,-1,67,64],[5,1,66,60]]){
      const bx=300+sway*.3,ex=bx+side*(width+(side>0?9:-5))+sway,ey=y-36+(side>0?-3:7);
      shape(ctx,`M${bx} ${y+17} Q${bx+side*width*.6} ${y-4} ${ex} ${ey}`,null,'#9b9268',7-j*.6);
      for(let n=1;n<=4;n++){
        const f=n/5,x=bx+(ex-bx)*f,yy=y+17+(ey-y-17)*f,
          tx=x+side*(18+n*4),ty=yy-17+(n%2)*16;
        shape(ctx,`M${x} ${yy} Q${x+side*11} ${yy-13} ${tx} ${ty}`,null,'#a5a575',2.2);
        palmateLeaf(ctx,tx,ty,-side*.3+.25*Math.sin(t*2.5+j+n),.46+n*.085,['#65865f','#8fa66d','#a2b77c','#779865'][(j+n)%4]);
        if((n+j)%3===0)palmateLeaf(ctx,tx+side*12,ty+13,side*.48+.17*Math.sin(t*3+n),.43,'#96ae72');
      }
    }
    // One visible leaf nearer the viewer preserves the distinctive
    // shape even when the crown is displayed at phone size.
    palmateLeaf(ctx,367+sway*.3,127,.34+Math.sin(t*1.3)*.12,.95,'#a2b77d');
    palmateLeaf(ctx,236+sway*.3,119,-.22+Math.sin(t*1.3)*.12,.82,'#829f6d');
    shape(ctx,'M289 251 Q267 259 247 268 M315 250 Q336 259 356 265',null,'#b5a37a',3);
  }

  // Artifact-display scenes present historical outlines only, with a change
  // of viewing orientation toward the upright ancient character.
  function ancientArrow(ctx,t,scenery=true){
    const q=ramp(t,.25,2.9),rot=-.92+.92*q;
    if(scenery){
      backdrop(ctx,'#424437');horizon(ctx);
      shape(ctx,'M135 76 Q300 55 465 76 L492 247 Q300 267 108 247 Z','#685846','#ad9773',1.8);
      shape(ctx,'M135 76 Q300 55 465 76 L477 237 Q300 255 123 237 Z','#85765a','#c6ae83',1.8);
      for(let i=0;i<7;i++)shape(ctx,`M${139+i*48} 83 L${125+i*52} 239`,null,'#af99766b',1);
      ellipse(ctx,300,164,100,91,'#d8c69b18');
    }
    ctx.save();ctx.translate(300,154);ctx.rotate(rot);
    shape(ctx,'M-4 -71 L5 -71 L4 78 L-4 78 Z','#b79667','#e0c394',1.5);
    shape(ctx,'M0 -108 Q-4 -98 -17 -75 L-5 -64 L5 -65 L17 -75 Z',
      objectFinish(ctx,-16,0,17,0,[[0,'#938467'],[.45,'#d3c49b'],[1,'#8b7e60']]),'#ecd8aa',1.7);
    for(const side of [-1,1]){
      shape(ctx,`M${side*4} 41 Q${side*20} 47 ${side*24} 70 L${side*5} 91 Z`,'#ead8b4','#ab9574',1.4);
      for(let i=0;i<4;i++)shape(ctx,`M${side*6} ${50+i*9} l${side*(12-i*2)} 10`,null,'#c1aa87',1);
    }
    shape(ctx,'M0 -99 L0 -65',null,'#f0dcb2',1.5);
    ctx.restore();
  }
  function ancientGe(ctx,t,scenery=true){
    const q=ramp(t,.25,3.05);
    if(scenery){
      backdrop(ctx,'#41453a');horizon(ctx);
      shape(ctx,'M159 58 H443 L461 246 H139 Z','#645b49','#c1a57c',1.8);
      shape(ctx,'M169 68 H433 L449 236 H151 Z','#83775c','#ad9873',1.5);
      ellipse(ctx,300,146,116,99,'#b8ab7733');
    }
    ctx.save();ctx.translate(310,149);ctx.rotate(-.63*(1-q));
    shape(ctx,'M-7 -101 Q0 -110 8 -102 L8 106 L-7 106 Z',
      objectFinish(ctx,-7,0,8,0,[[0,'#765a3a'],[.4,'#bc9563'],[1,'#8b6b47']]),'#d9bc8a',1.5);
    shape(ctx,'M-11 -70 Q-44 -79 -105 -55 Q-72 -37 -11 -45 L16 -42 L16 -69 Z',
      objectFinish(ctx,-105,0,17,0,[[0,'#a9a386'],[.4,'#c3b88e'],[.8,'#8b886b'],[1,'#a59c77']]),'#e1c79b',1.8);
    shape(ctx,'M-97 -55 Q-55 -66 -16 -61 M-94 -54 Q-58 -47 -16 -47',null,'#e0cfab',1.45);
    shape(ctx,'M-4 -80 L-4 -30 M4 -80 L4 -31',null,'#c4ae83',1.2);
    ctx.restore();
  }
  function ancientSpoon(ctx,t,scenery=true){
    const q=ramp(t,.15,2.45),lift=58*q;
    if(scenery){
      backdrop(ctx,'#494a35');horizon(ctx);
      shape(ctx,'M114 244 Q300 226 486 244 L489 263 H111 Z','#6f5339','#ba9a68',1.7);
      shape(ctx,'M129 185 Q135 238 229 246 Q323 238 329 185 Z',objectFinish(ctx,130,0,328,0,[[0,'#8e764a'],[.48,'#b9a16a'],[1,'#7f6c48']]),'#d9c18b',2);
      ellipse(ctx,229,185,100,22,'#c6ad78');ellipse(ctx,229,185,86,16,'#7c6746');
      for(let i=0;i<18;i++){const x=165+i%9*16,y=181+(i/9|0)*8;ellipse(ctx,x,y,5,2.5,i%2?'#e2c58c':'#cba86f');}
    }
    ctx.save();ctx.translate(300+18*q,159-lift);ctx.rotate(-.12+.16*q);
    shape(ctx,'M-63 -4 Q-25 -19 117 -56 L127 -46 Q44 -27 -36 3 Z',
      objectFinish(ctx,-63,0,126,0,[[0,'#b08a54'],[.5,'#ddbe83'],[1,'#947448']]),'#e3c58b',2);
    shape(ctx,'M-87 -11 Q-125 -5 -111 18 Q-92 40 -50 17 L-35 4 Q-47 -8 -87 -11 Z',
      objectFinish(ctx,-117,0,-35,0,[[0,'#978155'],[.4,'#c2a56a'],[1,'#89764b']]),'#e2c389',1.6);
    shape(ctx,'M-86 -7 Q-114 -2 -106 12 Q-88 25 -57 12 L-45 4 Q-59 -7 -86 -7 Z','#806a43','#d8ba82',1.4);
    if(q>.13)for(let i=0;i<7;i++)ellipse(ctx,-93+i%4*12,2+(i/4|0)*7,4,2.6,i%2?'#e5cea0':'#c4a06c');
    if(scenery)objectHand(ctx,116,-47,-.45,.72);
    ctx.restore();
  }
  function woodworkingAxe(ctx,t,scenery=true){
    const strike=ramp(t,.65,1.5),split=ramp(t,1.46,2.52),lift=ramp(t,2.0,3.0);
    if(scenery){
      backdrop(ctx,'#4b4436');horizon(ctx);
      ellipse(ctx,303,264,151,12,'#171c1666');
      shape(ctx,'M193 238 Q301 218 409 238 V259 Q302 278 193 259 Z','#7d573c','#ba9866',1.7);
      ellipse(ctx,301,238,108,15,'#be9b6c');
      for(let i=1;i<4;i++)shape(ctx,`M${301-i*20} 238 q${i*20} ${-i*4} ${i*40} 0`,null,'#8d6947',1.2);
      // A block of timber separates only after the blade contacts it.
      for(const side of [-1,1]){
        ctx.save();ctx.translate(300+side*split*22,239);ctx.rotate(side*split*.12);
        shape(ctx,`M0 -84 Q${side*53} -94 ${side*51} -72 L${side*51} -10 Q${side*44} 0 0 0 Z`,objectFinish(ctx,-50,0,50,0,[[0,'#845c3d'],[.48,'#b48b5d'],[1,'#775136']]),'#c5a06f',1.5);
        for(let i=1;i<5;i++)shape(ctx,`M${side*i*10} -68 q-2 35 0 53`,null,'#d4ad79',1.4);
        shape(ctx,`M0 -84 Q${side*52} -98 ${side*51} -72 Q${side*40} -61 0 -61 Z`,'#d5af79','#e4c08a',1.3);
        for(let i=1;i<3;i++)shape(ctx,`M0 ${-76-i*3} Q${side*i*17} ${-81-i*2} ${side*i*17} -75 Q${side*i*17} -70 0 ${-75+i*2}`,null,'#9e794f',1.15);
        ctx.restore();
      }
    }
    // Broad-headed woodworking axe with a clearly readable chopping gesture.
    ctx.save();ctx.translate(411+22*strike,158+20*(1-strike)-25*lift);ctx.rotate(-.22-1.05*strike+.4*lift);ctx.translate(0,-72);
    shape(ctx,'M-9 99 Q-4 31 6 -62 Q7 -75 17 -85 L28 -79 Q13 -23 9 100 Z',
      objectFinish(ctx,-9,0,27,0,[[0,'#97714a'],[.43,'#d1ab74'],[1,'#8c633f']]),'#dbb783',1.5);
    shape(ctx,'M11 -89 Q-38 -101 -70 -84 L-78 -39 Q-40 -33 -3 -53 L28 -70 Z',
      objectFinish(ctx,-76,0,28,0,[[0,'#d3c8a7'],[.35,'#a3a18b'],[1,'#777b6d']]),'#ecd7ad',1.8);
    shape(ctx,'M-69 -81 L-75 -44 Q-38 -38 -12 -56 M-61 -80 Q-25 -92 8 -83',null,'#eee0bd',1.7);
    if(scenery)objectHand(ctx,3,72,.7,.77);
    ctx.restore();
  }

  function wideEye(ctx,x,y,scale,turn,opening){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.rotate(turn);
    const a=opening;
    shape(ctx,`M-58 0 Q-28 ${-25*a} 0 ${-25*a} Q31 ${-24*a} 58 0
      Q30 ${25*a} 0 ${26*a} Q-31 ${23*a} -58 0 Z`,'#f0dfbf','#3c342b',2);
    ellipse(ctx,0,0,21,23*a,'#7b624d');ellipse(ctx,0,1,10.5,15*a,'#322c25');ellipse(ctx,-7,-8*a,5,4,'#f2e5c7');
    shape(ctx,`M-58 0 Q-27 ${-26*a} 0 ${-25*a} Q31 ${-26*a} 58 0`,null,'#624936',2.7);
    ctx.restore();
  }
  function ministerEye(ctx,t,scenery=true){
    const open=.66+.55*ramp(t,.15,1.05),q=ramp(t,1.35,3.10),fade=1-ramp(t,1.35,2.48);
    if(scenery){
      backdrop(ctx,'#404636');
      ctx.save();ctx.globalAlpha=fade;
      const skin=objectFinish(ctx,180,0,420,0,[[0,'#b38e6a'],[.48,'#dec099'],[1,'#b38b66']]);
      shape(ctx,'M205 52 Q237 16 299 22 Q366 18 399 62 L408 127 Q423 159 400 173 Q381 216 343 246 L300 266 L258 246 Q218 221 200 173 Q176 158 192 128 Z',skin,'#d4ae86',2);
      shape(ctx,'M205 70 Q207 21 294 18 Q376 16 400 65 L394 91 Q353 64 299 68 Q247 64 204 94 Z','#51412f','#a48662',1.8);
      shape(ctx,'M216 119 Q239 108 260 119 M341 119 Q363 108 384 119',null,'#634a37',4);
      shape(ctx,'M299 144 L286 183 Q296 191 315 183 M280 217 Q300 212 320 217',null,'#957152',2.5);
      wideEye(ctx,245,148,.72,0,open);
      // The other eye remains a normal part of the face until the diagram is isolated.
      ctx.restore();
    }
    const x=355-55*q,y=148,scale=.72+1.10*q;
    // Isolate the eye, then rotate the diagram rather than depicting a rotated living eyeball.
    wideEye(ctx,x,y,scale,Math.PI*.5*q,open);
    if(scenery && q>.05){
      const a=1-ramp(t,2.8,3.35);ctx.save();ctx.globalAlpha=a*.5;
      ctx.beginPath();ctx.arc(300,148,105,0,Math.PI*2);ctx.strokeStyle='#c9b08b';ctx.lineWidth=1.2;ctx.stroke();ctx.restore();
    }
  }

  function ceremonyHand(ctx,x,y,mirror=false,tilt=0) {
    ctx.save();ctx.translate(x,y);if(mirror)ctx.scale(-1,1);ctx.rotate(tilt);
    shape(ctx,'M-124 -28 L-57 -23 L-45 -19 L-52 20 L-124 34Z','#a9a27a','#d3bd95',1.5);
    shape(ctx,'M-57 -23 L-39 -21 L-37 16 L-53 20Z','#d1b994','#957e61',1.1);
    shape(ctx,'M-39 -18 Q-20 -19 -9 -10 L5 -5 Q12 1 2 8 L-15 6 L13 15 Q24 21 16 27 Q9 31 -4 25 L-25 17 Q-38 15 -45 7Z','#d5b599','#ead0b2',1.4);
    shape(ctx,'M-21 -5 Q-12 2 -4 2 M-30 10 Q-16 16 -3 18 M-26 15 l22 9',null,'#9e7e66',1.1);ctx.restore();
  }

  function sacrifice(ctx,t,scenery=true) {
    const offer=ramp(t,.14,1.95),release=ramp(t,2.08,3.1),y=116+55*offer;
    if(scenery){backdrop(ctx,'#463f32');horizon(ctx);
      ellipse(ctx,300,258,174,9,'#151b1577');}
    // A tablet and altar form the ritual context; the hand is visibly bringing a food offering.
    const wood=animalTone(ctx,'#c7a476','#806344',50,260);
    shape(ctx,'M275 52 Q300 35 325 52 L329 135 H271Z',wood,'#e0bb89',1.65);
    shape(ctx,'M282 62 Q301 49 318 62 L320 127 H280Z','#a8875d','#d7b181',1);
    shape(ctx,'M261 133 H339 V144 H261Z','#7b6549','#c8a273',1.2);
    shape(ctx,'M266 143 H334 V152 H266Z','#a78961','#dfb98a',1.2);
    for(const h of [270,319])shape(ctx,`M${h} 151 h11 v40 h-11Z`,'#8e7350','#ccac79',1.2);
    if(scenery){
      shape(ctx,'M160 190 L440 190 L465 207 H135Z',wood,'#e0bf90',1.4);
      shape(ctx,'M145 207 H455 V220 H145Z','#907455','#d5b185',1.4);
      for(const x of [162,419]){shape(ctx,`M${x} 220 h19 l-11 40 h-13Z`,'#927452','#d8b287',1.3);}
    }
    // The vessel is plain and distinct; the food is a cooked cut, with no wound or gore.
    ellipse(ctx,300,y+16,65,15,'#b08c59');
    shape(ctx,`M237 ${y+17} Q242 ${y+38} 300 ${y+37} Q357 ${y+37} 363 ${y+17} Q302 ${y+24} 237 ${y+17}Z`,'#937344','#d5b582',1.5);
    ellipse(ctx,300,y+12,63,14,'#cfad76');
    shape(ctx,`M256 ${y+9} Q271 ${y-14} 300 ${y-8} Q329 ${y-13} 343 ${y+6} Q325 ${y+19} 286 ${y+18} Q269 ${y+16} 256 ${y+9}Z`,'#a77855','#f0c7a2',1.3);
    shape(ctx,`M270 ${y+1} Q287 ${y-5} 300 ${y+1} M302 ${y+8} Q320 ${y+3} 331 ${y+8}`,null,'#e1bd94',2.8);
    // The hands continue to steady the dish as the offering rests on the altar.
    const spread=release*12;
    ceremonyHand(ctx,232-spread,y+6,false,-.06);
    ceremonyHand(ctx,368+spread,y+6,true,-.06);
  }

  function hornModel(ctx,x,y,mirror=false) {
    ctx.save();ctx.translate(x,y);if(mirror)ctx.scale(-1,1);
    const tone=animalTone(ctx,'#e5d0a7','#a58b62',-75,20);
    shape(ctx,'M0 13 C-25 12 -54 -10 -62 -40 Q-71 -62 -56 -79 Q-57 -57 -38 -40 C-25 -28 -9 -20 5 -17 Q18 -2 0 13Z',tone,'#f3dfb5',1.5);
    shape(ctx,'M-1 -9 Q-36 -26 -51 -48 M-18 -12 L-26 1 M-37 -28 l-11 7',null,'#baa17a',1.1);ctx.restore();
  }

  function separate(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#3d4938');horizon(ctx);
      // Exhibition support indicates this is a component diagram, not an action on a living animal.
      shape(ctx,'M164 240 H436 L471 257 H129Z','#826f50','#c8ae7f',1.5);}
    const move=ramp(t,.28,2.45),distance=move*75;
    // A bovine-head relief is a non-graphic teaching model. The horn pieces detach at their visible joins.
    if(scenery)shape(ctx,'M286 208 H314 V246 H286Z','#907955','#c7aa7e',1.3);
    const tone=animalTone(ctx,'#cdb593','#9f805f',100,238);
    shape(ctx,'M254 124 Q300 108 346 124 L367 148 Q354 177 346 202 Q328 228 300 229 Q271 228 254 202 Q245 177 233 148Z',tone,'#e6c9a2',1.5);
    shape(ctx,'M245 141 Q215 120 195 140 Q212 160 246 158 M355 141 Q385 120 405 140 Q388 160 354 158','#b79a77','#e2c19b',1.15);
    shape(ctx,'M263 195 Q300 185 337 195 Q352 210 337 222 Q298 237 264 222 Q252 210 263 195Z','#bca487','#e8cfa8',1.1);
    ellipse(ctx,281,206,5,3.5,'#6e5746');ellipse(ctx,319,206,5,3.5,'#6e5746');
    ellipse(ctx,266,161,4.8,3.7,'#473b30');ellipse(ctx,334,161,4.8,3.7,'#473b30');
    shape(ctx,'M281 137 Q300 131 319 137 M300 143 V177',null,'#997b60',1.3);
    if(move>.03){
      shape(ctx,'M255 125 q-9 -17 -20 -10 M345 125 q9 -17 20 -10',null,'#e2c49b',2);
      if(scenery){ctx.save();ctx.setLineDash([4,6]);shape(ctx,`M235 118 H${235-distance} M365 118 H${365+distance}`,null,'#e9d0a17a',1.6);ctx.restore();}
    }
    hornModel(ctx,243-distance,118,false);
    hornModel(ctx,357+distance,118,true);
    // The hands grasp from the sides, then separate the two horn components.
    ctx.save();ctx.translate(243-distance-20,136);ctx.rotate(-.2);ctx.scale(.74,.74);ceremonyHand(ctx,0,0,false,0);ctx.restore();
    ctx.save();ctx.translate(357+distance+20,136);ctx.rotate(.2);ctx.scale(.74,.74);ceremonyHand(ctx,0,0,true,0);ctx.restore();
  }

  function beauty(ctx,t,scenery=true) {
    const settle=ramp(t,.1,1.65),ornamentY=-16*(1-settle),sway=Math.sin(t*2.8)*2.5;
    if(scenery){backdrop(ctx,'#484637');horizon(ctx);ellipse(ctx,300,260,65,6,'#17211a88');}
    // A fully clothed standing figure with a decorative feather headdress.
    ctx.save();ctx.translate(300,167);
    const cloth=animalTone(ctx,'#d8c49c','#a4906c',-44,95);
    shape(ctx,'M-22 36 L-24 84 L-35 94 L-11 94 L-3 36 M3 36 L11 94 H35 L24 84 L22 36Z','#aa926a','#d9be92',1.3);
    shape(ctx,'M-45 -40 Q-24 -56 -12 -49 L12 -49 Q24 -56 45 -40 L39 6 L35 49 Q0 59 -35 49 L-39 6Z',cloth,'#e7d5a9',1.5);
    shape(ctx,'M-38 -38 L-3 -11 L35 -38 M-35 7 H35 M-35 12 H35 M-22 17 L-27 44 M22 17 L27 44',null,'#99815d',1.65);
    // Raise both hands to settle the ornament, then spread the arms to show the full figure.
    const armDown=ramp(t,1.55,2.45),wristX=26+66*armDown,wristY=-91+ornamentY+(72-ornamentY)*armDown;
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      const elbowX=59+6*armDown,elbowY=-63+31*armDown;
      shape(ctx,`M36 -45 Q${elbowX-7} ${elbowY-12} ${wristX-5} ${wristY-5} L${wristX+7} ${wristY+7} Q${elbowX+12} ${elbowY+9} 35 -19Z`,cloth,'#d4c19b',1.2);
      ellipse(ctx,wristX,wristY,8,6,'#ceb092');ctx.restore();
    }
    shape(ctx,'M-20 -58 Q-26 -78 -12 -89 Q0 -98 12 -89 Q26 -78 20 -58 L10 -48 H-10Z','#c8a789','#e5c5a2',1.35);
    shape(ctx,'M-22 -72 Q-33 -99 -12 -104 Q7 -108 24 -92 L21 -74 Q9 -84 0 -83 Q-9 -85 -22 -72Z','#55543d','#847352',.8);
    ellipse(ctx,-8,-72,2.6,1.9,'#292a22');ellipse(ctx,8,-72,2.6,1.9,'#292a22');
    shape(ctx,'M0 -71 v10 l4 1 M-6 -56 Q0 -52 6 -56',null,'#8c6652',1.15);
    // Lowering the headband makes wearing the decoration discernible, rather than merely floating feathers.
    ctx.save();ctx.translate(sway,-91+ornamentY);
    for(let i=0;i<7;i++){
      const angle=-2.33+i*.245+.04*Math.sin(t*3+i);
      furFeather(ctx,0,0,angle,34+5*(3-Math.abs(i-3)),7,i%2?'#c19a5a':'#9caa79','#e3c78d','#ebd8a7');
    }
    shape(ctx,'M-27 -4 Q0 -11 27 -4 L24 9 Q0 3 -24 9Z','#b08a4c','#f0cf91',1.35);
    for(let i=0;i<5;i++)ellipse(ctx,-18+i*9,1,2.4,2.7,i%2?'#afc095':'#d7b36e');
    ctx.restore();ctx.restore();
  }

  function presenter(ctx,x,y,mirror=false,reach=0,shade='#c4ad80') {
    ctx.save();ctx.translate(x,y);if(mirror)ctx.scale(-1,1);
    const g=animalTone(ctx,shade,'#7c7457',-50,70);
    shape(ctx,'M-16 35 L-21 84 H-3 L3 35 M9 35 L17 84 H32 L27 31Z','#a89773','#cbae85',1.2);
    shape(ctx,'M-39 -37 Q-13 -55 8 -37 L28 -17 L23 31 L33 53 Q-6 61 -29 46 L-27 3Z',g,'#d0bc94',1.4);
    shape(ctx,'M-28 -36 L-4 -11 L10 -33 M-25 14 H25',null,'#897d60',1.5);
    shape(ctx,'M-12 -48 Q-28 -65 -13 -80 Q2 -91 17 -78 L27 -63 L20 -52 L11 -52 L7 -42Z','#c8ab8c','#e5c7a1',1.2);
    shape(ctx,'M-20 -62 Q-30 -83 -11 -91 Q8 -94 23 -79 L15 -67 Q1 -76 -15 -64Z','#50543d');ellipse(ctx,17,-67,2.4,1.8,'#272921');
    shape(ctx,`M15 -29 Q30 -18 ${39+reach} -9 L${63+reach} -4 L${63+reach} 8 L${34+reach} 7 Q20 3 8 -10Z`,g,'#cabb96',1.3);
    ellipse(ctx,65+reach,3,9,4.7,'#ceb192');
    ctx.restore();
  }

  function presentOffering(ctx,t,scenery=true) {
    const handover=ramp(t,.18,2.7),boxX=257+handover*58;
    const giver=150+handover*25,receiver=422-handover*30;
    if(scenery){backdrop(ctx,'#454638');horizon(ctx);ellipse(ctx,300,258,147,7,'#101b1577');}
    // Reach follows the gift edge. After the other hand takes the gift, the giver draws back.
    const leftReach=boxX-40-giver-65-34*ramp(handover,.70,.99);
    const idealRight=receiver-(boxX+38)-65, rightReach=12+(idealRight-12)*ramp(handover,.03,.23);
    presenter(ctx,giver,164,false,leftReach,'#d3c29c');
    presenter(ctx,receiver,164,true,rightReach,'#a7b294');
    const y=165-Math.sin(handover*Math.PI)*9;
    shape(ctx,`M${boxX-41} ${y-14} Q${boxX} ${y-20} ${boxX+41} ${y-14} L${boxX+38} ${y+16} Q${boxX} ${y+21} ${boxX-38} ${y+16}Z`,'#b07d68','#e9c1a0',1.5);
    shape(ctx,`M${boxX-36} ${y-8} Q${boxX} ${y-13} ${boxX+36} ${y-8} M${boxX-36} ${y-1} Q${boxX} ${y-6} ${boxX+36} ${y-1} M${boxX-36} ${y+6} Q${boxX} ${y+2} ${boxX+36} ${y+6}`,null,'#e1b49a',1.15);
    shape(ctx,`M${boxX-5} ${y-15} v33 M${boxX+4} ${y-15} v33`,null,'#e6cb92',2);
    // The trailing hand from the giver supports the folded gift initially; receiver supports it at the end.
    if(handover<.78)ellipse(ctx,boxX-40,y+12,9,4.7,'#ceb194');
    if(handover>.22)ellipse(ctx,boxX+38,y+12,9,4.7,'#ceb194');
  }

  function scene(paint) {
    return { draw: paint, drawSubject: (ctx, t) => paint(ctx, t, false) };
  }

  window.ANCIENT_MEANING_SCENES ??= {};
  Object.assign(window.ANCIENT_MEANING_SCENES, {
    minister: scene(ministerEye),
    arrow: scene(ancientArrow),
    "ancient-ge": scene(ancientGe),
    spoon: scene(ancientSpoon),
    axe: scene(woodworkingAxe),
    "fine-silk": scene(fineSilk),
    silk: scene(silk),
    strength: scene(strength),
    divination: scene(divination),
    show: scene(showTablet),
    "single-door": scene(singleDoor),
    dipper: scene(dipper),
    "wine-jar": scene(wineJar),
    "clay-jar": scene(clayJar),
    work: scene(workTool),
    "food-vessel": scene(foodVessel),
    "wine-vessel": scene(wineVessel),
    cloth: scene(clothHanging),
    jade: scene(jadeString),
    broom: scene(broomSweep),
    u7530: scene(field),
    u9580: scene(door),
    u518a: scene(bamboo),
    u5f13: scene(bow),
    bow: scene(bow),
    jin: scene(jin),
    u53c8: scene(hand),
    again: scene(hand),
    u72ac: scene(dog),
    u6b62: scene(foot),
    stop: scene(foot),
    u9e7f: scene(deer),
    u8c61: scene(elephant),
    u9f9c: scene(turtle),
    sparrow: scene(sparrow),
    chirping: scene((ctx,t,scenery)=>sparrow(ctx,t,scenery,true)),
    sacrifice: scene(sacrifice),
    separate: scene(separate),
    beauty: scene(beauty),
    "present-offering": scene(presentOffering),
    household: scene(household),
    beast: scene(beast),
    livestock: scene(livestock),
    "drive-horse": scene(driveHorse),
    "single-bird": scene(singleBird),
    rabbit: scene(rabbit),
    tiger: scene(tiger),
    pig: scene(pig),
    bug: scene(snake),
    dragon: scene(dragon),
    phoenix: scene(phoenix),
    chicken: scene(chicken),
    it: scene((ctx,t,scenery)=>snake(ctx,t,scenery,true)),
    dog: scene(dog),
    deer: scene(deer),
    elephant: scene(elephant),
    turtle: scene(turtle),
    field: scene(field),
    gate: scene(door),
    cart: scene(cart),
    forest: scene(woodland),
    bamboo: scene(bambooSprigs),
    wheat: scene(wheatStalks),
    coming: scene(comingPlant),
    picking: scene(pickingFruit),
    vermilion: scene(treeStump),
    bundle: scene(tiedSack),
    cypress: scene(evergreenCypress),
    millet: scene(milletPanicle),
    "not-yet": scene(layeredTree),
    chu: scene(clusteredShrubs),
    qin: scene(poundingGrain),
    "split-wood": scene(splittingWood),
    ruo: scene(arrangingHair),
    "fishing-net": scene(fishingNet),
    discard: scene(discardingOldObjects),
    fodder: scene(cutFodder),
    "pear-tree": scene(wildPear),
    wolfberry: scene(wolfberryShrub),
    jujube: scene(jujubeTree),
    "parasol-tree": scene(parasolTree),
    holding: scene(holdingGrain)
  });
})();
