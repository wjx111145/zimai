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
    const pluck = Math.sin(t * 24) * ramp(t, .45, 1.05) * (1 - settling);
    if (scenery) {
      backdrop(ctx);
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
    shape(ctx, `M${upper} -99 Q${33 + pluck * 27} 0 ${lower} 99`, null, '#e5d0ab', 1.7);
    shape(ctx, `M${upper} -99 C14 -103 21 -87 5 -75 C-19 -58 -44 -45 -47 -12 Q-48 3 -44 17 C-38 47 -13 59 10 78 Q24 90 ${lower} 99 Q28 84 26 80 C9 58 -28 42 -34 15 Q-39 -3 -35 -18 C-26 -51 4 -62 20 -79 Q28 -88 ${upper} -99 Z`, '#a36e48', '#e6b682', 1.55);
    shape(ctx, 'M20 -93 Q18 -78 -4 -63 Q-47 -37 -45 -3 Q-45 36 -8 61 Q20 78 27 88', null, '#e3bc8f', 1.5);
    shape(ctx, 'M11 -70 Q-25 -49 -34 -21 M-36 18 Q-28 43 7 68', null, '#674231', 1.2);
    shape(ctx, 'M-45 -20 Q-41 -19 -35 -21 Q-38 -4 -33 14 L-44 19 Q-49 5 -45 -20 Z', '#5f4938', '#deae7e', 1.05);
    for (let y = -15; y < 17; y += 4) {
      shape(ctx, `M-45 ${y} l10 -3`, null, '#a68b6e', 1);
    }
    ellipse(ctx, upper - .4, -98.7, 2.85, 2, copper);
    ellipse(ctx, lower - 1.1, 97.9, 2.55, 1.9, copper);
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


  // These are illustrated subjects (not traced or invented historical glyphs).
  // In each drawSubject pass only the subject contributes points to the morph.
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

  function bambooLeaves(ctx, x, y, angle, scale, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    shape(ctx, 'M0 0 Q13 -10 38 -1 Q18 7 0 0 Z', color, '#bec8a066', .65);
    shape(ctx, 'M0 0 L32 0', null, '#cdd2ab80', .55);
    ctx.restore();
  }

  function bambooPlant(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx, '#374a39');
      horizon(ctx);
      ellipse(ctx, 300, 253, 135, 9, '#12211c99');
    }
    for (let i = 0; i < 5; i++) {
      const root = 225 + i * 37;
      const height = [165, 209, 182, 215, 153][i];
      const sweep = Math.sin(t * 2 + i * .9) * 9;
      const top = root + (i - 2) * 13 + sweep;
      const base = 246;
      const tone = ['#819568', '#a9b880', '#668258', '#9db379', '#78955f'][i];
      const at = f => [root + (top - root) * f * f, base - height * f];
      for (let n = 0; n < 6; n++) {
        const [ax, ay] = at(n / 6);
        const [bx, by] = at((n + 1) / 6);
        shape(ctx, `M${ax} ${ay} L${bx} ${by}`, null, '#344b37', 10 - n * .65);
        shape(ctx, `M${ax} ${ay} L${bx} ${by}`, null, tone, 7.8 - n * .65);
        shape(ctx, `M${ax - 3} ${ay + 1} h6`, null, '#d4d2a2', 1.3);
      }
      for (let j = 0; j < 4; j++) {
        const [ax, ay] = at(.38 + j * .15);
        const side = (i + j) % 2 ? -1 : 1;
        const ex = ax + side * (31 + j * 7) + sweep * .4;
        const ey = ay - 22 - j * 3;
        shape(ctx, `M${ax} ${ay} Q${ex - side * 12} ${ay - 6} ${ex} ${ey}`, null, tone, 2);
        for (let k = 0; k < 5; k++) {
          const f = .42 + k * .145;
          const lx = ax + (ex - ax) * f;
          const ly = ay + (ey - ay) * f;
          const tilt = Math.sin(t * 2.5 + k + i) * .11;
          bambooLeaves(ctx, lx, ly, (side > 0 ? 0 : Math.PI) + (k % 2 ? -.5 : .47) + tilt, .7 + k % 2 * .25, k % 2 ? '#a3b581' : '#6f966e');
        }
      }
    }
  }

  function kernels(ctx, t, scenery = true) {
    const landed = ramp(t, .1, 3.05);
    if (scenery) {
      backdrop(ctx, '#473f30');
      shape(ctx, 'M0 214 Q220 197 600 218 V300 H0 Z', '#313027');
      ellipse(ctx, 300, 244, 119, 12, '#101b15a0');
      // A plain vessel provides context; it is not part of the glyph morph.
      ellipse(ctx, 300, 209, 100, 21, '#ad8158');
      ellipse(ctx, 300, 209, 88, 16, '#554332');
      shape(ctx, 'M200 209 Q218 252 300 255 Q382 252 400 209 Q300 235 200 209 Z', '#96724e', '#cda47c', 1.4);
      shape(ctx, 'M224 233 Q300 250 376 233', null, '#e8c69b86', 1.6);
    }
    for (let i = 0; i < 64; i++) {
      const f = (i * 23 % 61) / 61;
      const a = i * 2.39996;
      const endX = 300 + Math.cos(a) * (22 + 63 * f);
      const endY = 206 + Math.sin(a) * (4 + 11 * f) - 8 * (1 - f);
      const progress = ramp(landed, (i % 13) * .025, .60 + (i % 13) * .03);
      const x = 300 + 37 * Math.sin(a) * (1 - progress) + (endX - 300) * progress;
      const y = 34 + (i * 17 % 96) * (1 - progress) + (endY - 34) * progress;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a + 2 * (1 - progress));
      ellipse(ctx, 0, 0, 3.9 + f * .9, 2.6, ['#e8c989', '#d0ab63', '#f2d9a0'][i % 3]);
      shape(ctx, 'M-1 -1 q2 -1 3 0', null, '#fbecd0a0', .65);
      ctx.restore();
    }
  }

  function nose(ctx, t, scenery = true) {
    const swell = Math.sin(t * 2.7) * 1.8;
    if (scenery) {
      backdrop(ctx, '#433b32');
      // An understated portrait crop frames the nose, without dominating it.
      shape(ctx, 'M195 36 Q220 12 300 19 Q380 12 405 36 Q438 103 410 196 Q388 252 300 282 Q212 252 190 196 Q162 103 195 36 Z', '#694e3e');
      shape(ctx, 'M211 87 Q249 75 270 98 M330 98 Q351 75 389 87', null, '#b48d6d', 4);
      shape(ctx, 'M214 114 Q239 102 262 116 M338 116 Q361 102 386 114', null, '#372e27', 3.2);
      shape(ctx, 'M264 235 Q299 224 336 235 Q299 247 264 235', '#9a6c58', '#553f33', 1.2);
      for (let i = 0; i < 3; i++) {
        const f = (t * .42 + i / 3) % 1;
        const y = 202 + f * 51;
        ctx.globalAlpha = Math.sin(Math.PI * f) * .3;
        shape(ctx, `M${281 - f * 15} ${y} q-8 8 -4 14 M${319 + f * 15} ${y} q8 8 4 14`, null, '#d8e0c6', 1.4);
      }
      ctx.globalAlpha = 1;
    }
    const skin = ctx.createLinearGradient(253, 169, 348, 169);
    skin.addColorStop(0, '#94705a');
    skin.addColorStop(.45, '#ddb390');
    skin.addColorStop(1, '#a77d63');
    shape(ctx, `M285 55 Q282 116 265 152 Q${245 - swell} 175 261 193 Q276 205 289 195 Q300 208 311 195 Q324 204 340 193 Q${355 + swell} 175 335 152 Q318 112 315 55 Q300 45 285 55 Z`, skin, '#d8b397', 1.45);
    shape(ctx, 'M298 66 Q291 126 278 158 Q275 171 281 175', null, '#f2d3b7aa', 2.8);
    shape(ctx, 'M263 191 Q274 180 287 192 M313 192 Q326 180 337 191', null, '#594139', 5);
    ellipse(ctx, 299, 178, 16, 6, '#e6bfa0bf');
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

  function arrow(ctx, t, scenery = true) {
    const advance = ramp(t, .45, 2.9);
    const x = 209 + 96 * advance;
    const lift = -27 * Math.sin(advance * Math.PI);
    if (scenery) {
      backdrop(ctx, '#35423c');
      for (let i = 0; i < 13; i++) {
        const px = (i * 97 + 600 - t * 80 % 600) % 600;
        const py = 64 + (i * 39 % 169);
        shape(ctx, `M${px} ${py} h${35 + i % 4 * 13}`, null, '#c5c9a74b', 1.1);
      }
      if (advance > .03 && advance < .98) {
        shape(ctx, `M${x - 105} ${157 + lift} q-44 2 -77 4 M${x - 112} ${162 + lift} l-48 2`, null, '#d7c39b84', 1.2);
      }
    }
    ctx.save();
    ctx.translate(x, 150 + lift);
    ctx.rotate(-.09 * Math.cos(advance * Math.PI));
    shape(ctx, 'M-125 0 L103 0', null, '#7e5b3f', 7);
    shape(ctx, 'M-124 -1.5 L103 -1.5', null, '#e2bd86', 2.1);
    shape(ctx, 'M92 -4 L112 -14 L132 0 L112 14 L92 4 Z', '#b8b5a7', '#eadfc4', 1.5);
    shape(ctx, 'M104 0 H132 M112 -14 L104 0 L112 14', null, '#736f66', 1.1);
    shape(ctx, 'M-122 -2 L-111 -22 Q-91 -17 -74 -4 L-87 -2 Z M-122 2 L-111 22 Q-91 17 -74 4 L-87 2 Z', '#b99d75', '#e5d2a9', 1.1);
    for (let i = 0; i < 5; i++) {
      const px = -113 + i * 7;
      shape(ctx, `M${px} -2 l-3 -10 M${px} 2 l-3 10`, null, '#725638', .85);
    }
    shape(ctx, 'M-132 -2 L-125 0 L-132 2 M-83 -4 v8 M-79 -4 v8 M90 -4 v8', null, '#f2d9aa', 1.4);
    ctx.restore();
  }

  function standing(ctx, t, scenery = true) {
    const stretch = ramp(t, .1, 2.5);
    const armX = 26 + 54 * stretch;
    const armY = 177 - 50 * stretch;
    if (scenery) {
      backdrop(ctx, '#3c4537');
      horizon(ctx);
      shape(ctx, 'M135 245 H465', null, '#bca88285', 1.7);
      ellipse(ctx, 300, 246, 81, 8, '#141d1790');
    }
    const skin = '#d6ae8a';
    const cloth = ctx.createLinearGradient(265, 100, 335, 200);
    cloth.addColorStop(0, '#b99d72');
    cloth.addColorStop(.6, '#8c7954');
    cloth.addColorStop(1, '#645a42');
    ellipse(ctx, 300, 69, 20, 25, skin);
    shape(ctx, 'M281 69 Q270 37 300 39 Q328 40 319 67 Q311 50 299 52 Q287 53 281 69 Z', '#463b2c');
    shape(ctx, 'M291 88 H309 L310 102 H290 Z', skin, '#e7c3a2', 1);
    for (const side of [-1, 1]) {
      const shoulder = 300 + side * 23;
      const mid = 300 + side * (armX * .58);
      const end = 300 + side * armX;
      shape(ctx, `M${shoulder} 112 Q${mid} ${(112 + armY) / 2} ${end} ${armY}`, null, skin, 15);
      ellipse(ctx, end + side * 3, armY, 8, 5.8, '#e3b995');
      shape(ctx, `M${end + side * 2} ${armY - 2} l${side * 7} -2 M${end + side * 2} ${armY + 1} l${side * 8} 0`, null, '#f2c8a5', 1.1);
      shape(ctx, `M${300 + side * 10} 181 Q${300 + side * 17} 206 ${300 + side * 24} 238`, null, '#786a4d', 17.5);
      shape(ctx, `M${300 + side * 24} 236 l${side * 12} 5 q${side * 5} 3 ${side * 2} 5 h${-side * 21} Z`, '#a18b61', '#d4b38a', 1.2);
    }
    shape(ctx, 'M275 99 Q300 91 325 99 L335 120 L321 132 L315 158 L331 184 Q300 196 269 184 L285 158 L279 132 L265 120 Z', cloth, '#cbb58c', 1.5);
    shape(ctx, 'M282 103 L304 126 L319 103 M282 156 Q300 159 318 156 M281 180 Q300 186 321 180', null, '#e0c598a6', 1.5);
    shape(ctx, 'M291 73 q3 1 5 0 M304 73 q3 1 5 0 M296 83 q4 1 8 0', null, '#674e3d', 1.2);
  }

  function stone(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx, '#42463d');
      horizon(ctx);
      shape(ctx, 'M0 225 Q145 205 268 222 T600 207 V300 H0 Z', '#394139');
      ellipse(ctx, 300, 245, 135, 10, '#131d17a0');
      for (let i = 0; i < 11; i++) {
        const x = 80 + (i * 61) % 430;
        const y = 237 + i % 4 * 7;
        shape(ctx, `M${x - 11} ${y} l7 -10 l13 2 l6 9 Z`, '#777969', '#a8aa9266', .7);
      }
    }
    const mineral = ctx.createLinearGradient(194, 65, 405, 236);
    mineral.addColorStop(0, '#c4bda0');
    mineral.addColorStop(.45, '#b4af98');
    mineral.addColorStop(1, '#676c61');
    shape(ctx, 'M177 227 L198 154 L224 91 L299 63 L353 78 L397 137 L423 220 L400 239 L208 241 Z', mineral, '#d0c8ac', 1.7);
    shape(ctx, 'M224 91 L299 63 L353 78 L310 120 L249 131 Z', '#c9c2a6', '#e0d4b9', 1);
    shape(ctx, 'M310 120 L353 78 L397 137 L423 220 L370 211 Z', '#77796c', '#b2ac95', 1);
    shape(ctx, 'M198 154 L249 131 L310 120 L370 211 L208 241 L177 227 Z', '#979782');
    for (let i = 0; i < 13; i++) {
      const x = 210 + (i * 43) % 170;
      const y = 137 + (i * 31) % 79;
      shape(ctx, `M${x} ${y} l${7 + i % 5 * 3} ${-8 + i % 3 * 4}`, null, i % 2 ? '#6b6e5e90' : '#d0c8ac70', 1.35);
    }
    ctx.globalAlpha = .1 + .22 * ramp(t, .2, 3.1);
    shape(ctx, 'M224 91 L299 63 L353 78 L310 120 L249 131 Z', '#f0d9a0');
    ctx.globalAlpha = 1;
  }

  function scene(paint) {
    return { draw: paint, drawSubject: (ctx, t) => paint(ctx, t, false) };
  }

  window.ANCIENT_MEANING_SCENES ??= {};
  Object.assign(window.ANCIENT_MEANING_SCENES, {
    u7530: scene(field),
    u9580: scene(door),
    u518a: scene(bamboo),
    u5f13: scene(bow),
    u53c8: scene(hand),
    u72ac: scene(dog),
    u6b62: scene(foot),
    u9e7f: scene(deer),
    u8c61: scene(elephant),
    u9f9c: scene(turtle),
    u8eca: scene(cart),
    u7af9: scene(bambooPlant),
    u7c73: scene(kernels),
    u81ea: scene(nose),
    u6797: scene(woodland),
    u77e2: scene(arrow),
    u7acb: scene(standing),
    u77f3: scene(stone)
  });
})();
