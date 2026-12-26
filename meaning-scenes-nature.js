'use strict';

(() => {
  const ink = '#17231e';
  const bone = '#f3ead7';
  const copper = '#e9b98c';
  const sage = '#a8b7a8';
  const tau = Math.PI * 2;
  const clamp = (value) => Math.max(0, Math.min(1, value));

  function smooth(value) {
    const amount = clamp(value);
    return amount * amount * (3 - 2 * amount);
  }

  function line(ctx, points, color, width) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function circle(ctx, x, y, radius, fill) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function oval(ctx, x, y, rx, ry, angle, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, tau);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function backdrop(ctx, glow = '#354239') {
    const wash = ctx.createRadialGradient(300, 120, 25, 300, 150, 312);
    wash.addColorStop(0, glow);
    wash.addColorStop(1, ink);
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 600, 300);
    ctx.fillStyle = '#f3ead716';
    for (let i = 0; i < 420; i++) {
      const x = ((i * 157 + i * i * 3) % 577) + 11;
      const y = ((i * 73 + i * i * 7) % 275) + 12;
      ctx.fillRect(x, y, i % 5 ? .65 : 1.05, .75);
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }

  function ridge(ctx, points, fill, edge, base = 300) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], base);
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.lineTo(points.at(-1)[0], base);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    line(ctx, points, edge, 1.1);
  }

  function mist(ctx, x, y, width, alpha) {
    const light = ctx.createRadialGradient(x, y, 4, x, y, width);
    light.addColorStop(0, `rgba(211, 211, 178, ${alpha})`);
    light.addColorStop(1, 'rgba(211, 211, 178, 0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, .17);
    ctx.translate(-x, -y);
    oval(ctx, x, y, width, width, 0, light);
    ctx.restore();
  }

  function sun(ctx, time, subjectOnly = false) {
    const daylight = smooth(time / 3.5);
    const x = 301;
    const y = 164 - daylight * 53;
    const radius = 43 + daylight * 5;
    if (!subjectOnly) {
      backdrop(ctx, '#59433a');
      const aura = ctx.createRadialGradient(x, y, radius * .55, x, y, 138 + daylight * 39);
      aura.addColorStop(0, '#f2b879af');
      aura.addColorStop(.33, '#edab6f55');
      aura.addColorStop(1, '#f3c18d00');
      circle(ctx, x, y, 138 + daylight * 39, aura);
      for (let i = 0; i < 20; i++) {
        const angle = tau * i / 20 + .12;
        const start = radius + 10 + daylight * 5;
        const end = start + (i % 2 === 0 ? 24 : 10) * (.56 + daylight * .74);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);
        line(ctx, [[x + dx * start, y + dy * start], [x + dx * end, y + dy * end]], i % 2 === 0 ? '#f6c99bc8' : '#f6c99b78', i % 2 === 0 ? 2 : 1);
      }
    }
    const disk = ctx.createLinearGradient(x, y - radius, x, y + radius);
    disk.addColorStop(0, '#fbebc9');
    disk.addColorStop(1, '#e39359');
    circle(ctx, x, y, radius, disk);
    ctx.beginPath();
    ctx.arc(x, y, radius - 4, 0, tau);
    ctx.strokeStyle = '#ffefc6b0';
    ctx.lineWidth = 1;
    ctx.stroke();
    if (subjectOnly) return;
    ridge(ctx, [[0, 202], [63, 171], [109, 157], [170, 181], [222, 202], [284, 210], [353, 205], [409, 181], [471, 151], [532, 173], [600, 203]], '#4a4940', '#dfb08a91');
    ridge(ctx, [[0, 221], [73, 209], [125, 186], [151, 184], [201, 211], [279, 227], [354, 227], [415, 215], [474, 196], [541, 210], [600, 226]], '#293830', '#f3c18d66');
    for (let i = 0; i < 15; i++) {
      const x = 162 + ((i * 37) % 270);
      const y = 226 + i * 3;
      const spread = 12 + i * 1.8 + daylight * 11;
      line(ctx, [[x, y], [x + spread, y - 1]], `rgba(236, 177, 127, ${.18 + daylight * .34})`, i % 3 === 0 ? 1.8 : 1);
    }
  }

  function moon(ctx, time, subjectOnly = false) {
    const x = 277 + time * 5;
    const y = 128 - 10 * Math.sin(time / 1.9);
    if (!subjectOnly) {
      backdrop(ctx, '#283938');
      for (let i = 0; i < 46; i++) {
        const starX = 95 + (i * 117 + i * i * 3) % 411;
        const starY = 22 + (i * 53) % 155;
        const brightness = .34 + .27 * Math.sin(time * 1.9 + i * .73);
        circle(ctx, starX, starY, i % 7 === 0 ? 1.8 : .85, `rgba(241, 232, 207, ${brightness})`);
      }
      const halo = ctx.createRadialGradient(x, y, 25, x, y, 113);
      halo.addColorStop(0, '#f3ead760');
      halo.addColorStop(1, '#f3ead700');
      circle(ctx, x, y, 113, halo);
    }
    ctx.beginPath();
    ctx.moveTo(x + 23, y - 61);
    ctx.bezierCurveTo(x - 30, y - 69, x - 79, y - 26, x - 58, y + 22);
    ctx.bezierCurveTo(x - 41, y + 61, x + 4, y + 72, x + 42, y + 42);
    ctx.bezierCurveTo(x + 9, y + 50, x - 18, y + 34, x - 26, y + 5);
    ctx.bezierCurveTo(x - 33, y - 22, x - 12, y - 50, x + 23, y - 61);
    ctx.fillStyle = bone;
    ctx.fill();
    if (subjectOnly) return;
    mist(ctx, 163 + time * 27, 150, 106, .28);
    mist(ctx, 335 + time * 12, 174, 125, .25);
    ridge(ctx, [[0, 231], [70, 216], [129, 191], [164, 205], [204, 192], [233, 210], [325, 224], [381, 215], [428, 187], [473, 196], [520, 212], [600, 222]], '#22322b', '#aebbaa82');
    for (let i = 0; i < 12; i++) {
      const start = 250 + (i * 37 % 112) + Math.sin(time * 1.7 + i) * 9;
      line(ctx, [[start, 224 + i * 4], [start + 21 + i * 1.3, 224 + i * 4]], '#e5e1c366', 1);
    }
  }

  function mountain(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#425143');
      ridge(ctx, [[0, 228], [82, 176], [121, 132], [148, 151], [182, 121], [210, 157], [247, 178], [279, 150], [327, 72], [352, 96], [371, 70], [411, 120], [459, 159], [514, 124], [599, 223]], '#425044', '#d9d4b69c');
      mist(ctx, 215 + time * 18, 163, 130, .32);
    }
    const peaks = [[0, 251], [72, 230], [128, 190], [158, 158], [175, 119], [195, 129], [215, 159], [240, 139], [277, 68], [300, 29], [322, 68], [361, 101], [398, 159], [425, 147], [443, 112], [469, 130], [497, 175], [544, 201], [600, 224]];
    const range = subjectOnly ? peaks.slice(1, -1) : peaks;
    ridge(ctx, range, '#35453a', '#e7c8a4', subjectOnly ? 242 : 300);
    const faces = [
      [[300, 29], [289, 82], [270, 95], [263, 135], [240, 164], [232, 201]],
      [[323, 69], [307, 104], [316, 131], [303, 157], [310, 230]],
      [[361, 101], [346, 117], [359, 151], [382, 182], [393, 221]],
      [[175, 119], [184, 173], [164, 192], [151, 224]],
      [[443, 112], [438, 159], [449, 187], [469, 223]]
    ];
    for (const points of faces) line(ctx, points, '#ceba9788', 1.2);
    for (let i = 0; i < 25; i++) {
      const x = 204 + ((i * 39) % 230);
      const y = 172 + (i * 17 % 57);
      line(ctx, [[x, y], [x + 11, y - 16]], '#f1d0ab35', 1);
    }
    if (subjectOnly) return;
    mist(ctx, 124 + time * 18, 218, 117, .32);
    mist(ctx, 374 + time * 16, 207, 128, .42);
    ridge(ctx, [[0, 264], [59, 241], [99, 237], [181, 253], [253, 270], [335, 252], [419, 256], [506, 227], [600, 246]], '#26362d', '#a7af9066');
  }

  function riverPoint(depth, lane) {
    return [290 + 90 * Math.sin(depth * 5.7) * depth + lane * (8 + 163 * depth * depth), 112 + 184 * depth];
  }

  function river(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#34483f');
      ridge(ctx, [[0, 125], [91, 100], [139, 57], [207, 100], [243, 90], [299, 111], [343, 86], [407, 53], [466, 91], [537, 96], [600, 140]], '#3c493e', '#c9bea17f');
    }
    const left = [];
    const right = [];
    for (let i = 0; i <= 40; i++) {
      left.push(riverPoint(i / 40, -1));
      right.push(riverPoint(i / 40, 1));
    }
    const stream = ctx.createLinearGradient(0, 112, 0, 300);
    stream.addColorStop(0, '#53655b');
    stream.addColorStop(1, '#6c837b');
    ctx.beginPath();
    ctx.moveTo(...left[0]);
    for (const point of left.slice(1)) ctx.lineTo(...point);
    for (const point of right.slice().reverse()) ctx.lineTo(...point);
    ctx.closePath();
    ctx.fillStyle = stream;
    ctx.fill();
    line(ctx, left, '#dbc09d9e', 1.4);
    line(ctx, right, '#dbc09d9e', 1.4);
    for (let i = 0; i < 25; i++) {
      const depth = (i * .217 + time * .265) % 1;
      const lane = ((i * 37) % 95) / 55 - .85;
      const end = Math.min(1, depth + .04 + depth * .065);
      line(ctx, [riverPoint(depth, lane), riverPoint((depth + end) / 2, lane), riverPoint(end, lane)], i % 4 ? '#e3ebe19c' : '#f1cfa3ba', .8 + depth * 1.3);
    }
    if (subjectOnly) return;
    for (let i = 0; i < 15; i++) {
      const depth = .18 + i * .053;
      const [x, y] = riverPoint(depth, i % 2 ? 1 : -1);
      const side = i % 2 ? 1 : -1;
      const span = 7 + depth * 11;
      line(ctx, [[x + side * 9, y], [x + side * (span + 12), y - span * .61]], '#a5ad8685', 1.2);
    }
  }

  function fire(ctx, time, subjectOnly = false) {
    const flicker = Math.sin(time * 9) * 7;
    if (!subjectOnly) {
      backdrop(ctx, '#403229');
      const light = ctx.createRadialGradient(300, 173, 18, 300, 178, 176);
      light.addColorStop(0, '#ef9d5f82');
      light.addColorStop(.55, '#dd786440');
      light.addColorStop(1, '#db714500');
      circle(ctx, 300, 178, 174, light);
      oval(ctx, 300, 248, 116, 13, 0, '#121d18a6');
      for (const [angle, x] of [[.18, 277], [-.19, 316]]) {
        oval(ctx, x, 239, 78, 13, angle, '#574133');
        const direction = Math.sign(angle);
        line(ctx, [[x - 67, 238 - 9 * direction], [x + 67, 240 + 9 * direction]], '#c6936d9e', 1.9);
      }
    }
    ctx.beginPath();
    ctx.moveTo(299, 234);
    ctx.bezierCurveTo(209, 231, 209 + flicker, 172, 237 + flicker, 127);
    ctx.bezierCurveTo(232 + flicker, 165, 265 + flicker, 159, 268, 121);
    ctx.bezierCurveTo(269, 81, 308 + flicker, 67, 300 + flicker, 35 + flicker);
    ctx.bezierCurveTo(348, 78, 323, 128, 354 + flicker, 154);
    ctx.bezierCurveTo(362 + flicker, 147, 367, 137, 362, 111);
    ctx.bezierCurveTo(396 - flicker, 152, 394, 223, 299, 234);
    const flame = ctx.createLinearGradient(0, 233, 0, 34);
    flame.addColorStop(0, '#f7d39e');
    flame.addColorStop(.52, '#db8a51');
    flame.addColorStop(1, '#ad604c');
    ctx.fillStyle = flame;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(303, 229);
    ctx.bezierCurveTo(264, 225, 255, 193, 274, 173);
    ctx.bezierCurveTo(271, 198, 303, 173, 307 + flicker, 127);
    ctx.bezierCurveTo(319 + flicker, 148, 315, 177, 333, 189);
    ctx.bezierCurveTo(344, 204, 335, 226, 303, 229);
    ctx.fillStyle = '#fff0c1';
    ctx.fill();
    if (subjectOnly) return;
    for (let i = 0; i < 23; i++) {
      const rise = (time * (.36 + (i % 4) * .055) + i * .169) % 1;
      const x = 232 + i * 19 % 135 + Math.sin(i + time * 2) * rise * 31;
      const y = 211 - rise * 186;
      const alpha = (1 - rise) * .74;
      circle(ctx, x, y, 1 + i % 3 * .53, `rgba(250, 188, 119, ${alpha})`);
    }
  }

  function rain(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#344641');
      ridge(ctx, [[0, 209], [73, 188], [132, 154], [188, 177], [220, 169], [269, 183], [326, 175], [380, 187], [429, 166], [482, 165], [523, 184], [600, 221]], '#303f36', '#9aac9a8f');
    }
    ctx.beginPath();
    ctx.moveTo(149, 112);
    ctx.bezierCurveTo(111, 106, 113, 52, 167, 51);
    ctx.bezierCurveTo(188, 18, 228, 20, 254, 42);
    ctx.bezierCurveTo(276, 17, 322, 18, 343, 49);
    ctx.bezierCurveTo(399, 21, 436, 49, 441, 69);
    ctx.bezierCurveTo(478, 67, 492, 108, 456, 113);
    ctx.closePath();
    const cloud = ctx.createLinearGradient(0, 22, 0, 122);
    cloud.addColorStop(0, '#667469');
    cloud.addColorStop(1, '#3e5149');
    ctx.fillStyle = cloud;
    ctx.fill();
    ctx.strokeStyle = '#c7d0bd86';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    for (let i = 0; i < 74; i++) {
      const rate = (time * (.87 + (i % 5) * .12) + i * .313) % 1;
      const x = 129 + ((i * 59) % 338) - rate * 21;
      const y = 112 + rate * 135;
      const length = 7 + (i % 8) * 2;
      line(ctx, [[x, y], [x - 3, y + length]], i % 5 ? '#c5d6ca80' : '#ecf0d9ae', i % 5 ? 1 : 1.5);
    }
    if (subjectOnly) return;
    for (let i = 0; i < 14; i++) {
      const phase = (time * 1.2 + i * .247) % 1;
      const x = 108 + (i * 31) % 398;
      const y = 242 + (i * 13) % 38;
      ctx.beginPath();
      ctx.ellipse(x, y, 4 + phase * 23, 1 + phase * 4, 0, 0, tau);
      ctx.strokeStyle = `rgba(210, 224, 208, ${(1 - phase) * .59})`;
      ctx.stroke();
    }
  }

  function tree(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#354c3d');
      line(ctx, [[95, 218], [199, 219], [290, 217], [383, 219], [509, 217]], '#b6b69584', 1.1);
    }
    const wind = Math.sin(time * 1.7) * 9;
    for (const root of [
      [[296, 211], [278, 232], [259, 235], [244, 250], [212, 259]],
      [[302, 215], [324, 231], [350, 235], [366, 255], [395, 264]],
      [[299, 213], [296, 237], [300, 262], [291, 274]],
      [[276, 231], [254, 230], [229, 236]],
      [[337, 233], [355, 225], [373, 231]]
    ]) line(ctx, root, '#c99e7aaf', root.length > 3 ? 2 : 1.3);
    ctx.beginPath();
    ctx.moveTo(281, 217);
    ctx.bezierCurveTo(292, 185, 291, 148, 292 + wind * .45, 121);
    ctx.bezierCurveTo(296, 156, 303, 181, 314, 217);
    ctx.closePath();
    ctx.fillStyle = '#9a7456';
    ctx.fill();
    const branches = [
      [[298, 178], [279, 134], [247, 119], [213, 89]],
      [[297, 153], [315, 117], [352, 100], [372, 67]],
      [[295, 156], [293, 100], [305, 57]],
      [[301, 180], [337, 152], [379, 142]],
      [[291, 163], [255, 147], [223, 137]]
    ];
    for (const branch of branches) line(ctx, branch.map(([x, y]) => [x + wind * (216 - y) / 183, y]), '#c69d73', 3.2);
    for (let i = 0; i < 135; i++) {
      const theta = i * 2.399963;
      const dist = Math.sqrt(i / 135);
      const x = 298 + Math.cos(theta) * 121 * dist + wind * (.72 + (i % 6) * .075);
      const y = 95 + Math.sin(theta) * 64 * dist + Math.sin(time * 2 + i) * 1.5;
      const color = i % 7 === 0 ? '#d1bd8ac9' : i % 3 === 0 ? '#adbd91b7' : '#849e76a9';
      oval(ctx, x, y, 3.5 + i % 4, 2 + i % 3 * .65, theta, color);
    }
    if (subjectOnly) return;
    for (let i = 0; i < 8; i++) {
      const float = (time * .20 + i * .267) % 1;
      const x = 226 + i * 22 + float * 39 + Math.sin(float * 10 + i) * 14;
      const y = 112 + float * 114;
      oval(ctx, x, y, 4, 2.1, float * 4 + i, '#e0c08cb8');
    }
  }

  function grain(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#4d4738');
      for (let i = 0; i < 8; i++) {
        const y = 221 + i * 7;
        line(ctx, [[101, y + 2], [245 + i * 6, y - 3], [360, y], [501, y + 2]], '#d5b88c37', 1);
      }
    }
    const first = subjectOnly ? 3 : 0;
    const count = subjectOnly ? 1 : 7;
    for (let i = first; i < first + count; i++) {
      const x = 155 + i * 47;
      const top = 66 + Math.abs(i - 3) * 14;
      const base = 253 + i % 3 * 6;
      const bend = 13 * Math.sin(time * 1.9 + i * .49);
      ctx.beginPath();
      ctx.moveTo(x, base);
      ctx.quadraticCurveTo(x - 6, (base + top) / 2, x + bend, top);
      ctx.strokeStyle = '#bfa470';
      ctx.lineWidth = i === 3 ? 3 : 2.1;
      ctx.stroke();
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x, base - (side === 1 ? 49 : 67));
        ctx.quadraticCurveTo(x + side * 19, base - 85, x + side * 38 + bend * .4, base - (side === 1 ? 86 : 101));
        ctx.strokeStyle = side === 1 ? '#8ca076ad' : '#a6b282ad';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      const leaning = i < 3 ? -1 : 1;
      const stalk = x + bend;
      ctx.beginPath();
      ctx.moveTo(stalk, top + 13);
      ctx.quadraticCurveTo(stalk + leaning * 9, top - 14, stalk + leaning * 29, top + 21);
      ctx.strokeStyle = '#e4bd81';
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let k = 0; k < 9; k++) {
        const t = k / 8;
        const tip = t * (16 + t * 12);
        const px = stalk + leaning * tip;
        const py = top - 3 + 26 * t * t;
        for (const side of [-1, 1]) {
          oval(ctx, px + side * (3 + t), py - side * 2, 2.1 + t * 1.3, 4.2 + t * 2, leaning * (.62 + t * .45), k % 2 ? '#ebc489' : copper);
        }
      }
    }
  }

  function water(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#345047');
      const surface = ctx.createLinearGradient(0, 154, 0, 275);
      surface.addColorStop(0, '#9cb7a66b');
      surface.addColorStop(1, '#617e7287');
      oval(ctx, 300, 217, 197, 63, 0, surface);
      ctx.beginPath();
      ctx.ellipse(300, 217, 197, 63, 0, 0, tau);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#b9c8b580';
      ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const phase = (time * .72 + i * .335) % 1;
        const width = 11 + phase * 141;
        ctx.beginPath();
        ctx.ellipse(301, 213, width, width * .23, 0, 0, tau);
        ctx.strokeStyle = `rgba(233, 236, 214, ${(1 - phase) * .72})`;
        ctx.stroke();
      }
    }
    const fall = (time * .72) % 1;
    const y = 37 + 177 * fall * fall;
    ctx.beginPath();
    ctx.moveTo(301, y - 30);
    ctx.bezierCurveTo(293, y - 12, 286, y - 6, 288, y + 3);
    ctx.bezierCurveTo(290, y + 24, 313, y + 24, 315, y + 3);
    ctx.bezierCurveTo(316, y - 6, 308, y - 16, 301, y - 30);
    const drop = ctx.createLinearGradient(286, y, 315, y + 14);
    drop.addColorStop(0, bone);
    drop.addColorStop(1, '#8eb5aa');
    ctx.fillStyle = drop;
    ctx.fill();
    if (subjectOnly) return;
    for (let i = 0; i < 7; i++) {
      const age = (time * .72 + .84) % 1;
      const offset = (i - 3) * (7 + 25 * age);
      if (age < .35) {
        circle(ctx, 301 + offset, 213 - (29 - Math.abs(i - 3) * 4) * Math.sin(age / .35 * Math.PI), 2 + i % 3 * .4, sage);
      }
    }
  }

  function spring(ctx, time, subjectOnly = false) {
    if (!subjectOnly) backdrop(ctx, '#304740');
    // Rock aperture and continuous moving stream, not an invented historical glyph.
    ctx.beginPath(); ctx.moveTo(155, 180); ctx.lineTo(193, 90); ctx.lineTo(280, 55);
    ctx.lineTo(420, 110); ctx.lineTo(444, 180); ctx.closePath();
    ctx.fillStyle = '#7d8270'; ctx.fill();
    oval(ctx, 300, 125, 48, 34, -.2, '#1d302b');
    ctx.beginPath(); ctx.moveTo(275, 137); ctx.bezierCurveTo(256, 175, 305, 203, 254, 262);
    ctx.lineTo(357, 262); ctx.bezierCurveTo(343, 224, 327, 193, 325, 137);
    ctx.closePath();ctx.fillStyle = '#8cbbae';ctx.fill();
    for (let n = 0; n < 4; n++) {
      const phase = (time * .7 + n / 4) % 1;
      const y = 149 + phase * 104;
      line(ctx, [[281 + phase * 3, y], [299 + phase * 6, y + 10]], bone, 2);
    }
  }

  function earth(ctx, time, subjectOnly = false) {
    if (!subjectOnly) backdrop(ctx, '#453d30');
    const lift = 6 * Math.sin(time * 2);
    ctx.beginPath(); ctx.moveTo(130, 236); ctx.quadraticCurveTo(220, 228, 245, 156);
    ctx.quadraticCurveTo(300, 86 + lift, 357, 154); ctx.quadraticCurveTo(402, 231, 470, 236);
    ctx.closePath(); ctx.fillStyle = '#987754'; ctx.fill();
    line(ctx, [[110, 242], [490, 242]], copper, 3);
    for (let n = 0; n < 21; n++) {
      const x = 250 + (n * 37 % 100), y = 170 + n * 23 % 49;
      circle(ctx, x, y, 1.2 + n % 3, '#d1ad78');
    }
  }

  function stone(ctx, time, subjectOnly = false) {
    if (!subjectOnly) backdrop(ctx, '#3c4437');
    ctx.save();ctx.translate(300, 75);ctx.rotate(.045 * Math.sin(time * 4));
    line(ctx, [[0,-42],[0,15]], '#bcaa86', 3);
    ctx.beginPath();ctx.moveTo(-100, 34);ctx.lineTo(29, 22);ctx.lineTo(105, 123);
    ctx.lineTo(50, 156);ctx.lineTo(7, 85);ctx.lineTo(-92, 92);ctx.closePath();ctx.fillStyle='#98a18b';ctx.fill();
    ctx.strokeStyle = '#d6c6a1';ctx.lineWidth=2;ctx.stroke();
    oval(ctx, 0, 29, 6, 7, 0, ink);
    ctx.restore();
  }

  function cloud(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#425754');
      ridge(ctx, [[0,235],[105,190],[176,220],[264,171],[335,230],[435,196],[530,218],[600,190]], '#334539', '#9ba78b66');
    }
    ctx.save();
    ctx.translate(300 + 15 * Math.sin(time), 132);
    const fill = ctx.createLinearGradient(0, -65, 0, 70);
    fill.addColorStop(0, bone);fill.addColorStop(1, '#a4b6ad');
    ctx.beginPath();ctx.moveTo(-132, 21);ctx.bezierCurveTo(-142,-25,-90,-36,-66,-22);
    ctx.bezierCurveTo(-61,-80,12,-85,37,-38);ctx.bezierCurveTo(77,-68,124,-32,110,-5);
    ctx.bezierCurveTo(169,1,163,60,105,61);ctx.lineTo(-100,61);ctx.bezierCurveTo(-151,61,-159,34,-132,21);
    ctx.fillStyle=fill;ctx.fill();ctx.restore();
  }

  function evening(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#5e4942');
      const glow=ctx.createLinearGradient(0,110,0,284);glow.addColorStop(0,'#5e494200');glow.addColorStop(.55,'#db98627f');glow.addColorStop(1,'#17231e');
      ctx.fillStyle=glow;ctx.fillRect(0,100,600,200);
      circle(ctx, 163, 232 + 8 * Math.sin(time), 37, '#e9b98c');
      ridge(ctx, [[0,241],[90,214],[170,245],[260,219],[360,247],[490,210],[600,241]], '#28342e', '#b8bba775');
    }
    ctx.save();ctx.translate(344,104 - 4 * Math.sin(time));ctx.beginPath();ctx.moveTo(18,-55);
    ctx.bezierCurveTo(-37,-66,-75,-13,-44,29);ctx.bezierCurveTo(-25,56,16,60,38,37);
    ctx.bezierCurveTo(-18,45,-39,-13,18,-55);ctx.closePath();ctx.fillStyle=bone;ctx.fill();ctx.restore();
  }

  function snow(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#3c5253');
      ridge(ctx, [[0,249],[125,219],[247,243],[363,205],[500,235],[600,222]], '#71928e', '#dde6d7');
      oval(ctx,300,277,260,35,0,'#d4ddd0');
    }
    for(let i=0;i<34;i++){
      const phase=(time*.30 + i*.127)%1;
      const x=135+(i*97%330)+12*Math.sin(time*1.4+i);
      const y=34+phase*192;
      const r=1.5+(i%3)*.8;
      circle(ctx,x,y,r,bone);
      if(i%9===0){for(let j=0;j<3;j++){const a=j*Math.PI/3;line(ctx,[[x-r*2*Math.cos(a),y-r*2*Math.sin(a)],[x+r*2*Math.cos(a),y+r*2*Math.sin(a)]],bone,1);}}
    }
  }

  function starfield(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#233845');
      ridge(ctx, [[0,258],[120,230],[240,252],[360,215],[480,246],[600,226]], '#263c36', '#8d9a7e66');
    }
    for (let i=0;i<9;i++) {
      const x=145+(i*97%330), y=45+(i*67%150);
      const r=2.2+1.8*(1+Math.sin(time*2+i));
      circle(ctx,x,y,r,bone);
      line(ctx,[[x-r*2,y],[x+r*2,y]],'#e7d9b2aa',1);
      line(ctx,[[x,y-r*2],[x,y+r*2]],'#e7d9b2aa',1);
    }
  }

  function headmark(ctx,time,subjectOnly=false) {
    if (!subjectOnly) {
      backdrop(ctx,'#465348');
      line(ctx,[[130,262],[470,262]],'#a9b99d66',2);
    }
    const x=300,y=113;
    circle(ctx,x,y-45,33,'#e9b98c');
    line(ctx,[[x,y-8],[x,y+80]],bone,23);
    line(ctx,[[x-82,y+29],[x,y+7],[x+82,y+29]],bone,18);
    line(ctx,[[x-40,y+140],[x,y+80],[x+40,y+140]],bone,20);
    if (!subjectOnly) {
      ctx.beginPath();ctx.arc(x,y-45,42+3*Math.sin(time*2),0,tau);
      ctx.strokeStyle='#f8d49e';ctx.lineWidth=2;ctx.stroke();
    }
  }

  function riverislet(ctx,time,subjectOnly=false) {
    if (!subjectOnly) backdrop(ctx,'#3c524e');
    ctx.beginPath();ctx.ellipse(300,151,59,95,-.25,0,tau);
    ctx.fillStyle='#ad9b74';ctx.fill();
    for(const side of [-1,1]) {
      for(let i=0;i<4;i++) {
        const x=300+side*(77+i*14), y=52+((time*36+i*47)%170);
        line(ctx,[[x+side*9,y-24],[x,y],[x-side*5,y+24]],'#b2c9bf',3);
      }
    }
    oval(ctx,300,151,46,79,-.25,'#738c64');
  }

  function daymoon(ctx,time,subjectOnly=false) {
    if (!subjectOnly) {
      backdrop(ctx,'#4f5148');
      ridge(ctx,[[0,245],[120,225],[235,246],[360,214],[490,239],[600,214]],'#33483d','#b7c6a07a');
    }
    circle(ctx,210,167-25*smooth(time/3),41,copper);
    ctx.save();ctx.translate(390,91);
    ctx.beginPath();ctx.moveTo(16,-47);ctx.bezierCurveTo(-40,-61,-64,-10,-39,26);ctx.bezierCurveTo(-20,47,13,55,32,35);
    ctx.bezierCurveTo(-12,39,-37,-14,16,-47);ctx.closePath();
    ctx.fillStyle=bone;ctx.fill();ctx.restore();
  }
  function ropeknot(ctx,time,subjectOnly=false) {
    if (!subjectOnly) backdrop(ctx,'#4d4b3a');
    ctx.save();ctx.translate(300,85+4*Math.sin(time));
    ctx.strokeStyle='#d3b98f';ctx.lineWidth=9;ctx.beginPath();
    ctx.moveTo(-110,141);ctx.bezierCurveTo(-151,91,-102,75,-91,122);
    ctx.bezierCurveTo(-76,162,-44,38,0,0);ctx.bezierCurveTo(44,38,76,162,91,122);
    ctx.bezierCurveTo(102,75,151,91,110,141);ctx.stroke();
    ctx.restore();
  }
  const scenes = {
    winter: { draw: ropeknot },
    brightness: { draw: daymoon },
    timebranch: { draw: starfield },
    dawn: { draw: sun },
    stars: { draw: starfield },
    heaven: { draw: headmark },
    stream: { draw: river },
    islet: { draw: riverislet },
    lasting: { draw: river },
    sun: { draw: sun },
    moon: { draw: moon },
    mountain: { draw: mountain },
    river: { draw: river },
    fire: { draw: fire },
    rain: { draw: rain },
    tree: { draw: tree },
    grain: { draw: grain },
    water: { draw: water },
    spring: { draw: spring },
    earth: { draw: earth },
    stone: { draw: stone },
    cloud: { draw: cloud },
    evening: { draw: evening },
    snow: { draw: snow }
  };
  for (const scene of Object.values(scenes)) {
    scene.drawSubject = (ctx, time) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      scene.draw(ctx, time, true);
      ctx.restore();
    };
  }
  window.ANCIENT_MEANING_SCENES ??= {};
  Object.assign(window.ANCIENT_MEANING_SCENES, scenes);
})();
