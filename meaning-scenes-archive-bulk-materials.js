'use strict';

(() => {
  const { copper, turn, shape, ellipse, ramp, backdrop } = window.ZimaiArchiveSceneKit;

  function gradient(ctx, x1, y1, x2, y2, stops) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([p, color]) => g.addColorStop(p, color));
    return g;
  }

  function stage(ctx, tint, w = 110, x = 300) {
    backdrop(ctx, tint);
    ellipse(ctx, x, 253, w, 8, '#131c157e');
    shape(ctx, 'M87 260 Q230 247 299 255 Q420 260 514 249', null, '#d4bd8a35', 1);
    for (let i = 0; i < 22; i++) {
      const x = 38 + i * 127 % 518, y = 259 + i * 17 % 38;
      shape(ctx, 'M' + x + ' ' + y + ' l' + (4 + i % 12) + ' -1', null, '#c2ad8250', .8);
    }
  }

  // 巾: a small woven cloth loosens as it hangs, with a traveling ripple.
  function towel(ctx, t, scenery = true) {
    const drop = ramp(t, .05, 1.85);
    if (scenery) {
      stage(ctx, '#3d4537', 106);
      shape(ctx, 'M183 69 H417', null, '#765740', 11);
      shape(ctx, 'M183 66 H417', null, '#d8af7f', 2);
      ellipse(ctx, 178, 69, 6, 6, copper);
      ellipse(ctx, 422, 69, 6, 6, copper);
    }
    const edge = (u, v) => {
      const swing = Math.sin(u * 3.5 + t * 4 - v * 7) * (2 + 9 * (1 - .55 * drop));
      return [218 + u * 164 + swing * v, 74 + v * (95 + 71 * drop) + Math.sin(u * 9 + t * 3) * 4 * v];
    };
    const p = (u, v) => edge(u, v).join(' ');
    const boundary = 'M' + p(0, 0) + ' L' + p(1, 0) + ' L' + p(1, 1) + ' Q' + p(.75, 1.06) + ' ' + p(.5, 1) + ' Q' + p(.25, .94) + ' ' + p(0, 1) + ' Z';
    const cloth = gradient(ctx, 215, 0, 390, 0, [[0, '#aa896b'], [.23, '#dfc6a0'], [.44, '#ad8e70'], [.72, '#e3cb9f'], [1, '#af8b68']]);
    shape(ctx, boundary, cloth, '#f5ddaf', 1.7);
    for (let i = 1; i < 15; i++) {
      const u = i / 15;
      shape(ctx, 'M' + p(u, .035) + ' Q' + p(u + .025, .45) + ' ' + p(u, .965), null, i % 3 ? '#80664877' : '#f3d7ab9b', i % 3 ? .85 : 2.1);
    }
    for (const v of [.07, .11, .86, .90]) {
      shape(ctx, 'M' + p(.015, v) + ' Q' + p(.5, v + .025) + ' ' + p(.985, v), null, '#6c5548', v === .11 || v === .86 ? 2 : 1);
    }
    for (let i = 0; i < 18; i++) {
      const u = (i + .5) / 18, [x, y] = edge(u, 1);
      shape(ctx, 'M' + x + ' ' + y + ' q2 4 ' + (Math.sin(i + t * 5) * 3) + ' 9', null, '#e3c69d', 1.5);
    }
  }

  // 帛: finely woven silk unrolling from a bolt, silk luster follows the folds.
  function silkCloth(ctx, t, scenery = true) {
    const open = ramp(t, .12, 2.6);
    if (scenery) stage(ctx, '#494637', 150);
    ctx.save();
    ctx.translate(299, 145);
    ctx.rotate(-.15);
    const reach = 27 + 174 * open;
    const l = -113;
    const r = l + reach;
    const fabric = gradient(ctx, l, 15, r + 8, 15, [[0, '#8e5549'], [.18, '#d99f7d'], [.38, '#f0c691'], [.58, '#b5785d'], [.8, '#f2cf9b'], [1, '#bd795d']]);
    shape(ctx, 'M' + l + ' -73 C' + (l + reach * .3) + ' -62 ' + (r - reach * .13) + ' -81 ' + r + ' -69 L' + (r + 26) + ' 75 Q' + (r - reach * .43) + ' 95 ' + l + ' 71 Z', fabric, '#efca9e', 1.5);
    for (let i = 1; i < 15; i++) {
      const y = -65 + i * 9;
      shape(ctx, 'M' + (l + 6) + ' ' + y + ' Q' + (l + reach * .53) + ' ' + (y + 9) + ' ' + (r + 23 * i / 15) + ' ' + (y - 2), null, '#f6d6ac4d', .7);
    }
    for (let i = 1; i <= 25 * open; i++) {
      const x = l + i * 6.7;
      shape(ctx, 'M' + x + ' -68 Q' + (x + 12) + ' 0 ' + (x + 22) + ' 74', null, '#764a4560', .7);
    }
    for (const y of [-64, 66]) {
      shape(ctx, 'M' + l + ' ' + y + ' Q' + (l + reach * .52) + ' ' + (y + 7) + ' ' + (r + (y > 0 ? 22 : 0)) + ' ' + y, null, '#a04e4e', 3.5);
    }
    const bolt = gradient(ctx, -154, 0, -97, 0, [[0, '#805347'], [.35, '#c98b69'], [.65, '#f2c99a'], [1, '#90574f']]);
    shape(ctx, 'M-151 -76 Q-126 -88 -101 -75 L-101 78 Q-126 91 -151 77 Z', bolt, '#edb88b', 1.5);
    ellipse(ctx, -126, -76, 25, 9, '#cf9d7b');
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath(); ctx.ellipse(-126, -76, i * 5, i * 1.55, 0, 0, turn);
      ctx.strokeStyle = '#845749'; ctx.lineWidth = 1; ctx.stroke();
    }
    ellipse(ctx, -126, -76, 5, 2.3, '#674c3c');
    for (let i = 0; i < 12; i++) shape(ctx, 'M-149 ' + (-65 + i * 12) + ' Q-126 ' + (-57 + i * 12) + ' -103 ' + (-65 + i * 12), null, '#c08e72', .65);
    ctx.restore();
  }

  // 糸: paired loops of a single skein narrow as the thread is gathered and tied.
  function skein(ctx, t, scenery = true) {
    if (scenery) stage(ctx, '#444435', 90);
    const gather = ramp(t, .05, 2.45);
    const width = 55 - gather * 22;
    ctx.save();
    ctx.translate(300, 146);
    ctx.rotate(-.23 + .33 * gather);
    for (let i = 0; i < 18; i++) {
      const x = (i - 8.5) * 1.7;
      const y = Math.sin(i * 2.3) * 4;
      const loop = 'M' + x + ' 0 C' + (-width - 13 + x) + ' -46 ' + (-width + x) + ' -99 ' + x + ' ' + (-92 + y) + ' C' + (width + x) + ' -89 ' + (width * .8 + x) + ' -38 ' + x + ' 0 C' + (-width * .97 + x) + ' 42 ' + (-width + x) + ' 96 ' + x + ' ' + (86 + y) + ' C' + (width + x) + ' 88 ' + (width + 8 + x) + ' 42 ' + x + ' 0';
      shape(ctx, loop, null, i % 4 === 0 ? '#f7dfb5' : i % 4 === 1 ? '#c09571' : '#dfc39a', 1.5);
    }
    const tie = ramp(t, .65, 2.25);
    if (tie > 0) {
      const tailX = 25 + 42 * (1 - tie), tailY = 29 + 17 * (1 - tie);
      shape(ctx, 'M-18 -3 Q0 12 18 -3 Q' + tailX + ' -18 ' + tailX + ' 5 Q30 15 3 5 Q-31 -8 -32 13 Q-28 22 -2 7 Q16 13 ' + tailX + ' ' + tailY, null, '#986150', 4.6);
      shape(ctx, 'M-18 -5 Q0 9 18 -5 M-18 0 Q1 12 18 0', null, '#e9b98c', 1.6);
    }
    ctx.restore();
  }

  // 絲: several loose silk strands are pulled together into a twisted thread;
  // unlike 糸, the focus is on the individual filaments and their movement.
  function strands(ctx, t, scenery = true) {
    if (scenery) stage(ctx, '#34463c', 144);
    const twist = ramp(t, .04, 2.9);
    const colors = ['#b68b68', '#f3ddad', '#d1a679', '#eee1bc', '#d0ae8d', '#f0c99d', '#9b7258', '#f4d4aa'];
    const filament = (i, u) => {
      const x = 148 + 304 * u;
      const spread = 37 * Math.pow(Math.abs(2 * u - 1), 1.4);
      const wave = Math.sin(t * 3.2 + u * 20 + i * Math.PI / 4);
      const free = Math.sin(u * 6 + i * .9) * (1 - twist) * 13;
      const y = 148 + Math.sin(u * Math.PI) * 18 + (i - 3.5) * spread * .25 * (1 - .58 * twist) + wave * (1 + 9 * twist) + free;
      return [x, y];
    };
    for (let i = 0; i < colors.length; i++) {
      ctx.beginPath();
      for (let v = 0; v <= 80; v++) {
        const [x, y] = filament(i, v / 80);
        if (!v) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 2.3; ctx.strokeStyle = colors[i]; ctx.stroke();
      const [sx, sy] = filament(i, 0), [ex, ey] = filament(i, 1);
      shape(ctx, 'M' + sx + ' ' + sy + ' q-26 -3 -33 ' + (i - 4) * 3, null, colors[i], 1.2);
      shape(ctx, 'M' + ex + ' ' + ey + ' q23 1 33 ' + (i - 4) * 3, null, colors[i], 1.2);
    }
    if (scenery) {
      const y = 210;
      shape(ctx, 'M159 ' + y + ' Q295 ' + (y + 7) + ' 441 ' + y, null, '#cfab7350', .9);
      for (const x of [161, 440]) shape(ctx, 'M' + x + ' ' + y + ' l7 -4 m-7 4 7 4', null, '#e5b68a88', 1.1);
    }
  }

  // 衣: an upper garment hangs as the sleeves open and the cross-collar settles.
  function robe(ctx, t, scenery = true) {
    if (scenery) stage(ctx, '#414437', 118);
    const unfold = ramp(t, .02, 2.25);
    const span = 72 + 52 * unfold;
    const cuffY = 149 - 39 * unfold;
    const outline = 'M257 63 Q280 56 300 75 Q321 56 343 63 L' + (300 + span) + ' ' + (cuffY - 24) + ' L' + (300 + span - 12) + ' ' + (cuffY + 29) + ' L350 137 L359 239 Q301 249 241 239 L250 137 L' + (300 - span + 12) + ' ' + (cuffY + 29) + ' L' + (300 - span) + ' ' + (cuffY - 24) + ' Z';
    const fabric = gradient(ctx, 180, 100, 420, 220, [[0, '#766f58'], [.24, '#b9aa80'], [.5, '#e0c797'], [.7, '#b1a078'], [1, '#85775f']]);
    shape(ctx, outline, fabric, '#e8cea3', 1.9);
    for (const side of [-1, 1]) {
      const outer = 300 + side * span;
      shape(ctx, 'M' + outer + ' ' + (cuffY - 24) + ' L' + (outer - side * 15) + ' ' + (cuffY - 19) + ' L' + (outer - side * 25) + ' ' + (cuffY + 25) + ' L' + (outer - side * 12) + ' ' + (cuffY + 29) + ' Z', '#8f6958', '#e4b98e', 1.25);
      for (let i = 0; i < 4; i++) {
        const y = 82 + i * 10, endY = cuffY + i * 7 - 11;
        shape(ctx, 'M' + (300 + side * 46) + ' ' + y + ' Q' + (300 + side * 72) + ' ' + (y + 18) + ' ' + (outer - side * 20) + ' ' + endY, null, '#806b4e88', .9);
      }
    }
    shape(ctx, 'M257 63 L277 61 L338 126 L321 138 L272 79 Z', '#885f50', '#e0ad81', 1.5);
    shape(ctx, 'M343 63 L324 61 L259 131 L273 144 L331 82 Z', '#a57759', '#f0c494', 1.7);
    shape(ctx, 'M322 138 L285 238 M274 145 L258 237 M343 149 L349 235 M298 177 L316 235', null, '#8772579b', 1.2);
    shape(ctx, 'M253 157 Q300 164 347 158 L349 169 Q300 175 251 169 Z', '#7d6e55', '#dfbc91', 1.1);
    shape(ctx, 'M310 166 Q329 179 335 192 Q345 212 356 211 M310 166 Q301 193 315 211', null, '#c18c65', 3.2);
  }

  // 角: a tapered, curved animal horn turns in the light, showing its ridges.
  function horn(ctx, t, scenery = true) {
    if (scenery) stage(ctx, '#414538', 130);
    const turnHorn = ramp(t, .1, 2.65);
    ctx.save();
    ctx.translate(301, 151);
    ctx.rotate(-.48 + .75 * turnHorn);
    ctx.scale(.96 + .13 * Math.sin(turnHorn * Math.PI), 1);
    const path = 'M-112 52 Q-93 76 -55 78 C32 78 89 25 102 -40 Q110 -77 97 -94 Q90 -56 60 -37 C30 -18 -3 -12 -40 -16 Q-80 -22 -111 2 Q-124 28 -112 52 Z';
    const sheen = gradient(ctx, -14, -26, 10, 78, [[0, '#6c5947'], [.2, '#d1b285'], [.38, '#f0d6a8'], [.61, '#b68a63'], [1, '#755541']]);
    shape(ctx, path, sheen, '#efd0a0', 1.8);
    for (let i = 0; i < 11; i++) {
      const f = i / 10, x = -107 + 151 * f, y = 6 - 23 * f;
      shape(ctx, 'M' + x + ' ' + y + ' Q' + (x + 25 - 6 * f) + ' ' + (36 - 34 * f) + ' ' + (x + 19 - f * 10) + ' ' + (67 - 33 * f), null, '#7654409f', 1.15 + 1.1 * (1 - f));
    }
    shape(ctx, 'M-73 -4 C-11 7 54 -15 83 -52 M-65 62 C11 64 69 29 88 -13', null, '#f3d7a960', 2);
    const rim = gradient(ctx, -113, 0, -92, 55, [[0, '#4b4032'], [.7, '#8a6a51'], [1, '#534133']]);
    ellipse(ctx, -111 + 5 * turnHorn, 28, 10 + 10 * turnHorn, 29, '#e5b686');
    ellipse(ctx, -111 + 5 * turnHorn, 28, 6 + 7 * turnHorn, 23, rim);
    shape(ctx, 'M-116 7 Q-111 25 -116 47', null, '#eac29888', 1.1);
    ctx.restore();
  }

  // 羽: two feathers drift apart, with barbs and flexible quills made visible.
  function feather(ctx, t, scenery = true) {
    if (scenery) stage(ctx, '#344b40', 120);
    function plume(x, y, angle, size, phase) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(size, size);
      const bend = 10 * Math.sin(t * 3 + phase);
      const spine = u => [bend * u * u + 13 * u * u, 97 - 190 * u];
      const left = u => {
        const [x,y] = spine(u); return [x - Math.sin(Math.PI * u) * (43 - 12 * u), y + 16 * Math.sin(Math.PI * u)];
      };
      const right = u => {
        const [x,y] = spine(u); return [x + Math.sin(Math.PI * u) * (28 - 8 * u), y + 13 * Math.sin(Math.PI * u)];
      };
      const points = [];
      // Broken outer barbs distinguish the feather edge from a smooth leaf.
      for (let i = 1; i <= 34; i++) {
        const u = i / 34, [px, py] = left(u);
        points.push([px + (i % 2 ? 2 : 0) + (i === 9 || i === 21 ? 8 : 0), py]);
      }
      for (let i = 33; i >= 1; i--) {
        const u = i / 34, [px, py] = right(u);
        points.push([px - (i % 2 ? 2 : 0) - (i === 15 || i === 25 ? 7 : 0), py]);
      }
      const veil = 'M' + spine(0).join(' ') + ' L' + points.map(p => p.join(' ')).join(' L') + ' Z';
      shape(ctx, veil, gradient(ctx, -45, 0, 38, 0, [[0, '#b99575'], [.34, '#e9d6af'], [.64, '#d2bc90'], [1, '#a9a78a']]), '#e6cfa6', 1.2);
      for (let i = 2; i < 32; i++) {
        const u = i / 33, a = spine(u), l = left(Math.min(1, u + .07)), r = right(Math.min(1, u + .08));
        shape(ctx, 'M' + a.join(' ') + ' Q' + ((a[0] + l[0]) / 2) + ' ' + (a[1] - 6) + ' ' + l.join(' '), null, i % 4 ? '#9b866971' : '#f5e4bd', .8);
        shape(ctx, 'M' + a.join(' ') + ' Q' + ((a[0] + r[0]) / 2) + ' ' + (a[1] - 6) + ' ' + r.join(' '), null, '#826f586a', .85);
      }
      const end = spine(1);
      shape(ctx, 'M0 108 Q0 20 ' + end.join(' '), null, '#f3d9a8', 2.25);
      ctx.restore();
    }
    const float = ramp(t, 0, 3.2);
    plume(245 - float * 19, 139 + 9 * Math.sin(t * 1.7), -.58 - .15 * Math.sin(t * 2), .86, 0);
    plume(343 + float * 27, 139 + 8 * Math.cos(t * 1.8), .4 + .23 * Math.sin(t * 1.8), .9, 2);
  }

  // 玉: a smooth, translucent jade stone turns, revealing veins and glints.
  function jade(ctx, t, scenery = true) {
    if (scenery) stage(ctx, '#32483d', 105);
    const spin = ramp(t, .02, 2.9);
    ctx.save();
    ctx.translate(300, 148);
    ctx.rotate(-.17 + .47 * spin);
    ctx.scale(1 - .24 * Math.sin(spin * Math.PI), 1);
    const rim = 'M-105 16 Q-108 -26 -77 -57 Q-44 -85 11 -78 Q71 -76 95 -39 Q117 5 96 43 Q73 79 13 83 Q-57 85 -92 56 Q-108 42 -105 16 Z';
    const jadeTint = gradient(ctx, -72 + spin * 75, -72, 79 + spin * 16, 82, [[0, '#b7d3a9'], [.17, '#819b78'], [.46, '#547c68'], [.74, '#335b4b'], [1, '#21463d']]);
    const cut = shape(ctx, rim, jadeTint, '#c1d0a2', 2);
    ctx.save(); ctx.clip(cut);
    const luminous = ctx.createRadialGradient(-47 + 81 * spin, -36, 5, -30 + 90 * spin, -20, 112);
    luminous.addColorStop(0, '#e4e4b99e');
    luminous.addColorStop(.4, '#c2ddad38');
    luminous.addColorStop(1, '#547b5a00');
    ctx.fillStyle = luminous; ctx.fillRect(-113, -88, 229, 177);
    for (let i = 0; i < 11; i++) {
      const x = -102 + i * 19, shift = Math.sin(i * 4.5) * 18;
      shape(ctx, 'M' + x + ' -83 Q' + (x + 32 + shift) + ' -10 ' + (x + 9) + ' 13 T' + (x + 40) + ' 83', null, i % 3 ? '#d4dbad27' : '#dce0a95c', i % 3 ? 1.4 : 3.2);
    }
    for (let i = 0; i < 42; i++) {
      const x = -106 + i * 59 % 211, y = -80 + i * 37 % 163;
      ellipse(ctx, x, y, 1 + i % 4 * .65, .75 + i % 3, i % 4 ? '#d2d7a130' : '#284d3b55');
    }
    shape(ctx, 'M-88 -29 Q-50 -75 7 -68 Q50 -66 74 -47', null, '#eeedc4a0', 2.2);
    shape(ctx, 'M-83 44 Q-37 79 24 70 Q71 66 92 31', null, '#b5d5a049', 2);
    ctx.restore();
    ctx.restore();
  }

  function scene(draw) {
    return { draw(ctx, t) { draw(ctx, t, true); }, drawSubject(ctx, t) { draw(ctx, t, false); } };
  }
  Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, {
    u5dfe: scene(towel),
    u5e1b: scene(silkCloth),
    u7cf8: scene(skein),
    u7d72: scene(strands),
    u8863: scene(robe),
    u89d2: scene(horn),
    u7fbd: scene(feather),
    u7389: scene(jade)
  });
})();
