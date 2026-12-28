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

  function youngPig(ctx,x,y,t,size=1,moving=1) {
    // Stocky body and short limbs mark a piglet, rather than an adult scaled without regard to proportions.
    const phase=t*11,gait=Math.sin(phase)*moving,step=Math.max(0,Math.cos(phase))*9*moving;
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);
    const coat=animalTone(ctx,'#dcbfa7','#b78f77',-34,34);
    const leg=(hip,side,near)=>{
      const kick=side*gait*12,up=near?step:Math.max(0,-Math.cos(phase))*9*moving;
      const fill=near?'#d0a88f':'#ad8876';
      shape(ctx,`M${hip-7} 10 Q${hip-11} 27 ${hip+kick-6} ${39-up} L${hip+kick+9} ${39-up} Q${hip+8} 20 ${hip+9} 10Z`,fill,'#8f6f60',1);
      shape(ctx,`M${hip+kick-6} ${35-up} h15 v5 h-15Z`,'#6e5146');
    };
    leg(-39,-1,false);leg(33,1,false);
    shape(ctx,'M-63 -9 Q-61 -34 -27 -37 Q17 -42 42 -21 Q62 -4 48 17 Q24 37 -21 33 Q-57 29 -63 -9Z',coat,'#e9cbb5',1.3);
    shape(ctx,'M-51 -23 Q-20 -34 6 -29 M-39 24 Q-13 30 9 23',null,'#e3c4a9',1.1);
    leg(-30,1,true);leg(28,-1,true);
    const sniff=.09*Math.sin(t*5);
    ctx.translate(36,-4);ctx.rotate(sniff);
    shape(ctx,'M-13 -28 Q6 -37 28 -16 Q39 -2 53 0 L66 5 Q72 14 62 21 L48 20 Q29 29 7 15 Q-13 11 -13 -28Z',coat,'#e8c5aa',1.3);
    shape(ctx,'M3 -23 Q0 -45 15 -41 Q32 -33 31 -19 Q17 -17 9 -11Z','#bf967f','#e4c1a8',1.2);
    shape(ctx,'M10 -36 Q21 -30 20 -21 L11 -19Z','#ab7d72');
    ellipse(ctx,64,12,11,8,'#d7a49c');ellipse(ctx,59,10,2.3,3,'#85594e');ellipse(ctx,68,11,2.3,2.9,'#84564e');
    ellipse(ctx,34,-9,3.4,3,'#30251e');ellipse(ctx,35,-10,1,1,'#f5e2c4');ctx.restore();
    // A short tail hangs down, consistent with 豕 in the older picture.
    ctx.save();ctx.translate(x-62*size,y-12*size);ctx.scale(size,size);
    const sway=Math.sin(t*6)*4;shape(ctx,`M0 0 Q-13 5 -14 15 Q${-15+sway} 21 ${-12+sway} 24`,null,'#d1aa90',4);ctx.restore();
  }

  function piglet(ctx,t,scenery=true) {
    const move=ramp(t,.05,2.6);
    if(scenery){
      backdrop(ctx,'#464c3c');horizon(ctx);
      ellipse(ctx,210,246,83,7,'#17211a88');
      // Adult sow is shown for scale, but only the young pig gathers into the glyph.
      ctx.save();ctx.translate(-9,22);ctx.scale(.9,.9);pig(ctx,Math.min(t*.48,1.4),false);ctx.restore();
      for(let i=0;i<7;i++){const x=74+i*71;shape(ctx,`M${x} 245 l3 -7 m-3 7 l-5 -4`,null,'#a4a27566',1.2);}
      ellipse(ctx,339+57*move,247,61,6,'#17211a99');
    }
    youngPig(ctx,334+60*move,198-Math.max(0,Math.sin(t*11))*6,t,.83,1-ramp(t,2.35,3.2));
  }

  function pursuingPerson(ctx,x,y,t) {
    const phase=t*8.8,g=Math.sin(phase),up=Math.max(0,Math.cos(phase))*18;
    ctx.save();ctx.translate(x,y);
    // Alternating bent elbows and articulated strides make the figure run, rather than a sliding icon.
    shape(ctx,`M-17 26 Q-25 48 ${-20-g*27} ${74-up} L${-8-g*27} ${74-up} Q-7 55 4 26Z`,'#9f8b69','#615942',1.2);
    shape(ctx,`M4 27 Q12 46 ${11+g*28} ${74-Math.max(0,-Math.cos(phase))*18} L${23+g*28} ${74-Math.max(0,-Math.cos(phase))*18} Q28 46 25 26Z`,'#c0a581','#8d7659',1.2);
    shape(ctx,`M${-20-g*27} ${70-up} l18 0 l3 6 h-24Z M${11+g*28} ${70-Math.max(0,-Math.cos(phase))*18} l19 0 l3 6 h-25Z`,'#524a3d');
    ctx.rotate(.15);
    const robe=animalTone(ctx,'#dcc9a0','#9f8a62',-45,38);
    shape(ctx,'M-30 -29 Q-10 -43 11 -31 Q26 -21 22 12 L32 40 Q0 49 -28 36 Q-21 8 -30 -29 Z',robe,'#e2cba5',1.4);
    shape(ctx,'M-25 -27 L-4 -5 L14 -30 M-20 18 H26 M-17 21 H23',null,'#9a7f56',1.45);
    shape(ctx,'M-18 -33 Q-29 -57 -12 -69 Q2 -79 14 -64 L23 -54 L29 -48 L22 -42 L10 -42 Q8 -33 -2 -31Z','#c7a98a','#e0bd98',1.3);
    shape(ctx,'M-23 -57 Q-30 -74 -14 -81 Q1 -88 22 -65 L17 -59 Q2 -69 -8 -61 L-15 -53Z','#4d5140');ellipse(ctx,18,-54,2,1.8,'#292920');
    const swing=g*24;shape(ctx,`M-20 -24 Q-33 -8 ${-27+swing} 5 L${-14+swing} 7 L${-4+swing} 0 Q-9 -10 -8 -25Z`,robe,'#d7b98c',1.2);
    shape(ctx,`M16 -26 Q30 -10 ${40-swing} -13 L${47-swing} -4 L${35-swing} 8 Q24 4 9 -10Z`,robe,'#d7b98c',1.2);
    ellipse(ctx,45-swing,-9,6.3,5,'#c5a183');ctx.restore();
  }

  function pursue(ctx,t,scenery=true) {
    const move=ramp(t,0,3.25),pulse=Math.sin(t*8.8);
    if(scenery){backdrop(ctx,'#3d4c39');horizon(ctx,move*210);
      for(let i=0;i<8;i++){const x=(i*97+600-move*180)%600;shape(ctx,`M${x} 246 l4 -12 m-4 12 l-7 -5`,null,'#99a47166',1.1);}
      ellipse(ctx,111+move*214,248,42,6,'#111a1688');ellipse(ctx,284+move*185,248,62,7,'#111a1688');}
    pursuingPerson(ctx,112+214*move,171-4*Math.abs(pulse),t);
    youngPig(ctx,287+185*move,211-Math.max(0,pulse)*9,t,.92,1);
  }

  function teeth(ctx,t,scenery=true) {
    // A close-up mouth opens enough to reveal two anatomically separated tooth rows.
    const open=ramp(t,.22,1.32)-.25*ramp(t,2.12,2.72)+.25*ramp(t,2.78,3.2),h=22+47*open;
    if(scenery){backdrop(ctx,'#3d473b');
      const skin=animalTone(ctx,'#d4b49a','#a98069',40,267);
      shape(ctx,'M184 46 Q228 28 272 40 Q300 54 328 40 Q374 28 416 46 L424 150 Q415 222 362 255 Q300 282 238 255 Q185 222 176 150Z',skin,'#dfc2a4',1.4);
      shape(ctx,'M282 44 Q274 78 267 92 Q300 114 333 92 Q326 78 318 44',null,'#9c7864',1.7);
      shape(ctx,'M273 98 Q284 91 290 99 M310 99 Q316 91 327 98',null,'#806455',1.7);}
    const y=162,top=y-31,bottom=y+h;
    // Closed outline, dark oral cavity and warm lip border.
    shape(ctx,`M190 ${y} Q230 ${y-31} 269 ${y-26} Q300 ${y-43} 331 ${y-26} Q370 ${y-31} 410 ${y} Q366 ${bottom+10} 300 ${bottom+16} Q234 ${bottom+10} 190 ${y}Z`,'#ba8a73','#e2b69b',1.8);
    const inner=`M205 ${y} Q244 ${y-22} 274 ${top+8} Q300 ${top+1} 326 ${top+8} Q356 ${y-22} 395 ${y} Q358 ${bottom-3} 300 ${bottom+4} Q242 ${bottom-3} 205 ${y}Z`;
    shape(ctx,inner,'#493834','#a77965',1.1);
    ctx.save();ctx.clip(new Path2D(inner));
    shape(ctx,`M205 ${y+2} Q245 ${bottom-17} 300 ${bottom-12} Q355 ${bottom-17} 395 ${y+2} Q358 ${bottom-3} 300 ${bottom+4} Q242 ${bottom-3} 205 ${y+2}Z`,'#9e655f');
    const enamel=animalTone(ctx,'#f7ead2','#cfbd9c',top,bottom+8);
    // Incisors broad and square, canines and premolars narrower at the sides.
    for(let i=0;i<8;i++){
      const x=211+i*22.2,w=21.4,distance=Math.abs(i-3.5),arc=distance*distance*1.2,base=top+10+arc*.65,lower=bottom-4-arc*2.85;
      const len=23-distance*2.8;
      shape(ctx,`M${x} ${base} Q${x+w*.5} ${base-3} ${x+w} ${base} L${x+w-1} ${base+len-4} Q${x+w*.5} ${base+len+2} ${x+1} ${base+len-4}Z`,enamel,'#ab987f',1);
      shape(ctx,`M${x+1} ${lower} L${x+1} ${lower-len*.64} Q${x+w*.5} ${lower-len*.77} ${x+w-1} ${lower-len*.64} L${x+w-1} ${lower} Q${x+w*.5} ${lower+3} ${x+1} ${lower}Z`,enamel,'#ab987f',1);
    }ctx.restore();
    shape(ctx,`M191 ${y} Q230 ${y-32} 269 ${y-26} Q300 ${y-43} 331 ${y-26} Q370 ${y-31} 410 ${y}`,null,'#d3a28a',3);
    shape(ctx,`M193 ${y+2} Q240 ${bottom+10} 300 ${bottom+16} Q360 ${bottom+10} 408 ${y+2}`,null,'#d6a58d',3);
  }

  function blood(ctx,t,scenery=true) {
    // Historical sacrificial liquid is indicated by a symbolic red drop and a bronze vessel;
    // no wound, injured animal, or graphic violence is depicted.
    if(scenery){backdrop(ctx,'#494136');horizon(ctx);ellipse(ctx,300,252,112,10,'#10191088');}
    const bronze=animalTone(ctx,'#bb9d69','#806743',156,247);
    ellipse(ctx,300,184,106,30,'#80694a');
    shape(ctx,'M194 184 Q205 228 300 234 Q395 228 406 184 Q300 207 194 184Z',bronze,'#dec398',1.5);
    shape(ctx,'M263 229 Q300 236 337 229 L351 247 Q301 256 249 247Z','#9b8056','#d7b98c',1.3);
    ellipse(ctx,300,183,107,30,'#c2a578');ellipse(ctx,300,184,95,22,'#6f4c41');
    ellipse(ctx,300,186,90,18,'#8d4e45');ellipse(ctx,300,181,86,15,'#ad6152');
    const progress=ramp(t,.1,1.36),y=53+117*progress;
    if(progress<1){
      const drop=animalTone(ctx,'#d0836c','#955042',y-25,y+15);
      shape(ctx,`M300 ${y-21} Q286 ${y-3} 287 ${y+5} Q289 ${y+16} 300 ${y+17} Q314 ${y+16} 313 ${y+4} Q311 ${y-5} 300 ${y-21} Z`,drop,'#e4a994',1.35);
      ellipse(ctx,294,y+1,2.5,4,'#f0bda7');
    }else{
      const ring=ramp(t,1.35,2.55);
      ctx.save();ctx.globalAlpha=1-ring;
      for(let i=0;i<3;i++){const f=ring*43+i*15;ctx.beginPath();ctx.ellipse(300,182,8+f,2.8+f*.21,0,0,Math.PI*2);ctx.lineWidth=1.4;ctx.strokeStyle='#d49883';ctx.stroke();}
      ctx.restore();
      // Keep a suspended, small red drop in the final construct as the ancient circle/dot above the vessel.
      const a=ramp(t,2.55,3.2);if(a>0){ctx.save();ctx.globalAlpha=a;
      shape(ctx,'M300 137 Q290 150 291 158 Q293 165 300 166 Q309 165 309 157 Q307 147 300 137Z','#b56755','#e0a28a',1.1);ctx.restore();}
    }
    for(let i=0;i<7;i++){const x=231+i*22;shape(ctx,`M${x} 211 l6 3 l-6 4 l-6 -4Z`,null,'#d1b483',1);}
  }

  function silkwormShu(ctx,t,scenery=true) {
    const move=ramp(t,.05,2.95),x0=167+123*move,base=172;
    if(scenery){backdrop(ctx,'#3c4b38');horizon(ctx);
      // A broad leaf with visible veins and a nibbled margin gives the larva a natural habitat.
      shape(ctx,'M85 221 Q170 127 313 143 Q415 121 526 186 Q477 207 473 221 Q456 219 452 233 Q348 258 220 237 Q133 245 85 221Z','#819070','#bac199',1.8);
      shape(ctx,'M90 224 Q269 188 474 201 M153 209 Q178 174 219 159 M243 195 Q292 215 321 235 M336 193 Q373 158 405 154 M403 198 Q449 218 461 226',null,'#b0b78c',1.4);
      shape(ctx,'M84 224 L43 237',null,'#a18c62',7);}
    const wave=t*5.7,segments=10,points=[];
    for(let i=0;i<segments;i++){
      const k=i/(segments-1),x=x0+i*17+Math.sin(wave-i*.7)*4;
      const arc=12*Math.sin(k*Math.PI)+8*Math.sin(wave-i*.7)*Math.sin(k*Math.PI);
      points.push([x,base-arc]);}
    for(let i=1;i<segments-1;i++){
      const [x,y]=points[i];if(i%2===0||i>segments-4){
        shape(ctx,`M${x-4} ${y+9} q-5 9 -3 15 l7 -1 q4 -8 1 -14Z`,'#b2a681','#7f7559',.8);}
    }
    for(let i=0;i<segments;i++){
      const [x,y]=points[i],r=11+2*Math.sin(i/(segments-1)*Math.PI);
      const tone=ctx.createLinearGradient(0,y-r,0,y+r);tone.addColorStop(0,'#e4d8b1');tone.addColorStop(1,'#a99d73');
      ellipse(ctx,x,y,r+3,r,tone);
      shape(ctx,`M${x+6} ${y-r+2} Q${x+11} ${y} ${x+7} ${y+r-2}`,null,'#93896a70',1);
      if(i>0&&i<segments-1)ellipse(ctx,x-2,y+2,2,1.6,'#a59470');}
    const [hx,hy]=points.at(-1);
    ellipse(ctx,hx+7,hy-1,11,12,'#ac9064');ellipse(ctx,hx+14,hy-5,2,2,'#51442f');
    shape(ctx,`M${hx+15} ${hy+3} l9 3 M${hx+14} ${hy+5} l8 6`,null,'#8a7657',1.4);
  }

  function burningWoods(ctx,t,scenery=true){
    const fire=ramp(t,.1,2.4);
    if(scenery){
      backdrop(ctx,'#483e32');horizon(ctx);ellipse(ctx,300,258,183,13,'#211f1999');
      // Pale billows are behind the subject; the actual flame remains
      // attached to the woodland and visible in the morph mask.
      for(let i=0;i<9;i++){
        const drift=(t*17+i*19)%155,x=285+Math.sin(i*2.3+drift*.022)*65,y=202-drift;
        ellipse(ctx,x,y,18+drift*.17,10+drift*.11,`rgba(130,118,99,${(.08+.14*fire)*(1-drift/165)})`);
      }
      shape(ctx,'M118 258 Q300 240 482 258',null,'#96714955',1.5);
    }
    for(const [j,base,height] of [[0,225,181],[1,365,169]]){
      const shift=Math.sin(t*1.65+j)*6,top=251-height;
      const wood=ctx.createLinearGradient(base-17,0,base+18,0);wood.addColorStop(0,'#66503b');wood.addColorStop(.5,'#b18a60');wood.addColorStop(1,'#6c513b');
      shape(ctx,`M${base-12} 247 Q${base-3} 188 ${base+shift-5} ${top+37} L${base+shift+1} ${top} L${base+shift+7} ${top+42} Q${base+12} 201 ${base+14} 247 L${base+43} 260 L${base+6} 255 L${base-14} 263 L${base-41} 259Z`,wood,'#c89e6c',1.6);
      // Branches and recognizable leaf masses darken from the bottom up.
      for(let n=0;n<8;n++){
        const side=n%2?1:-1,bx=base+shift*.6,by=top+19+n*13,ex=bx+side*(34+n*5),ey=by-28;
        shape(ctx,`M${bx} ${by+23} Q${bx+side*16} ${by-2} ${ex} ${ey}`,null,'#8c6d4d',6-n*.4);
        for(let k=0;k<9;k++){
          const f=(k+1)/10,x=bx+(ex-bx)*f,y=by+18+(ey-by-18)*f;
          const scorch=fire*(n/8+.2),warm=scorch>.68;
          if(scorch<.85 || k%3===0)plantLeaf(ctx,x,y,side*(23+k*.7),-16+(k%3)*7,7.9,warm?'#8d6b43':['#738458','#8ea16c','#a8ad77'][k%3]);
          if(scorch<.95 || k%4===0)plantLeaf(ctx,x,y,-side*18,12+(k%3)*4,6.7,warm?'#69513b':'#8da16a');
        }
      }
      // Charred bark stays low where the flames meet the trunk.
      shape(ctx,`M${base-9} 247 Q${base-3} ${210-26*fire} ${base-1} ${192-28*fire} Q${base+5} ${212-20*fire} ${base+8} 247Z`,'#4e4232');
    }
    const glow=ctx.createRadialGradient(300,232,8,300,215,146);
    glow.addColorStop(0,'#e59b5144');glow.addColorStop(1,'#e18d4300');
    if(scenery){ctx.fillStyle=glow;ctx.fillRect(140,73,320,218);}
    // Different flame lobes ignite in a staggered sequence and
    // fold back into one another around the roots.
    for(let n=0;n<10;n++){
      const spread=ramp(t,.10+Math.abs(n-4)*.21,1.5+Math.abs(n-4)*.22);
      if(spread<.025)continue;
      const x=174+n*29+(n%2)*8,h=(23+(n%4)*10+fire*(24+(n%3)*20)+9*Math.sin(t*7+n*1.8))*spread;
      const y=249-Math.abs(n-4)*2,w=(18+n%3*5)*spread,bend=Math.sin(t*5+n)*14;
      const flame=ctx.createLinearGradient(x,y-h,x,y);flame.addColorStop(0,'#edb16b');flame.addColorStop(.45,'#cb8047');flame.addColorStop(.75,'#ab5936');flame.addColorStop(1,'#703d30');
      shape(ctx,`M${x-w} ${y}
        C${x-w*1.25} ${y-h*.23} ${x-w*.7} ${y-h*.48} ${x-w*.9} ${y-h*.67}
        C${x-w*.24} ${y-h*.57} ${x+bend*.2} ${y-h*.82} ${x+bend} ${y-h}
        Q${x+bend+w*.62} ${y-h*.69} ${x+w*.37} ${y-h*.45}
        Q${x+w*.75} ${y-h*.55} ${x+w*.90} ${y-h*.71}
        Q${x+w*1.23} ${y-h*.28} ${x+w} ${y}
        Q${x} ${y+10} ${x-w} ${y}Z`,flame,'#d98e55',.7);
      shape(ctx,`M${x-w*.55} ${y} Q${x-w*.5} ${y-h*.25} ${x+bend*.36} ${y-h*.61} Q${x+w*.28} ${y-h*.39} ${x+w*.56} ${y}Z`,'#e7b775');
      if(n%2===0)shape(ctx,`M${x-w*.26} ${y} Q${x-w*.16} ${y-h*.16} ${x+bend*.26} ${y-h*.39} Q${x+w*.25} ${y-h*.15} ${x+w*.30} ${y}Z`,'#f1d399');
    }
    if(scenery){for(let i=0;i<17;i++){const d=(t*38+i*13)%151,x=183+i*13+Math.sin(i*2+d*.08)*10,y=234-d;ellipse(ctx,x,y,1.8,2.4,'#e9b473a3');}}
  }
  function caiCarvedVessel(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#3e4b3f');horizon(ctx);ellipse(ctx,300,258,123,11,'#17231b88');}
    // Rectangular bronze hu profile with a flaring mouth, shoulder
    // loops and a panel; this is a gesture of engraving, not a copy
    // of an inscribed vessel or a reconstruction of a specific text.
    const bronze=ctx.createLinearGradient(210,0,390,0);bronze.addColorStop(0,'#586d59');bronze.addColorStop(.38,'#98a17a');bronze.addColorStop(.72,'#74876c');bronze.addColorStop(1,'#4a6155');
    shape(ctx,'M260 55 L341 55 L334 104 Q347 119 365 136 L382 233 L365 248 L235 248 L220 233 L235 136 Q253 118 266 103 Z',bronze,'#c3be91',2);
    shape(ctx,'M252 49 L349 49 L345 61 L257 61 Z','#a8ad83','#d1c39d',1.6);
    shape(ctx,'M238 230 L363 230 L371 244 L230 244 Z','#657b61','#b8bc90',1.7);
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);ctx.translate(side===1?0:-600,0);
      shape(ctx,'M242 107 Q200 101 205 132 Q208 148 232 143',null,'#b4b694',9);
      shape(ctx,'M242 107 Q201 101 205 132 Q208 148 232 143',null,'#71866d',4.2);
      ctx.restore();
    }
    for(const yy of [78,130,202,218]){
      shape(ctx,`M${yy<100?267:237} ${yy} L${yy<100?333:363} ${yy}`,null,'#c0bc8c',1.5);
      for(let k=0;k<7;k++){const x=(yy<100?270:241)+k*(yy<100?9:18);shape(ctx,`M${x} ${yy+1} q5 6 10 0`,null,'#526b5d',1.3);}
    }
    const panel=ctx.createLinearGradient(0,144,0,198);panel.addColorStop(0,'#9fa17a');panel.addColorStop(1,'#78886a');
    shape(ctx,'M257 139 L342 139 L350 197 L251 197 Z',panel,'#aeb88b',1.2);
    // A short row of neutral scored marks appears along the line of
    // contact. They are illustrative strokes, not an ancient quote.
    const score=ramp(t,.6,2.65);
    for(let k=0;k<4;k++){
      const progress=Math.max(0,Math.min(1,score*4-k)),x=263+k*18,y=176;
      if(progress>0){
        shape(ctx,`M${x} 154 L${x+7} ${154+20*progress}`,null,'#40574b',2);
        shape(ctx,`M${x+.9} 154 L${x+7.9} ${154+20*progress}`,null,'#d6c99b',.8);
      }
    }
    const step=Math.min(3,Math.floor(score*4)),f=score===1?1:score*4-step;
    const tipX=263+step*18+7*f,tipY=154+20*f;
    // The point is kept in contact with the vessel as the fingers
    // guide it, legible as engraving rather than pointing vaguely.
    const lift=ramp(t,2.65,3.2),x=tipX+lift*32,y=tipY-lift*16;
    ctx.save();ctx.translate(x,y);ctx.rotate(-.56);
    shape(ctx,'M0 0 L27 -5 L31 3 L0 2Z','#d1c8a6','#647668',1.15);
    const handle=ctx.createLinearGradient(25,-8,25,7);handle.addColorStop(0,'#c9a475');handle.addColorStop(1,'#805f43');
    shape(ctx,'M27 -7 L106 -8 Q113 2 105 9 L27 7 Z',handle,'#d4b287',1.4);
    const skin=ctx.createLinearGradient(45,-30,65,28);skin.addColorStop(0,'#e3c39c');skin.addColorStop(1,'#ac886a');
    shape(ctx,'M230 -47 L121 -20 Q102 -20 79 -22 L59 -25 Q47 -21 47 -12 Q49 -3 66 -6 L75 -4 Q55 0 55 10 Q59 22 76 20 L98 14 Q117 18 145 2 L230 -13Z',skin,'#a58163',1.4);
    for(let k=0;k<3;k++)shape(ctx,`M${58+k*9} ${5+k*3} q10 3 18 -3`,null,'#aa8768',1.2);
    ctx.restore();
  }

  // Small narrative studies for cited inscriptions and transmitted examples.
  // Clothes, gestures and objects are illustrative, not reconstructions of named people.
  function pmPerson(ctx,x,y,dir,gesture=0,robeColor='#9b8d69',scale=1,contact=null,female=false){
    ctx.save();ctx.translate(x,y);ctx.scale(dir*scale,scale);
    const skin=objectFinish(ctx,-19,0,22,0,[[0,'#b38d68'],[.5,'#d6b48b'],[1,'#e2c29c']]);
    // Kneeling posture, tucked lower legs, and crossed collar.
    shape(ctx,'M-18 32 Q1 22 17 35 L41 89 Q61 100 49 115 L3 119 L-44 111 Q-65 96 -37 89 L-29 63 Z',robeColor,'#d1b88f',1.6);
    shape(ctx,'M-17 33 L-3 68 L18 34 M-3 68 L16 105 M-42 99 Q-14 87 4 112 M35 99 L48 110',null,'#d2bb95',1.4);
    shape(ctx,'M-13 109 Q11 117 25 111 L49 119 Q44 124 23 123 L-15 117 Z','#8e7854','#bda582',1.25);
    shape(ctx,'M-10 20 L-12 34 Q0 40 11 33 L10 20 Z',skin,'#b39470',1.1);
    shape(ctx,'M-17 -22 Q-9 -38 10 -28 Q29 -25 24 -2 L35 7 L24 12 Q19 31 0 26 Q-16 23 -20 5 Z',skin,'#af8b64',1.5);
    shape(ctx,'M-20 2 Q-34 -26 -11 -35 Q11 -48 29 -27 L27 -16 Q8 -20 -4 -15 L-11 12 Z','#554332','#a28863',1.25);
    if(female){ellipse(ctx,-22,-22,15,16,'#554332');shape(ctx,'M-35 -26 Q-24 -40 -14 -26 M-34 -17 L-14 -28',null,'#9c805e',1.4);ellipse(ctx,-19,9,3,4,'#d9bb80');}
    ellipse(ctx,19,-5,2.5,2.2,'#41372c');shape(ctx,'M21 13 q5 2 9 -1',null,'#936e53',1.2);
    const reach=contact?(contact[0]-x)/(dir*scale)-13:48+gesture*27,hy=contact?(contact[1]-y)/scale:73-gesture*24;
    shape(ctx,`M6 40 Q22 41 33 67 L${reach-9} ${hy-8} L${reach+3} ${hy+4}
     Q${reach-10} ${hy+15} 22 84 L-1 60 Z`,robeColor,'#d1b88f',1.5);
    shape(ctx,`M${reach-5} ${hy-7} Q${reach+4} ${hy-14} ${reach+14} ${hy-11}
      L${reach+24} ${hy-8} Q${reach+30} ${hy-2} ${reach+23} ${hy}
      L${reach+13} ${hy-1} Q${reach+14} ${hy+7} ${reach+1} ${hy+8} L${reach-5} ${hy+5} Z`,skin,'#b48f6d',1.2);
    ctx.restore();
  }
  function pmGui(ctx,x,y,s=1){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    const bronze=objectFinish(ctx,-65,0,65,0,[[0,'#77684b'],[.32,'#b59b6b'],[.65,'#b4aa7b'],[1,'#726347']]);
    shape(ctx,'M-50 18 Q-50 34 -38 41 L38 41 Q50 34 50 18 Z',bronze,'#d9be8c',1.8);
    shape(ctx,'M-63 -8 Q-59 32 0 34 Q59 32 63 -8 Z',bronze,'#e0c796',1.8);
    ellipse(ctx,0,-8,63,15,'#c3ac7b');ellipse(ctx,0,-8,53,9.5,'#514a37');
    shape(ctx,'M-62 -2 Q-88 -12 -84 9 Q-80 28 -59 17 M62 -2 Q88 -12 84 9 Q80 28 59 17',null,'#bfa876',7);
    shape(ctx,'M-55 10 Q0 26 55 10 M-39 23 Q0 32 39 23',null,'#e4cb98',1.35);
    for(let i=0;i<6;i++)shape(ctx,`M${-41+i*15} 11 l5 5 l5 -5 l-5 -4 Z`,null,'#e2c892',1.1);
    ctx.restore();
  }
  function clanGift(ctx,t,scenery=true){
    const q=ramp(t,.3,2.75),px=247+108*q,py=163+11*q;
    // Donor starts holding the vessel; recipient reaches in and supports
    // it during the overlap, then the donor visibly withdraws.
    const receive=ramp(q,.16,.46),release=ramp(q,.58,.9);
    if(scenery){
      backdrop(ctx,'#454637');horizon(ctx);
      shape(ctx,'M86 248 Q300 237 514 248 L527 267 H73 Z','#75583c','#c3a475',1.6);
      const donorGrip=[(px-62)*(1-release)+224*release,(py+4)*(1-release)+207*release];
      const recipientGrip=[386*(1-receive)+(px+62)*receive,205*(1-receive)+(py+4)*receive];
      pmPerson(ctx,160,111,1,.25+.55*q,'#807e5e',1.14,donorGrip);
      pmPerson(ctx,442,111,-1,.12+.65*q,'#a99472',1.14,recipientGrip,true);
    }
    pmGui(ctx,px,py,.72);
  }

  function answering(ctx,t,scenery=true){
    const a=.1+.86*ramp(t,.12,.78)*(1-ramp(t,1.05,1.8)),b=.1+.85*ramp(t,1.15,2.3);
    if(scenery){backdrop(ctx,'#454638');horizon(ctx);
      shape(ctx,'M104 252 Q300 238 496 252 L504 269 H96 Z','#72583d','#bfa071',1.5);
      shape(ctx,'M286 210 L314 210 L323 252 H277 Z','#866f4c','#c6a575',1.4);
      shape(ctx,'M235 201 L365 201 L372 217 H228 Z','#b49365','#debf8d',1.6);
      for(let i=0;i<4;i++)shape(ctx,`M${239+i*27} 204 l8 8`,null,'#8d704d',1.2);
    }
    pmPerson(ctx,170,106,1,a,'#a89572',1.15);
    pmPerson(ctx,430,106,-1,b,'#7f8767',1.15);
    // Short, visible breath/voice marks move from the speaking face into the space between them.
    const speaking=t<1.15?a:b,x=t<1.15?209:391,dir=t<1.15?1:-1;
    if(speaking>.2){
      for(let i=0;i<3;i++){const p=(i+1)*12+8*Math.sin(t*4),xx=x+dir*p;
        shape(ctx,`M${xx} 121 q${dir*8} -6 0 -11`,null,'#e8d2a9',1.5+speaking);}
    }
  }
  function roundedDing(ctx,t,scenery=true){
    const q=ramp(t,.25,2.4),circleY=116-53*q;
    if(scenery){
      backdrop(ctx,'#4b4b38');horizon(ctx);
      shape(ctx,'M126 249 Q300 231 474 249 L475 267 H126 Z','#755739','#bfa172',1.7);
      ellipse(ctx,300,249,117,12,'#292b2066');
    }
    // The original rim remains part of the vessel; the separate round diagram is a visual comparison.
    const bronze=objectFinish(ctx,198,0,402,0,[[0,'#796b4b'],[.45,'#b4a173'],[1,'#73694b']]);
    for(const [x,d] of [[220,-1],[365,1],[302,0]])shape(ctx,`M${x} 184 L${x+10} 184 L${x+d*11+10} 247 L${x+d*11} 247 Z`,bronze,'#e0c58d',1.7);
    shape(ctx,'M199 132 Q194 192 300 212 Q406 192 401 132 Z',bronze,'#e6cb97',2);
    ellipse(ctx,300,132,102,22,'#c3ab79');ellipse(ctx,300,132,89,15,'#514e35');
    for(const x of [213,365])shape(ctx,`M${x} 121 L${x} 94 L${x+13} 93 L${x+13} 120 Z`,'#bda46e','#e8ca92',1.8);
    shape(ctx,'M211 150 Q300 181 389 150 M224 177 Q300 204 376 177',null,'#d3b87d',1.8);
    for(let i=0;i<9;i++)shape(ctx,`M${229+i*15} 162 l5 6 l5 -5 l-5 -5 Z`,null,'#d7bf84',1.2);
    // Compare the mouth viewed from above: a circular visual cue, not a detached object.
    if(scenery){ctx.save();ctx.globalAlpha=.2+.75*q;
      if(q>.1){ctx.setLineDash([4,5]);shape(ctx,`M248 117 L249 ${circleY+8} M352 117 L351 ${circleY+8}`,null,'#e1c58d',1);ctx.setLineDash([]);}
      ellipse(ctx,300,circleY,51,11+31*q,'#b9a87833');
      ctx.beginPath();ctx.ellipse(300,circleY,51,11+31*q,0,0,Math.PI*2);ctx.strokeStyle='#f3dcab';ctx.lineWidth=2.8;ctx.stroke();ctx.restore();}
    else {ctx.beginPath();ctx.ellipse(300,circleY,51,11+31*q,0,0,Math.PI*2);ctx.strokeStyle='#e2c58d';ctx.lineWidth=2.8;ctx.stroke();}
  }
  function historicalOffering(ctx,t,scenery=true){
    const q=ramp(t,.25,2.55),x=300-20*(1-q),y=96+76*q;
    if(scenery){
      backdrop(ctx,'#494638');horizon(ctx);
      shape(ctx,'M172 191 L428 191 L452 215 H148 Z','#a17c4e','#ddbd84',1.8);
      shape(ctx,'M148 215 H452 L440 232 H158 Z','#765539','#ba9767',1.7);
      for(const xx of [173,407])shape(ctx,`M${xx} 232 l-8 37 h18 l7 -37 Z`,'#9c774d','#d2ad7b',1.5);
      for(let j=0;j<6;j++)shape(ctx,`M${174+j*39} 197 l17 12`,null,'#bd975f',1.1);
    }
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-89 -9 Q0 -26 89 -9 L83 22 Q0 37 -83 22 Z',objectFinish(ctx,-89,0,89,0,[[0,'#89714e'],[.4,'#c4a16b'],[1,'#94764d']]),'#dec192',1.9);
    ellipse(ctx,0,-9,89,18,'#c7a777');ellipse(ctx,0,-9,75,12,'#705e40');
    for(let i=0;i<5;i++){const z=-49+i*24;shape(ctx,`M${z-9} -17 Q${z} -27 ${z+18} -17 L${z+17} -5 Q${z} 3 ${z-9} -4 Z`,'#ad805c','#e0b08a',1.25);shape(ctx,`M${z-3} -16 l13 -3`,null,'#d5a081',1);}
    if(scenery && q<1){
      ctx.save();ctx.globalAlpha=1-ramp(q,.75,1);objectHand(ctx,77+14*ramp(q,.76,1),17,-.22,.82);
      ctx.scale(-1,1);objectHand(ctx,77+14*ramp(q,.76,1),17,-.22,.82);ctx.restore();
    }
    ctx.restore();
  }
  function tollDocument(ctx,t,scenery=true){
    const q=ramp(t,.3,2.65),boatX=117+45*q,tokenX=282+44*q,tokenY=160-2*q;
    if(scenery){
      backdrop(ctx,'#3e5147');
      shape(ctx,'M0 172 Q160 155 315 184 L600 182 V300 H0 Z','#729086');
      for(let i=0;i<16;i++)shape(ctx,`M${(i*53+20*t)%560} ${202+i%4*17} q18 -5 41 -1`,null,'#a4b5a077',1.1);
      shape(ctx,'M309 177 L600 153 L600 300 H309 Z','#917d56','#c4a77b',1.8);
      shape(ctx,'M314 180 Q386 169 462 170 L596 156',null,'#dac293',2);
      for(let j=0;j<6;j++)shape(ctx,`M${328+j*49} ${178-j*3} l8 115`,null,'#b99b72',1.4);
      // Dock with a stationary post and shore official.
      shape(ctx,'M373 116 V239 M527 109 V215',null,'#987349',10);
      shape(ctx,'M370 116 L529 109',null,'#caab75',7);
      shape(ctx,`M${boatX-96} 210 Q${boatX-59} 267 ${boatX+48} 263 Q${boatX+98} 255 ${boatX+145} 211 L${boatX+83} 221 Z`,'#a18054','#ddbd89',2);
      shape(ctx,`M${boatX-79} 224 Q${boatX+22} 250 ${boatX+123} 221 M${boatX-54} 239 Q${boatX+19} 258 ${boatX+86} 240`,null,'#d6ae7b',1.7);
      shape(ctx,`M${boatX-80} 213 Q${boatX+10} 222 ${boatX+121} 213 L${boatX+105} 230 Q${boatX+9} 245 ${boatX-68} 229 Z`,'#8b6c45','#d1a878',1.3);
      pmPerson(ctx,boatX+32,116,1,.42+.4*q,'#988561',.85,[tokenX-35,tokenY+7]);
      pmPerson(ctx,434,76,-1,.12+.6*q,'#7a8270',.87,[tokenX+38,tokenY+3]);
    }
    // The token is shown generically and as a distinct focus; the attested text follows below.
    ctx.save();ctx.translate(tokenX,tokenY);ctx.rotate(-.18+.18*q);
    shape(ctx,'M-42 -8 Q-34 -12 -22 -11 H35 Q43 -8 43 -3 V4 Q35 12 21 11 H-23 Q-41 9 -42 4 Z',
      objectFinish(ctx,-34,0,37,0,[[0,'#887349'],[.55,'#c4a96f'],[1,'#9a8453']]),'#edd29b',2);
    shape(ctx,'M-35 -5 Q0 -8 35 -5 M-35 6 Q0 10 35 6',null,'#e4c58c',1.5);
    ctx.restore();
  }

  function imperialFeather(ctx,x,y,angle,height,color){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,`M0 0 Q-19 ${-height*.42} -2 ${-height} Q25 ${-height*.55} 0 0 Z`,color,'#dfc697',1.35);
    shape(ctx,`M0 1 Q4 ${-height*.51} -2 ${-height+5}`,null,'#e7cea1',1.65);
    for(let k=0;k<6;k++){const yy=-height*(.17+k*.12);
      shape(ctx,`M-1 ${yy} q-8 -4 -11 -11 M0 ${yy} q8 -4 10 -10`,null,'#614b3955',1.1);}
    ctx.restore();
  }
  function imperialCrown(ctx,t,scenery=true){
    const q=ramp(t,.2,2.65),y=97+24*q;
    if(scenery){
      backdrop(ctx,'#3e4940');horizon(ctx);
      // Cropped seated portrait simply supplies a wearing context.
      const skin=objectFinish(ctx,222,0,377,0,[[0,'#ad8867'],[.5,'#dfbd94'],[1,'#bb9671']]);
      shape(ctx,'M253 195 Q300 182 347 195 Q413 213 429 274 L171 274 Q187 214 253 195 Z','#7c8764','#c7b895',1.9);
      shape(ctx,'M264 196 L301 251 L338 196 M301 251 L300 274',null,'#c1b18b',3);
      shape(ctx,'M272 175 L271 205 Q300 225 329 205 L328 175 Z',skin,'#b18e6c',1.3);
      ellipse(ctx,247,157,8,13,'#c5a27d');ellipse(ctx,353,157,8,13,'#c5a27d');
      shape(ctx,'M248 120 Q258 91 300 91 Q342 92 352 120 L350 164 Q344 194 300 203 Q256 194 250 164 Z',skin,'#be9b77',1.65);
      shape(ctx,'M248 128 Q231 97 261 76 Q299 58 339 76 Q369 99 352 128 L329 108 Q299 100 270 108 Z','#594a37','#9e8561',1.5);
      shape(ctx,'M264 140 Q275 134 286 140 M314 140 Q325 134 336 140 M299 145 L294 165 Q300 170 308 165 M288 181 Q299 184 312 181',null,'#8c694f',1.45);
      ellipse(ctx,276,145,3.2,2.8,'#49392c');ellipse(ctx,324,145,3.2,2.8,'#49392c');
    }
    ctx.save();ctx.translate(300,y);
    // Trident-like jade ornament and feathers are one historical interpretation.
    const jade=objectFinish(ctx,-58,0,58,0,[[0,'#719681'],[.45,'#b5c9a1'],[1,'#789e88']]);
    imperialFeather(ctx,-35,-26,-.26,52,'#ae865c');
    imperialFeather(ctx,0,-35,0,59,'#d1b477');
    imperialFeather(ctx,35,-26,.26,52,'#829d75');
    shape(ctx,'M-53 1 L-47 -16 L-39 -34 L-27 -34 L-22 -12 L-9 -12 L-7 -45 L8 -45 L12 -12 L24 -12 L31 -34 L43 -34 L49 -15 L54 1 Z',jade,'#e0cfaa',1.8);
    for(let i=0;i<3;i++){ellipse(ctx,-35+i*35,-17-(i===1?12:0),4.8,4.8,'#708e75');ellipse(ctx,-36+i*35,-18-(i===1?12:0),2,2,'#dbe3b9');}
    shape(ctx,'M-58 0 Q0 7 58 0 L54 16 Q0 23 -54 16 Z','#a38c61','#dfc58e',1.75);
    shape(ctx,'M-47 9 Q0 16 47 9',null,'#e5ce9b',1.25);
    if(scenery && q<1){
      ctx.save();ctx.globalAlpha=1-ramp(q,.8,1);objectHand(ctx,53,1,-.35,.71);
      ctx.scale(-1,1);objectHand(ctx,53,1,-.35,.71);ctx.restore();
    }
    ctx.restore();
  }

  function songWoodenHouse(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#3e4c3d');horizon(ctx);ellipse(ctx,300,258,170,12,'#17231b88');}
    // A timber-frame cross section: roof and two side columns already
    // stand. The centre column is guided upright within the house.
    const roof=ctx.createLinearGradient(0,35,0,122);roof.addColorStop(0,'#b59b69');roof.addColorStop(.62,'#947850');roof.addColorStop(1,'#665339');
    shape(ctx,'M111 100 L300 26 L489 100 L482 114 L300 42 L118 114 Z',roof,'#d4bd88',2);
    shape(ctx,'M137 100 L300 40 L463 100',null,'#c5a471',5);
    for(let n=0;n<8;n++){
      const f=(n+.5)/8,l=300-176*f,y=31+70*f,r=300+176*f;
      shape(ctx,`M${l} ${y} l5 13 M${r} ${y} l-5 13`,null,'#e1c48e',1.25);
    }
    const beam=ctx.createLinearGradient(0,99,0,250);beam.addColorStop(0,'#c3a06d');beam.addColorStop(.47,'#9a7e57');beam.addColorStop(1,'#6b543a');
    shape(ctx,'M146 102 L454 102 L454 119 L146 119Z',beam,'#d8b982',1.5);
    for(const x of [164,437]){
      shape(ctx,`M${x-10} 119 L${x+10} 119 L${x+9} 239 L${x-10} 239Z`,beam,'#c8a875',1.4);
      shape(ctx,`M${x-5} 128 q4 40 2 104 M${x+3} 125 q-2 64 3 108`,null,'#795e4388',1.4);
      shape(ctx,`M${x-20} 242 L${x+20} 242 L${x+16} 251 L${x-17} 251Z`,'#85816a','#bcb397',1.3);
      const side=x<300?1:-1;shape(ctx,`M${x+8*side} 145 L${x+31*side} 117`,null,'#b6925c',7);
    }
    // Braced central upright is brought from a slight tilt to the
    // central beam, under supporting hands rather than levitating.
    const set=ramp(t,.4,2.45),rotation=-.28*(1-set);
    ctx.save();ctx.translate(300,242);ctx.rotate(rotation);
    const post=ctx.createLinearGradient(-17,0,17,0);post.addColorStop(0,'#8b6945');post.addColorStop(.44,'#c9a675');post.addColorStop(1,'#866744');
    shape(ctx,'M-13 -120 L13 -120 L15 -7 L-15 -7 Z',post,'#e2c18b',2);
    shape(ctx,'M-7 -115 Q-2 -68 -6 -14 M4 -115 Q1 -56 8 -18 M-11 -100 Q-7 -64 -9 -31',null,'#83633e',1.6);
    shape(ctx,'M-7 -130 L7 -130 L7 -119 L-7 -119Z','#b59461','#dfbd85',1.2);
    if(t<2.7&&scenery){
      ctx.save();ctx.globalAlpha=1-ramp(t,2.3,2.7);
      for(const [side,y] of [[-1,-85],[1,-38]]){
        ctx.save();ctx.translate(0,y);ctx.scale(side,1);
        shape(ctx,'M114 -28 L46 -17 Q24 -22 12 -15 L1 -14 Q-13 -11 -11 -3 Q-8 4 7 0 Q-8 12 3 18 Q19 22 34 10 L65 5 L114 -2Z','#d3b18b','#ab8662',1.4);
        shape(ctx,'M1 0 q12 -4 20 -2 M7 9 q10 -3 18 -2',null,'#9e7c61',1.2);ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
    shape(ctx,'M270 242 L330 242 L325 252 L275 252 Z','#91856b','#c8b78f',1.7);
    if(scenery){
      ctx.save();ctx.globalAlpha=.25*ramp(t,2.4,3.3);
      shape(ctx,'M282 122 L318 122 L318 237 L282 237Z',null,'#e6cc9a',2);ctx.restore();
    }
  }
  function makingRope(ctx,t,scenery=true){
    if(scenery){
      backdrop(ctx,'#4d4737');horizon(ctx);ellipse(ctx,300,259,154,10,'#18231a77');
      // The rope coils on a low work surface. Loose fibres remain
      // visible on either side; the workpiece is isolated in the mask.
      shape(ctx,'M112 229 Q300 219 488 229 L482 244 Q300 256 118 244 Z','#796343','#b59a6d',1.3);
    }
    const twist=ramp(t,.2,2.85),end=170+(50+twist*180),midY=149;
    // The completed cord length increases as the fingers manipulate
    // the separate fibre bundles. Alternate light/dark helical turns
    // make the plaited rope distinguishable from simple parallel bars.
    shape(ctx,`M170 ${midY} Q${(170+end)/2} ${midY+9} ${end} ${midY}`,null,'#735937',13);
    const nTurns=Math.floor((end-170)/11);
    for(let j=0;j<=nTurns;j++){
      const x=170+j*11,dy=7*Math.sin(Math.PI*j/Math.max(nTurns,1));if(x>end+1)continue;
      shape(ctx,`M${x-5} ${midY+dy+5} q1 -8 10 -10`,null,j%2?'#d4b680':'#b28e59',5);
      shape(ctx,`M${x-5} ${midY+dy+3} q2 -7 10 -9`,null,'#e0c28b',1);
    }
    for(let j=0;j<3;j++){
      const offset=(j-1)*(24-14*twist),y=midY+offset,
        endX=422+12*twist;
      const a=4*Math.sin(t*5+j*2);
      shape(ctx,`M${end} ${midY} Q${end+35} ${y+a} ${endX} ${midY+offset+a}`,null,['#b99b67','#e0c28a','#a18454'][j],4.4);
      shape(ctx,`M${end} ${midY-1} Q${end+35} ${y+a-1} ${endX} ${midY+offset+a-1}`,null,'#e8cfa0',.9);
    }
    if(twist>.6){
      for(let j=0;j<3;j++)shape(ctx,`M171 149 Q${149-j*12} 172 ${161-j*7} 194 Q205 ${214+j*4} ${237+j*11} 198 Q${253+j*10} 182 ${211+j*6} 172`,null,'#a38a59',4.4);
    }
    // Hands and wrists are visibly attached to the rope's two ends.
    const skin=ctx.createLinearGradient(0,-20,0,24);skin.addColorStop(0,'#e0bd93');skin.addColorStop(1,'#b08b6a');
    for(const [side,x,y] of [[-1,169,midY],[1,424+12*twist,midY+Math.sin(t*5)*5]]){
      ctx.save();ctx.translate(x,y);ctx.scale(side,1);ctx.rotate(side===1?.15*Math.sin(t*4):0);
      const local=ctx.createLinearGradient(0,-20,0,26);local.addColorStop(0,'#e0bd93');local.addColorStop(1,'#b08b6a');
      shape(ctx,'M158 -39 L74 -22 Q54 -21 32 -28 L16 -27 Q0 -30 -6 -20 Q-5 -9 10 -10 L17 -8 Q2 -5 -3 4 Q-9 13 4 20 L22 19 Q43 28 69 7 L99 0 L158 -7 Z',local,'#ab8566',1.4);
      shape(ctx,'M3 1 q10 -2 19 3 M2 8 q12 0 21 4 M9 16 q10 0 16 2',null,'#a88466',1.2);
      ctx.restore();
    }
  }

  function fowl(ctx,t,scenery=true) {
    const lower=ramp(t,.18,2.4),hx=325-22*lower,hy=142+106*lower;
    if(scenery){backdrop(ctx,'#3d4d3b');horizon(ctx);}
    // An intact bird and a simple historical net outline depict the old sense "擒获".
    if(scenery){
      const bx=341-25*lower+2*Math.sin(t*3),by=211;
      ctx.save();ctx.translate(bx,by);
      const tone=animalTone(ctx,'#d4be91','#a18664',-34,30);
      shape(ctx,'M-18 5 L-53 24 L-31 30 L-12 18Z','#917d60','#d0b991',1);
      ellipse(ctx,-4,-4,42,25,tone);ellipse(ctx,31,-27,20,19,'#cfb48c');
      shape(ctx,'M-20 -15 Q0 -24 16 -8 Q3 13 -22 10Z','#968362','#d7bd94',1.1);
      for(let i=0;i<4;i++)furFeather(ctx,8,-8,2.5+i*.14,24+i*3,4,'#b09a75','#d9c19a','#c8ac83');
      shape(ctx,'M47 -31 L61 -24 L46 -20Z','#d5b777');ellipse(ctx,38,-32,2.8,2.7,'#322a21');
      shape(ctx,'M-5 18 l-1 25 l11 0 m12 -25 l2 25 l11 0',null,'#bfa273',2.5);ctx.restore();
    }
    // Schematic handled net (the ancient graph is usually interpreted as one). No detailed hunting mechanism.
    ctx.save();ctx.translate(hx,hy);
    shape(ctx,'M-13 -18 L-157 -103',null,'#b99b6b',10);shape(ctx,'M-13 -20 L-157 -105',null,'#e5c89a',2);
    const bag='M-84 0 Q-76 -53 -26 -77 Q0 -88 26 -77 Q76 -53 84 0Z';
    shape(ctx,bag,'#c6ba8d12','#cfba8b',1.65);
    ctx.save();ctx.clip(new Path2D(bag));
    for(let i=-3;i<=3;i++){shape(ctx,`M${i*23} 4 L${i*11} -88`,null,'#c5b58b91',1.1);}
    for(let i=0;i<5;i++){const y=-i*17;shape(ctx,`M-95 ${y} Q0 ${y-14} 95 ${y}`,null,'#c5b58b91',1.1);}
    ctx.restore();ctx.beginPath();ctx.ellipse(0,0,84,18,0,0,Math.PI*2);ctx.strokeStyle='#e5cf9f';ctx.lineWidth=4;ctx.stroke();
    // Compact hand on the shaft, below its endpoint, demonstrates use without hiding the net.
    if(scenery){
      ctx.save();ctx.translate(-84,-58);ctx.rotate(.53);shape(ctx,'M-85 -20 H-13 L-8 18 H-85Z','#9f9976','#caba90',1.4);
      shape(ctx,'M-13 -19 Q-2 -27 8 -13 L8 12 Q20 19 8 24 L-16 23Z','#d2b194','#e5c9a8',1.2);
      shape(ctx,'M-4 -9 L7 -7 M-4 0 L8 2 M-4 8 L8 9',null,'#9c7b63',1);ctx.restore();
    }ctx.restore();
  }

  function cattleRite(ctx,t,scenery=true) {
    const move=ramp(t,.12,2.6),x=174+44*move,y=168,phase=t*6,g=Math.sin(phase)*(1-ramp(t,2.05,2.85));
    if(scenery){backdrop(ctx,'#43483a');horizon(ctx);ellipse(ctx,x,248,99,7,'#17211b88');
      // A ceremonial table and tablet give historical context; the animal is alive and calm.
      shape(ctx,'M467 196 L566 196 L580 207 H455Z','#ba9b72','#d9bf97',1.35);
      shape(ctx,'M462 207 H574 V218 H462Z','#8a7351','#d0ad82',1.3);
      for(const q of [470,559])shape(ctx,`M${q} 218 h10 v27 h-10Z`,'#937958','#c8a87f',1.2);
      shape(ctx,'M509 128 Q522 116 535 128 L540 194 H504Z','#b79c73','#d9be97',1.4);shape(ctx,'M502 191 H544 V197 H502Z','#a98c64');}
    ctx.save();ctx.translate(x,y);
    const coat=animalTone(ctx,'#d1b38a','#9b7d60',-55,38);
    const lift=Math.max(0,Math.cos(phase))*9*(1-ramp(t,2.05,2.85));
    shape(ctx,"M-96 -15 Q-123 -9 -116 29 Q-111 42 -111 51",null,'#937c5e',8);
    shape(ctx,'M-114 46 Q-129 54 -119 66 Q-108 61 -105 49Z','#695b45','#b3a080',1);
    function hoof(hip,k,near){
      const step=k*g*16,dy=k>0?lift:0,color=near?'#c3a27e':'#91775e';
      shape(ctx,`M${hip-13} 8 Q${hip-15} 33 ${hip+step-8} ${67-dy} L${hip+step+8} ${67-dy} Q${hip+11} 38 ${hip+13} 7Z`,color,'#8b7157',1.3);
      shape(ctx,`M${hip+step-8} ${61-dy} h16 v9 h-16Z`,'#5f5140');shape(ctx,`M${hip+step} ${62-dy} v8`,null,'#a08c70',1);}
    hoof(-72,-1,false);hoof(47,1,false);
    shape(ctx,'M-104 -20 Q-98 -44 -59 -46 Q-9 -49 38 -37 Q67 -42 83 -20 Q94 10 64 33 Q22 53 -20 40 Q-64 42 -88 26 Q-112 13 -104 -20Z',coat,'#e1c09b',1.65);
    shape(ctx,'M-85 -27 Q-48 -40 -13 -30 M-67 27 Q-27 38 17 33 M54 -25 Q61 -9 62 12',null,'#937659',1.5);
    hoof(-60,1,true);hoof(43,-1,true);
    ctx.translate(64,-21);ctx.rotate(.20*ramp(t,2.22,3.1));
    shape(ctx,'M-17 25 Q-24 4 -16 -20 Q-8 -38 14 -37 L40 -27 Q56 -17 58 -4 L72 9 Q72 25 52 29 L36 25 Q15 33 5 43Z',coat,'#e1c49b',1.45);
    shape(ctx,'M2 -30 Q-11 -47 -30 -45 Q-32 -59 -44 -61 Q-37 -28 -8 -24Z','#d9c69e','#f0ddb8',1.2);
    shape(ctx,'M21 -35 Q36 -45 47 -64 Q61 -65 54 -51 Q40 -32 29 -28Z','#ead8af','#f4e0b9',1.2);
    shape(ctx,'M4 -17 Q-12 -26 -19 -15 Q-8 -5 6 -7 M44 -20 Q61 -29 65 -16 Q54 -8 45 -9','#b59a77','#d6b58b',1);
    ellipse(ctx,60,15,14,11,'#bc9b86');ellipse(ctx,56,13,2.6,2.9,'#74594a');ellipse(ctx,67,15,2.5,2.6,'#74594a');ellipse(ctx,38,-10,3.8,3.2,'#30271f');
    // Halter is visible but the scene shows no wound or injury.
    shape(ctx,'M46 -23 L58 23 M47 -3 L68 1',null,'#8b694a',2.5);ctx.restore();
    if(scenery){
      const guideX=418+32*move,guideY=183,handX=guideX-46.8,handY=guideY+2.16;
      ctx.save();ctx.translate(guideX,guideY);ctx.scale(.72,.72);presenter(ctx,0,0,true,0,'#a7b294');ctx.restore();
      const theta=.2*ramp(t,2.22,3.1),halterX=x+64+58*Math.cos(theta)-23*Math.sin(theta),halterY=y-21+58*Math.sin(theta)+23*Math.cos(theta);
      shape(ctx,`M${halterX} ${halterY} Q${(halterX+handX)/2} ${(halterY+handY)/2+13} ${handX} ${handY}`,null,'#d5b783',2.1);
    }
  }

  function wing(ctx,t,scenery=true) {
    const phase=t*4.0,beat=Math.sin(phase),glide=ramp(t,2.5,3.3),angle=beat*(1-glide)*.50-.1;
    if(scenery){backdrop(ctx,'#3b4b44');
      for(let i=0;i<5;i++){const x=(i*139-t*7+660)%660,y=65+i*43;shape(ctx,`M${x-75} ${y} q34 -14 72 -5 q40 -9 67 3 q-53 14 -104 5Z`,'#acc0b71e');}}
    ctx.save();ctx.translate(292,173-8*Math.sin(phase*2)*(1-glide));
    function spread(side){
      ctx.save();ctx.scale(side,1);ctx.rotate(angle);
      const colors=['#b79a72','#d2b688','#e4cba2'];
      // Primary feather roots run along the actual leading edge, instead of radiating from a single point.
      for(let i=0;i<10;i++){
        const a=.20+i*.085,len=65+32*Math.sin((i+1)/10*Math.PI);
        furFeather(ctx,35+i*10,-42-i*4.7,a,len,12.5,colors[i%3],'#e3cda6','#ceaf81');
      }
      shape(ctx,'M-2 11 Q25 -40 79 -65 Q129 -92 164 -76 Q146 -53 115 -32 Q62 2 10 25Z','#bca67f','#e4cca2',1.5);
      for(let i=0;i<7;i++)furFeather(ctx,17+i*16,-15-i*8.5,.08+i*.075,46,8,'#d9bb91','#ebd5ad','#b8a17e');
      ctx.restore();}
    // Full flight frame, then the paired feather fans are the isolated construction at sampling.
    spread(-1);spread(1);
    if(scenery){
      const tone=animalTone(ctx,'#d3bc98','#9f8d72',-52,53);
      shape(ctx,'M-15 31 L-26 83 L0 67 L26 83 L15 31Z','#b2a080','#d9c5a1',1.2);
      shape(ctx,'M-19 -23 Q0 -39 19 -23 Q34 1 23 28 Q0 46 -23 28 Q-34 1 -19 -23Z',tone,'#ead9b7',1.5);
      ellipse(ctx,0,-32,20,17,'#d9c2a1');shape(ctx,'M-7 -36 L0 -49 L7 -36Z','#ceb17c','#997f56',.8);
      ellipse(ctx,-8,-36,2.6,2.6,'#332a23');ellipse(ctx,8,-36,2.6,2.6,'#332a23');
    }
    ctx.restore();
  }

  function leopard(ctx,t,scenery=true) {
    const d=ramp(t,-.2,3.05),p=t*7.2,walk=1-ramp(t,2.4,3.2),g=Math.sin(p)*walk,x=194+146*d,y=171-4*Math.abs(g);
    if(scenery){backdrop(ctx,'#3b4b3a');horizon(ctx,d*180);ellipse(ctx,x+16,240,100,8,'#10191188');
      for(let i=0;i<6;i++){const q=(i*115+650-d*90)%650;shape(ctx,`M${q} 236 q4 -11 0 -19 m0 19 q8 -12 14 -16`,null,'#8da16b62',1.2);}}
    ctx.save();ctx.translate(x,y);
    const coat=animalTone(ctx,'#dcb17a','#ae794b',-41,34);
    const tail=Math.sin(p*.45)*12;
    shape(ctx,`M-101 -12 C-129 0 -136 ${-23+tail} -154 ${-29+tail} Q-175 ${-39+tail} -178 ${-18+tail} Q-177 ${-12+tail} -171 ${-18+tail} Q-165 ${-29+tail} -153 ${-18+tail} C-139 ${-5+tail} -128 12 -98 0Z`,coat,'#e3b583',1.3);
    for(let i=0;i<7;i++){const q=-168+i*9;ellipse(ctx,q,-21+tail*(1-i/7)+i*2.4,3.2,2.2,'#574132');}
    const lift=Math.max(0,Math.cos(p))*15*walk,other=Math.max(0,-Math.cos(p))*15*walk;
    pawedLeg(ctx,[-76,8],[-85-g*12,32],[-75+g*28,65-other],'#a7784c','#6b4d36',13);
    pawedLeg(ctx,[57,8],[51-g*10,33],[63-g*28,65-lift],'#a7784c','#6b4d36',12);
    const body='M-107 -14 Q-95 -37 -65 -35 Q-22 -32 10 -28 Q41 -41 66 -24 Q84 -10 73 14 Q46 31 16 22 Q-18 23 -51 20 Q-75 28 -97 16 Q-109 6 -107 -14Z';
    shape(ctx,body,coat,'#edc18c',1.5);
    shape(ctx,'M-92 12 Q-57 25 -19 20 Q17 29 54 19 L49 26 Q6 38 -45 27 Q-78 30 -92 12Z','#e2c19b');
    // Distinct, open rosettes give the leopard's dots shape and spacing, not tiger stripes.
    ctx.save();ctx.clip(new Path2D(body));
    for(let i=0;i<4;i++)for(let j=0;j<10;j++){
      const xx=-98+j*19+(i%2)*5,yy=-27+i*15+3*Math.sin(j*2+i),r=3+(j%3)*.5;
      ctx.beginPath();ctx.ellipse(xx,yy,r+1,r,.25,0,Math.PI*1.78);ctx.strokeStyle='#694b35';ctx.lineWidth=2;ctx.stroke();
      if((i+j)%3===0)ellipse(ctx,xx+1,yy,1.5,1.3,'#67472e');
    }ctx.restore();
    pawedLeg(ctx,[-76,10],[-73+g*12,35],[-63-g*27,67-lift],'#c79a68','#96704b',14);
    pawedLeg(ctx,[51,9],[54+g*12,34],[66+g*28,67-other],'#d6a573','#96704b',13);
    for(const q of [-72,53])for(let j=0;j<3;j++)ellipse(ctx,q+j*4,24+j*8,2.4,2,'#634630');
    ctx.translate(67,-19);ctx.rotate(.15*ramp(t,2.25,3.1));
    shape(ctx,'M-14 14 Q-26 -12 -11 -29 Q5 -42 29 -35 Q49 -30 54 -14 L65 -8 Q79 3 63 13 L44 17 Q26 26 6 20 Q-4 26 -14 14Z',coat,'#edc18c',1.4);
    ellipse(ctx,1,-32,10,9,'#b78659');ellipse(ctx,29,-35,10,8,'#b78659');ellipse(ctx,3,-32,4.5,4.5,'#73533c');
    shape(ctx,'M30 -7 Q43 -11 60 -3 Q74 7 61 15 Q43 23 31 12 Z','#ebd6b0');
    for(let i=0;i<6;i++)ellipse(ctx,5+i*7,-25+4*Math.sin(i),2.7,2.5,'#624632');
    for(let i=0;i<4;i++)ellipse(ctx,2+i*6,-8+3*Math.sin(i),2.5,2.2,'#624632');
    ellipse(ctx,44,-17,3.8,2.6,'#29251d');ellipse(ctx,66,-4,5,3.8,'#4b352a');
    shape(ctx,'M65 1 Q58 8 48 7 M53 3 l20 -2 M53 7 l20 4',null,'#8c7158',.85);ctx.restore();
  }

  function bambooBookStudy(ctx,t,scenery=true){
    const q=ramp(t,.25,2.65),spread=.68+.32*q,top=97+68*q;
    if(scenery){
      backdrop(ctx,'#45483a');horizon(ctx);
      shape(ctx,'M135 244 Q300 233 465 244 L473 264 H127 Z','#77583c','#bb9d6c',1.5);
    }
    // Always show both the bound slips and the low supporting stand.
    shape(ctx,'M190 213 L410 213 L430 229 H170 Z','#b39265','#e4c995',1.8);
    shape(ctx,'M170 229 H430 L423 243 H177 Z','#80603d','#c2a170',1.4);
    for(const x of [207,383])shape(ctx,`M${x} 243 l-6 22 h15 l5 -22 Z`,'#8f714c','#cfaa7d',1.4);
    ctx.save();ctx.translate(300,top);ctx.scale(spread,1);
    for(let j=0;j<12;j++){
      const x=-111+j*19,y=Math.sin(j*.7)*2;
      shape(ctx,`M${x} ${-59+y} q8 -4 17 0 V${48+y} q-9 4 -17 0 Z`,objectFinish(ctx,x,0,x+17,0,[[0,'#b18b59'],[.48,'#d0af78'],[1,'#9b774a']]),'#e9cc97',1);
      for(let k=0;k<5;k++)shape(ctx,`M${x+5} ${-41+k*15+y} l7 1`,null,'#795c3c',1);
    }
    shape(ctx,'M-111 -32 Q0 -27 111 -32 M-111 21 Q0 27 111 21',null,'#82613d',3.6);
    shape(ctx,'M-111 -31 Q0 -26 111 -31 M-111 22 Q0 28 111 22',null,'#e2ba80',1.35);
    if(scenery && q<1){
      ctx.save();ctx.globalAlpha=1-ramp(q,.83,1);objectHand(ctx,100,6,-.2,.77);ctx.scale(-1,1);objectHand(ctx,100,6,-.2,.77);ctx.restore();
    }
    ctx.restore();
  }
  function ancientDrum(ctx,t,scenery=true){
    const beat=Math.sin(t*4.8),stroke=.5+.5*beat,impact=ramp(stroke,.76,.98);
    if(scenery){backdrop(ctx,'#494636');horizon(ctx);ellipse(ctx,252,258,126,12,'#151d1666');}
    const wood=objectFinish(ctx,144,0,354,0,[[0,'#8c5d3f'],[.45,'#bb8a5b'],[1,'#795437']]);
    // Barrel drum on a low stand; raised skin keeps the struck face legible.
    shape(ctx,'M154 203 L349 203 L366 215 H137 Z','#ae8956','#dcba83',1.8);
    for(let x of [158,336])shape(ctx,`M${x} 215 l-12 39 h18 l8 -39Z`,'#9b754b','#d5b17b',1.5);
    shape(ctx,'M154 87 Q251 69 349 87 Q381 140 349 188 Q251 210 154 188 Q125 140 154 87 Z',wood,'#d8b282',2);
    for(let i=0;i<7;i++){const x=162+i*27;shape(ctx,`M${x} 88 Q${x+(i-3)*1.8} 135 ${x} 190`,null,'#8c6242',1.45);}
    ellipse(ctx,155,137,35,53,'#b38b59');ellipse(ctx,155,137,27,43,'#d5ba83');
    ellipse(ctx,350,137,38,53,'#e1bb83');
    ellipse(ctx,350,137,30-impact*2,44,'#b69b70');
    for(let i=0;i<10;i++)ellipse(ctx,350+34*Math.cos(i*Math.PI/5),137+48*Math.sin(i*Math.PI/5),2.8,3.1,'#e9cfa0');
    shape(ctx,'M166 90 Q250 77 343 90 M166 184 Q251 199 343 184',null,'#e3bb82',2);
    // The right-hand mallet moves into contact with the drum skin.
    const hx=438,hy=113,angle=.78-1.03*stroke;
    ctx.save();ctx.translate(hx,hy);ctx.rotate(angle);
    shape(ctx,'M-89 5 Q-36 0 4 -1 L8 8 Q-38 13 -89 15 Z','#b69365','#e4c491',1.65);
    shape(ctx,'M-108 -5 Q-95 -11 -84 -3 L-80 19 Q-95 27 -109 15 Z','#967c58','#d8b989',1.7);
    if(scenery)objectHand(ctx,7,3,.1,.79);
    ctx.restore();
    if(scenery && impact>.15){
      ctx.save();ctx.globalAlpha=impact*.6;for(let i=0;i<2;i++){
        ctx.beginPath();ctx.ellipse(350,137,43+i*12,55+i*9,0,Math.PI*1.62,Math.PI*2.38);ctx.strokeStyle='#e6d0a3';ctx.lineWidth=1.4;ctx.stroke();
      }ctx.restore();
    }
  }
  function plantingBoundary(ctx,t,scenery=true){
    const q=ramp(t,.2,2.65),x=294,y=162+28*q;
    if(scenery){
      backdrop(ctx,'#3f4a3a');horizon(ctx);
      shape(ctx,'M0 203 Q161 196 300 209 Q464 199 600 209 V300 H0 Z','#7d6a48','#bda77a',1.6);
      // Two distinct fields meet at a clear central strip.
      for(let j=0;j<6;j++){const yy=216+j*13;shape(ctx,`M0 ${yy} Q133 ${yy-12} 270 ${yy-1} M330 ${yy-1} Q461 ${yy-12} 600 ${yy}`,null,'#b69d6d',1.4);}
      shape(ctx,'M277 210 L331 210 L366 300 H242 Z','#9d885e','#c5ae7c',1.7);
      pmPerson(ctx,405,108,-1,.48+.28*q,'#98875f',.95,[x+12,y-18]);
      ellipse(ctx,x,229,83,13,'#57472f99');
    }
    const root='#9f8154';
    // The small tree has clear roots until it settles into the boundary soil.
    shape(ctx,`M${x-5} ${y+40} Q${x-9} ${y-20} ${x} ${y-110}`,null,'#a78b5e',6);
    for(let i=0;i<4;i++){const yy=y-93+i*25,unit=20+i*6;shape(ctx,`M${x} ${yy+17} Q${x-unit} ${yy+5} ${x-unit-13} ${yy-7} M${x} ${yy+17} Q${x+unit} ${yy+5} ${x+unit+12} ${yy-8}`,null,root,2.6);
      for(const side of [-1,1])for(let j=0;j<4;j++)ellipse(ctx,x+side*(14+j*7+i*3),yy+2-j*3,9-j*.95,3.6,['#84966b','#9dac79','#819869','#799065'][j]);}
    for(const d of [-1,1])shape(ctx,`M${x} ${y+27} Q${x+d*12} ${y+39} ${x+d*34} ${y+42}`,null,root,2.2);
    shape(ctx,`M${x-67} 238 Q${x-38} ${220-10*q} ${x} ${219-11*q} Q${x+37} ${220-12*q} ${x+67} 238 Q${x} 256 ${x-67} 238 Z`,'#a18a5f','#cdb58a',1.5);
    for(let j=0;j<11;j++)ellipse(ctx,x-52+j*10,234+(j%3)*4,3,1.6,'#d2b785');
  }

  function lookingAtTree(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#3c4e3f');horizon(ctx);ellipse(ctx,185,260,108,9,'#18261d88');}
    // Looked-at tree, positioned on the left as in the archived glyph.
    // The original pose has the face on the right; the morph subject
    // uses just the eye and the tree, not the whole person.
    const sway=Math.sin(t*1.8)*6,trunk=ctx.createLinearGradient(163,0,199,0);
    trunk.addColorStop(0,'#75573b');trunk.addColorStop(.48,'#bd9868');trunk.addColorStop(1,'#826746');
    shape(ctx,`M171 249 Q177 186 172 129 Q179 102 ${184+sway} 48 L${190+sway} 51 Q188 130 190 187 L201 249 L224 260 L194 254 L172 264 L144 259 Z`,trunk,'#cbb086',1.4);
    for(const [i,side,y,width] of [[0,-1,103,68],[1,1,92,66],[2,-1,151,80],[3,1,143,81],[4,-1,69,42],[5,1,54,38]]){
      const x=184+sway*.4,ex=x+side*width+sway,ey=y-33;
      shape(ctx,`M${x} ${y+24} Q${x+side*width*.6} ${y} ${ex} ${ey}`,null,'#9e855e',6-i*.5);
      for(let k=1;k<=4;k++){
        const f=k/5,bx=x+(ex-x)*f,by=y+24+(ey-y-24)*f;
        plantLeaf(ctx,bx,by,side*(19+k*4),-17+(k%3)*7,8.4,['#7d9868','#9eb27b','#739060'][(i+k)%3]);
        plantLeaf(ctx,bx,by,-side*17,8+k%2*10,7,'#91a871');
      }
    }
    shape(ctx,'M174 249 Q152 256 138 266 M190 248 Q214 256 227 265',null,'#be9867',2.8);
    if(scenery){
      // Left-facing profile with separate nose, mouth, chin, ear, brow
      // and shoulder outlines; the iris moves toward the visible tree.
      const skin=ctx.createLinearGradient(343,65,461,184);skin.addColorStop(0,'#e5c69f');skin.addColorStop(.5,'#d0ac87');skin.addColorStop(1,'#a27e60');
      const robe=ctx.createLinearGradient(354,178,494,267);robe.addColorStop(0,'#b9b899');robe.addColorStop(1,'#778875');
      shape(ctx,'M397 166 Q424 154 448 166 Q480 183 509 211 L537 251 Q451 266 353 255 L368 208 Q381 185 397 166Z',robe,'#c1c19e',1.5);
      shape(ctx,'M393 178 Q406 193 425 222 L451 185 M368 214 Q429 224 492 239',null,'#657864',2);
      shape(ctx,'M391 147 L393 181 Q421 191 442 172 L436 144 Z',skin,'#b18f70',1.5);
      shape(ctx,'M360 77 Q372 54 405 53 Q447 55 461 88 Q469 112 449 139 L429 156 Q410 166 382 152 L372 140 L373 128 L359 119 L350 108 L363 99 L363 87 Z',skin,'#ac896c',1.5);
      shape(ctx,'M361 81 Q357 54 389 43 Q430 34 457 59 Q478 85 460 122 L447 137 L441 109 Q439 88 426 75 L413 67 Q391 62 373 77 Z','#4d4133','#725c42',1.4);
      for(let j=0;j<7;j++)shape(ctx,`M${374+j*10} 63 Q${393+j*8} 43 ${409+j*6} 65`,null,'#8a7356',1);
      ellipse(ctx,441,110,11,15,'#c29e7c');shape(ctx,'M443 101 q-9 4 -3 13',null,'#a68164',1.3);
      shape(ctx,'M364 127 q9 2 17 0 M367 135 l9 1',null,'#775b45',1.4);
    }
    const cx=381,cy=98,wide=14,open=.65+.35*ramp(t,.45,1.3),look=ramp(t,.5,1.75);
    const eye=`M${cx-14} ${cy} Q${cx} ${cy-12*open} ${cx+15} ${cy} Q${cx} ${cy+10*open} ${cx-14} ${cy}Z`;
    if(!scenery){ctx.save();ctx.translate(cx,cy);ctx.scale(2.25,2.25);ctx.translate(-cx,-cy);}
    shape(ctx,eye,'#f0debc','#7c6050',1.7);
    ctx.save();ctx.clip(new Path2D(eye));ellipse(ctx,cx+5-10*look,cy,5.5,6.3,'#8d7b57');ellipse(ctx,cx+5-10*look,cy,2.9,3.4,'#393329');ellipse(ctx,cx+3-10*look,cy-2,1.3,1.3,'#f0dfb8');ctx.restore();
    shape(ctx,`M${cx-15} ${cy-11} Q${cx} ${cy-21} ${cx+16} ${cy-12}`,null,'#6c5141',2.2);
    if(!scenery)ctx.restore();
  }
  function artemisiaHerb(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#41533f');horizon(ctx);ellipse(ctx,300,258,144,10,'#18261a77');}
    // Fine dissected leaflets, gray-green undersides and branching
    // small flower heads distinguish Artemisia from generic grass.
    // A single central representative spray is retained for morphing.
    const groups=scenery?[[-1,221,.72],[0,300,1],[1,381,.81]]:[[0,300,1]];
    for(const [p,base,scale] of groups){
      const sway=Math.sin(t*2.2+p*.9)*11;
      ctx.save();ctx.translate(base,251);ctx.scale(scale,scale);
      shape(ctx,`M0 0 Q-5 -92 ${sway} -198`,null,'#91aa75',4.2);
      for(let j=0;j<8;j++){
        const y=-36-j*20,x=sway*(j+1)/9,side=j%2?-1:1,dx=side*(30+(7-j)*5),dy=-16-7*(j%2);
        shape(ctx,`M${x} ${y} Q${x+dx*.4} ${y-8} ${x+dx} ${y+dy}`,null,'#9cb284',2);
        // Narrow lobes cut almost to the midrib characterize the leaf.
        for(let k=1;k<=5;k++){
          const f=k/6,lx=x+dx*f,ly=y+dy*f;
          plantLeaf(ctx,lx,ly,side*(19-k*1.5),-14-(k%2)*5,5.3,['#899f71','#a7bd87','#749669'][k%3]);
          plantLeaf(ctx,lx,ly,side*(16-k*1.2),13+k%2*5,4.7,'#9db584');
        }
        plantLeaf(ctx,x+dx,y+dy,side*12,-5,3.1,'#a6b68b');
        if(j>3){
          const ex=x-dx*.65,ey=y-21;
          shape(ctx,`M${x} ${y-4} Q${x-dx*.4} ${y-10} ${ex} ${ey}`,null,'#9db47e',1.7);
          for(let u=0;u<5;u++)ellipse(ctx,ex+(u%2?4:-4)*(1-u/8),ey+u*6,3.2,4.0,['#c3bd79','#c9c68a','#a9ad72'][u%3]);
        }
      }
      for(let k=0;k<7;k++){const x=sway+(k%2?-1:1)*(5+4*k),y=-197+k*8;shape(ctx,`M${sway} ${-197+k*8} L${x} ${y-5}`,null,'#9caf74',1.4);ellipse(ctx,x,y-5,3.6,4.3,'#c7c181');}
      ctx.restore();
    }
  }


  function escapeRabbit(ctx,t,scenery=true) {
    const opening=ramp(t,.08,.72),leave=ramp(t,.6,3.05);
    if(scenery){
      backdrop(ctx,'#3e4c39');horizon(ctx);
      // The pen is seen from the side. Its hinged gate swings away before the rabbit crosses the opening.
      shape(ctx,'M80 143 L261 143 M80 201 L261 201',null,'#907b58',8);
      for(let i=0;i<4;i++){const x=80+i*59;shape(ctx,`M${x} 128 h10 v114 h-10Z`,'#a28a62','#d3b58c',1.3);}
      const gx=264,gateW=81*(1-opening*.92),rise=opening*36;
      shape(ctx,`M${gx} 137 L${gx+gateW} ${137-rise} V${233-rise} L${gx} 233Z`,'#8b76568c','#c5ad82',1.3);
      shape(ctx,`M${gx+3} 151 L${gx+gateW-3} ${151-rise} M${gx+3} 209 L${gx+gateW-3} ${209-rise}`,null,'#d5b98c',5);
      for(let i=0;i<4;i++){const q=gx+i*gateW/3,dy=rise*i/3;shape(ctx,`M${q} ${142-dy} v85`,null,'#ac956d',4);}
      // Small traces on the ground accentuate the direction of the running escape.
      for(let i=0;i<4;i++){const px=285+i*27;ellipse(ctx,px,247+i%2*4,3.2,1.5,'#b3a37466');}
    }
    // The already articulated rabbit is made to traverse the gate gap, with the same gather pose.
    ctx.save();ctx.translate(35+leave*80,6);ctx.scale(.94,.94);rabbit(ctx,Math.max(0,(t-.25)*1.05),false);ctx.restore();
    if(scenery){
      // Foreground rails establish the rabbit's initial position within the pen, not merely in front of a fence.
      shape(ctx,'M80 190 H261',null,'#a58e66',5.5);
      for(let i=0;i<4;i++){const x=80+i*59;shape(ctx,`M${x} 180 h9 v61 h-9Z`,'#9a805b','#c7ab82',.9);}
    }
  }

  function observe(ctx,t,scenery=true) {
    const raise=ramp(t,.14,.96),turnHead=.09*Math.sin(t*2.8);
    if(scenery){backdrop(ctx,'#384b40');
      shape(ctx,'M0 190 Q115 109 234 155 Q355 125 437 161 Q539 125 600 148 V300 H0Z','#2c4033');
      shape(ctx,'M0 205 Q130 180 269 216 Q430 186 600 201 V300 H0Z','#25342d');
      // Raised viewing platform, physically supports the observer's feet.
      shape(ctx,'M52 220 L228 220 L260 235 L33 235Z','#9c835d','#d0b78a',1.4);
      shape(ctx,'M43 235 H250 V247 H43Z','#7f694b','#c3a67b',1.2);
      for(const x of [63,215])shape(ctx,`M${x} 247 h13 v38 h-13Z`,'#917652','#cfad7f',1.1);
      shape(ctx,'M399 201 Q430 190 522 199',null,'#92754e',10);
      shape(ctx,'M403 196 Q462 187 520 194',null,'#c3a575',1.8);
    }
    // Observer turns toward a perched owl. This is a viewing scene, not an assertion that the owl provides 觀's meaning.
    ctx.save();ctx.translate(141,144);
    const cloth=animalTone(ctx,'#d6c6a0','#a0906e',-55,75);
    shape(ctx,'M-19 38 L-24 76 L-33 80 H-5 L3 36 M8 37 L15 75 L8 80 H35 L33 72 L24 36Z','#b0a17d','#d9c099',1.1);
    shape(ctx,'M-34 -32 Q-13 -48 10 -35 Q31 -23 24 16 L31 47 Q-6 54 -30 41 L-27 0Z',cloth,'#e1cea8',1.5);
    shape(ctx,'M-24 -30 L-1 -7 L17 -32 M-27 17 H28 M-24 21 H29',null,'#8a7a58',1.65);
    ctx.save();ctx.translate(7,-30);ctx.rotate(turnHead);
    shape(ctx,'M-24 -12 Q-30 -31 -14 -43 Q0 -52 14 -40 L20 -29 L32 -20 L23 -14 L13 -13 Q9 -2 -6 -1Z','#c8aa8c','#e4c5a0',1.4);
    shape(ctx,'M-25 -22 Q-34 -43 -16 -52 Q4 -62 19 -41 L13 -32 Q1 -44 -15 -34 L-14 -23Z','#4e5541');
    ellipse(ctx,17,-29,3,2.1,'#292923');shape(ctx,'M20 -15 l-8 1',null,'#8a6c56',.85);ctx.restore();
    const handY=4-raise*74,handX=63-raise*27,elbowY=-4-raise*32;
    shape(ctx,`M14 -29 Q35 ${elbowY-12} 45 ${elbowY} L${handX-2} ${handY-4} L${handX+4} ${handY+7} Q43 ${elbowY+16} 29 ${elbowY+3} L10 -10Z`,cloth,'#ddc6a0',1.4);
    // Fingers are held just above the eye to shield the sightline.
    ellipse(ctx,handX,handY-1,9,5,'#cfb092');shape(ctx,`M${handX-6} ${handY-4} l20 -2`,null,'#d9bba0',3.8);
    shape(ctx,'M-18 -21 Q-28 10 -12 22 L-3 17 L-5 -15Z',cloth,'#d3bb94',1.25);
    ctx.restore();
    if(scenery){
      // A faint directional sightline connects the observer's eye with the bird, kept outside the gather mask.
      ctx.save();ctx.setLineDash([5,8]);shape(ctx,'M168 85 Q296 72 433 103',null,'#c4baa45c',1.4);ctx.restore();}
    const owlTurn=.10*Math.sin(t*2.2);
    ctx.save();ctx.translate(462,151);
    const plumage=animalTone(ctx,'#cbb68d','#8d7659',-60,53);
    shape(ctx,'M-21 26 L-27 58 L-6 53 L20 58 L17 25Z','#8e795d','#c6b08a',1.1);
    shape(ctx,'M-33 -11 Q-40 -32 -12 -39 Q21 -44 35 -15 Q50 18 29 42 Q0 61 -28 42 Q-43 20 -33 -11Z',plumage,'#e0c79f',1.4);
    shape(ctx,'M-29 -4 Q-49 14 -30 38 Q-6 31 -9 3Z','#9d8765','#d9c39c',1);
    shape(ctx,'M29 -4 Q49 14 30 38 Q6 31 9 3Z','#9d8765','#d9c39c',1);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)shape(ctx,`M${-17+j*13} ${3+i*10} q5 4 10 0`,null,'#b5a181',1.4);
    for(const s of [-1,1])shape(ctx,`M${s*11} 46 l${s*3} 6 q${s*6} 3 ${s*11} -1`,null,'#b5a079',2.5);
    ctx.save();ctx.translate(0,-28);ctx.rotate(owlTurn);
    shape(ctx,'M-31 -20 L-33 -40 L-15 -27 Q0 -37 15 -27 L33 -40 L31 -20 Q42 -7 30 12 Q0 31 -30 12 Q-42 -7 -31 -20Z',plumage,'#e3cba2',1.45);
    ellipse(ctx,-15,-6,17,19,'#e1caa0');ellipse(ctx,15,-6,17,19,'#e1caa0');
    for(const q of [-15,15]){ellipse(ctx,q,-8,9.3,10.2,'#cfac62');ellipse(ctx,q,-8,6,7.4,'#32291f');ellipse(ctx,q-2,-11,2,2,'#f7e8c3');}
    shape(ctx,'M-6 5 L0 17 L6 5Z','#c4a05f','#886d43',.9);ctx.restore();ctx.restore();
  }

  function oneMouthSack(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#4c4536');horizon(ctx);ellipse(ctx,300,256,112,12,'#18231a88');}
    const fill=ramp(t,.30,1.38),tie=ramp(t,1.48,2.83),mouth=43-28*tie,bloat=17*fill;
    const cloth=ctx.createLinearGradient(204,116,396,223);cloth.addColorStop(0,'#9d845d');cloth.addColorStop(.4,'#d2b987');cloth.addColorStop(1,'#836d50');
    // A stitched, closed-bottom sack stands upright. Only the top
    // aperture contracts as a cord pulls around it.
    const outline=`M${300-mouth} 93 Q${300-mouth-9} 112 ${251-bloat*.6} 143
      Q${216-bloat} 191 ${219-bloat*.5} 223
      Q${233-bloat*.6} 247 274 251 Q299 258 325 251 Q${366+bloat*.7} 249 ${381+bloat*.5} 225
      Q${385+bloat} 184 ${349+bloat*.6} 142 Q${300+mouth+9} 111 ${300+mouth} 93 Z`;
    shape(ctx,outline,cloth,'#d9bf8e',1.8);
    ctx.save();ctx.clip(new Path2D(outline));
    for(let k=0;k<35;k++){
      let x=213+k*5;shape(ctx,`M${x} 103 Q${x+6} 185 ${x-2} 252`,null,'#e3d0a033',.8);
    }
    for(let k=0;k<30;k++){
      let y=103+k*5;shape(ctx,`M204 ${y} Q300 ${y+8} 396 ${y}`,null,'#715f4430',1);
    }
    for(let n=0;n<7;n++){let x=254+n*15;shape(ctx,`M${300-mouth+n*(2*mouth)/6} 96 Q${x+(n-3)*5} 148 ${x} 206 Q${x+(n-3)*4} 232 ${x} 247`,null,n%2?'#dfc69a':'#8d7352',1.55);}
    shape(ctx,'M237 233 Q300 244 364 233',null,'#8a6c4e',2.1);
    for(let j=0;j<16;j++){const x=241+j*7,y=235+4*Math.sin(j*Math.PI/15);shape(ctx,`M${x} ${y} l4 2`,null,'#e2cba0',1.45);}
    ctx.restore();
    const rim=ctx.createLinearGradient(0,74,0,108);rim.addColorStop(0,'#c9b084');rim.addColorStop(1,'#9e8761');
    ellipse(ctx,300,92,mouth,11-7*tie,rim);
    ellipse(ctx,300,91,mouth*.86,7-5*tie,'#5f523b');
    if(fill>.25 && tie<.78){for(let j=0;j<13;j++)ellipse(ctx,300+(j*17%49-24)*(1-tie*.85),92+(j*7%7-3)*(1-tie),2.6,1.65,['#edcc88','#cfa867','#e5be78'][j%3]);}
    // Pouring phase: a compact grain dish is naturally tilted above
    // the open mouth; falling grains stop before the mouth is tied.
    if(scenery&&t<1.65){
      const pour=ramp(t,.12,.47),away=ramp(t,1.27,1.65),bx=195+14*pour-93*away,by=46-8*pour-10*away;
      ctx.save();ctx.translate(bx,by);ctx.rotate(.04+.64*pour-.55*away);
      shape(ctx,'M-58 -9 Q-52 19 -2 25 Q47 23 58 -9 Z','#aa8a5e','#e2c79a',1.6);ellipse(ctx,0,-9,58,10,'#d2b78b');ellipse(ctx,0,-10,48,7,'#6a563c');
      for(let i=0;i<18;i++)ellipse(ctx,-41+i*5+(i%3),-10+(i%3-1)*3,2.6,1.7,['#e1bb76','#edd398','#bd995e'][i%3]);
      shape(ctx,'M-140 -35 L-66 -10 Q-56 -18 -44 -12 L-34 -4 Q-27 4 -36 8 L-48 5 Q-49 18 -62 16 L-86 9 L-140 -7 Z','#d7b18b','#a98363',1.5);
      shape(ctx,'M-48 6 q-7 4 -13 1 M-45 11 q-8 6 -15 2',null,'#ae8a6d',1.2);
      ctx.restore();
      if(pour>.4&&away<.6){
        for(let j=0;j<12;j++){
          const f=(t*1.9+j*.083)%1;
          ellipse(ctx,260+34*f+Math.sin(j*3+f*6)*5,49+38*f+9*f*f,2.8,1.7,['#d8b46f','#edcc88','#cfa867'][j%3]);
        }
      }
    }
    if(t>1.35){
      for(let j=0;j<3;j++){
        const y=106+j*4;
        shape(ctx,`M${300-mouth-3} ${y} Q300 ${y+11} ${300+mouth+3} ${y}`,null,'#6d5132',5);
        shape(ctx,`M${300-mouth-3} ${y-1} Q300 ${y+9} ${300+mouth+3} ${y-1}`,null,'#d0a86f',2.6);
      }
      const handAway=ramp(t,2.76,3.18);
      for(const side of [-1,1]){
        const x=300+side*(51+44*tie),hy=112-8*tie;
        if(scenery&&handAway<1){
          shape(ctx,`M${300+side*mouth} 112 Q${300+side*36} 121 ${x} ${hy}`,null,'#7f5e35',4.8);
          shape(ctx,`M${300+side*mouth} 111 Q${300+side*36} 120 ${x} ${hy-1}`,null,'#d3ad76',2.8);
          ctx.save();ctx.globalAlpha=1-handAway;ctx.translate(x,hy);ctx.scale(side,1);
          shape(ctx,'M130 -33 L63 -17 Q42 -18 21 -16 L5 -16 Q-11 -12 -10 -4 Q-5 3 9 2 Q-3 13 9 19 L23 18 L55 8 L130 0Z','#d6b38f','#a98767',1.4);
          shape(ctx,'M3 3 q9 -3 17 0 M7 10 q10 -2 18 0',null,'#a78062',1.2);ctx.restore();
        }
      }
      if(tie>.65){
        const m=ramp(t,2.1,2.82);
        ctx.save();ctx.globalAlpha=m;
        shape(ctx,'M300 115 Q274 89 265 102 Q251 116 300 115 Q326 91 337 103 Q350 116 300 115 M300 115 Q282 136 273 140 M300 115 Q307 133 323 141',null,'#785636',5);
        shape(ctx,'M300 113 Q274 89 265 102 Q251 116 300 115 Q326 91 337 103 Q350 116 300 115 M300 115 Q282 136 273 140 M300 115 Q307 133 323 141',null,'#d9b27b',2.7);
        ellipse(ctx,300,115,6,4.4,'#b28651');ctx.restore();
      }
    }
  }
  function blueBronzeGui(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#3a4b40');horizon(ctx);ellipse(ctx,300,259,171,12,'#17231b88');}
    const bronze=ctx.createLinearGradient(170,83,429,203);
    bronze.addColorStop(0,'#465f51');bronze.addColorStop(.22,'#799680');bronze.addColorStop(.46,'#b2b78a');bronze.addColorStop(.70,'#728d79');bronze.addColorStop(1,'#405a4c');
    // The gui has a wide round belly, paired handles and a low
    // circular foot: no tall stem, open spout or tripod legs.
    shape(ctx,'M211 224 Q300 204 389 224 L382 246 Q300 263 218 246 Z',bronze,'#b9b68c',2);
    ellipse(ctx,300,245,85,12,'#61796a');shape(ctx,'M218 243 Q300 258 382 243',null,'#d1c49c',1.8);
    const belly='M172 117 Q176 179 214 204 Q246 233 300 234 Q354 233 386 204 Q424 179 428 117 Z';
    shape(ctx,belly,bronze,'#c8be95',2.2);
    // Cast loop handles accented at their inner edges, attached to
    // the shoulders and body rather than floating separately.
    for(const [side,sx] of [[-1,185],[1,415]]){
      ctx.save();ctx.translate(sx,143);ctx.scale(side,1);
      shape(ctx,'M-4 -24 Q35 -37 56 -12 Q74 16 48 36 Q29 50 4 28',null,'#8ba185',15);
      shape(ctx,'M-4 -24 Q35 -37 56 -12 Q74 16 48 36 Q29 50 4 28',null,'#c0bb8f',2.6);
      ellipse(ctx,2,-20,13,8,'#8d9e7c');ellipse(ctx,1,28,13,9,'#829980');ctx.restore();
    }
    // Patinated metal surface and shallow cast ornament below the rim.
    ctx.save();ctx.clip(new Path2D(belly));
    for(let n=0;n<70;n++){
      const x=176+(n*41)%248,y=130+(n*19)%95;
      ellipse(ctx,x,y,2+n%4,1+n%3,n%3?'#324d3f20':'#d7c58e24');
    }
    shape(ctx,'M177 149 Q300 183 423 149 M184 174 Q300 207 416 174',null,'#d1be91',2);
    for(let n=0;n<13;n++){
      const x=190+n*18,y=151+21*Math.sin(n*Math.PI/12);
      shape(ctx,`M${x-6} ${y} q9 -8 15 2 q-8 4 -11 7 q3 7 12 5`,null,'#516e5d',1.7);
      ellipse(ctx,x+3,y+4,1.6,1.5,'#b8b98b');
    }
    shape(ctx,'M218 209 Q300 229 382 209',null,'#b7b38b',1.5);
    ctx.restore();
    const rim=ctx.createLinearGradient(0,97,0,138);rim.addColorStop(0,'#c9c49a');rim.addColorStop(1,'#748b72');
    ellipse(ctx,300,117,128,29,rim);ellipse(ctx,300,117,113,21,'#415347');
    const serving=ramp(t,.45,2.5),height=serving*18;
    // A mound of cooked grain becomes visible inside the wide mouth.
    shape(ctx,`M216 119 Q239 ${113-height} 265 ${114-height*.85} Q296 ${106-height} 321 ${114-height} Q364 ${114-height*.55} 384 119 Q300 139 216 119Z`,'#d3ba83');
    for(let n=0;n<50;n++){
      if(n>12+serving*38)break;
      const x=220+(n*23)%160,y=115-(n*13%14)*serving+(n%3)*2;
      ctx.save();ctx.translate(x,y);ctx.rotate((n%5-2)*.20);ellipse(ctx,0,0,3.8,2.2,['#ead5a0','#cdb37f','#e0c895'][n%3]);ctx.restore();
    }
    shape(ctx,'M174 116 Q300 151 426 116',null,'#d9c9a1',3.1);
    if(scenery && t<2.9){
      const pour=ramp(t,.16,.8),retreat=ramp(t,2.25,2.9);
      const x=408-45*pour+100*retreat,y=54+11*pour-45*retreat,rot=-.04-.48*pour+.35*retreat;
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      shape(ctx,'M-48 5 Q-47 23 0 25 Q40 23 48 5 Z','#ab8d63','#dec398',1.3);
      ellipse(ctx,0,5,49,12,'#d0b489');ellipse(ctx,0,4,42,8,'#796442');
      for(let n=0;n<17;n++)ellipse(ctx,-37+n*4.5,3+(n%3-1)*3,3.3,2,['#e4c98c','#ead39e','#ccaf77'][n%3]);
      shape(ctx,'M155 -41 L79 -16 Q54 -19 40 -13 L27 -8 Q20 1 31 5 L45 3 Q30 11 40 20 Q56 22 69 12 L104 4 L155 -8 Z','#d6b391','#a88769',1.4);
      shape(ctx,'M39 6 q10 -3 17 -1 M45 13 q9 -2 15 -3',null,'#ad8869',1.2);
      ctx.restore();
      if(pour>.4&&retreat<.5){
        for(let n=0;n<14;n++){const f=(t*1.8+n*.071)%1;ellipse(ctx,323-16*f+Math.sin(n*2.7+f*3)*7,66+48*f,3.0,2.0,['#e5cb91','#e9d6a4','#cfae74'][n%3]);}
      }
    }
  }

  function gatheringBird(ctx,x,y,t,scale=1,land=0,phase=0) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    const tone=animalTone(ctx,'#e7cf8e','#ae8a53',-43,36);
    // Short-tailed yellow birds, with visible individual feather shapes.
    shape(ctx,'M-28 5 L-63 23 L-49 28 L-31 18 L-44 35 L-25 29 L-9 17Z','#9f875c','#d8ba80',1.1);
    if(land<.98){
      ctx.save();ctx.translate(0,-12);ctx.rotate(-.48+.65*Math.sin(t*8+phase));
      for(let i=0;i<6;i++)furFeather(ctx,-3,-3,-1.6+i*.22,52+3*Math.sin(i),8,'#cab87e','#e9d5a0','#e2c98b');
      ctx.restore();}
    shape(ctx,'M-42 -8 Q-28 -35 9 -29 Q37 -30 47 -8 Q52 15 31 27 Q2 44 -28 25 Q-44 16 -42 -8Z',tone,'#f1d7a5',1.5);
    if(land>.8){
      shape(ctx,'M-24 -20 Q5 -27 25 -9 Q17 11 -21 18 Q-32 0 -24 -20Z','#a99158','#e0c58d',1);
      for(let i=0;i<5;i++)furFeather(ctx,7,-10,2.48+i*.11,34+i*2,5,'#c1ab70','#e6cd95','#d8be86');
    }
    shape(ctx,'M24 -13 Q13 -28 29 -42 Q49 -49 64 -33 Q77 -18 62 -5 Q45 10 24 -13Z','#dfc283','#efd7a4',1.35);
    shape(ctx,'M60 -27 L80 -18 L62 -12Z','#c4a267','#957647',.8);ellipse(ctx,52,-30,3.7,3.2,'#302b20');ellipse(ctx,53,-31,1,1,'#fff0cc');
    const down=14+18*land;
    for(const q of [-5,10])shape(ctx,`M${q} 23 l-2 ${down} l-12 0 m12 0 l13 1`,null,'#b99c67',3.1);
    ctx.restore();
  }

  function gatheringBirds(ctx,t,scenery=true) {
    if(scenery){
      backdrop(ctx,'#3b4d3b');horizon(ctx);
      ellipse(ctx,303,262,114,9,'#111d1688');}
    const wood=animalTone(ctx,'#bba17c','#79654b',75,263);
    // A real branching shrub/tree, with the perches at exact feet positions.
    shape(ctx,'M280 260 Q286 201 278 160 Q266 116 284 82 L302 77 Q301 121 310 160 Q313 213 318 260 Q300 269 280 260Z',wood,'#c4ab84',1.5);
    shape(ctx,'M291 211 Q271 168 242 148 Q216 135 164 144 L165 134 Q219 125 246 138 Q278 150 294 168Z',wood,'#d1b58a',1.35);
    shape(ctx,'M300 167 Q333 117 371 111 Q405 102 436 113 L434 123 Q401 117 375 122 Q337 132 304 184Z',wood,'#d1b58a',1.35);
    shape(ctx,'M285 112 Q262 84 234 83 L205 89 L202 81 Q246 71 265 82 Q283 91 291 103Z',wood,'#c6aa83',1.25);
    shape(ctx,'M296 99 Q309 73 341 63 L368 59 L372 68 Q326 72 306 100Z',wood,'#c6aa83',1.25);
    shape(ctx,'M291 251 Q272 258 254 262 M308 249 Q333 256 350 261 M292 224 V250',null,'#a18563',2);
    // Restrained leaves keep the terminal branch positions visible.
    const leaves=[[172,127,26,14],[194,126,26,15],[224,119,24,13],[213,71,22,12],[238,64,25,14],[267,74,18,11],[332,51,23,13],[367,50,25,12],[389,95,24,13],[431,101,25,13],[407,87,20,12]];
    for(let i=0;i<leaves.length;i++){const [x,y,a,b]=leaves[i];ellipse(ctx,x,y,a,b,i%3===0?'#7f986e':'#637d59');}
    // Three separate birds approach from different sides and settle one after another.
    const records=[
      [80,70,190,105,.1,1.22,.60,0],
      [528,64,387,82,.48,1.93,.57,2],
      [487,70,248,50,1.1,2.73,.47,4],
    ];
    for(const [sx,sy,tx,ty,begin,end,size,phase] of records){
      const land=ramp(t,begin,end),x=sx+(tx-sx)*land,y=sy+(ty-sy)*land-7*Math.sin(land*Math.PI);
      gatheringBird(ctx,x,y,t,size,land,phase);
    }
  }

  function granaryStorage(ctx,t,scenery=true){
    const fill=ramp(t,.4,2.0), open=ramp(t,.15,.85),close=ramp(t,2.2,3.15);
    if(scenery){
      backdrop(ctx,'#46513b');horizon(ctx);
      ellipse(ctx,300,258,177,14,'#17221999');
      for(let i=0;i<7;i++){let x=92+i*9, y=174+i%3*8;shape(ctx,`M${x} 247 Q${x+2} 218 ${x} ${y}`,null,'#9a9e65',1.7);for(let k=0;k<4;k++)ellipse(ctx,x+(k%2?4:-4),y+k*8,2.7,5.5,'#c6bc7d');}
    }
    // Cutaway of a grain store, with the roof, door and storage pit visible together.
    shape(ctx,'M174 101 L426 101 L426 225 L174 225 Z',objectFinish(ctx,174,0,426,0,[[0,'#9b754d'],[.5,'#c7a676'],[1,'#8b6a47']]),'#e3bf85',2);
    for(let i=1;i<6;i++){const x=174+i*42;shape(ctx,`M${x} 104 V224`,null,'#805d3c',1.4);}
    shape(ctx,'M158 102 L300 27 L442 102 Z','#98764b','#dec391',3);
    shape(ctx,'M171 96 L300 38 L429 96 Z','#d0b37e','#f0d6a4',1.8);
    for(let i=0;i<7;i++){const u=(i+1)/8;shape(ctx,`M300 39 L${184+232*u} 94`,null,'#98774e',1.5);}
    shape(ctx,'M247 113 H353 V225 H247 Z','#493b2c','#d1ad73',4);
    // The granary has a recessed floor inside the doorway. Show the grain piled in
    // this interior bin above the outer threshold, so the action reads as storage.
    shape(ctx,'M252 212 L348 212 L360 223 H240 Z','#75563a','#c7a574',1.8);
    ellipse(ctx,300,205,46,9,'#382b20');
    const gy=205-3*fill;
    shape(ctx,`M255 207 Q269 ${193-8*fill} 288 ${193-19*fill} Q318 ${199-12*fill} 345 207 Q300 221 255 207 Z`,'#caa465','#f0d394',1.4);
    for(let i=0;i<54;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/54),px=300+Math.cos(a)*39*r,py=gy+Math.sin(a)*(7+6*fill)*r;ctx.save();ctx.translate(px,py);ctx.rotate(a);ellipse(ctx,0,0,2.5,1.05,i%3?'#e7ca8c':'#b48b52');ctx.restore();}
    shape(ctx,'M243 221 H357 L362 231 H238 Z','#bda071','#ecd09a',2);
    // The hinged door remains partly ajar at the last pose, preserving the visible grain.
    const angle=62*(open-close*.42),dw=53-0.65*angle;
    shape(ctx,`M247 115 L${247+dw} ${117+angle*.13} L${247+dw} ${218-angle*.10} L247 221 Z`,'#af8756','#e0be87',2);
    for(let i=1;i<4;i++){const xx=247+dw*i/4;shape(ctx,`M${xx} ${116+i*angle*.025} V${220-i*angle*.021}`,null,'#80613e',1.5);}
    // A carrier tips grain from a wicker scoop; its mouth points directly into the bin.
    if(scenery){
      const a=ramp(t,.3,1.05),b=ramp(t,2.05,2.65);
      ctx.save();ctx.translate(403-57*a+41*b,143+14*a-27*b);ctx.rotate(.18-.92*a+.92*b);
      shape(ctx,'M-47 -16 Q-12 -31 39 -14 L33 15 Q-10 28 -43 9Z','#b48d59','#e7ca8e',2);
      ellipse(ctx,-4,-16,43,10,'#e3c38a');ellipse(ctx,-4,-16,37,7,'#c49c64');
      for(let i=0;i<25;i++)ellipse(ctx,-39+i*3.0,-15+(i*7%5),1.9,1.2,'#f0d69c');
      for(let i=0;i<9;i++)shape(ctx,`M${-36+i*8} -6 l2 15`,null,'#8e6c44',1.2);
      objectHand(ctx,29,5,.18,.86);ctx.restore();
      if(t>.8&&t<2.2){for(let i=0;i<19;i++){const q=(t*2+i*.093)%1;ellipse(ctx,311-11*q+Math.sin(i)*5,163+41*q,2.1,1.6,i%2?'#e8c884':'#bd965b');}}
    }
  }

  function eveBronzeCup(ctx,x,y,s=1,style='tall'){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    if(style==='tall'){
      shape(ctx,'M-54 -91 Q-48 -65 -35 -40 L-48 30 Q-51 47 -36 56 L36 56 Q51 47 48 30 L35 -40 Q48 -65 54 -91 Z',objectFinish(ctx,-54,0,54,0,[[0,'#48685b'],[.25,'#a2ab80'],[.53,'#627e6a'],[.85,'#405a4d'],[1,'#799782']]),'#c5b47c',2.1);
      ellipse(ctx,0,-91,54,11,'#c6b785');ellipse(ctx,0,-91,45,7,'#3f574d');
      for(let i=0;i<9;i++){let x=-36+i*9;shape(ctx,`M${x} -67 l4 24 l4 -24Z`,null,'#c5b37c',1);}
      shape(ctx,'M-39 -33 Q0 -22 39 -33 M-44 7 Q0 17 44 7 M-46 15 Q0 25 46 15',null,'#a8b293',2);
      for(let i=0;i<7;i++){let x=-31+i*10;shape(ctx,`M${x} -4 l4 -6 4 6 -4 6Z`,null,'#c5b37c',1.5);}
      ellipse(ctx,0,55,37,7,'#8a9b76');ellipse(ctx,0,54,30,4,'#607764');
    } else {
      shape(ctx,'M-33 -68 L-29 -39 Q-67 -18 -60 28 Q-55 56 -27 65 H27 Q55 56 60 28 Q67 -18 29 -39 L33 -68 Z',objectFinish(ctx,-60,0,60,0,[[0,'#557366'],[.35,'#a2b08c'],[.6,'#668978'],[1,'#45675a']]),'#c7bb86',2);
      ellipse(ctx,0,-68,33,9,'#bdb78a');ellipse(ctx,0,-68,27,5,'#394e45');
      shape(ctx,'M-28 -39 Q0 -27 28 -39 M-46 -7 Q0 5 46 -7 M-57 11 Q0 31 57 11 M-52 35 Q0 52 52 35',null,'#c0b684',2);
      for(let i=0;i<9;i++){const x=-38+i*9.5;shape(ctx,`M${x} 17 q4 -6 8 0 q-4 7 -8 0Z`,null,'#d5bf89',1.3);}
      shape(ctx,'M-27 65 H27 L35 74 H-35Z','#778f7a','#c7b987',1.8);
      ellipse(ctx,0,73,35,5,'#819680');
    }
    ctx.restore();
  }

  function vesselHonoring(ctx,t,scenery=true){
    const q=ramp(t,.3,2.6),y=165-53*q;
    if(scenery){
      backdrop(ctx,'#434a3b');horizon(ctx);
      ellipse(ctx,300,267,162,13,'#15201977');
      // Full ceremonial attendant, arms reappear beneath the raised vessel.
      shape(ctx,'M204 265 Q213 209 239 195 L361 195 Q387 209 396 265 Z','#756b52','#b69f78',2);
      shape(ctx,'M244 208 L300 250 L355 208 L337 193 L300 225 L264 193Z','#e2c28b','#9f7c50',1.5);
    }
    // Both palms actually support the lower flared portion throughout the lift.
    ctx.save();ctx.translate(300,y+37);
    shape(ctx,'M-86 82 Q-91 50 -76 20 L-48 -5 Q-39 -13 -24 -1 L-32 13 Q-45 13 -48 25 L-27 28 Q-17 37 -25 46 Q-34 51 -47 44 L-48 82Z','#d8b88c','#a87e54',1.7);
    shape(ctx,'M86 82 Q91 50 76 20 L48 -5 Q39 -13 24 -1 L32 13 Q45 13 48 25 L27 28 Q17 37 25 46 Q34 51 47 44 L48 82Z','#d8b88c','#a87e54',1.7);
    shape(ctx,'M-86 82 Q-64 62 -48 74 L-48 94 L-86 94Z','#8f8a65','#c5ae79',1.2);
    shape(ctx,'M86 82 Q64 62 48 74 L48 94 L86 94Z','#8f8a65','#c5ae79',1.2);
    ctx.restore();
    eveBronzeCup(ctx,300,y,1.02,'tall');
    // The palms overlap the bronze on both sides, rather than floating next to it.
    for(const sign of [-1,1]){ctx.save();ctx.translate(300+sign*40,y+30);ctx.scale(sign,1);shape(ctx,'M1 -6 Q18 -8 20 0 L18 12 Q5 18 -6 10 L-7 3Z','#d8b88c','#a87e54',1.4);shape(ctx,'M-1 3 L15 2 M1 7 L14 7',null,'#a87e54',1);ctx.restore();}
  }

  function ritualSetting(ctx,t,scenery=true){
    const down=ramp(t,.3,1.85),retreat=ramp(t,2,3.05),y=96+31*down;
    if(scenery){
      backdrop(ctx,'#4a4637');horizon(ctx);
      ellipse(ctx,300,269,176,17,'#14201c99');
      // A distant architectural frame gives this ritual a distinct stationary setting.
      shape(ctx,'M126 49 L300 23 L474 49 L465 58 L300 37 L135 58Z','#887858','#b99c68',1.8);
      shape(ctx,'M143 59 H156 V204 H143 Z M444 59 H457 V204 H444 Z','#816b4e','#b69a68',1.4);
    }
    // A low legged offering table: this remains in the subject as the lower stroke.
    shape(ctx,'M160 207 L440 207 L429 224 L171 224 Z',objectFinish(ctx,160,207,440,207,[[0,'#886442'],[.5,'#c7a571'],[1,'#906d45']]),'#dec08d',2);
    shape(ctx,'M176 224 H194 L190 268 H170 Z M406 224 H424 L430 268 H410Z','#96734c','#d2aa76',1.8);
    shape(ctx,'M171 201 H429 L440 207 H160 Z','#d6b786','#e5c994',1.4);
    for(let i=0;i<10;i++)shape(ctx,`M${178+i*24} 215 h12`,null,'#82613e',1);
    if(scenery){
      const lx=251-106*retreat,rx=349+106*retreat,hy=y+25+13*retreat;
      ctx.save();ctx.translate(lx,hy);ctx.scale(-1,1);objectHand(ctx,0,0,-.1,1);ctx.restore();
      objectHand(ctx,rx,hy,.1,1);
      if(down>.8){ellipse(ctx,300,201,53,6,'#453a2c88');}
    }
    eveBronzeCup(ctx,300,y,1,'round');
    // Foreground shallow cups distinguish a ceremonial altar from a simple vessel illustration.
    if(scenery){
      shape(ctx,'M197 185 Q210 207 230 185Z','#a29c7a','#d9c48c',1.5);ellipse(ctx,213.5,185,16.5,4,'#846b49');
      shape(ctx,'M370 185 Q387 207 403 185Z','#a29c7a','#d9c48c',1.5);ellipse(ctx,386.5,185,16.5,4,'#846b49');
    }
  }


  // New scenes retain the original Canvas coordinate system and drawSubject
  // semantics. The palette and outline treatments match the earlier lessons.
  function r27line(ctx, points, width, color) {
    ctx.beginPath(); ctx.moveTo(points[0][0],points[0][1]);
    for(const p of points.slice(1))ctx.lineTo(p[0],p[1]);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
  }
  function r27head(ctx,x,y,t=0,talk=false) {
    shape(ctx,`M${x-18} ${y-8} Q${x-19} ${y-27} ${x} ${y-30} Q${x+21} ${y-28} ${x+21} ${y-9} L${x+26} ${y+1} L${x+19} ${y+4} L${x+18} ${y+13} Q${x+13} ${y+22} ${x-5} ${y+18} L${x-10} ${y+27} H${x-20} L${x-12} ${y+10} Q${x-19} ${y+4} ${x-18} ${y-8}Z`,'#d7b08c','#c09570',1.15);
    shape(ctx,`M${x-18} ${y+2} Q${x-37} ${y-25} ${x-7} ${y-32} Q${x+20} ${y-34} ${x+22} ${y-13} Q${x+8} ${y-19} ${x+2} ${y-22} Q${x-3} ${y-8} ${x-12} ${y-5} L${x-12} ${y+8} Z`,'#342f25','#69563b',1.15);
    ellipse(ctx,x-6,y-31,8,5,'#342f25');
    shape(ctx,`M${x-11} ${y-13} Q${x-16} ${y-4} ${x-10} ${y+2}`,null,'#ad805e',1.1);
    shape(ctx,`M${x+7} ${y-7} l8 -1`,null,'#5a4a39',1.35);
    ellipse(ctx,x+12,y-4,1.9,1.7,'#352c24');
    if(talk){ellipse(ctx,x+18,y+9,3.7,1.4+2.0*Math.abs(Math.sin(t*8)),'#694935');}
    else shape(ctx,`M${x+14} ${y+9} l6 0`,null,'#845b46',1.3);
  }
  function r27hand(ctx,x,y,angle=0,open=true,fill='#d9b18b') {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,open?'M-11 -6 Q-4 -8 2 -6 L9 -10 Q13 -12 14 -8 L9 -4 L20 -4 Q24 -2 21 1 L9 4 L19 4 Q22 6 19 8 L6 10 Q-3 11 -12 4Z':'M-11 -6 L6 -7 Q11 -6 12 0 L10 7 Q4 12 -5 9 L-12 5Z',fill,'#b38562',1.1);
    shape(ctx,'M1 0 L10 1 M-1 4 L8 6',null,'#ae825e',.9);ctx.restore();
  }
  function r27altar(ctx,x,y,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    // A wood spirit tablet and broad altar, stable feet and visible joinery.
    shape(ctx,'M-32 -134 Q-22 -151 0 -153 Q22 -151 33 -134 L33 -43 L-33 -43 Z','#8f6f4d','#d8b382',1.6);
    shape(ctx,'M-24 -130 Q0 -151 24 -130 V-50 H-24 Z','#ba9768','#dec195',1.1);
    shape(ctx,'M-14 -116 Q-4 -111 -11 -100 M12 -118 Q5 -95 13 -83 M-16 -81 Q-4 -71 -11 -61',null,'#d1ae78',1);
    shape(ctx,'M-48 -43 H48 L58 -33 H-58Z','#c7a872','#e3c79c',1.6);
    shape(ctx,'M-58 -33 H58 V-22 H-58Z','#97734d','#e2c197',1.3);
    shape(ctx,'M-45 -23 H-31 L-34 0 H-48Z M31 -23 H45 L48 0 H34Z','#947451','#cfaa79',1.5);
    ctx.restore();
  }
  function ritualPrayer(ctx,t,scenery=true) {
    const lift=ramp(t,.3,1.5),nod=Math.sin(t*2.6)*2;
    if(scenery){backdrop(ctx,'#454438');horizon(ctx);ellipse(ctx,300,258,176,9,'#18251d88');}
    r27altar(ctx,391,248,1.16);
    // Bent knees, seated hips and feet resting on the earth, open mouth
    // addresses the tablet. Hands rise together but stay articulated.
    const x=210,y=128;
    shape(ctx,'M206 190 Q221 184 253 196 L277 227 Q277 246 251 247 H174 Q163 243 174 234 L202 228Z','#7b7255','#b1a37e',1.65);
    shape(ctx,'M174 234 Q190 228 202 228 L207 241 Q190 250 163 246 Q157 244 161 240Z','#b5a58b','#dac9ae',1.35);
    shape(ctx,'M239 216 Q261 211 271 223 L284 241 Q287 248 273 250 H230 Q223 247 232 239 L249 237Z','#a3956e','#c9b58a',1.2);
    const coat=animalTone(ctx,'#a5ab88','#6e785b',115,220);
    shape(ctx,`M191 147 Q210 142 231 151 L249 205 Q228 224 190 209 L175 179 Q172 156 191 147Z`,coat,'#d5c6a5',1.6);
    shape(ctx,'M194 148 L210 170 L228 151 M210 170 L202 207 M186 179 L231 184',null,'#e4d1ad',1.4);
    r27head(ctx,214+nod,y+nod,t,true);
    let hx=271+lift*12,hy=190-lift*52;
    r27line(ctx,[[192,168],[184,194],[hx-4,hy+9]],12,'#8f9875');
    r27line(ctx,[[191,168],[183,193],[hx-6,hy+9]],3.0,'#b1b592');
    r27line(ctx,[[228,169],[240,190],[hx-3,hy+5]],13,'#a9ad8d');
    r27hand(ctx,hx,hy,-.55,true);
    r27hand(ctx,hx-5,hy+5,-.55,true,'#c9a47d');
    if(scenery && lift>.7){for(let i=0;i<3;i++){const a=(t*1.3+i*.23)%1;ctx.save();ctx.globalAlpha=.5*(1-a);shape(ctx,`M${244+a*39} ${137-i*8-a*2} q12 -5 22 0`,null,'#e4cda4',1.4);ctx.restore();}}
  }
  function r27grainBowl(ctx,x,y,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    shape(ctx,'M-27 0 Q-21 26 0 30 Q21 26 27 0Z','#9c865d','#dac89b',1.6);
    ellipse(ctx,0,0,28,9,'#d5b57b');
    ellipse(ctx,0,-1,24,6.4,'#f0d290');
    for(let i=0;i<28;i++){const xx=(i*19)%43-21, yy=(i*13)%9-4;ellipse(ctx,xx,yy,2.3,1.25,i%2?'#e5bb69':'#bc9656');}
    shape(ctx,'M-6 28 H6 L8 43 L21 48 V52 H-21 V48 L-8 43Z','#b0905e','#dec795',1.4);
    shape(ctx,'M-18 49 H18 M-24 10 Q1 15 23 10',null,'#e4bd87',1.2);
    ctx.restore();
  }
  function r27walker(ctx,x,y,phase,load=false,facing=1,coat='#8d9c80',bow=0,size=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(facing*size,size);
    const stride=Math.sin(phase*turn),lift=Math.max(0,stride),other=Math.max(0,-stride);
    const pelvis=[-4,-75], knee1=[-14+stride*7,-40-other*7],foot1=[-18-stride*16,-3-other*10];
    const knee2=[9-stride*7,-39-lift*7],foot2=[14+stride*16,-3-lift*10];
    r27line(ctx,[pelvis,knee1,foot1],13,'#796d53');r27line(ctx,[pelvis,knee2,foot2],13,'#a19573');
    for(const p of [foot1,foot2])shape(ctx,`M${p[0]-5} ${p[1]-4} L${p[0]+7} ${p[1]-3} L${p[0]+17} ${p[1]+1} Q${p[0]+17} ${p[1]+6} ${p[0]+6} ${p[1]+6} H${p[0]-6}Z`,'#bbb399','#daceb8',1);
    ctx.rotate(bow);
    shape(ctx,'M-22 -132 Q-2 -139 15 -127 L23 -76 Q-6 -61 -25 -78 L-33 -116 Q-32 -128 -22 -132Z',coat,'#d4c49e',1.6);
    shape(ctx,'M-18 -132 L-3 -111 L12 -128 M-3 -110 L-7 -78 M-24 -89 L19 -89',null,'#d8c7a2',1.4);
    r27head(ctx,-1,-153);
    if(load){
      r27line(ctx,[[-12,-118],[5,-93],[35,-94]],13,'#7e896c');
      r27line(ctx,[[12,-118],[29,-101],[48,-100]],13,coat);
      r27grainBowl(ctx,53,-141,.67);
      r27hand(ctx,43,-105,-.08,false);r27hand(ctx,63,-108,Math.PI,false);
    }else{
      const d=Math.sin(phase*turn);
      r27line(ctx,[[9,-119],[27,-105],[37,-105+bow*19]],12,coat);
      r27line(ctx,[[-9,-119],[9,-102],[34,-105+bow*19]],12,'#79896d');
      r27hand(ctx,38,-104+bow*19,0,true);
    }
    ctx.restore();
  }
  function ascendOffer(ctx,t,scenery=true) {
    const step=ramp(t,.2,2.8);
    const sx=155+step*202,sy=252-step*89;
    if(scenery){backdrop(ctx,'#3e4537');horizon(ctx);}
    // Brick platform: each tread is large enough to bear a foot, with risers
    // drawn separately so the elevation change is visible even before words.
    for(let i=0;i<4;i++){
      const x=130+i*65,y=252-i*29;
      shape(ctx,`M${x} ${y} H520 L543 ${y+11} H${x+13}Z`,'#b29c73','#d6c49d',1.1);
      shape(ctx,`M${x+13} ${y+11} H543 V${y+35} H${x+13}Z`,'#7c7156','#b39f76',1.2);
      for(let j=0;j<4;j++){const xx=x+19+j*(520-x)/4;shape(ctx,`M${xx} ${y+14} v18`,null,'#958669',.9);}
    }
    // Actual supporting level rises in steps; slight upward lift during a
    // transition communicates weight transfer without floating above the path.
    const progress=step*3;const level=Math.floor(progress+1e-6);const f=progress-level;
    const yy=252-level*29-Math.max(0,(f-.58)/.42)*29;
    r27walker(ctx,sx,yy,progress*1.0,true,1,'#a0a88a',0,.78);
    if(scenery){
      shape(ctx,'M455 121 H492 V153 H455Z','#998368','#d5bf93',1.2);
      shape(ctx,'M442 151 H507 L514 159 H436Z','#b99866','#dcca9d',1.3);
    }
  }
  function welcomeGuest(ctx,t,scenery=true) {
    const approach=ramp(t,.2,2.0),greet=ramp(t,2.0,2.9);
    if(scenery){backdrop(ctx,'#3d4536');horizon(ctx);
      ellipse(ctx,310,259,232,9,'#131c1580');}
    // The roof, open doorway and step provide real house context, not a
    // translated isolated outline. The figures remain under its overhang.
    shape(ctx,'M124 100 L319 26 L514 100 L494 107 L318 42 L144 112Z','#a27a52','#dec093',2);
    for(let i=0;i<11;i++){const x=151+i*31,y=91-Math.min(i,10-i)*10;shape(ctx,`M${x} ${y} l-10 14`,null,'#d2a977',1.6);}
    shape(ctx,'M164 101 H176 V245 H164Z M460 101 H474 V245 H460Z','#917654','#d9b585',1.5);
    if(scenery){shape(ctx,'M176 112 H460 V245 H176Z','#394638','#796f52',1.15);
      shape(ctx,'M227 119 H412 V245 H227Z','#253329','#9a835f',1.5);
      shape(ctx,'M202 246 H439 L460 260 H181Z','#a3936d','#cdba94',1.4);}
    // Visitor reaches the eaves, the host faces them and both bow with joined
    // hands extended. The visitor uses a contrasting robe.
    r27walker(ctx,94+approach*171,249,approach*2,false,1,'#9a8e70',greet*.17);
    r27walker(ctx,400-greet*17,246,0,false,-1,'#83a28c',greet*.17);
  }
  function burial(ctx,t,scenery=true) {
    const descend=ramp(t,.25,2.28),cover=ramp(t,2.45,3.36);
    if(scenery){backdrop(ctx,'#403e31');shape(ctx,'M0 142 Q140 112 299 136 T600 122 V300 H0Z','#2a392e');}
    // An archaeological-style earth section shows the rectangular burial pit.
    // No exposed body or injury: a woven wrapping covers the human form.
    const y=115+descend*124;
    shape(ctx,'M63 164 H182 V270 H420 V164 H539 V294 H63Z','#867457','#c3a980',1.65);
    for(const v of [183,419])shape(ctx,`M${v} 162 v108`,null,'#e4caa3',1.5);
    for(let i=0;i<65;i++){let xx=70+(i*31)%459,yy=173+(i*19)%112;if(xx<181||xx>421||yy>273)shape(ctx,`M${xx} ${yy} l${4+i%7} 1`,null,'#bca17a83',1.1);}
    if(scenery){shape(ctx,'M54 159 L190 159 L183 165 H68Z M419 159 H548 L532 166 H422Z','#8f9771','#bcbd8e',1.6);}
    // Supports and ropes track the actual rigid bier, descending together.
    r27line(ctx,[[188,89],[226,y+15]],2.7,'#d7c19a');
    r27line(ctx,[[412,89],[374,y+15]],2.7,'#d7c19a');
    shape(ctx,`M208 ${y+13} H392 V${y+23} H208Z`,'#bd9565','#e2c393',1.5);
    shape(ctx,`M210 ${y+23} h16 v8 h-16Z M374 ${y+23} h16 v8 h-16Z`,'#9d784e','#d3ac79',1.2);
    shape(ctx,`M230 ${y+12} Q215 ${y+8} 221 ${y-2} Q230 ${y-22} 249 ${y-9} L260 ${y-6} Q282 ${y-14} 312 ${y-9} L365 ${y-4} Q377 ${y-3} 384 ${y+12}Z`,'#bcb599','#e3d7b7',1.6);
    for(let i=0;i<13;i++){const xx=231+i*12;shape(ctx,`M${xx} ${y+2} l6 7`,null,'#968f76',.85);}
    for(const xx of [262,330,366])shape(ctx,`M${xx} ${y-5} V${y+12}`,null,'#b88963',2.1);
    // The two people stay beside the grave, hands grip the lowering ropes.
    r27walker(ctx,162,160,0,false,1,'#8c9b80',0,.68);
    r27walker(ctx,438,160,0,false,-1,'#aaa080',0,.68);
    if(!scenery){
      // Maintain the outer pit and bier as the real glyph's teaching subject.
      shape(ctx,`M182 266 H420`,null,'#c4ad81',1.9);
    }
    if(cover>0){
      ctx.save();ctx.globalAlpha=.82*cover;
      shape(ctx,`M183 270 L183 ${268-29*cover} Q240 ${260-19*cover} 300 ${266-26*cover} Q349 ${262-22*cover} 420 ${267-27*cover} V270Z`,'#a18c65','#dbc198',1.2);
      ctx.restore();
    }
  }

  function waistBraid(ctx,t,scenery=true){
    const wrap=ramp(t,.25,1.25),knot=ramp(t,1.28,2.55),end=1-knot;
    if(scenery){
      backdrop(ctx,'#4c493a');horizon(ctx);ellipse(ctx,300,270,100,13,'#19251c99');
      // A human in layered cloth robes, with the belt area left open for the action.
      shape(ctx,'M260 86 Q232 103 206 168 L235 195 L248 162 L226 255 Q302 276 374 255 L352 161 L365 195 L394 168 Q368 103 336 86 Z',objectFinish(ctx,226,0,374,0,[[0,'#77866e'],[.5,'#a4a58a'],[1,'#697b62']]),'#c4b999',2);
      shape(ctx,'M267 86 L300 140 L333 86 L344 106 L300 160 L254 106Z','#d6c9a9','#a19975',1.8);
      shape(ctx,'M300 160 L321 258 M258 200 Q248 232 251 255 M347 205 L356 254',null,'#d0d0b0',2);
      shape(ctx,'M284 70 H316 L318 92 Q300 107 282 92Z','#ceb28d','#b99a73',1.5);
      ellipse(ctx,300,48,26,35,'#ceb28d');shape(ctx,'M274 54 Q259 12 300 10 Q341 15 326 52 L319 35 Q299 31 279 40Z','#584d3a','#867d60',1.5);ellipse(ctx,291,56,2.4,2,'#5a4b38');ellipse(ctx,310,56,2.4,2,'#5a4b38');shape(ctx,'M293 72 Q300 75 307 72',null,'#957953',1.3);
    }
    // Belt ends pass one another at the front and form two distinct hanging tassels.
    const y=161, l=250-37*(1-wrap),r=350+37*(1-wrap);
    shape(ctx,`M${l} 153 Q300 145 ${r} 153 L${r} 170 Q300 178 ${l} 170Z`,'#ad8a56','#e6cc92',2);
    for(let i=0;i<18;i++){const x=l+(r-l)*(i+.5)/18;shape(ctx,`M${x-4} 155 l9 14 m-8 0 l7 -14`,null,i%2?'#d9b679':'#805e3e',1);}
    const lx=300-80*(1-wrap),rx=300+80*(1-wrap),ky=y+12;
    shape(ctx,`M${lx} ${ky-8} Q${lx-17} 199 ${275-40*end} 219 M${rx} ${ky-8} Q${rx+17} 199 ${325+40*end} 219`,null,'#d7b578',13);
    shape(ctx,`M${lx} ${ky-8} Q${lx-17} 199 ${275-40*end} 219 M${rx} ${ky-8} Q${rx+17} 199 ${325+40*end} 219`,null,'#96794e',2);
    shape(ctx,`M${lx} ${ky-8} Q300 ${156-24*knot} ${rx} ${ky+4} M${rx} ${ky-8} Q300 ${195+8*knot} ${lx} ${ky+5}`,null,'#e1c287',10);
    if(knot>.04){
      ctx.save();ctx.globalAlpha=knot;
      shape(ctx,'M300 173 Q274 147 267 172 Q266 186 289 180 L300 173 Q324 147 333 172 Q334 186 311 180 L300 173',null,'#e1c287',9);
      ellipse(ctx,300,174,9,7,'#a07b4a');shape(ctx,'M292 172 Q300 177 309 171',null,'#dfbb7e',1.3);ctx.restore();
    }
    for(const side of [-1,1]){const tx=300+side*(25+40*end);for(let i=0;i<5;i++)shape(ctx,`M${tx+(i-2)*2} 218 l${(i-2)*2} 14`,null,'#d9bf88',1.5);}
    if(scenery && t<2.95){
      const retreat=ramp(t,2.46,2.95),hx=lx-2-50*retreat,jx=rx+2+50*retreat;
      const yHand=ky+3+18*retreat, leftWrist=hx-32,rightWrist=jx+32;
      // The sleeves link the shoulders and actual wrists throughout the tying motion.
      shape(ctx,`M246 101 Q217 132 ${leftWrist-8} ${yHand-13} L${leftWrist+4} ${yHand+15} Q230 183 262 143Z`,'#89967b','#c4b999',1.8);
      shape(ctx,`M354 101 Q383 132 ${rightWrist+8} ${yHand-13} L${rightWrist-4} ${yHand+15} Q370 183 338 143Z`,'#89967b','#c4b999',1.8);
      ctx.save();ctx.translate(hx,yHand);ctx.scale(-1,1);objectHand(ctx,0,0,-.13,.49);ctx.restore();
      objectHand(ctx,jx,yHand,.13,.49);
    }
  }

  function treasureCowrie(ctx,x,y,scale=1){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    ellipse(ctx,0,0,16,9,'#82755a');
    ellipse(ctx,-1,-2,15,9.5,'#e3d1a3');
    ellipse(ctx,0,-2,11,5.8,'#ad9467');
    shape(ctx,'M-10 -2 Q0 -5 10 -2 Q0 1 -10 -2Z','#675a44');
    for(let i=0;i<5;i++)shape(ctx,`M${-8+i*4} -5 v6`,null,'#f4e4bc',1.2);ctx.restore();
  }
  function storedTreasure(ctx,t,scenery=true){
    const down=ramp(t,.25,1.75),cover=ramp(t,2.15,3.08);
    if(scenery){backdrop(ctx,'#424d37');horizon(ctx);ellipse(ctx,300,264,147,13,'#14201988');}
    // An open-roofed storage alcove, with a chest of valuables kept inside.
    shape(ctx,'M153 105 L447 105 L447 254 H153 Z','#69583c','#c6aa76',2);
    shape(ctx,'M163 126 H437 V245 H163Z','#473d2b','#99865b',1.5);
    shape(ctx,'M141 106 L300 30 L459 106 Z','#86744c','#e3c68c',2);
    shape(ctx,'M157 99 L300 40 L443 99Z','#af9464','#cbb279',2);
    for(let i=0;i<11;i++)shape(ctx,`M300 42 L${160+28*i} 99`,null,'#8d754e',1);
    for(const x of [155,430])shape(ctx,`M${x} 106 h15 v148 h-15Z`,'#ab8959','#d5ba83',1.5);
    shape(ctx,'M188 231 H412 L428 251 H172 Z','#b2935f','#dbc18b',2);
    shape(ctx,'M198 195 H402 L405 237 H195 Z',objectFinish(ctx,195,0,405,0,[[0,'#916b43'],[.5,'#c6a36d'],[1,'#916b43']]),'#d9ba82',1.8);
    shape(ctx,'M198 195 Q300 174 402 195 L394 209 H206Z','#5b4930','#e0c48d',2);
    // Lid held open behind the contents, so both forms of treasure remain legible.
    const dy=38-8*cover;
    shape(ctx,`M201 194 L201 ${194-dy} L397 ${194-dy} L399 194 Z`,'#906a42','#d7b87c',1.8);
    for(let i=0;i<8;i++){const x=214+i*24;shape(ctx,`M${x} ${195-dy} V190`,null,'#b88e57',1.4);}
    for(let i=0;i<8;i++){const x=228+i%4*48,y=195+Math.floor(i/4)*10;treasureCowrie(ctx,x,y,.93);}
    // A jade bi disc (not a golden coin), a string of jade beads and cowrie shells.
    ctx.save();ctx.translate(305,169);ctx.rotate(-.12);
    ellipse(ctx,0,0,39,25,'#7eac96');ellipse(ctx,0,0,30,19,'#567a67');ellipse(ctx,0,0,14,9,'#564a32');
    shape(ctx,'M-28 -7 Q0 -21 25 -9',null,'#bbd0b2',1.6);ctx.restore();
    const px=350-12*down,py=103+70*down;
    shape(ctx,`M${px} ${py} q-15 17 -1 33 q14 10 29 -8 q8 -12 -9 -25q-9 -5 -19 0Z`,null,'#a6a17e',2.2);
    for(let i=0;i<9;i++){let a=i*Math.PI*2/9;ellipse(ctx,px+12+15*Math.cos(a),py+17+13*Math.sin(a),4.5,3.3,i%2?'#adc3a2':'#78a78d');}
    if(scenery&&t<2.28)objectHand(ctx,px+14,py-3,-.2,.87);
    shape(ctx,'M285 217 H315 V230 H285 Z','#aeaa80','#ecce91',1.5);
  }

  function raisePillar(ctx,t,scenery=true){
    const q=ramp(t,.18,2.65),angle=-.93*(1-q),baseX=310,baseY=244,topX=baseX+175*Math.sin(angle),topY=baseY-175*Math.cos(angle);
    if(scenery){
      backdrop(ctx,'#48503c');horizon(ctx);ellipse(ctx,303,269,166,10,'#14221c77');
      // Partly built timber hall in the distance, emphasizing construction.
      shape(ctx,'M389 99 H502 L511 110 H379 Z','#a18b61','#d2ba89',1.8);
      for(const x of [393,484])shape(ctx,`M${x} 110 h13 v141 h-13Z`,'#806140','#c9aa77',1.6);
      shape(ctx,'M372 252 H518 L531 261 H359Z','#947346','#c5a272',1.5);
    }
    // Flat, recessed post socket in the ground, with the foot of the timber seated at its centre.
    shape(ctx,'M258 239 L362 239 L377 254 L243 254 Z','#b79b70','#dcc398',2);
    ellipse(ctx,310,245,21,8,'#493b2b');ellipse(ctx,310,246,15,4,'#2b2720');
    ctx.save();ctx.translate(baseX,baseY);ctx.rotate(angle);
    shape(ctx,'M-13 0 L-13 -174 L12 -174 L12 0 Q0 7 -13 0Z',objectFinish(ctx,-13,0,12,0,[[0,'#a77748'],[.45,'#d9ad70'],[1,'#87613e']]),'#e2bd83',2);
    ellipse(ctx,-.5,-174,12.5,4,'#e3bd82');
    for(let i=0;i<4;i++){let x=-10+i*6;shape(ctx,`M${x} -163 Q${x+3} -124 ${x} -70 T${x+2} -12`,null,'#9b7146',1);}
    ctx.restore();
    const hx=baseX+100*Math.sin(angle),hy=baseY-100*Math.cos(angle);
    const px=100+75*q,py=108-9*q;
    // A builder stays on the same ground level, stepping towards the post and gripping
    // its sides with hands at points tied to the rotating timber.
    shape(ctx,`M${px-20} ${py+27} Q${px+1} ${py+18} ${px+23} ${py+30} L${px+42} 216 L${px-33} 219 L${px-41} 186 Z`,'#899373','#c8b88a',2);
    shape(ctx,`M${px-28} 217 L${px-6} 217 L${px-10} 254 L${px-34} 254Z M${px+6} 216 L${px+28} 216 L${px+42} 254 L${px+19} 254Z`,'#b19b74','#d2b58b',1.5);
    shape(ctx,`M${px-39} 254 L${px-9} 254 L${px-4} 263 H${px-43}Z M${px+16} 254 L${px+42} 254 L${px+49} 263 H${px+15}Z`,'#665039','#c3a274',1.5);
    ellipse(ctx,px,py,19,24,'#d3b28a');shape(ctx,`M${px-25} ${py+1} Q${px-33} ${py-29} ${px-3} ${py-32} Q${px+28} ${py-31} ${px+20} ${py-3} L${px+10} ${py-14} Q${px-7} ${py-14} ${px-21} ${py+6}Z`,'#524832','#a5976c',1.4);
    ellipse(ctx,px+11,py+3,2.1,2,'#473f30');
    const hx2=baseX+65*Math.sin(angle),hy2=baseY-65*Math.cos(angle);
    shape(ctx,`M${px+16} ${py+35} Q${px+41} ${py+44} ${hx-11} ${hy-8} L${hx+3} ${hy+8} Q${px+43} ${py+76} ${px+6} ${py+57} Z`,'#a3ae8a','#ddd0a4',1.7);
    shape(ctx,`M${px+3} ${py+50} Q${px+47} ${py+91} ${hx2-9} ${hy2-6} L${hx2+2} ${hy2+9} Q${px+37} ${py+103} ${px-4} ${py+64} Z`,'#859373','#ddd0a4',1.7);
    for(const [x,y] of [[hx,hy],[hx2,hy2]]){ellipse(ctx,x,y,11,8,'#d4b58a');shape(ctx,`M${x-6} ${y-3} l11 2 m-11 2 l11 2`,null,'#a58159',1.3);}
  }


  function r27seasonTree(ctx,x,y,t) {
    const season=Math.min(3,Math.floor((t/3.4)*4));
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-11 0 Q-15 -56 -6 -126 L4 -126 Q1 -62 12 0Z','#91744f','#c8ab77',1.3);
    for(const [ex,ey] of [[-53,-104],[-28,-139],[32,-145],[63,-105],[5,-164],[-56,-72],[51,-70]]){
      r27line(ctx,[[0,-65],[ex*.45,ey*.85],[ex,ey]],5.5,'#937454');
      if(season!==3){
        const foliage=season===0?'#89a77b':season===1?'#678f63':'#c19758';
        ellipse(ctx,ex,ey,29,20,foliage);ellipse(ctx,ex-11,ey+3,19,14,foliage);
        for(let i=0;i<7;i++){
          const xx=ex+(i*14)%41-20,yy=ey+(i*13)%29-14;
          if(season===0){for(let q=0;q<5;q++){const a=q/5*turn;ellipse(ctx,xx+Math.cos(a)*3,yy+Math.sin(a)*3,2.6,2.2,'#e6c7bb');}ellipse(ctx,xx,yy,1.75,1.75,'#d4a76e');}
          else ellipse(ctx,xx,yy,3.5,1.6,season===1?'#a1bd85':'#e8b773');
        }
      }else{
        shape(ctx,`M${ex-11} ${ey+2} q10 -8 23 -2`,null,'#dbe2d5',3.5);
      }
    }
    if(season===3){shape(ctx,'M-25 1 Q-14 -8 -4 -3 Q12 -8 27 1Z','#cbd8cc');}
    if(season===2){
      for(let i=0;i<8;i++){const f=(t*.6+i*.113)%1;ellipse(ctx,(i*29)%80-42+8*Math.sin(f*8),-75+f*76,3,1.4,'#cb9c58');}
    }
    ctx.restore();
  }
  function annualRite(ctx,t,scenery=true) {
    const season=Math.min(3,Math.floor(t/3.4*4)),cycle=t/3.4;
    if(scenery){backdrop(ctx,['#486044','#4b5540','#514735','#394a49'][season]);horizon(ctx);
      ellipse(ctx,351,259,180,9,'#17241a88');}
    r27seasonTree(ctx,133,250,t);
    // The ritual table stays in place across the seasonal cycle: a hand
    // brings the offering vessel to the same tablet, while sunlight moves.
    r27altar(ctx,403,247,1.08);
    const rep=Math.sin(t/3.4*turn*2)**2;
    r27walker(ctx,235+rep*65,247,rep*.95,true,1,'#9ca98b',0,.75);
    // A pictorial day wheel: the sun travels once around the four positions.
    // The graphic is a time analogy, not a claim about the ancient calendar.
    if(scenery){
      const cx=458,cy=77,r=39;
      ctx.beginPath();ctx.arc(cx,cy,r,0,turn);ctx.strokeStyle='#e4d3a65e';ctx.lineWidth=1.2;ctx.stroke();
      for(let i=0;i<4;i++){const a=-Math.PI/2+i*Math.PI/2;ellipse(ctx,cx+Math.cos(a)*r,cy+Math.sin(a)*r,2.5,2.5,'#c9b890');}
      const a=-Math.PI/2+cycle*turn;
      ellipse(ctx,cx+r*Math.cos(a),cy+r*Math.sin(a),9.7,9.7,'#f1c986');
    }
  }
  function r27slatBoard(ctx,x,y) {
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-106 -41 L81 -41 L105 -14 H-91Z','#c7a06b','#edd0a3',1.5);
    for(let i=0;i<10;i++){const q=-96+i*18;shape(ctx,`M${q} -37 l16 20`,null,'#9b7b52',2.0);}
    shape(ctx,'M-91 -14 H105 V-1 H-91Z','#977750','#d7af7c',1.6);
    shape(ctx,'M-78 -1 H-60 L-68 52 H-87Z M72 -1 H89 L97 52 H78Z','#ab8856','#d3b382',1.3);
    shape(ctx,'M-71 29 H91 V38 H-72Z','#957448','#d3ae76',1.4);
    ctx.restore();
  }
  function ancestorTable(ctx,t,scenery=true) {
    const place=ramp(t,.25,2.12),release=ramp(t,2.17,3.2);
    if(scenery){backdrop(ctx,'#504333');horizon(ctx);ellipse(ctx,300,261,168,9,'#19201988');}
    // A long, elevated, wooden slat board rather than a serving bowl.
    // Three cooked food pieces are placed on it; the higher tablet links
    // this to the ancestral rite.
    r27altar(ctx,398,166,.77);
    r27slatBoard(ctx,300,205);
    // Pieces are transferred separately: the next piece is pinched by a
    // hand, then rests on the board when the hand releases it.
    const p=Math.min(3,t/2.8*3);
    for(let i=0;i<3;i++){
      if(p+0.01<i)continue;
      const q=Math.max(0,Math.min(1,p-i));
      const x=252+i*46+(1-q)*20,y=165-(1-q)*57;
      shape(ctx,`M${x-22} ${y} Q${x-18} ${y-16} ${x+5} ${y-11} Q${x+22} ${y-9} ${x+24} ${y+2} Q${x+10} ${y+12} ${x-20} ${y+9}Z`,'#b78c64','#efca9a',1.4);
      shape(ctx,`M${x-15} ${y-3} Q${x+3} ${y-9} ${x+16} ${y-1} M${x-6} ${y+4} l14 -2`,null,'#dcc097',1.65);
      if(q<1){
        shape(ctx,`M520 ${y-33} L${x+33} ${y-10} L${x+29} ${y+13} L521 ${y-8}Z`,'#999d7c','#c9bb99',1.4);
        r27hand(ctx,x+25,y+2,Math.PI-.14,false);
      }
    }

  }
  function r27gourdCup(ctx,x,y,angle=0){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,'M-24 -7 Q-18 -26 -3 -19 Q10 -24 22 -10 L23 5 Q8 17 -12 9 Q-27 4 -24 -7Z','#bc9b62','#e9cc8d',1.4);
    ellipse(ctx,-1,-8,21,6,'#e7c884');ellipse(ctx,-1,-8,17.5,3.5,'#a98962');
    shape(ctx,'M-18 -2 Q0 10 18 -2',null,'#e1bc7a',1.1);
    ctx.restore();
  }
  function r27weddingPerson(ctx,x,y,face,raise,coat,bride=false){
    ctx.save();ctx.translate(x,y);ctx.scale(face,1);
    shape(ctx,'M-23 -23 Q-3 -24 23 -13 L42 -1 V7 H-45 Q-55 2 -43 -4Z','#8d7962','#bda98b',1.45);
    shape(ctx,'M-29 -85 Q-13 -97 16 -85 L36 -21 Q15 -2 -31 -13 L-44 -54 Q-42 -76 -29 -85Z',coat,'#e3bf91',1.85);
    shape(ctx,'M-25 -85 L-4 -63 L17 -84 M-4 -63 L-2 -20 M-30 -43 L27 -43',null,'#e6c7a1',1.6);
    r27head(ctx,-6,-117);
    if(bride){
      // Modest contrasting formal hair ornament and long robe. This is a
      // didactic marriage-ritual depiction, not dynastic costume reconstruction.
      ellipse(ctx,-20,-142,12,8,'#393126');
      r27line(ctx,[[-30,-144],[8,-144]],2.4,'#d1af74');
      ellipse(ctx,9,-144,3.5,3.5,'#e8bf87');
    }else{
      shape(ctx,'M-21 -145 H8 L11 -137 H-24Z','#43392b','#be9b6b',1.4);
    }
    const gx=69-raise*34,gy=-50-raise*55;
    r27line(ctx,[[-18,-72],[5,-42],[gx-10,gy]],15,coat);
    r27line(ctx,[[13,-71],[30,-51],[gx+4,gy+4]],14,coat);
    r27gourdCup(ctx,gx,gy-6,raise*.22);
    r27hand(ctx,gx-7,gy+3,.1,false);
    ctx.restore();
  }
  function marriage(ctx,t,scenery=true) {
    const raise=ramp(t,.3,1.52)*(1-ramp(t,2.75,3.35)*.25);
    if(scenery){
      backdrop(ctx,'#4c4338');horizon(ctx);
      // A shared mat and a low table distinguish a wedding feast from a
      // doorway greeting. The curtain is modest, no invented ritual icon.
      shape(ctx,'M80 61 Q300 18 520 61 L509 72 Q301 40 91 73Z','#987e62','#d0b594',1.4);
      shape(ctx,'M119 73 H134 V237 H119Z M466 73 H481 V237 H466Z','#8d7555','#d3ae7b',1.4);
      shape(ctx,'M134 85 Q191 91 203 136 L203 238 H134Z','#a97e65','#c6a689',1.2);
      shape(ctx,'M466 85 Q409 91 397 136 L397 238 H466Z','#a97e65','#c6a689',1.2);
      shape(ctx,'M100 247 L502 247 L544 270 H58Z','#96896d','#d3bd96',1.5);
    }
    r27weddingPerson(ctx,204,247,1,raise,'#7c9580',false);
    r27weddingPerson(ctx,396,247,-1,raise,'#a37b6b',true);
    shape(ctx,'M246 195 H354 L370 207 H230Z','#b08b58','#e3c494',1.3);
    shape(ctx,'M235 207 H365 V216 H235Z M245 216 H257 V246 H245Z M343 216 H355 V246 H343Z','#95764e','#cfad7b',1.4);
    ellipse(ctx,300,193,34,9,'#7d9b83');ellipse(ctx,300,191,29,7,'#c8a76e');
    for(let i=0;i<15;i++)ellipse(ctx,280+(i*9)%40,188+(i*5)%6,2,1.4,'#eed09a');
  }

  function marketStall(ctx,x,y,s=1,muted=false){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    const shades=muted?['#5d6c57','#8a8e69','#a39a70']:['#866b48','#b9a06c','#e1c38a'];
    shape(ctx,'M-136 -107 L136 -107 L115 -62 H-115 Z',shades[1],shades[2],2);
    for(let i=0;i<8;i++){let x=-132+i*34;shape(ctx,`M${x} -106 l-5 43 h15 l5 -43Z`,i%2?shades[0]:shades[2]);}
    shape(ctx,'M-120 -62 h11 v162 h-11Z M109 -62 h11 v162 h-11Z',shades[0],shades[2],1.5);
    shape(ctx,'M-132 61 H132 L121 82 H-121Z',shades[1],shades[2],2);
    shape(ctx,'M-113 82 h16 v43 h-19Z M97 82 h16 l3 43 h-19Z',shades[0],shades[2],1.5);
    ctx.restore();
  }
  function standingSeller(ctx,x,y,flip,robe,handX,handY,s=1){
    ctx.save();ctx.translate(x,y);ctx.scale(flip*s,s);
    const hx=(handX-x)/(flip*s),hy=(handY-y)/s;
    const skin='#d2b28a';
    shape(ctx,'M-24 32 Q2 19 20 35 L38 107 L-39 107Z',robe,'#cbbd90',1.7);
    shape(ctx,'M-30 107 L-6 107 L-8 147 L-33 147Z M5 107 L25 107 L35 147 L11 147Z','#b5a078','#c9b084',1.5);
    shape(ctx,'M-38 146 H-9 L-5 154 H-42Z M8 146 H35 L43 154 H8Z','#5b4d38','#b69b70',1.3);
    shape(ctx,'M-18 32 L2 64 L22 35 M3 64 L12 104',null,'#d6c69e',1.8);
    ellipse(ctx,0,0,20,25,skin);
    shape(ctx,'M-24 4 Q-29 -25 1 -31 Q27 -30 21 -9 L11 -16 Q-8 -11 -20 5Z','#594e39','#aa9771',1.25);
    shape(ctx,'M15 -1 L26 5 L17 10',skin,'#af8e67',1.3);ellipse(ctx,12,1,2.2,2,'#493d30');
    shape(ctx,`M11 35 Q26 37 38 51 L${hx-10} ${hy-8} L${hx+2} ${hy+5} Q43 82 17 70 L-3 56 Z`,robe,'#d8c598',1.7);
    ellipse(ctx,hx,hy,10,7,skin);shape(ctx,`M${hx-6} ${hy-2} l11 1 m-11 2 l10 2`,null,'#ab835c',1.2);
    ctx.restore();
  }
  function vegetableBasket(ctx,x,y,s=1,type='grain'){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    shape(ctx,'M-41 0 H41 L30 27 Q0 36 -30 27Z','#a17e4f','#e0bd80',1.7);
    ellipse(ctx,0,0,41,10,'#d7bc88');ellipse(ctx,0,0,35,7,'#63553d');
    for(let i=0;i<8;i++){let xx=-29+i*8;shape(ctx,`M${xx} 7 l3 21 M${xx+3} 7 l-3 21`,null,'#caa874',1.2);}
    if(type==='grain'){for(let i=0;i<34;i++){let a=i*2.39996,r=Math.sqrt((i+.5)/34);ellipse(ctx,Math.cos(a)*33*r,Math.sin(a)*7*r,2.9,1.8,i%2?'#e4c787':'#b99a60');}}
    else {for(let i=0;i<7;i++){let xx=-27+i*9;ellipse(ctx,xx,-4+(i%2)*3,7,6.5,i%2?'#a2ad75':'#788c58');shape(ctx,`M${xx} -8 l-2 -5`,null,'#b9c58e',1.2);}}
    ctx.restore();
  }
  function marketStalls(ctx,t,scenery=true){
    const reach=ramp(t,.25,1.2),trade=ramp(t,1.3,2.6),x=266+64*trade,y=191+3*trade;
    if(scenery){
      backdrop(ctx,'#49513d');horizon(ctx);
      marketStall(ctx,105,120,.57,true);marketStall(ctx,505,120,.58,true);
      vegetableBasket(ctx,106,154,.57,'fruit');vegetableBasket(ctx,512,155,.58,'grain');
      // Multiple stalls and shoppers clearly identify the marketplace.
      standingSeller(ctx,63,129,1,'#a18d69',106,165,.54);
      standingSeller(ctx,537,125,-1,'#70816b',500,163,.54);
      ellipse(ctx,300,272,220,13,'#15231c88');
    }
    marketStall(ctx,300,131,1,false);
    const left=300-145,right=300+145;
    // A seller and customer pass a real bowl between hands over the stall counter.
    const release=ramp(trade,.25,.7),dealer=(x-23)*(1-release)+220*release,customer=(x+23)*reach+398*(1-reach);
    standingSeller(ctx,left,91,1,'#7d8f74',dealer,y+8+10*release,1.0);
    standingSeller(ctx,right,93,-1,'#b39d74',customer,y+8,1.0);
    vegetableBasket(ctx,213,187,.84,'grain');vegetableBasket(ctx,386,187,.76,'fruit');
    shape(ctx,'M299 168 Q293 154 299 147 Q316 144 328 149 L341 164 L332 189 H300Z','#ac8f65','#dfca93',1.5);
    ellipse(ctx,314,148,15,5,'#d9be84');ellipse(ctx,313,148,11,3,'#6d5e41');
    vegetableBasket(ctx,x,y-9,.58,'grain');
    // Fingers actually overlap the bowl at handoff.
    if(release<.4)ellipse(ctx,x-23,y+8,7,5,'#d2b28a');if(reach>.78)ellipse(ctx,x+23,y+8,7,5,'#d2b28a');
  }
  function handledBucket(ctx,t,scenery=true){
    const lower=ramp(t,.18,1.1),lift=ramp(t,1.5,2.8),y=126+51*lower-68*lift;
    if(scenery){
      backdrop(ctx,'#3e5146');horizon(ctx);
      shape(ctx,'M82 239 Q148 219 233 231 Q350 250 527 222 L565 300 H44Z','#516e64','#98ad94',1.5);
      for(let i=0;i<10;i++)shape(ctx,`M${88+i*43} ${254+i%3*9} q16 3 37 -1`,null,'#afc1a7',1.5);
      shape(ctx,'M75 218 L131 210 L169 228 L127 241L78 232Z','#7f8069','#bdba91',1.3);
      // The water is visibly delivered into the open vessel from a short slanted wooden trough.
      shape(ctx,'M75 53 L252 79 L256 92 L70 65Z','#a17b4c','#e2bd82',2);
      shape(ctx,'M80 55 L251 81 L248 85 L78 61Z','#85a99b','#bed2bb',1.4);
      shape(ctx,'M95 68 V215 M186 80 V222',null,'#92744c',8);
    }
    // A round wooden vessel with a side handle and visible stave hoops.
    ctx.save();ctx.translate(300,y);
    shape(ctx,'M-64 -38 H64 L46 69 Q0 84 -46 69 Z',objectFinish(ctx,-64,0,64,0,[[0,'#8b6541'],[.3,'#c5a06b'],[.7,'#b48b56'],[1,'#79583a']]),'#e2c28d',2);
    ellipse(ctx,0,-38,64,15,'#d2b182');ellipse(ctx,0,-38,56,10,'#5c4a36');
    let water=ramp(t,.8,1.6);
    ellipse(ctx,0,-35,51*water,8*water,'#84a99b');
    for(let i=0;i<6;i++){let x=-49+i*20;shape(ctx,`M${x} -24 L${x*.72} 67`,null,'#806140',1.7);}
    shape(ctx,'M-58 -2 Q0 12 58 -2 M-53 20 Q0 31 53 20 M-48 48 Q0 58 48 48',null,'#d4ba88',5);
    shape(ctx,'M54 -23 Q95 -50 103 -5 L94 26 Q85 46 51 39',null,'#a78252',10);
    shape(ctx,'M54 -23 Q95 -50 103 -5 L94 26 Q85 46 51 39',null,'#e2c18a',2.7);
    if(scenery){
      objectHand(ctx,94,-9,-.25,.94);
      // Drips from the hoisted wet bucket as the water level remains stable.
      if(t>1.6)for(let i=0;i<6;i++){let p=(t*2.5+i*.17)%1;ellipse(ctx,-35+i*14,81+p*43,2.2,4.5,'#9abcb0');}
    }
    ctx.restore();
    if(scenery&&t>.55&&t<1.59){
      shape(ctx,`M254 88 Q263 103 270 ${y-35}`,null,'#abcbb8',4.5);
      ellipse(ctx,270,y-34,8,2.8,'#c1d9c9');
    }
  }
  function sealingPress(ctx,t,scenery=true){
    const press=ramp(t,.3,1.35),lift=ramp(t,1.55,2.8),sy=105+48*press-60*lift;
    if(scenery){backdrop(ctx,'#494638');horizon(ctx);ellipse(ctx,300,265,188,10,'#15201a88');}
    // A tied packet of bamboo documents with clay sealing, as a Qin text example.
    shape(ctx,'M114 186 L416 183 L492 241 L185 253Z','#7c6045','#e0bf86',2);
    shape(ctx,'M115 186 L186 244 L492 231 L416 175Z','#b18b58','#dcb781',1.8);
    for(let i=0;i<14;i++){let x=127+i*19.7;shape(ctx,`M${x} 184 L${x+65} 242`,null,'#8b6943',1.8);}
    shape(ctx,'M178 193 L443 181 M203 226 L473 212',null,'#d8cb96',5);
    shape(ctx,'M193 181 L267 246 M306 178 L378 239',null,'#d9c796',4);
    ellipse(ctx,300,199,36,22,'#b07554');ellipse(ctx,300,194,32,19,'#b88764');
    shape(ctx,'M277 192 Q300 184 323 192 M279 201 Q302 207 323 199',null,'#d2a582',1.7);
    if(press>.92){
      ctx.save();ctx.globalAlpha=ramp(press,.92,1);shape(ctx,'M281 184 L318 183 L325 199 L290 209 Z',null,'#744c38',2.5);
      shape(ctx,'M287 191 L306 188 L307 199 L296 201 L293 194 M312 187 L316 196 L313 204',null,'#744c38',2.3);ctx.restore();
    }
    // A simple ancient seal block, pressed directly onto the clay then withdrawn.
    ctx.save();ctx.translate(300,sy);
    shape(ctx,'M-31 5 L27 5 L36 39 L-25 39 Z',objectFinish(ctx,-31,0,36,0,[[0,'#5a7c69'],[.6,'#9bac83'],[1,'#536c5b']]),'#c9b784',2);
    shape(ctx,'M-31 5 L-17 -5 L40 -5 L27 5 Z','#aeb595','#d6c79a',1.7);
    shape(ctx,'M27 5 L40 -5 L45 28 L36 39Z','#728e77','#c3b78a',1.5);
    shape(ctx,'M-12 -5 Q-27 -22 -9 -39 Q1 -44 13 -33 Q25 -21 11 -5Z','#7f9c83','#c6bb8d',2);
    ellipse(ctx,1,-24,8,9,'#4a6453');
    if(scenery)objectHand(ctx,6,-21,-.54,1.04);
    ctx.restore();
  }


  function ritualPyre(ctx,t,scenery=true) {
    const flame=ramp(t,.22,1.08);
    if(scenery){
      backdrop(ctx,'#3d4950');
      shape(ctx,'M0 120 Q148 93 226 121 Q353 148 456 104 T600 117 V300 H0Z','#345044');
      shape(ctx,'M0 150 Q132 126 262 162 Q440 179 600 132 V216 Q442 238 306 204 Q125 176 0 210Z','#567b7a','#8ca5a0',1.4);
      for(let i=0;i<12;i++){const x=(i*71+t*27)%585,y=158+(i*21)%43;
        shape(ctx,`M${x} ${y} q16 -3 36 1`,null,'#b5d0c3',.9);}
      shape(ctx,'M0 236 Q120 206 264 237 Q444 258 600 215 V300 H0Z','#344435','#9f9a6b',1.1);
      ellipse(ctx,300,267,135,9,'#1d2b23');
    }
    // A small ceremonial image of cross-bound wood beside the river, then
    // stylized flame. No ignition procedure or construction instructions.
    for(const [x1,y1,x2,y2,w] of [[246,252,351,149,13],[360,251,243,153,13],[269,255,315,142,14],[327,255,282,145,14],[240,256,353,247,14]]){
      r27line(ctx,[[x1,y1],[x2,y2]],w,'#ad8758');
      r27line(ctx,[[x1+2,y1-2],[x2+1,y2-2]],2.0,'#e3bd90');
      ellipse(ctx,x1,y1,w*.46,w*.36,'#d6b180');
      ellipse(ctx,x1,y1,w*.28,w*.21,'#97764f');
    }
    shape(ctx,'M267 201 Q300 188 337 203 L337 214 Q301 202 267 213Z','#cdb38a','#ecd7a7',1.1);
    shape(ctx,'M280 194 L329 219 M280 219 L329 194',null,'#e4cda4',3.1);
    if(flame>.04){
      const y=238,h=(43+13*Math.sin(t*5))*flame;
      shape(ctx,`M267 ${y} Q252 ${y-18*flame} 278 ${y-h*.82} Q277 ${y-h*.45} 295 ${y-h*.63} Q312 ${y-h*1.52} 315 ${y-h*.65} Q347 ${y-h*.36} 331 ${y}Z`,'#dc9364','#f3cc87',1.2);
      shape(ctx,`M284 ${y} Q279 ${y-h*.24} 298 ${y-h*.74} Q300 ${y-h*.25} 310 ${y-h*.4} Q322 ${y-h*.12} 315 ${y}Z`,'#f9d79f');
      if(scenery){for(let i=0;i<8;i++){const a=(t*.7+i*.123)%1;ctx.save();ctx.globalAlpha=(1-a)*flame;ellipse(ctx,300+Math.sin(i*8+a*3)*28,200-a*63,1.6+a,1.2+a,'#f0cc92');ctx.restore();}}
    }
    if(scenery){
      // Distant worshipper respectfully faces the river offering.
      ctx.save();ctx.translate(111,260);ctx.scale(.65,.65);shape(ctx,'M0 -4 H71 Q80 1 75 7 H-10Z','#a68b67','#c4b18e',1.5);
      shape(ctx,'M15 -26 Q34 -27 55 -10 L58 4 H20 Q0 -6 15 -26Z','#8b8c70','#c0b18c',1.3);
      shape(ctx,'M-5 -94 Q12 -103 29 -89 L36 -25 Q10 -9 -15 -29 L-20 -70Z','#9fa783','#d4c59e',1.4);
      r27head(ctx,5,-121,t,false);r27line(ctx,[[8,-78],[35,-62],[53,-70]],13,'#9fa783');r27hand(ctx,53,-70,-.22,true);ctx.restore();
    }
  }
  function r27cottage(ctx,x,y,s) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    shape(ctx,'M-27 -26 H27 V6 H-27Z','#967d5d','#c5ab82',1.2);
    shape(ctx,'M-40 -26 L0 -60 L40 -26 L29 -22 L0 -48 L-29 -22Z','#a78a61','#e0c08d',1.4);
    shape(ctx,'M-8 -17 H8 V6 H-8Z','#4b533e','#bfa77c',1.1);
    shape(ctx,'M-20 -15 H-13 V-7 H-20Z M13 -15 H20 V-7 H13Z','#c4ae81');
    ctx.restore();
  }
  function borderState(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#3d4939');horizon(ctx);}
    const p=ramp(t,.15,2.65);
    // Two distinct cultivated lands and their villages, viewed obliquely.
    // Boundary trees become the central, unmistakable dividing feature.
    const quad=(d,c)=>shape(ctx,d,c,'#c4b07c',1.55);
    quad('M44 102 L260 95 L287 260 L17 265Z','#777f53');
    quad('M339 95 L553 102 L583 265 L314 260Z','#8c804e');
    for(let i=0;i<7;i++){
      const q=i/6,y=144+q*103;
      shape(ctx,`M${41-q*20} ${y} L${264+20*q} ${y-5}`,null,'#a8af76',2);
      shape(ctx,`M${346-27*q} ${y-5} L${557+21*q} ${y}`,null,'#d1b774',2);
      for(let j=0;j<11;j++){const x=58+j*17,y1=y+4;shape(ctx,`M${x} ${y1} l4 -5 l5 4`,null,'#bcb47d',.8);}
    }
    for(const [x,y,s] of [[77,124,.69],[132,117,.72],[185,127,.75],[413,128,.78],[473,118,.7],[530,129,.72]])r27cottage(ctx,x,y,s);
    // A line of trees on the shared strip is the visible boundary. Their
    // foliage remains rooted when the scene aggregates.
    shape(ctx,'M270 95 L328 95 L313 259 H287Z','#725f43','#c8a676',1.35);
    for(let i=0;i<4;i++){
      const x=299,y=118+i*44,s=.48+i*.11;
      ctx.save();ctx.translate(x,y);ctx.scale(s,s);
      const grow=ramp(p,i*.12,.55+i*.12);
      const h=37+20*grow;
      shape(ctx,`M-4 3 L-3 -${h} L4 -${h} L5 3Z`,'#9b7a50','#d6ac73',1.25);
      r27line(ctx,[[0,-h*.4],[-15,-h*.85]],4.5,'#a98c58');
      r27line(ctx,[[0,-h*.56],[17,-h]],4.5,'#a98c58');
      const green='#789b68';
      ellipse(ctx,-13,-h*.8,15,10,green);ellipse(ctx,14,-h*.88,16,12,green);ellipse(ctx,1,-h,17,12,'#91a871');
      ctx.restore();
    }
  }
  function clanBanner(ctx,t,scenery=true){
    const join=ramp(t,.12,2.8);
    if(scenery){backdrop(ctx,'#40513d');horizon(ctx);ellipse(ctx,300,266,180,8,'#19261b80');}
    // One common visible banner, with multiple members converging from
    // separate places. No combat is depicted.
    shape(ctx,'M296 33 H306 V254 L296 259Z','#ae895d','#e2c297',1.5);
    const wave=Math.sin(t*4)*6;
    shape(ctx,`M303 44 Q348 ${34+wave} 425 45 L419 71 Q352 ${57-wave} 303 72Z`,'#b18c62','#e3c093',1.7);
    shape(ctx,`M307 51 Q357 ${44+wave} 420 50 M307 65 Q371 ${57-wave} 418 66`,null,'#d9b481',1.2);
    shape(ctx,'M284 254 H320 L327 267 H277Z','#76684b','#bda57d',1.5);
    const rows=[
      [55,230,211,227,1,'#9ca681'],[546,226,390,227,-1,'#a29373'],
      [84,269,196,269,1,'#a89a7b'],[529,271,411,270,-1,'#8b9b81'],
      [144,245,257,248,1,'#829d89'],[481,245,345,250,-1,'#b39d7b']
    ];
    rows.forEach(([x0,y0,x1,y1,face,coat],i)=>{
      const p=ramp(join,i*.055,.93+i*.014);const x=x0+(x1-x0)*p,y=y0+(y1-y0)*p;
      r27walker(ctx,x,y,p*2,false,face,coat,0,i<2?.49:.57);
    });
  }

  // Four scenes model concrete ritual objects and the recorded word senses.
  function rem28Music(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#4f4738');shape(ctx,'M0 249 Q300 222 600 249 V300 H0Z','#302c23');ellipse(ctx,300,263,228,15,'#1c201991');}
    // Seated performer behind a visible, long, strung wooden soundboard.
    const skin='#d5af87',plucking=Math.sin(t*6),fret=Math.sin(t*1.9)*19;
    shape(ctx,'M162 224 Q190 191 237 197 L299 229 L350 225 Q366 241 359 251 H155Q144 241 162 224Z','#776e53','#c4aa82',1.8);
    shape(ctx,'M228 115 Q253 100 282 109 Q303 127 311 178 L297 205 H199 L195 165 Q194 131 228 115Z','#8b9b78','#d4c39c',2);
    shape(ctx,'M230 114 L254 140 L278 111 M254 140 V197 M210 181 L296 181',null,'#d5c7a0',1.8);
    r27head(ctx,255,82,t,false);
    // Wooden top and rounded sound chest; both ends visible.
    shape(ctx,'M104 171 L442 158 L511 198 Q491 226 455 231 L115 250 L83 211Z','#90663d','#ddb47b',2);
    shape(ctx,'M104 171 L442 158 L511 198 L115 234 L83 211Z','#bf9259','#e6ca95',2);
    shape(ctx,'M115 234 L511 198 Q506 215 480 222 L116 249Z','#8b613b','#bd9360',1.6);
    shape(ctx,'M95 210 L109 185 L121 188 L118 227 M447 163 L455 202 L469 200 L458 167',null,'#eed5a3',4);
    const stringY=i=>184+i*6;
    for(let i=0;i<7;i++){
      const yy=stringY(i);const bend=i===3?plucking*3.2:0;
      shape(ctx,`M110 ${yy+5} Q289 ${yy-7+bend} 457 ${yy-17}`,null,'#f2deb1',1.5);
      ellipse(ctx,110,yy+5,2,2,'#67503b');ellipse(ctx,457,yy-17,2,2,'#71513b');
    }
    const hx=363,hy=stringY(3)-10+plucking*4;
    r27line(ctx,[[279,140],[332,151],[hx-8,hy-4]],14,'#9ca987');
    r27hand(ctx,hx-8,hy-1,.35,true,skin);
    const px=192+fret,py=stringY(2)+4;
    r27line(ctx,[[217,139],[183,157],[px-7,py-9]],14,'#7c9272');
    r27hand(ctx,px-8,py-3,.55,true,skin);
    if(scenery&&plucking>.4){ctx.save();ctx.globalAlpha=.35*(plucking-.4);shape(ctx,'M346 139 q-12 -11 0 -23 M359 134 q-11 -15 5 -25',null,'#f1d5a4',1.8);ctx.restore();}
  }

  function rem28OfferingBowl(ctx,x,y,type,s=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    shape(ctx,'M-40 0 Q-34 27 0 31 Q34 27 40 0Z','#ad8758','#e5c99b',1.8);
    ellipse(ctx,0,0,41,13,'#c59d68');ellipse(ctx,0,-1,35,9,'#6f5f44');
    if(type==='grain'){
      for(let i=0;i<35;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/35);ellipse(ctx,Math.cos(a)*32*r,Math.sin(a)*7*r-2,2.8,1.9,i%2?'#e4c68a':'#ad8954');}
    } else if(type==='fruit'){
      for(let i=0;i<6;i++){const xx=-24+i*10,yy=-3-(i%2)*6;ellipse(ctx,xx,yy,7.5,7,'#b77d59');shape(ctx,`M${xx} ${yy-5} q2 -5 5 -5`,null,'#e6bc86',1.3);}
    } else {
      for(let i=0;i<3;i++){const xx=-17+i*17;shape(ctx,`M${xx-9} -4 q1 -12 12 -8 q10 2 10 10 q-1 7 -16 8Z`,'#7d986d','#c0c28c',1.3);}
    }
    shape(ctx,'M-30 15 Q0 28 30 15 M-18 29 H18',null,'#dabb88',1.2);
    ctx.restore();
  }
  function rem28Variety(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#4b4938');ellipse(ctx,300,263,216,14,'#1b261c88');}
    shape(ctx,'M113 117 L446 112 L491 236 L111 252 L72 225Z','#9f7f4e','#e1c493',1.9);
    shape(ctx,'M111 252 L491 236 L485 248 L110 267 L72 240 V225Z','#775e3e','#b49a6a',1.4);
    shape(ctx,'M109 267 H128 L125 282 H111Z M459 249 H477 V268 H459Z','#8d7248','#b99c69',1.2);
    rem28OfferingBowl(ctx,296,142,'grain',1.08);
    rem28OfferingBowl(ctx,197,213,'fruit',1.2);
    const place=ramp(t,.2,2.6),x=477-86*place,y=140+68*place;
    rem28OfferingBowl(ctx,x,y,'greens',1.18);
    const release=ramp(t,2.5,3.3),hx=x+42+release*57,hy=y+5-release*29;
    shape(ctx,`M598 ${hy-37} L${hx+5} ${hy-14} L${hx+2} ${hy+13} L598 ${hy+4}Z`,'#9ca68a','#d3c5a2',1.7);
    r27hand(ctx,hx,hy,Math.PI,false);
  }

  function rem28Jar(ctx,x,y,angle=0){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    const bronze=ctx.createLinearGradient(-47,0,47,0);bronze.addColorStop(0,'#576b55');bronze.addColorStop(.42,'#a9b596');bronze.addColorStop(.73,'#889778');bronze.addColorStop(1,'#4f6551');
    shape(ctx,'M-24 -46 Q-22 -22 -34 -13 Q-60 8 -42 41 Q-32 59 0 62 Q35 59 44 40 Q60 8 34 -13 Q23 -25 24 -46Z',bronze,'#dbc297',2);
    ellipse(ctx,0,-46,25,8,'#c7b491');ellipse(ctx,0,-46,20,5,'#5a664f');
    shape(ctx,'M-20 -32 H20 M-37 -10 Q0 0 37 -10 M-42 20 Q0 35 42 20 M-33 47 Q0 57 33 47',null,'#c9b58d',1.5);
    for(let i=-3;i<=3;i++)shape(ctx,`M${i*10} 5 l5 5 -5 5 -5 -5 Z`,null,'#c9bb97',1);
    ctx.restore();
  }
  function rem28Blessing(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#544832');horizon(ctx);ellipse(ctx,300,267,211,11,'#19231b88');}
    // Stand before the ritual table holding a vessel in both hands; the
    // vessel is placed on the table to express praying for blessings.
    r27altar(ctx,415,238,1.05);
    // Separate offering table in front of the spirit tablet, supporting the vessel.
    shape(ctx,'M290 205 H398 L413 216 H279Z','#bf9e6e','#e5c895',1.5);
    shape(ctx,'M279 216 H413 V226 H279Z M289 226 H302 L300 259 H287Z M390 226 H403 L405 259 H392Z','#97764d','#d2b17d',1.5);
    const place=ramp(t,.15,2.25),release=ramp(t,2.3,3.2);
    const xx=261+place*85,yy=151-place*8;
    shape(ctx,'M112 228 Q127 215 164 218 Q205 214 224 244 L217 256 H121 Q103 248 112 228Z','#776e55','#b6a47e',1.6);
    shape(ctx,'M160 246 Q181 242 211 246 L229 254 Q224 261 197 261 H166Z','#b5a17b','#d7c5a1',1.25);
    shape(ctx,'M136 113 Q165 101 191 113 L218 208 L204 245 H119 L105 198 Q106 139 136 113Z','#8d9a80','#d1c5a0',2);
    shape(ctx,'M141 118 L163 142 L186 116 M164 143 L161 218 M119 203 H207',null,'#d6c5a2',1.6);
    r27head(ctx,163,84,t,false);
    for(const [x,y,coat] of [[139,143,'#8b9a80'],[189,146,'#a3ad8e']]) {
      const hx=xx-45-release*69,hy=yy+25+release*25;
      r27line(ctx,[[x,y],[x+21,185],[hx-4,hy]],14,coat);
    }
    rem28Jar(ctx,xx,yy);
    const hx=xx-44-release*70,hy=yy+22+release*25;
    r27hand(ctx,hx,hy,.1,false);r27hand(ctx,hx+2,hy+16,.0,false,'#c5a17c');
  }
  function rem28Ghost(ctx,t,scenery=true) {
    if(scenery){backdrop(ctx,'#46594d');ellipse(ctx,300,266,109,13,'#16221e99');
      for(let i=0;i<5;i++){ctx.save();ctx.globalAlpha=.16;shape(ctx,`M${118+i*75} ${252-i%2*14}q25 -8 40 0 t40 0`,null,'#d8d7b3',2);ctx.restore();}
    }
    // A large-headed kneeling figure illustrates the ancient 'ghost'
    // graphic, not a representation of a particular supernatural event.
    const float=Math.sin(t*1.8)*3,rise=4*ramp(t,.15,2.9);
    ctx.save();ctx.translate(302,141+float-rise);
    shape(ctx,'M-13 7 L13 7 L17 36 L-16 36Z','#a4b69e','#d7dfbd',1.8);
    shape(ctx,'M-15 34 Q6 25 26 37 L34 82 L8 103 L-15 89 L-34 58Z','#8fa78f','#d7dfbc',2);
    shape(ctx,'M-14 81 Q7 76 37 91 Q50 111 40 122 H-26 Q-48 119 -33 107 L-11 102Z','#77937e','#d9dfbf',1.9);
    shape(ctx,'M6 104 Q22 101 34 110 L55 124 H6Z','#b3c0a4','#dce3c7',1.6);
    r27line(ctx,[[-24,46],[-46,67],[-23,75]],13,'#95b19a');
    r27line(ctx,[[19,44],[39,55],[47,75]],14,'#a7bea4');
    // The disproportionately large, divided head follows the form, with
    // facial features making the eye/head distinct from the kneeling body.
    shape(ctx,'M-51 -51 Q-53 -76 -29 -87 Q0 -98 31 -86 Q57 -77 56 -51 L51 -16 Q40 12 0 14 Q-39 11 -50 -15Z','#a1b69d','#e5e7c8',2.1);
    shape(ctx,'M-45 -46 Q0 -59 49 -45 M-41 -17 Q0 -30 45 -18 M0 -86 L3 -14',null,'#788f77',2.0);
    ellipse(ctx,-23,-42,8,5,'#3b5144');ellipse(ctx,24,-42,8,5,'#3b5144');
    shape(ctx,'M-8 -10 Q0 -16 10 -10',null,'#506c58',2.5);
    ctx.restore();
  }

  // 2026-12-28 sourced relation and everyday-life openers. Object contact
  // points follow the same motion for the scene and morph-ready subject.
  function rel28Repeat(ctx,t,scenery=true) {
    const a=ramp(t,.20,.92)-ramp(t,1.50,1.82), b=ramp(t,2.05,2.72)-ramp(t,3.38,3.75), bow=Math.max(0,a+b);
    if(scenery){backdrop(ctx,'#4c4738');horizon(ctx);ellipse(ctx,286,258,169,10,'#12231a99');}
    r27altar(ctx,414,249,.94);
    // Both knees remain on the woven mat while the hips stay in position.
    shape(ctx,'M124 247 L294 247 L326 262 H96Z','#977a50','#d8b78b',1.6);
    for(let i=0;i<12;i++)shape(ctx,`M${110+i*17} 260 l13 -11`,null,'#c2a377',1.15);
    shape(ctx,'M191 201 Q214 189 235 205 Q262 225 250 241 Q216 250 177 244 L156 247 143 239 Q155 231 188 231Z','#95865f','#cfb98b',1.6);
    shape(ctx,'M154 235 Q167 229 181 234 L205 240 Q191 250 153 248 Q140 245 145 240Z','#bbad90','#e0caa5',1.2);
    ctx.save();ctx.translate(221,211);ctx.rotate(bow*1.10);
    shape(ctx,'M-19 -77 Q2 -87 20 -74 L29 -9 Q8 9 -22 0 L-32 -37Z','#a1ad86','#dac9a3',1.8);
    shape(ctx,'M-15 -77 L1 -58 L18 -74 M1 -57 L-7 -3 M-25 -21 L25 -17',null,'#dfcfae',1.5);
    r27head(ctx,0,-101);
    ctx.restore();
    const hx=253+bow*51,hy=166+bow*74;
    r27line(ctx,[[224+bow*28,136+bow*36],[244+bow*33,162+bow*38],[hx,hy]],13,'#9ba583');
    r27line(ctx,[[206+bow*26,143+bow*45],[220+bow*38,174+bow*36],[hx-8,hy+3]],11,'#778868');
    r27hand(ctx,hx-5,hy,bow*.45,false);r27hand(ctx,hx+3,hy-5,bow*.35,false,'#d5b28e');
    // Two independently appearing counters make the repeated action
    // distinguishable from a single long bow, without numeric text.
    for(let i=0;i<2;i++){
      const q=ramp(t,i===0?1.70:2.90,i===0?1.85:3.27);
      const x=335+i*30;
      if(scenery)ellipse(ctx,x,273,9,5,'#6d6450');
      if(q>.015){ctx.save();ctx.globalAlpha=q;ellipse(ctx,x,273,9,5,'#e2cb96');ellipse(ctx,x-2,271,5.5,1.5,'#f1dfb0');ctx.restore();}
    }
  }

  function rel28Present(ctx,t,scenery=true) {
    const p=ramp(t,.13,2.9),dx=92+p*137;
    if(scenery){backdrop(ctx,'#414d3a');horizon(ctx);ellipse(ctx,305,258,218,10,'#12231a88');}
    // A courtyard and shelter identify a place, as the traveller approaches
    // a person who remains there throughout the scene (在/存在义).
    shape(ctx,'M249 110 L365 43 L483 109 L457 115 L364 67 L269 119Z','#a47d53','#dfc39c',2.2);
    for(let i=0;i<8;i++)shape(ctx,`M${266+i*26} ${113-Math.min(i,7-i)*13} l-8 9`,null,'#d0a97d',1.3);
    shape(ctx,'M272 119 H288 V242 H272Z M448 115 H464 V242 H448Z','#916e4c','#d5bb8d',1.8);
    shape(ctx,'M288 125 H448 V236 H288Z','#53604a','#9a9c73',1.6);
    shape(ctx,'M322 154 H412 V239 H322Z','#304337','#a0916d',1.5);
    shape(ctx,'M261 242 H477 L487 253 H250Z','#ad9875','#dfc8a5',1.8);
    ellipse(ctx,374,247,30,5,'#d8c49588');
    // The resident stays on a stool just inside the shelter. Hands rest on
    // a book board on their lap; the passer-by stays on the separate path.
    shape(ctx,'M344 206 H387 L392 213 H338Z M343 213 H352 V242 H343Z M381 213 H390 V242 H381Z','#b48d5f','#d8b88b',1.5);
    shape(ctx,'M362 188 Q377 183 383 194 L390 216 L377 219 L355 203 L343 240 H331 L335 230 L341 202Z','#b39d77','#d9c39c',1.5);
    shape(ctx,'M337 229 L344 237 L327 243 H317 Q314 239 321 236Z M375 215 L387 215 L387 241 L373 244 Q365 242 369 237Z','#b6ad93','#d9caa9',1.3);
    shape(ctx,'M354 151 Q365 147 375 155 L381 190 Q367 207 349 195 L344 173 Q344 161 354 151Z','#b2a47e','#e2d0b0',1.5);
    ctx.save();ctx.translate(360,134);ctx.scale(-.68,.68);r27head(ctx,0,0);ctx.restore();
    shape(ctx,'M331 184 L357 181 L378 187 L349 193Z','#cfad78','#e2c797',1.4);
    r27line(ctx,[[359,161],[348,174],[347,185]],8,'#978764');r27hand(ctx,347,185,Math.PI,true);
    r27walker(ctx,dx,256,p*2.1,false,1,'#829b85',0,.77);
  }

  function rel28Meat(ctx,t,scenery=true) {
    const grab=ramp(t,.10,1.25),lift=ramp(t,1.35,2.9),x=301+lift*4,y=204-lift*89;
    if(scenery){backdrop(ctx,'#514337');horizon(ctx);ellipse(ctx,287,253,164,9,'#15201988');}
    // Prepared slice of cooked meat is initially resting on a ceramic dish.
    shape(ctx,'M160 221 Q286 192 421 222 L408 251 Q289 271 173 248Z','#9f8862','#dec7a1',2);
    ellipse(ctx,290,222,131,24,'#c7ae7e');ellipse(ctx,290,222,115,16,'#8d7350');
    shape(ctx,'M204 218 q81 -15 174 1 M204 226 q81 11 174 -1',null,'#d5be98',1.1);
    ellipse(ctx,x,y+31+lift*60,56-lift*5,7,'#372b2655');
    shape(ctx,`M${x-49} ${y-5} Q${x-31} ${y-38} ${x+6} ${y-29} Q${x+38} ${y-30} ${x+51} ${y-2} L${x+40} ${y+20} Q${x+4} ${y+37} ${x-38} ${y+19} Z`,objectFinish(ctx,x-45,y,x+45,y+20,[[0,'#8c533c'],[.52,'#be8763'],[1,'#8c5039']]),'#e0b18b',2);
    shape(ctx,`M${x-41} ${y+9} Q${x-17} ${y-7} ${x-4} ${y+5} T${x+41} ${y+1} M${x-21} ${y-20} q14 10 33 2 M${x-27} ${y+18} q28 8 48 -3`,null,'#ecbd95',3.2);
    // The grip moves exactly with the upper-right edge of the slice after
    // contact; a distinct sleeve, thumb, curled fingers and knuckles.
    const hx=x+48+(1-grab)*88,hy=y-12-grab*6-(1-grab)*70;
    shape(ctx,`M548 ${hy-45} L${hx+57} ${hy-35} Q${hx+31} ${hy-25} ${hx+18} ${hy-16} L${hx+8} ${hy+3} L${hx+28} ${hy+17} Q${hx+53} ${hy+11} 548 ${hy-9}Z`,'#a9a581','#ded0af',2);
    shape(ctx,`M${hx+26} ${hy-24} L${hx+4} ${hy-23} Q${hx-12} ${hy-27} ${hx-34} ${hy-14} Q${hx-44} ${hy-4} ${hx-35} ${hy+1} Q${hx-29} ${hy+3} ${hx-16} ${hy-8} L${hx-4} ${hy-8} Q${hx-5} ${hy+8} ${hx-22} ${hy+17} Q${hx-27} ${hy+23} ${hx-18} ${hy+26} L${hx+1} ${hy+13} Q${hx+17} ${hy+14} ${hx+23} ${hy+2}Z`,'#d6b08c','#a8785b',1.7);
    shape(ctx,`M${hx-27} ${hy-10} l13 2 M${hx-13} ${hy+20} l9 -6 M${hx-3} ${hy+8} l9 -8`,null,'#ad815e',1.3);
  }

  function rel28Curved(ctx,t,scenery=true) {
    const fill=ramp(t,.45,2.42),tilt=.10*Math.sin(t*2.8)*(1-fill);
    if(scenery){backdrop(ctx,'#4a4b38');horizon(ctx);ellipse(ctx,300,267,169,9,'#18251c88');}
    ctx.save();ctx.translate(301,189);ctx.rotate(tilt);
    // Bamboo-woven open elbow vessel, modeled as a curved receptacle rather
    // than a claimed specific archaeological artifact.
    shape(ctx,'M-88 51 Q-123 22 -116 -57 L-78 -61 Q-68 -10 -56 2 Q-45 9 -28 7 L111 7 L123 44 Q15 84 -88 51 Z','#987949','#e1c393',2.2);
    shape(ctx,'M-78 -61 Q-62 -55 -56 -29 Q-47 -6 -30 -4 L111 -1 L121 8 Q18 36 -69 11 Q-86 1 -97 -47Z','#d2b078','#e8cfaa',2);
    for(let i=0;i<11;i++){
      let xx=-78+i*18;let yy=xx<-35?-12-(Math.abs(xx+35)*.75):6;
      shape(ctx,`M${xx} ${yy+7} Q${xx+8} 32 ${xx+1} 51`,null,'#e0bd84',1.4);
    }
    for(let i=0;i<4;i++)shape(ctx,`M-104 ${-36+i*16} Q-87 ${28+i*8} -46 ${34+i*9} Q39 ${45+i*7} 117 ${19+i*8}`,null,'#c8a36d',1.2);
    // The hand tips grain from a small bowl into the curved trough; the
    // grain remains settled on its horizontal lower surface as it fills.
    for(let i=0;i<30;i++){if(i/30>fill)continue;let x=-33+(i*39)%133,y=7+(i%3)*4;ellipse(ctx,x,y,3.5,2.5,i%3?'#ecd19b':'#b59157');}
    ctx.restore();
    const by=87+Math.sin(t*2.2)*3,bx=356;
    ctx.save();ctx.translate(bx,by);ctx.rotate(-.45*fill);
    shape(ctx,'M-48 0 Q-36 37 0 43 Q36 37 48 0Z','#b39465','#e1c9a2',1.6);
    ellipse(ctx,0,0,48,12,'#d6b887');ellipse(ctx,0,-1,39,8,'#eed2a0');
    objectHand(ctx,46,12,.2,.66);
    ctx.restore();
    for(let i=0;i<14;i++){const q=(t*1.4+i*.081)%1;if(fill>.04&&fill<.99)ellipse(ctx,329-q*31+Math.sin(i*5)*8,102+q*90,2.3,2.8,'#e3bf85');}
  }

  function rel28Mesh(ctx,t,scenery=true) {
    const s=ramp(t,.05,2.55),spread=78+84*s;
    if(scenery){backdrop(ctx,'#374f42');horizon(ctx);ellipse(ctx,300,270,170,10,'#14221b88');}
    // Held open by both hands: a cross-laced rope net with a rim, visible
    // crossings and a sagging lower border; no animal-catching mechanics.
    const top=(u)=>[300+(u-.5)*spread*2,73+12*Math.sin(u*Math.PI)],bottom=(u)=>[300+(u-.5)*spread*1.5,245-28*Math.abs(2*u-1)];
    function project(u,v){let A=top(u),B=bottom(u);return[A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v+14*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)];}
    for(let i=-7;i<8;i++){
      const pts1=[],pts2=[];
      for(let j=0;j<=60;j++){
        let v=j/60,u=i/7+v; if(u>=0&&u<=1)pts1.push(project(u,v));
        u=i/7+1-v;if(u>=0&&u<=1)pts2.push(project(u,v));
      }
      if(pts1.length>1)r27line(ctx,pts1,2.05,'#c9b18b');if(pts2.length>1)r27line(ctx,pts2,2.05,'#deca9f');
    }
    for(const edge of [0,1]){const pts=[];for(let i=0;i<=30;i++)pts.push(project(i/30,edge));r27line(ctx,pts,4.5,'#c7aa79');}
    for(const edge of [0,1]){const pts=[];for(let i=0;i<=24;i++)pts.push(project(edge,i/24));r27line(ctx,pts,4.5,'#b89e75');}
    for(let i=0;i<8;i++){const [x,y]=project(i/7,1);ellipse(ctx,x,y+5,4.8,6.5,'#927a54');ellipse(ctx,x-1,y+3,2.3,2.2,'#cbb18b');}
    const lx=300-spread,rx=300+spread;
    shape(ctx,`M20 82 L${lx-19} 58 Q${lx-3} 60 ${lx} 80 L${lx-11} 103 L20 128Z`,'#8da186','#d4cc9f',1.8);
    shape(ctx,`M580 82 L${rx+19} 58 Q${rx+3} 60 ${rx} 80 L${rx+11} 103 L580 128Z`,'#8da186','#d4cc9f',1.8);
    r27hand(ctx,lx,72,-.06,false);r27hand(ctx,rx,72,Math.PI+.06,false);
  }

  function rel28Carry(ctx,t,scenery=true) {
    const p=ramp(t,.03,3.05),x=262+p*62,y=251-4*Math.sin(p*4*turn),lean=.11*Math.sin(p*turn),phase=p*2.6;
    if(scenery){backdrop(ctx,'#42513e');horizon(ctx);ellipse(ctx,x,258,148,9,'#1b291e88');for(let i=0;i<8;i++)shape(ctx,`M${63+i*60} 251 l15 -2`,null,'#a3a27a88',1.3);}
    // Two full hanging baskets are attached to the pole, which sits on the
    // shoulder. All loads swing together as the person walks.
    const poleY=y-109;
    ctx.save();ctx.translate(x,poleY);ctx.rotate(lean);
    shape(ctx,'M-151 -3 Q-10 -15 152 -2 L153 5 Q0 -8 -151 6Z','#c2a16b','#e5c797',1.6);
    for(const ox of [-128,125]){
      const yy=77;
      r27line(ctx,[[ox,-3],[ox-31,yy],[ox+31,yy],[ox,-3]],1.6,'#e3c79c');
      shape(ctx,`M${ox-36} ${yy-13} Q${ox-29} ${yy+18} ${ox} ${yy+21} Q${ox+29} ${yy+18} ${ox+36} ${yy-13}Z`,'#a89061','#e0c398',1.8);
      ellipse(ctx,ox,yy-13,36,11,'#d0b584');
      for(let i=0;i<10;i++)shape(ctx,`M${ox-30+i*6.4} ${yy-8} l${(4.5-i)*1.2} 26`,null,'#d5b782',1.35);
      for(let i=0;i<4;i++)shape(ctx,`M${ox-30+i*2} ${yy+i*5-2} Q${ox} ${yy+i*6+7} ${ox+30-i*2} ${yy+i*5-2}`,null,'#745d43',1.05);
      for(let i=0;i<11;i++)ellipse(ctx,ox-26+(i*19)%52,yy-15-(i%3)*4,4.2,3.4,i%2?'#e6c08c':'#bfa075');
    }
    ctx.restore();
    ctx.save();ctx.translate(x,y);
    const step=Math.sin(phase*turn), up=Math.max(0,step), down=Math.max(0,-step);
    const hips=[-4,-75],ka=[-13-step*7,-38-down*7],kb=[11+step*7,-38-up*7],fa=[-14-step*18,-2-down*9],fb=[15+step*18,-2-up*9];
    r27line(ctx,[hips,ka,fa],13,'#8a795a');r27line(ctx,[hips,kb,fb],13,'#b8a580');
    for(const [fx,fy] of [fa,fb])shape(ctx,`M${fx-5} ${fy-5} H${fx+6} L${fx+14} ${fy} Q${fx+16} ${fy+6} ${fx+7} ${fy+6} H${fx-7}Z`,'#d6cab1','#e1d5ba',1.2);
    shape(ctx,'M-23 -119 Q-6 -125 12 -116 L22 -76 Q-8 -64 -24 -77 L-33 -106 Q-33 -116 -23 -119Z','#b4a17b','#e1d0aa',1.7);
    shape(ctx,'M-18 -119 L-3 -100 L11 -116 M-3 -100 L-8 -78 M-24 -87 L18 -87',null,'#e5d3b1',1.2);
    ctx.save();ctx.translate(-1,-135);ctx.scale(.84,.84);r27head(ctx,0,0);ctx.restore();
    const hx=47,hy=-109+6+Math.sin(lean)*47;
    r27line(ctx,[[-18,-110],[-10,-85],[hx-5,hy+4]],11,'#877c60');r27hand(ctx,hx-5,hy+4,-.2,false,'#c4a17f');
    r27line(ctx,[[11,-107],[23,-87],[hx,hy]],13,'#b8a580');r27hand(ctx,hx,hy,-.2,false);
    ctx.restore();
  }

  function rem28Gaze(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#475849');shape(ctx,'M0 152 Q84 81 140 139 Q209 71 311 143 Q381 108 438 134 Q525 78 600 112 V300 H0Z','#657b60');shape(ctx,'M0 188 Q94 130 193 188 Q318 148 421 175 Q535 151 600 187 V300 H0Z','#425e4b');shape(ctx,'M300 211 Q392 173 600 212 V300 H239Z','#354f41');}
    // A person stands on high ground and raises a hand to shade the eyes.
    // Furthest settlement makes the direction of the gaze clear.
    shape(ctx,'M0 248 L49 230 L106 175 L190 172 L255 206 L285 300 H0Z','#68765c','#b6ba97',1.7);
    shape(ctx,'M0 268 L55 240 L121 189 L191 185 L244 211',null,'#d5d1ae',2);
    const raise=ramp(t,.35,1.75);
    // The feet are firmly supported on the ridge, with visible lower legs.
    shape(ctx,'M137 128 H152 L147 174 H133Z M162 128 H177 L181 174 H166Z','#756f56','#c1b491',1.4);
    shape(ctx,'M133 169 L147 171 L157 176 L155 182 H129Z M166 169 L181 170 L190 177 L187 182 H163Z','#b9a78a','#d6c199',1.3);
    shape(ctx,'M143 83 Q164 75 181 83 L190 122 L177 139 H125 L115 123 L121 99Z','#9ba68a','#d7c6a2',1.7);
    shape(ctx,'M130 87 L151 110 L177 84 M151 110 L156 133',null,'#d9cba5',1.5);
    r27head(ctx,161,46,t,false);
    const hx=197-raise*5,hy=109-raise*69;
    r27line(ctx,[[180,96],[203,85],[hx-6,hy+7]],15,'#a1ac8d');
    r27hand(ctx,hx,hy,-.02,true);
    if(scenery){
      for(const [x,y,s] of [[429,174,.5],[465,163,.67],[507,175,.5]])r27cottage(ctx,x,y,s);
      shape(ctx,'M400 193 Q466 187 535 195',null,'#b8c6a2',1.7);
      ellipse(ctx,478,118,18,18,'#e8d9b2');
    }
  }

  function rem28Steward(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#4e473a');horizon(ctx);ellipse(ctx,300,263,203,13,'#1f251c88');}
    // Under a hall roof a senior attendant checks and hands over a tablet
    // to a household worker. This is the duty of administering a house.
    shape(ctx,'M85 79 L300 14 L515 79 L481 87 L300 32 L120 87Z','#a48858','#e2c28f',2);
    shape(ctx,'M114 87 H130 V250 H114Z M470 87 H486 V250 H470Z M130 90 H470 V104 H130Z','#98794d','#dcc092',1.7);
    shape(ctx,'M141 239 H453 L470 251 H123Z','#ad9264','#dbc298',1.5);
    const handoff=ramp(t,.25,2.65),x=268+72*handoff,y=153+10*handoff;
    standingSeller(ctx,207,108,1,'#a3aa86',x-19,y+4,0.86);
    standingSeller(ctx,383,108,-1,'#879b81',x+19+(1-handoff)*42,y+1,0.79);
    shape(ctx,'M204 195 L299 195 L326 213 L194 217Z','#bd9b64','#e4c99a',1.7);
    shape(ctx,'M194 217 H326 V228 H194Z M207 228 H219 V254 H207Z M300 228 H313 V254 H300Z','#8e704c','#cca977',1.3);
    ctx.save();ctx.translate(x,y);ctx.rotate(-.16+.25*handoff);
    shape(ctx,'M-27 -20 H27 V20 H-27Z','#b79d72','#e4c89b',1.5);
    for(let i=0;i<6;i++)shape(ctx,`M${-22+i*8} -17 V17`,null,'#866d4d',1.1);
    shape(ctx,'M-27 -6 H27 M-27 8 H27',null,'#826d4c',2);ctx.restore();
    ellipse(ctx,x-22,y+6,7,5,'#d5b18b');if(handoff>.8)ellipse(ctx,x+22,y+3,7,4.8,'#d5b18b');
  }

  function rem28Wine(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#5a4934');horizon(ctx);ellipse(ctx,300,264,205,12,'#20291c88');}
    // Real liquid travels from the mouth of the tilted vessel into a cup.
    const tip=ramp(t,.35,1.6),down=ramp(t,2.45,3.3),ang=(tip-down)*1.15;
    const x=232,y=133;
    shape(ctx,'M298 218 H427 L450 229 H277Z','#ba9863','#e5c38f',1.7);
    shape(ctx,'M277 229 H450 V240 H277Z M289 240 H303 V267 H289Z M424 240 H437 V267 H424Z','#92714a','#d2ac76',1.5);
    const cupX=357,cupY=172;
    shape(ctx,`M${cupX-47} ${cupY} Q${cupX-40} ${cupY+29} ${cupX} ${cupY+33} Q${cupX+38} ${cupY+29} ${cupX+47} ${cupY}Z`,'#809477','#d5c296',1.8);
    shape(ctx,`M${cupX-8} ${cupY+30} H${cupX+8} L${cupX+12} 213 H${cupX-12}Z`,'#849375','#c9bd92',1.5);
    ellipse(ctx,cupX,213,21,5,'#a4ac8b');ellipse(ctx,cupX,cupY,47,12,'#d0be92');ellipse(ctx,cupX,cupY-1,39,8,'#725b3e');
    const level=ramp(t,1.15,2.42);ellipse(ctx,cupX,cupY-1,38*level+1,7*level,'#d6ae72');
    // Vessel is held by a hand at its body, not by a disconnected sleeve.
    const holdX=x-42*Math.cos(ang)-23*Math.sin(ang),holdY=y-42*Math.sin(ang)+23*Math.cos(ang);
    shape(ctx,`M0 ${holdY-51} L${holdX} ${holdY-15} L${holdX-4} ${holdY+14} L0 ${holdY-18}Z`,'#a5a88b','#d4c7a3',1.6);
    r27hand(ctx,holdX-10,holdY,ang,false);
    rem28Jar(ctx,x,y,ang);
    const mx=x+46*Math.sin(ang),my=y-46*Math.cos(ang);
    if(tip-down>.48){
      const q=Math.max(0,Math.min(1,(tip-down-.48)/.38)),w=6*q;
      shape(ctx,`M${mx-3} ${my} Q${mx+28} ${my+5} ${cupX-8} ${cupY-3} L${cupX-8+w} ${cupY-3} Q${mx+31} ${my+2} ${mx+2} ${my-1}Z`,'#d7b379','#edcd99',.8);
      const splash=(t*7)%1;if(q>.5)ellipse(ctx,cupX-8+splash*14,cupY-splash*6,2,1.2,'#f3dab0');
    }
  }

  function rem28SpringRite(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#40543c');horizon(ctx);ellipse(ctx,300,262,212,12,'#17251c88');
      shape(ctx,'M98 213 L84 50 M88 94 L43 68 M90 125 L138 87',null,'#987b50',7);
      for(let i=0;i<22;i++){const xx=39+(i*23)%111,yy=49+(i*17)%64;ellipse(ctx,xx,yy,7,5,i%2?'#b0bc8c':'#ded3af');}
    }
    // Spring sacrifice with jade and cloth, per the rite described in
    // Shuowen. Kneeling officiant recites, not a scene of offering animals.
    r27altar(ctx,432,237,1.05);
    shape(ctx,'M296 195 H393 L408 210 H284Z','#ba9a68','#e7ca97',1.6);
    shape(ctx,'M284 210 H408 V220 H284Z M295 220 H307 V254 H295Z M386 220 H398 V254 H386Z','#96754e','#d5b389',1.5);
    // Neatly folded fabric rests on the left. Jade disc laid to its right.
    shape(ctx,'M298 179 L339 177 L348 192 L303 194Z','#c5b4a0','#ebd5ad',1.5);
    shape(ctx,'M304 182 L340 182 M307 186 L344 186 M310 190 L347 190',null,'#e6d0ae',1.2);
    const move=ramp(t,.4,2.45),release=ramp(t,2.48,3.3),x=259+101*move,y=145+46*move;
    const personY=125,personX=185;
    shape(ctx,'M155 211 Q178 201 211 218 L244 242 L238 252 H133 Q119 244 136 235Z','#82785d','#b9ab89',1.7);
    shape(ctx,'M149 140 Q177 130 204 140 L223 220 Q186 239 143 219 L129 177 Q128 150 149 140Z','#b1ae91','#d9c9a7',1.9);
    shape(ctx,'M150 141 L176 166 L201 140 M176 166 L173 220',null,'#ded0ab',1.6);
    r27head(ctx,personX,personY-15,t,true);
    r27line(ctx,[[201,162],[220,188],[x-15-release*64,y+6]],15,'#a2a48b');
    r27hand(ctx,x-15-release*64,y+6,-.16,false);
    ellipse(ctx,x,y,22,8,'#a0bca5');
    ctx.save();ctx.strokeStyle='#d8e3c8';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,22,8,0,0,turn);ctx.stroke();ellipse(ctx,x,y,7.5,3.8,'#685f4b');ctx.restore();
  }

  function rel28Wrapped(ctx,t,scenery=true) {
    const fold=ramp(t,.12,2.75),cx=300;
    if(scenery){backdrop(ctx,'#4f493c');ellipse(ctx,300,264,157,13,'#1b272099');}
    // Overhead view: open rectangular cloth surrounds a living, awake person,
    // who draws both flaps over his shoulders. The feet remain out of the wrap.
    shape(ctx,'M190 30 H410 L438 264 H162Z','#937956','#dac39a',1.6);
    for(let i=0;i<12;i++)shape(ctx,`M${180+i*22} 259 l12 -225`,null,'#c6a77b99',.9);
    for(let i=0;i<10;i++)shape(ctx,`M185 ${39+i*23} l235 -1`,null,'#c6a77b88',.9);
    ellipse(ctx,cx,82,24,29,'#d7af89');shape(ctx,'M277 78 Q268 48 301 46 Q329 49 327 76 L314 65 L282 72Z','#40392c','#85704e',1.2);
    ellipse(ctx,292,81,2.3,1.8,'#393228');ellipse(ctx,308,81,2.3,1.8,'#393228');shape(ctx,'M298 89 l4 1 m-9 5 q7 3 14 0',null,'#a47c5f',1.3);
    shape(ctx,'M271 109 Q299 98 329 109 L346 186 Q299 203 254 186Z','#9fa785','#e1d1ad',1.7);
    shape(ctx,'M271 109 L302 128 L329 109 M300 130 L293 195',null,'#d9c8a5',1.4);
    shape(ctx,'M271 181 H300 L289 248 H261Z M302 181 H332 L342 247 H314Z','#b9a47e','#dfc6a4',1.6);
    shape(ctx,'M261 245 H290 L294 262 H251 Q248 256 261 245Z M313 246 H342 L354 259 H315Z','#ceb89a','#e8d5b3',1.3);
    const fl=fold*84;
    shape(ctx,`M178 100 L${252+fl} 112 Q${242+fl} 158 ${223+fl} 212 L166 263Z`,'#b28c61','#e1c39a',2);
    shape(ctx,`M422 100 L${348-fl} 112 Q${349-fl} 158 ${378-fl} 210 L434 263Z`,'#a78256','#e1c39a',2);
    for(let i=0;i<4;i++){shape(ctx,`M${184+i*7} ${113+i*4} Q${221+fl-i*5} 145 ${185+i*8} 246`,null,'#e0bb85',1.4);shape(ctx,`M${415-i*7} ${113+i*4} Q${379-fl+i*5} 145 ${415-i*8} 246`,null,'#dfba84',1.3);}
    let lx=252+fl,rx=348-fl,swap=fold*.45;
    // Grasp cloth edge in both hands, arms crossing toward the end.
    r27line(ctx,[[273,120],[252-fold*18,152],[lx-8,119]],12,'#98a080');r27hand(ctx,lx-7,117,-.48,false);
    r27line(ctx,[[325,120],[348+fold*18,152],[rx+7,132]],12,'#b0b492');r27hand(ctx,rx+7,131,Math.PI+.45,false);
  }
  function rel28Here(ctx,t,scenery=true) {
    const p=ramp(t,.1,2.0),s=ramp(t,2.05,2.95),x=160+p*138,y=245;
    if(scenery){backdrop(ctx,'#414d3d');horizon(ctx);ellipse(ctx,300,259,208,10,'#14241c88');}
    // Near and distant stones in clearly different locations. The person
    // stops beside the near stone and points to the very ground at the feet.
    shape(ctx,'M69 257 Q139 224 256 228 Q382 241 552 208 L552 241 Q376 268 256 264 Q144 260 69 281Z','#7d7655','#a79d75',1.4);
    for(let i=0;i<8;i++)shape(ctx,`M${90+i*62} ${261-Math.sin(i*.55)*12} l19 -3`,null,'#c1b38b',1.1);
    const nx=342,ny=244;
    shape(ctx,'M313 249 Q316 220 340 218 Q366 219 375 247 L363 255 L324 256Z','#b7ab82','#e0d0a4',1.9);
    shape(ctx,'M318 238 Q336 222 354 230 M334 250 l25 -9',null,'#dfcb9c',1.2);
    shape(ctx,'M479 226 Q482 211 494 207 Q510 209 516 223 L509 230 H485Z','#96967b','#bbb994',1.35);
    ellipse(ctx,nx,264,36+9*s,7,'#d5c59822');ctx.beginPath();ctx.ellipse(nx,264,36+9*s,7+2*s,0,0,turn);ctx.strokeStyle='#e0ca98';ctx.lineWidth=1.2;ctx.stroke();
    const stride=Math.sin(p*turn*2)*(1-s),pa=[x-5,y-67],ka=[x-12-stride*7,y-34],kb=[x+11+stride*7,y-34],fa=[x-13-stride*18,y-3-Math.max(0,stride)*8],fb=[x+13+stride*18,y-3-Math.max(0,-stride)*8];
    r27line(ctx,[pa,ka,fa],11,'#857c5e');r27line(ctx,[pa,kb,fb],11,'#b1a27e');
    for(const [fx,fy] of [fa,fb])shape(ctx,`M${fx-5} ${fy-5} H${fx+6} L${fx+13} ${fy} Q${fx+16} ${fy+5} ${fx+7} ${fy+5} H${fx-7}Z`,'#d4c6a5','#e1d1b1',1.1);
    shape(ctx,`M${x-19} ${y-113} Q${x-5} ${y-119} ${x+12} ${y-112} L${x+21} ${y-67} Q${x-2} ${y-58} ${x-22} ${y-68} L${x-28} ${y-98}Z`,'#8fa58c','#d9c9a4',1.6);
    shape(ctx,`M${x-15} ${y-113} L${x-2} ${y-94} L${x+10} ${y-112} M${x-3} ${y-93} L${x-4} ${y-67}`,null,'#d8caa5',1.3);
    ctx.save();ctx.translate(x-1,y-131);ctx.scale(.78,.78);r27head(ctx,0,0);ctx.restore();
    r27line(ctx,[[x-17,y-105],[x-24,y-84],[x-19,y-69]],10.5,'#869777');r27hand(ctx,x-19,y-68,Math.PI/2,false);
    // Foot comes to rest; extended index finger points down, not at person.
    const hx=x+37+18*s,hy=y-79+34*s;
    r27line(ctx,[[x+10,y-106],[x+24,y-83],[hx,hy]],10,'#9da98a');
    ctx.save();ctx.translate(hx,hy);ctx.rotate(.65+s*.36);ctx.scale(.75,.75);
    shape(ctx,'M-11 -8 Q0 -11 11 -6 L23 -3 Q29 0 24 4 L7 4 L8 12 Q4 18 -3 15 L-12 9Z','#d7b28f','#b58c67',1.4);ctx.restore();
  }
  function rel28Arrive(ctx,t,scenery=true) {
    const p=ramp(t,.10,2.92),x=136+p*226,y=251-p*24;
    if(scenery){backdrop(ctx,'#40584a');horizon(ctx);ellipse(ctx,301,259,215,11,'#14241c88');}
    // Traveller reaches a recognizable lake shore, matching the 散氏盤
    // journey example rather than reconstructing an arrow's construction.
    shape(ctx,'M28 251 Q109 212 224 218 Q339 213 410 189 Q477 153 569 167 L600 182 V300 H26Z','#a09369','#d4c095',1.6);
    shape(ctx,'M397 202 Q442 162 502 168 Q554 181 600 169 V300 H492 Q460 250 397 240Z','#527f7e','#9cbbb0',2);
    for(let i=0;i<7;i++){
      const yy=189+i*13+2*Math.sin(t*4+i);
      shape(ctx,`M${422+i*9} ${yy} Q${462+i*6} ${yy-7} ${516+i*4} ${yy} T600 ${yy}`,null,'#a3cebd',1.4);
    }
    // Marker on shore and reeds identify the point of arrival.
    shape(ctx,'M389 223 L395 151 H407 L414 223Z','#826d4d','#c8ae80',1.4);
    shape(ctx,'M392 151 Q401 142 411 151 L407 173 H394Z','#c0a173','#edcea1',1.5);
    for(let i=0;i<6;i++){let xx=472+i*12;shape(ctx,`M${xx} 246 l${-4+i%3*3} -41 m0 18 l-10 -11 m10 1 l12 -11`,null,'#92a16e',1.9);}
    r27walker(ctx,x,y,Math.min(p,0.98)*3,false,1,'#a4ad8b',0,.79);
    if(scenery){ctx.beginPath();ctx.ellipse(398,229,20,7,0,0,turn);ctx.strokeStyle='#e8d3a5';ctx.lineWidth=1.4;ctx.stroke();}
  }
  function rel28Measure(ctx,t,scenery=true) {
    const put=ramp(t,.13,1.40),balance=ramp(t,1.45,2.8),tilt=.20*(1-balance),cx=301,cy=94;
    if(scenery){backdrop(ctx,'#4d4435');horizon(ctx);ellipse(ctx,301,267,132,10,'#1b261e88');}
    // Matching measuring vessels on suspended trays; the beam levels when
    // the second measure comes to rest. Equal vessel shapes, equal contents.
    shape(ctx,'M279 254 H325 L309 234 L306 99 Q300 89 294 99 L291 235Z','#a88a63','#ddc298',1.8);
    shape(ctx,'M257 257 H347 L360 269 H244Z','#b59568','#e1c498',1.6);
    ctx.save();ctx.translate(cx,cy);ctx.rotate(tilt);
    shape(ctx,'M-163 -5 H163 L164 6 H-164Z','#b69a72','#e9cfa3',1.7);
    ellipse(ctx,0,0,7,7,'#e3c79a');ctx.restore();
    for(let side of [-1,1]){
      const px=cx+side*158*Math.cos(tilt),py=cy+side*158*Math.sin(tilt),b=py+108;
      r27line(ctx,[[px,py+4],[px-46,b],[px+46,b],[px,py+4]],1.6,'#d9bc90');
      shape(ctx,`M${px-47} ${b} Q${px} ${b+20} ${px+47} ${b} Q${px+36} ${b+25} ${px-36} ${b+25}Z`,'#b6a17a','#ebd3aa',1.4);
      let yy=b+1-(side===-1?(1-put)*61:0),xx=px;
      shape(ctx,`M${xx-24} ${yy-35} H${xx+24} L${xx+20} ${yy} Q${xx} ${yy+8} ${xx-20} ${yy}Z`,'#a19370','#e3c99e',1.6);
      ellipse(ctx,xx,yy-35,24,7,'#dec18d');
      for(let i=0;i<15;i++)ellipse(ctx,xx-20+(i*17)%42,yy-36+(i%3)*2,2.7,1.7,'#e4c388');
      if(side===-1&&put<.99)objectHand(ctx,xx-5,yy-24,Math.PI,.64);
    }
  }
  function rel28Hairpin(ctx,t,scenery=true) {
    const p=ramp(t,.10,2.58),sx=317+(1-p)*90,sy=55-(1-p)*22;
    if(scenery){backdrop(ctx,'#554638');horizon(ctx);ellipse(ctx,285,268,140,10,'#1c261e88');}
    // Close profile of a woman, distinct bun at her crown and a visible
    // hand placing a modest pin into the hair. The face remains visible.
    shape(ctx,'M183 279 Q185 223 239 203 L254 173 L312 174 L328 206 Q375 226 394 279Z','#b7a37d','#e0cfad',2);
    shape(ctx,'M249 205 L278 231 L328 207 M277 231 L269 278 M213 258 L354 258',null,'#e5d5b9',2);
    shape(ctx,'M252 152 L248 196 Q278 215 312 196 L308 161Z','#b98e68','#e0b795',1.4);
    shape(ctx,'M235 119 Q235 67 285 65 Q321 67 328 110 L340 133 L327 137 L325 151 Q323 172 294 175 L274 174 L249 190 Q235 169 235 119Z','#d7ad89','#c18e68',1.75);
    shape(ctx,'M231 137 Q207 98 230 67 Q251 41 288 60 Q329 71 329 113 Q305 79 271 87 Q250 102 254 135 L245 150Z','#4d4131','#a0855f',1.5);
    ellipse(ctx,253,54,32,23,'#4b3b2c');ellipse(ctx,248,47,23,18,'#66513a');
    shape(ctx,'M225 70 Q240 37 266 51 M228 53 q14 -23 36 -15 M231 90 Q242 63 273 71 M246 119 Q256 93 279 89',null,'#9f8060',1.4);
    shape(ctx,'M303 109 l18 -1',null,'#6b513b',1.8);ellipse(ctx,312,117,3.4,2.4,'#3c3027');
    shape(ctx,'M326 153 l-17 -1 M248 127 q-11 -7 -13 8 q1 9 9 5',null,'#a47756',1.6);
    // Pin's tip slides through the dark bun, and a carved knob remains
    // outside. It is a hair ornament, not an implement.
    const ex=sx-99,ey=sy-15;
    shape(ctx,`M${ex} ${ey} Q${sx-50} ${sy-12} ${sx} ${sy-4} L${sx} ${sy+3} Q${sx-50} ${sy-4} ${ex} ${ey+4}Z`,'#d4b183','#f0d2a2',1.4);
    ellipse(ctx,sx+2,sy,9,7,'#b99a70');ellipse(ctx,sx+2,sy-1,5,4,'#ead0a7');
    ctx.save();ctx.translate(sx+7,sy+4);ctx.rotate(.24);objectHand(ctx,0,0,0,.72);ctx.restore();
  }
  function rel28Eldest(ctx,t,scenery=true) {
    const q=ramp(t,.12,2.68);
    if(scenery){backdrop(ctx,'#48513e');horizon(ctx);ellipse(ctx,304,268,217,10,'#18261b88');}
    // Brothers lined by seniority, the tallest first receives a full bowl
    // while two younger siblings wait in the same line.
    const sizes=[.93,.73,.54],positions=[276,367,443];
    for(let i=1;i<3;i++){
      const x=positions[i],size=sizes[i],y=251;
      r27walker(ctx,x,y,0,false,-1,['#adab84','#95a18b','#b6a47a'][i],0,size);
    }
    function torso(x,facing,size,coat){
      ctx.save();ctx.translate(x,251);ctx.scale(facing*size,size);
      r27line(ctx,[[-5,-75],[-14,-40],[-18,-3]],13,'#8a7c5e');r27line(ctx,[[-5,-75],[12,-40],[17,-3]],13,'#ad9a75');
      for(const px of [-18,17])shape(ctx,`M${px-5} -7 H${px+6} L${px+15} 0 Q${px+16} 5 ${px+7} 5 H${px-6}Z`,'#cfc1a7','#e0d0b1',1.1);
      shape(ctx,'M-22 -132 Q-3 -140 15 -127 L23 -76 Q-6 -61 -25 -78 L-33 -116 Q-32 -128 -22 -132Z',coat,'#d4c49e',1.6);
      shape(ctx,'M-18 -132 L-3 -111 L12 -128 M-3 -110 L-7 -78 M-24 -89 L19 -89',null,'#d8c7a2',1.4);
      r27head(ctx,-1,-153);ctx.restore();
    }
    torso(129,1,1.03,'#c0a17d');torso(276,-1,.93,'#adab84');
    const bx=171+65*q,by=140+1*q;
    r27grainBowl(ctx,bx,by,.64);
    const release=ramp(t,2.40,3.20),fatherX=bx-23-31*release,elderX=bx+22+30*(1-q);
    r27line(ctx,[[117,127],[141,146],[fatherX,by+19]],11,'#a18b69');r27hand(ctx,fatherX,by+19,-.25,false);
    r27line(ctx,[[139,127],[159,153],[fatherX-5,by+14]],12,'#b89a75');r27hand(ctx,fatherX-5,by+14,-.25,false);
    r27line(ctx,[[287,132],[268,151],[elderX+6,by+18]],9.5,'#939675');r27hand(ctx,elderX+6,by+18,Math.PI,false);
    r27line(ctx,[[265,140],[251,157],[elderX,by+14]],10.5,'#acaa83');r27hand(ctx,elderX,by+14,Math.PI,false);
    if(scenery){for(let i=0;i<3;i++)ellipse(ctx,positions[i],263,13-i*2,4,i===0?'#d2ba8c':'#9e9a75');}
  }

  function rem28JadeRite(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#514534');horizon(ctx);ellipse(ctx,300,263,215,13,'#1d281d88');}
    // An upright ceremonial stand holds a drum, while paired jade pieces
    // are presented beside it. The ritual illustrates the early 豊 form.
    shape(ctx,'M310 210 H475 L491 228 H294Z','#ac8d59','#dec28d',1.7);
    shape(ctx,'M294 228 H491 V238 H294Z M307 238 H322 V263 H307Z M459 238 H475 V263 H459Z','#957149','#d4ad79',1.6);
    shape(ctx,'M369 227 L375 167 H391 L397 227Z','#97764d','#d8b780',1.7);
    shape(ctx,'M313 123 Q344 103 376 130 L376 169 Q344 192 314 169Z','#9d744a','#dfbe8c',2);
    ellipse(ctx,313,146,17,25,'#dfc495');ellipse(ctx,315,146,13,21,'#b29873');
    ellipse(ctx,376,149,15,22,'#ad875e');
    for(let i=0;i<4;i++)shape(ctx,`M319 ${128+i*13} Q341 ${121+i*13} 369 ${134+i*10}`,null,'#d8af79',1.6);
    shape(ctx,'M355 174 H394 V184 H355Z','#c0a273','#e4c89b',1.5);
    // The two jade discs are distinctly placed together on the raised tray.
    const lower=ramp(t,.3,2.45),release=ramp(t,2.5,3.3),x=205+lower*73,y=142+lower*64;
    shape(ctx,'M116 132 Q139 113 171 125 L202 200 Q185 229 143 221 H111 L98 180 Q98 150 116 132Z','#91a28a','#d8c99e',1.8);
    shape(ctx,'M135 215 Q168 206 205 233 L219 248 H119 Q99 246 112 238Z','#7b755c','#b8ab86',1.6);
    r27head(ctx,148,98,t,false);
    const hx=x-23-release*47,hy=y+8;
    r27line(ctx,[[162,146],[187,166],[hx,hy]],15,'#a3af92');r27hand(ctx,hx,hy,.25,false);
    for(const dx of [-9,18]){
      ellipse(ctx,x+dx,y,18,8,'#94b5a1');ctx.save();ctx.strokeStyle='#e2e0bd';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x+dx,y,18,8,0,0,turn);ctx.stroke();ellipse(ctx,x+dx,y,5,2.7,'#6d644e');ctx.restore();
    }
    shape(ctx,'M233 214 H305 L322 221 H225Z','#bd9c68','#ead09e',1.4);
    shape(ctx,'M225 221 H322 V229 H225Z M232 229 H243 V254 H232Z M305 229 H315 V254 H305Z','#98744e','#d3af80',1.4);
  }

  function rem28Lid(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#4e5640');horizon(ctx);ellipse(ctx,300,266,220,13,'#19251988');
      shape(ctx,'M34 300 L104 246 L300 204 L500 246 L573 300Z','#7e7653','#bcad7e',1.4);
    }
    // The bronze inscription 先會于平陰 records a meeting; people
    // arriving from different sides gather around a common place.
    const p=ramp(t,.15,2.7),left=133+105*p,right=467-105*p;
    r27walker(ctx,65+112*p,251,t*.9,false,1,'#9ea48a',0,.63);
    r27walker(ctx,535-112*p,251,t*.9,false,-1,'#ab9a79',0,.63);
    const greet=ramp(t,1.1,2.45),lx=left+27+20*greet,rx=right-27-20*greet;
    standingSeller(ctx,left,107,1,'#829d82',lx,158-7*greet,.88);
    standingSeller(ctx,right,108,-1,'#af9d78',rx,158-7*greet,.88);
    shape(ctx,'M244 198 H356 L372 210 H228Z','#c1a06b','#e0c497',1.8);
    shape(ctx,'M228 210 H372 V221 H228Z M241 221 H254 V248 H241Z M347 221 H360 V248 H347Z','#9b7951','#d1af7d',1.5);
    rem28OfferingBowl(ctx,300,192,'grain',.67);
  }

  function rem28Peace(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#4d5945');horizon(ctx);ellipse(ctx,300,267,222,13,'#1d251d88');}
    // Food and people at ease under a house roof. A diner takes a bowl to
    // the table and settles down, illustrating 寧 rather than old 宁 (storage).
    shape(ctx,'M91 111 L300 27 L509 111 L478 121 L300 44 L122 121Z','#b29a6c','#e2cc9f',2);
    shape(ctx,'M121 122 H136 V247 H121Z M465 122 H480 V247 H465Z M136 123 H465 V138 H136Z','#96794e','#d6b883',1.7);
    shape(ctx,'M148 255 L449 255 L463 268 H135Z','#a28f65','#d8c69d',1.5);
    const rest=ramp(t,.25,2.2),x=230+rest*20;
    shape(ctx,`M${x-43} 228 Q${x-10} 207 ${x+26} 226 L${x+61} 251 H${x-65} Q${x-72} 242 ${x-43} 228Z`,'#847b5c','#c4b38c',1.6);
    shape(ctx,`M${x-28} 152 Q${x-4} 144 ${x+21} 155 L${x+43} 225 Q${x+10} 245 ${x-38} 227 L${x-51} 190Z`,'#94a885','#ddcda6',1.8);
    r27head(ctx,x+4,124+rest*6,t,false);
    const eat=ramp(t,1.9,3.25),bowlX=x+48+25*rest-41*eat,bowlY=199-(1-rest)*21-43*eat;
    r27line(ctx,[[x+15,166],[x+36,186-25*eat],[bowlX-20,bowlY]],13,'#aab691');
    r27hand(ctx,bowlX-20,bowlY,0,false);rem28OfferingBowl(ctx,bowlX,bowlY,'grain',.8);
    shape(ctx,'M299 223 H432 L448 237 H286Z','#bc9d6d','#dfc198',1.7);
    shape(ctx,'M286 237 H448 V247 H286Z M300 247 H315 V262 H300Z M423 247 H438 V262 H423Z','#92734a','#cfae80',1.5);
    rem28OfferingBowl(ctx,390,211,'fruit',.74);
    shape(ctx,'M411 145 Q415 137 430 141 L430 196 H407Z','#d0b787','#e7ce9f',1.2);
  }

  function rem28Abundance(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#515d40');shape(ctx,'M0 177 Q136 116 241 171 Q392 136 600 169V300H0Z','#626b46');shape(ctx,'M0 242Q300 215 600 232V300H0Z','#80794a');}
    // A harvest overflows the basket: the attested 豐年 usage (not the
    // origin of old 丰 nor an assertion that the ancient 豐 graph is grain).
    const pour=ramp(t,.45,1.7),finish=ramp(t,2.5,3.3),x=195,y=104;
    const angle=(pour-finish)*.83;
    const xx=300,yy=220;
    shape(ctx,'M175 203 Q186 262 217 272 H383 Q414 262 426 203Z','#ae8a51','#e6c68a',2);
    ellipse(ctx,300,203,126,24,'#caad76');ellipse(ctx,300,201,115,18,'#736346');
    for(let i=0;i<22;i++){let q=-110+i*10;shape(ctx,`M${300+q} 207 L${300+q*.72} 267`,null,'#cfae71',1.5);}
    for(let i=0;i<4;i++)shape(ctx,`M${183+i*5} ${213+i*13} Q300 ${239+i*13} ${417-i*5} ${213+i*13}`,null,'#e0bc79',1.25);
    const grains=Math.floor(58+96*ramp(t,.9,2.7));
    for(let i=0;i<grains;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/grains),gx=300+Math.cos(a)*111*r,gy=202+Math.sin(a)*16*r-24*ramp(t,.9,2.7)*(1-r);ellipse(ctx,gx,gy,4,2.8,i%3?'#eacb8b':'#b99659');}
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,'M-67 -26 H67 L47 33 Q0 46 -47 33Z','#a98852','#d9bc85',1.7);ellipse(ctx,0,-26,67,14,'#d1b37e');ellipse(ctx,0,-27,58,11,'#765f3b');for(let i=0;i<46;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/46);ellipse(ctx,Math.cos(a)*53*r,-27+Math.sin(a)*9*r,3,2,'#e7c68a');}
    for(let i=-6;i<=6;i++)shape(ctx,`M${i*9} -18 L${i*6.5} 33`,null,'#d7b477',1.1);
    ctx.restore();
    const hx=x-63*Math.cos(angle)+10*Math.sin(angle),hy=y-63*Math.sin(angle)-10*Math.cos(angle);
    shape(ctx,`M0 ${hy-40} L${hx} ${hy-12} L${hx-4} ${hy+13} L0 ${hy-11}Z`,'#939e7e','#d9c9a1',1.6);r27hand(ctx,hx,hy,angle,false);
    if(pour-finish>.35){
      const px=x+67*Math.cos(angle)+26*Math.sin(angle),py=y+67*Math.sin(angle)-26*Math.cos(angle);
      for(let i=0;i<25;i++){const age=(i*.057+t*1.5)%1;ellipse(ctx,px+(298-px)*age+Math.sin(i*5)*12*age,py+(191-py)*age*age,3.25,2.15,i%2?'#e7c180':'#bfa165');}
    }
  }

  function rel28Self(ctx,t,scenery=true){
    const p=ramp(t,.10,2.4),nod=Math.sin(t*4)*2;
    if(scenery){backdrop(ctx,'#514b3b');horizon(ctx);ellipse(ctx,302,263,164,12,'#17261b99');}
    // One speaker turns his open palm back to his own chest; a smaller
    // listener stays separate in the foreground to set up the pronoun.
    shape(ctx,'M151 259 Q139 185 182 170 L224 157 L270 170 Q317 189 315 259Z','#a7a983','#e2d0ad',2);
    shape(ctx,'M183 170 L225 208 L270 170 M225 208 L216 258 M164 241 L298 241',null,'#dec9a3',1.8);
    shape(ctx,'M208 146 L208 170 L224 186 L243 170 L244 143Z','#b99069','#d4b38f',1.4);
    ellipse(ctx,226,119+nod,34,41,'#d4ad86');
    shape(ctx,`M191 ${124+nod} Q184 ${77+nod} 224 ${71+nod} Q268 ${74+nod} 263 ${124+nod} L249 ${101+nod} Q213 ${92+nod} 200 ${124+nod}Z`,'#493d2e','#937551',1.4);
    ellipse(ctx,209,118+nod,3.1,2.5,'#3b3329');ellipse(ctx,243,118+nod,3.1,2.5,'#3b3329');
    shape(ctx,`M225 ${119+nod} l-4 13 h9`,null,'#a17557',1.4);
    ellipse(ctx,226,145+nod,6,1.6+1.9*Math.abs(Math.sin(t*8)),'#875941');
    // Arm initially opens outward, then brings fingers to the upper chest.
    let hx=347-116*p,hy=196-15*p;
    r27line(ctx,[[273,186],[299,222],[hx,hy]],25,'#e1d0ab');r27line(ctx,[[273,186],[299,222],[hx,hy]],21,'#7e916d');
    r27hand(ctx,hx,hy,Math.PI*p,true);
    r27line(ctx,[[184,187],[169,227],[184,252]],20,'#89936e');r27hand(ctx,184,252,Math.PI*.6,false);
    // Listener in profile, receiving the speaker's words.
    ctx.save();ctx.translate(449,258);ctx.scale(-.87,.87);
    shape(ctx,'M-44 0 Q-35 -90 -20 -108 Q12 -120 24 -103 Q51 -49 53 0Z','#a88d67','#dcc69d',1.8);shape(ctx,'M-21 -124 H4 L8 -105 L-23 -104Z','#d1aa84','#b68b66',1.2);r27head(ctx,-3,-139);ctx.restore();
    if(scenery)for(let i=0;i<3;i++)shape(ctx,`M${266+i*12} ${144-i*6} q12 -4 22 -1`,null,'#e1c28c',1.4);
  }
  function rel28Refuse(ctx,t,scenery=true){
    const p=ramp(t,.10,1.15),back=ramp(t,1.75,3.05),nod=(p-back*.2)*Math.sin(t*9)*.12;
    if(scenery){backdrop(ctx,'#4f4b3c');horizon(ctx);ellipse(ctx,300,266,174,10,'#15251c88');}
    // Receiver sits beside a low table and refuses the offered cup by
    // turning his head and showing an open palm, then the cup withdraws.
    shape(ctx,'M209 247 H367 L381 262 H196Z','#9b865e','#d7c09b',1.5);
    shape(ctx,'M208 262 H219 V279 H208Z M356 262 H367 V279 H356Z','#94724c','#cfac83',1.4);
    shape(ctx,'M361 278 Q365 208 397 178 Q422 166 446 184 L463 278Z','#b4a581','#e5d0ab',2);
    shape(ctx,'M391 178 L416 204 L445 182 M417 204 V271',null,'#e7d6b6',1.5);
    shape(ctx,'M409 163 L433 165 L439 183 L408 185Z','#d4ad87','#b78d66',1.4);ctx.save();ctx.translate(421,145);ctx.rotate(nod);ctx.scale(-1.14,1.14);r27head(ctx,0,0,t,true);ctx.restore();
    let hx=358+20*(1-p),hy=169+35*(1-p);
    r27line(ctx,[[398,191],[381,220],[hx,hy]],17,'#bdad8b');
    ctx.save();ctx.translate(hx,hy);ctx.rotate(-Math.PI/2+.12);ctx.scale(1.13,1.13);r27hand(ctx,0,0,0,true);ctx.restore();
    // Offered vessel is held the entire time; left hand moves it away.
    let bx=250+57*p-86*back,by=192;
    shape(ctx,`M${bx-27} ${by-13} Q${bx} ${by-18} ${bx+27} ${by-13} L${bx+18} ${by+22} Q${bx} ${by+29} ${bx-18} ${by+22}Z`,'#ac9270','#e0c39c',1.7);ellipse(ctx,bx,by-13,27,7,'#d6b888');ellipse(ctx,bx,by-12,21,4.7,'#826241');
    shape(ctx,`M30 202 L${bx-24} ${by+1} L${bx-28} ${by+23} L30 241Z`,'#8e9c78','#c9c8a2',1.7);r27hand(ctx,bx-28,by+10,-.1,false);
    if(scenery&&p>.6)for(let i=0;i<3;i++)shape(ctx,`M${379-i*10} ${132-i*4} q-8 -3 -12 0`,null,'#dfc597',1.4);
  }
  function rel28Make(ctx,t,scenery=true) {
    const p=ramp(t,.12,2.85),h=22+70*p,rr=67-21*p,top=223-h;
    if(scenery){backdrop(ctx,'#564537');horizon(ctx);ellipse(ctx,301,279,174,10,'#15251d88');}
    // Pottery-making as everyday 作: distinct rotating support, clay rising
    // into a vessel, two hands maintaining contact with the changing sides.
    shape(ctx,'M264 236 H336 L330 266 H270Z','#a07b52','#d4b58b',1.7);ellipse(ctx,300,229,112,17,'#b38e60');ellipse(ctx,300,226,110,13,'#dbb985');
    ctx.save();ctx.beginPath();ctx.ellipse(300,226,106,12,0,0,turn);ctx.clip();
    for(let i=0;i<8;i++){const a=t*4+i*turn/8;r27line(ctx,[[300,226],[300+103*Math.cos(a),226+12*Math.sin(a)]],1.3,'#ae8658');}
    ctx.restore();
    shape(ctx,`M${300-rr*.66} 226 Q${300-rr-17} ${top+30} ${300-rr} ${top} Q300 ${top-15} ${300+rr} ${top} Q${300+rr+17} ${top+30} ${300+rr*.66} 226Z`,objectFinish(ctx,230,top,370,top,[[0,'#9d6347'],[.48,'#c48e64'],[1,'#a66b49']]),'#e0b189',2);
    ellipse(ctx,300,top,rr,7+8*p,'#d7a67b');ellipse(ctx,300,top+1,rr*p*.83,Math.max(1,12*p),'#76513a');
    for(let i=0;i<4;i++){let yy=top+22+i*(h-20)/4;shape(ctx,`M${300-rr+3} ${yy} Q300 ${yy+10} ${300+rr-3} ${yy}`,null,'#deb189',1.4);}
    let hx=300-rr-2,hy=top+25;
    shape(ctx,`M21 151 Q103 139 ${hx-9} ${hy-5} L${hx-13} ${hy+21} Q102 184 21 193Z`,'#9fa382','#e3d0aa',1.7);r27hand(ctx,hx-9,hy+1,0,false);
    hx=300+rr+3;hy=top+5;
    shape(ctx,`M579 108 Q482 106 ${hx+8} ${hy-4} L${hx+8} ${hy+22} Q481 149 579 152Z`,'#a6a883','#dfcca5',1.7);r27hand(ctx,hx+9,hy+6,Math.PI,false);
  }
  function rel28Bull(ctx,t,scenery=true){
    const p=ramp(t,.10,2.82),x=228+31*p,y=170,step=Math.sin(t*8)*.9;
    if(scenery){backdrop(ctx,'#40533e');horizon(ctx);ellipse(ctx,x,261,155,11,'#14251c88');
      // Background enclosure and straw foreground signal domesticated stock.
      for(let i=0;i<6;i++){let a=65+i*92;shape(ctx,`M${a} 90 h8 v94 h-8Z`,'#8d7955','#bca478',1.2);}
      shape(ctx,'M66 113 H533 M66 146 H533',null,'#ab9469',5);
      for(let i=0;i<13;i++){let a=(i*47)%550+25;shape(ctx,`M${a} 264 l5 -12 m-2 8 l-6 -4`,null,'#a5aa72',1.6);}
    }
    // Mother cow and a young calf stay behind the featured mature male.
    // The calf presses its muzzle to the nursing cow rather than implying
    // that horn size or simple coloration determines sex.
    function cowFamily(xx,yy,scale,calf=false,facing=1){
      ctx.save();ctx.translate(xx,yy);ctx.scale(scale*facing,scale);
      const c=calf?'#c5ae88':'#b6aa8c',low=calf?'#a69171':'#938b73';
      shape(ctx,'M-76 -15 Q-94 8 -83 37',null,'#a28f72',2.6);
      for(const z of [-64,-45,43,61]){shape(ctx,`M${z-8} 12 H${z+7} L${z+3} 58 H${z-8}Z`,low,'#d5c39f',1.1);shape(ctx,`M${z-8} 52 H${z+3} l3 8 h-16Z`,'#534d3d');}
      shape(ctx,'M-81 -21 Q-67 -42 -31 -37 Q11 -35 34 -40 Q72 -48 77 -10 Q77 27 48 31 Q4 43 -38 35 Q-81 28 -81 -21Z',c,'#e0d1af',1.6);
      if(!calf){shape(ctx,'M-45 27 Q-25 29 -9 25 L-10 37 Q-25 46 -41 36Z','#d0b19a','#e1c3a9',1.15);shape(ctx,'M-33 37 v7 m11 -7 v7',null,'#cfaf98',2);}
      shape(ctx,'M55 27 Q53 -15 73 -27 Q91 -40 102 -25 L113 -11 L128 -3 Q134 7 124 13 H105 L92 19 L76 37Z',c,'#d9c8a5',1.35);
      shape(ctx,'M76 -25 Q60 -41 63 -49 Q82 -43 85 -27Z M94 -26 Q112 -39 113 -47 Q121 -31 106 -24Z','#b6a48b','#ddd1b1',1);
      ellipse(ctx,101,-17,2.7,2.4,'#453c2f');ellipse(ctx,124,3,2,1.8,'#6f6050');ctx.restore();
    }
    if(scenery)shape(ctx,'M305 190 Q395 166 458 169 Q537 165 600 190 V227 Q512 207 420 211 Q350 208 305 224Z','#536044');
    ellipse(ctx,466,179,51,6,'#28342466');ellipse(ctx,489,182,25,4,'#28342455');
    cowFamily(467,136,.66,false);cowFamily(500,162,.39,true,-1);
    ctx.save();ctx.translate(x,y);
    const coat=animalTone(ctx,'#c1a477','#816244',-45,50),legCol='#ad9066';
    // Deep neck/chest and muscular hindquarter; moving cloven hooves.
    function leg(h,phase,fill){let d=phase*step,up=Math.max(0,d)*11;
      shape(ctx,`M${h-13} 19 Q${h-10} 48 ${h+d*12} 65 L${h+d*23-5} ${87-up} H${h+d*23+9} Q${h+18+d*12} 53 ${h+11} 25Z`,fill,'#dbbc8f',1.3);
      shape(ctx,`M${h+d*23-5} ${81-up} H${h+d*23+9} L${h+d*23+13} ${90-up} H${h+d*23-7}Z`,'#4e4434');shape(ctx,`M${h+d*23+3} ${83-up} v7`,null,'#7c6950',1);}
    leg(-88,-1,'#8e7859');leg(62,1,'#8e7859');
    shape(ctx,'M-110 -25 Q-100 -54 -53 -51 Q-10 -46 20 -49 Q61 -68 83 -40 Q100 -7 87 28 Q72 52 28 37 Q-11 50 -60 39 Q-108 33 -110 -25Z',coat,'#e0c197',2);
    shape(ctx,'M-87 -38 Q-57 -46 -31 -34 M-77 27 Q-50 18 -27 24 M28 -38 Q56 -48 70 -28',null,'#d2ad7f',1.8);
    leg(-84,1,legCol);leg(64,-1,legCol);
    const tail=12*Math.sin(t*4);
    shape(ctx,`M-103 -24 Q-128 -19 -129 8 Q-128 31 ${-128+tail} 48`,null,'#b59a70',4);shape(ctx,`M${-128+tail} 44 q15 10 4 24 q-9 -5 -4 -24Z`,'#795d43');
    ctx.translate(85,-24);ctx.rotate(.06*Math.sin(t*4));
    shape(ctx,'M-22 34 Q-16 -17 9 -32 L33 -35 Q54 -29 56 -13 L79 4 Q86 14 75 23 L47 20 Q37 33 25 27 L20 39 Q0 59 -15 43Z',coat,'#e3c39a',1.8);
    shape(ctx,'M18 -31 Q-2 -36 -4 -64 Q17 -56 28 -35Z','#c3b08a','#e4d3ad',1.65);
    shape(ctx,'M38 -31 Q57 -42 59 -64 Q72 -43 50 -26Z','#d2c19c','#e4d3ad',1.65);
    shape(ctx,'M20 -27 Q0 -37 -8 -22 Q-2 -10 15 -14Z M43 -25 Q63 -27 65 -19 Q61 -11 50 -15Z','#af926a','#dec095',1.3);
    shape(ctx,'M50 1 Q69 -2 80 6 Q86 17 70 23 L56 17Z','#96795d','#d0ad81',1.3);
    ellipse(ctx,44,-15,3.7,3.1,'#352c24');ellipse(ctx,45,-16,1.2,1.1,'#eadcc1');ellipse(ctx,75,11,3,2.2,'#503e30');shape(ctx,'M65 18 q9 3 15 0',null,'#6a523d',1.5);
    ctx.restore();
  }

  function rem28Basins(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#41554a');horizon(ctx);ellipse(ctx,300,263,220,10,'#16231d88');}
    // Round basin and squared basin show how water takes the form of
    // its vessel, the specific classical example of 盂.
    shape(ctx,'M111 161 Q118 220 151 235 Q191 251 239 229 Q265 207 272 161Z','#879b85','#e1cc9d',2);
    ellipse(ctx,191,161,82,25,'#c4bb98');ellipse(ctx,191,161,73,18,'#455a4d');
    shape(ctx,'M336 143 L477 143 L515 177 L492 244 L365 244 L327 177Z','#8ba18b','#deca9e',2);
    shape(ctx,'M336 143 H477 L515 177 H327Z','#beb696','#dfcbab',1.8);shape(ctx,'M347 151 H473 L498 171 H340Z','#40594c');
    const leftLevel=ramp(t,.05,.85),rightLevel=ramp(t,1.86,3.12),wave=Math.sin(t*5);
    ellipse(ctx,191,161,70*leftLevel+2,16*leftLevel+2,'#8cafa4');shape(ctx,`M${408-60*rightLevel} ${163-9*rightLevel} L${408+59*rightLevel} ${163-9*rightLevel} L${408+84*rightLevel} ${163+8*rightLevel} H${408-76*rightLevel}Z`,'#8cafa4','#bad5c3',.9);
    for(let i=0;i<3;i++){shape(ctx,`M${139+i*27} ${162+wave*2} Q${164+i*27} ${157-wave*2} ${190+i*27} 162 M${352+i*35} ${163+wave*2}q18 -4 37 0`,null,'#d5ded0',1.1);}
    const q=ramp(t,.15,2.4),jx=151+255*q,jy=83;
    ctx.save();ctx.translate(jx,jy);ctx.rotate(.93);shape(ctx,'M-33 -27 H23 L39 8 Q29 32 4 37 Q-32 28 -39 8Z','#a3a78a','#d8cda6',1.7);ellipse(ctx,-5,-27,29,10,'#d8c49a');ellipse(ctx,-5,-27,23,6,'#5c6653');ctx.restore();
    const target=q<.5?191:408,tx=jx+22,ty=jy-11;
    if(q<.25||q>.72)shape(ctx,`M${tx} ${ty}Q${tx+30} ${ty+14} ${target} 164 L${target+4} 164 Q${tx+36} ${ty+12} ${tx+3} ${ty-1}Z`,'#9fbfb1','#d4dfcc',.8);
    shape(ctx,`M0 32 L${jx-30} ${jy-12} L${jx-33} ${jy+11} L0 68Z`,'#a5ac8d','#d6c8a3',1.5);r27hand(ctx,jx-32,jy,0,false);
  }
  function rem28Shang(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,'#374c4b');shape(ctx,'M0 220 Q160 194 300 211 Q495 191 600 221 V300 H0Z','#253b35');
      for(const [x,y,r] of [[86,51,1.5],[138,25,2],[439,50,2.1],[484,98,1.3],[517,40,1.7],[385,34,1.2]])ellipse(ctx,x,y,r,r,'#d8d5b4');
    }
    // The raised fire and red Antares star illustrate one published
    // explanation of 商, not a settled original meaning.
    ellipse(ctx,301,45,13,13,'#df9a79');ellipse(ctx,301,45,7,7,'#f1bb8c');
    if(scenery){ctx.save();ctx.globalAlpha=.35;ellipse(ctx,301,45,24+Math.sin(t*2)*3,24+Math.sin(t*2)*3,'#ce8967');ctx.restore();}
    shape(ctx,'M211 172 H390 L414 184 H187Z','#c3a272','#e3c897',2);
    shape(ctx,'M187 184 H414 V194 H187Z M202 194 H221 L214 261 H194Z M379 194 H398 L405 261 H385Z','#9e7d52','#d5b786',1.7);
    shape(ctx,'M215 214 H385 M212 249 L388 210 M212 210 L388 249',null,'#a18255',5);
    for(let i=0;i<5;i++){let xx=271+i*13;shape(ctx,`M${xx-19} 168 L${xx+23} 147 L${xx+29} 154 L${xx-13} 174Z`,'#9f7c4f','#d7ba88',1.3);}
    const rise=ramp(t,.1,2.7);
    for(let i=0;i<5;i++){const x=272+i*14,h=(25+30*rise+11*Math.sin(t*6+i))*1;shape(ctx,`M${x-12} 166 Q${x-18} ${166-h*.35} ${x} ${166-h} Q${x+3} ${166-h*.42} ${x+13} 157 Q${x+20} 167 ${x+9} 170Z`,i%2?'#d88758':'#edbc77','#f1c68a',.6);}
    // Kneeling participant faces the raised fire and the star in a gesture
    // of respect. This makes the historical hypothesis visually explicit.
    ctx.save();ctx.translate(123,240);ctx.scale(.72,.72);
    shape(ctx,'M-33 -14 Q-12 -35 20 -18 L44 2 H-44 Q-55 -3 -33 -14Z','#8c8068','#c7b494',1.6);
    shape(ctx,'M-15 -87 Q7 -96 26 -77 L47 -22 Q17 -7 -26 -26 L-39 -49Z','#879e86','#d7c49e',1.7);
    r27head(ctx,14,-115,t,false);
    const hx=47+8*rise,hy=-54-29*rise;
    r27line(ctx,[[7,-67],[27,-36],[hx,hy]],12,'#a0b090');
    r27hand(ctx,hx,hy,-.75,true);ctx.restore();
    if(scenery)for(let i=0;i<7;i++){const a=(t*.55+i*.13)%1;ellipse(ctx,300+Math.sin(i*4+a*3)*22,145-a*64,1.6,1.6,'#e8b980');}
  }

  function rel28Morning(ctx,t,scenery=true){
    const q=ramp(t,.08,2.6),sx=154,sy=179-q*85;
    if(scenery){backdrop(ctx,'#4e5142');horizon(ctx);ellipse(ctx,350,260,162,9,'#17271d77');}
    // Sun rises above a plain ridge while the caller cups a hand at his
    // mouth; silhouettes of houses give a waking-village context.
    ctx.save();ctx.globalAlpha=.6;ellipse(ctx,sx,sy,42,42,'#e3ae6b');ctx.restore();ellipse(ctx,sx,sy,33,33,'#f1cb84');
    shape(ctx,'M24 185 Q97 160 167 177 Q213 190 251 179 L251 230 H24Z','#3b4b39','#91966f',1);
    for(let i=0;i<4;i++){
      const x=65+i*45,y=198-(i%2)*10;
      shape(ctx,`M${x-20} ${y+6} L${x} ${y-15} L${x+20} ${y+6} L${x+16} ${y+7} V${y+31} H${x-15} V${y+7} Z`,'#967e55','#bfa780',1.3);
      shape(ctx,`M${x-6} ${y+12} h12 v19 h-12Z`,'#384639');
    }
    shape(ctx,'M302 260 Q307 229 342 221 Q392 212 434 258Z','#9b8962','#cdb792',1.6);
    ctx.save();ctx.translate(361,221);ctx.scale(-1.05,1.05);
    shape(ctx,'M-23 -5 L-16 -70 H-3 L-4 -6 L-12 7 H-24Z M3 -69 H17 L31 -6 L32 6 H17Z','#b9a580','#e0c9a7',1.6);
    shape(ctx,'M-22 -132 Q-3 -138 17 -127 L23 -74 Q2 -63 -25 -75 L-33 -116Z','#95a082','#d9cba7',1.8);
    shape(ctx,'M-18 -132 L-2 -112 L13 -128 M-3 -112 L-4 -77',null,'#ddcda9',1.4);
    r27head(ctx,0,-152,t,true);
    r27line(ctx,[[-18,-115],[-26,-82],[-18,-76]],13,'#899478');r27hand(ctx,-18,-76,Math.PI/2,false);
    const hx=30+2*Math.sin(t*4),hy=-145+2*Math.sin(t*4);
    r27line(ctx,[[10,-120],[32,-107],[hx,hy]],13,'#9da98a');r27hand(ctx,hx,hy,-.8,true);ctx.restore();
    for(let i=0;i<4;i++){
      const f=(t*1.4+i*.21)%1,rx=317-f*49-i*9,yy=65+i*11;
      ctx.save();ctx.globalAlpha=.7*(1-f);shape(ctx,`M${rx} ${yy} q-12 -9 -18 0`,null,'#f3d6a0',2.0);ctx.restore();
    }
  }
  function rel28Grant(ctx,t,scenery=true){
    const p=ramp(t,.15,2.15),release=ramp(t,2.15,3.14),x=310-78*p,y=98+78*p+17*release;
    if(scenery){backdrop(ctx,'#494b3a');horizon(ctx);ellipse(ctx,300,261,160,9,'#16261d88');}
    // Two counted strings of cowries are placed in an open recipient palm,
    // after which the upper hand lets go, based on the 合40073 exchange gift.
    shape(ctx,'M36 214 Q94 189 149 191 Q186 178 224 180 L272 187 Q289 197 272 209 L224 206 L277 220 Q291 232 273 239 L220 224 Q188 249 149 236 L36 250Z','#d3af8b','#ae815f',1.8);
    shape(ctx,'M31 213 L108 198 Q116 223 111 244 L31 260Z','#9aa384','#e2d2ab',1.7);
    shape(ctx,'M145 218 q27 -18 61 -16 M187 232 q22 -7 35 -10',null,'#a77c5a',1.5);
    for(let j=0;j<2;j++){
      const xx=x+j*(46-15*release)-16,yy=y+15*j-11*release*j;
      ctx.save();ctx.translate(xx,yy);ctx.rotate((1-p)*.13*Math.sin(t*4+j));
      const flat=1-.57*release;
      r27line(ctx,[[-19,-21],[-31,7],[-22,35],[0,43],[20,35],[29,7],[19,-21],[-19,-21]].map(([a,b])=>[a,b*flat]),2.4,'#c6aa79');
      for(let i=0;i<7;i++){const a=i/7*turn;treasureCowrie(ctx,Math.sin(a)*26,(12-Math.cos(a)*30)*flat,.67);}
      ctx.restore();
    }
    const hx=x+27+release*65,hy=y-24-release*35;
    if(release<.35){r27line(ctx,[[x-16,y-21],[hx-2,hy],[x+30,y-6]],1.8,'#d7ba85');}
    shape(ctx,`M563 64 Q476 48 ${hx+14} ${hy-9} L${hx+12} ${hy+17} Q486 88 563 105Z`,'#bbab83','#e0d0aa',1.8);
    r27hand(ctx,hx+7,hy,Math.PI,false);
  }
  function rel28Prepare(ctx,t,scenery=true){
    const p=ramp(t,.15,2.75),x=300,y=169-65*p;
    if(scenery){backdrop(ctx,'#48503f');horizon(ctx);ellipse(ctx,301,268,140,10,'#12261d88');}
    // A serving altar is ready; the two hands hold and lift the two ears
    // of a food-filled tripod cauldron together, exactly tracking contact.
    shape(ctx,'M145 243 H455 L470 260 H130Z','#b29a70','#e0c8a0',1.7);
    shape(ctx,'M145 260 H165 V285 H145Z M435 260 H455 V285 H435Z','#977653','#d1b48b',1.5);
    ctx.save();ctx.translate(x,y);
    const bronze=objectFinish(ctx,-95,0,95,0,[[0,'#746b4c'],[.5,'#b4a579'],[1,'#7b7052']]);
    shape(ctx,'M-60 21 H-44 L-56 74 H-73Z M47 21 H62 L73 74 H56Z M-6 34 H6 L8 74 H-8Z',bronze,'#dec795',1.6);
    shape(ctx,'M-98 -27 Q-97 30 0 48 Q97 30 98 -27Z',bronze,'#e1c79a',2);
    ellipse(ctx,0,-27,98,18,'#c7b483');ellipse(ctx,0,-27,85,12,'#947e56');
    for(let i=0;i<30;i++)ellipse(ctx,-77+(i*31)%154,-28+(i%3)*4,3.8,2.2,i%2?'#e5c78a':'#aa8752');
    for(const ox of [-86,79])shape(ctx,`M${ox} -30 l-3 -36 h15 l-3 36 h-8Z`,'#af9b71','#e6cda0',1.8);
    shape(ctx,'M-86 -8 Q0 16 86 -8 M-72 17 Q0 39 72 17',null,'#d4b98b',1.4);ctx.restore();
    const lx=x-86,rx=x+86,hy=y-52;
    shape(ctx,`M22 142 Q103 138 ${lx-7} ${hy-4} L${lx-9} ${hy+22} Q92 184 22 187Z`,'#a2aa8a','#ddd1ac',1.6);
    shape(ctx,`M578 142 Q497 138 ${rx+7} ${hy-4} L${rx+9} ${hy+22} Q508 184 578 187Z`,'#a2aa8a','#ddd1ac',1.6);
    r27hand(ctx,lx,hy,0,false);r27hand(ctx,rx,hy,Math.PI,false);
  }

  function scene(paint) {
    return { draw: paint, drawSubject: (ctx, t) => paint(ctx, t, false) };
  }

  window.ANCIENT_MEANING_SCENES ??= {};
  Object.assign(window.ANCIENT_MEANING_SCENES, {
    "morning-call": scene(rel28Morning),
    "grant-cowries": scene(rel28Grant),
    "prepare-tripod": scene(rel28Prepare),
    "self-reference": scene(rel28Self),
    "refuse-offer": scene(rel28Refuse),
    "make-vessel": scene(rel28Make),
    "bull-mu": scene(rel28Bull),
    "wrapped-person": scene(rel28Wrapped),
    "stopping-here": scene(rel28Here),
    "arrive-landmark": scene(rel28Arrive),
    "equal-measures": scene(rel28Measure),
    "hairpin-woman": scene(rel28Hairpin),
    "eldest-brother": scene(rel28Eldest),
    "repeat-bowing": scene(rel28Repeat),
    "being-present": scene(rel28Present),
    "holding-meat": scene(rel28Meat),
    "bent-vessel": scene(rel28Curved),
    "woven-mesh": scene(rel28Mesh),
    "shouldering-load": scene(rel28Carry),
    "market-stalls": scene(marketStalls),
    "handled-bucket": scene(handledBucket),
    "sealing-press": scene(sealingPress),
    "waist-braid": scene(waistBraid),
    "stored-treasure": scene(storedTreasure),
    "raise-pillar": scene(raisePillar),
    "granary-storage": scene(granaryStorage),
    "vessel-honoring": scene(vesselHonoring),
    "ritual-setting": scene(ritualSetting),
    classic: scene(bambooBookStudy),
    drum: scene(ancientDrum),
    boundary: scene(plantingBoundary),
    crowned: scene(imperialCrown),
    clan: scene(clanGift),
    reply: scene(answering),
    "round-rim": scene(roundedDing),
    offering: scene(historicalOffering),
    toll: scene(tollDocument),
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
    "gathering-birds": scene(gatheringBirds),
    "escape-rabbit": scene(escapeRabbit),
    observe: scene(observe),
    fowl: scene(fowl),
    "sacrifice-animal": scene(cattleRite),
    wing: scene(wing),
    leopard: scene(leopard),
    piglet: scene(piglet),
    pursue: scene(pursue),
    teeth: scene(teeth),
    blood: scene(blood),
    "silkworm-shu": scene(silkwormShu),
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
    "burning-woods": scene(burningWoods),
    "cai-carve": scene(caiCarvedVessel),
    "song-house": scene(songWoodenHouse),
    "rope-making": scene(makingRope),
    "observe-tree": scene(lookingAtTree),
    mugwort: scene(artemisiaHerb),
    "sack-one-mouth": scene(oneMouthSack),
    "gui-vessel": scene(blueBronzeGui),
    "ritual-prayer": scene(ritualPrayer),
    "ascend-offer": scene(ascendOffer),
    "welcome-guest": scene(welcomeGuest),
    burial: scene(burial),
    "annual-rite": scene(annualRite),
    "ancestor-table": scene(ancestorTable),
    marriage: scene(marriage),
    "ritual-pyre": scene(ritualPyre),
    "border-state": scene(borderState),
    "clan-banner": scene(clanBanner),
    "music-strings": scene(rem28Music),
    "offerings-variety": scene(rem28Variety),
    "blessing-offering": scene(rem28Blessing),
    "ritual-ghost": scene(rem28Ghost),
    "distant-gaze": scene(rem28Gaze),
    "household-steward": scene(rem28Steward),
    "pouring-wine": scene(rem28Wine),
    "spring-rite": scene(rem28SpringRite),
    "jade-rites": scene(rem28JadeRite),
    "lid-union": scene(rem28Lid),
    "household-peace": scene(rem28Peace),
    "abundant-tone": scene(rem28Abundance),
    "basin-water": scene(rem28Basins),
    "shang-star": scene(rem28Shang),
    holding: scene(holdingGrain)
  });
})();
