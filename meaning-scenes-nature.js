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
    if (!subjectOnly) {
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
    } else {
      // Keep the underside of the cloud and the water itself, not a solid cloud mask.
      ctx.beginPath();ctx.moveTo(145,104);ctx.bezierCurveTo(190,112,249,105,295,110);ctx.bezierCurveTo(350,113,404,106,457,105);
      ctx.strokeStyle='#c7d0bd';ctx.lineWidth=5;ctx.stroke();
    }
    for (let i = 0; i < 74; i++) {
      const rate = (time * (.87 + (i % 5) * .12) + i * .313) % 1;
      const x = 129 + ((i * 59) % 338) - rate * 21;
      const y = 112 + rate * 135;
      const length = 7 + (i % 8) * 2;
      line(ctx, [[x, y], [x - 3, y + length]], i % 5 ? '#c5d6cacc' : '#ecf0d9ef', i % 5 ? 1.7 : 2.6);
    }
    for(let i=0;i<11;i++){
      const q=(time*(.65+i*.019)+i*.173)%1,x=145+i*29-q*15,y=119+q*124;
      ctx.beginPath();ctx.moveTo(x+2,y-11);ctx.bezierCurveTo(x-2,y-5,x-6,y+1,x-3,y+5);ctx.bezierCurveTo(x+4,y+9,x+8,y+2,x+2,y-11);ctx.fillStyle='#cde1d2dd';ctx.fill();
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

  function polygon(ctx, points, fill, stroke, width = 1) {
    ctx.beginPath(); ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function spring(ctx, time, subjectOnly = false) {
    if (!subjectOnly) {
      backdrop(ctx, '#364b42');
      ridge(ctx, [[0,246],[95,224],[153,244],[249,229],[385,233],[507,211],[600,238]], '#34463d', '#a3b69470');
      oval(ctx, 302, 261, 182, 30, 0, '#718c7665');
    }
    // Irregular rock faces enclose the spring; only the fissure and water feed the morph.
    if (!subjectOnly) {
      polygon(ctx, [[102,199],[127,114],[184,64],[255,46],[300,77],[270,135],[239,180],[206,211]], '#666f60', '#b1b19a');
      polygon(ctx, [[304,77],[366,48],[432,79],[488,151],[483,211],[373,218],[338,175],[325,132]], '#777d69', '#b1b19a');
      polygon(ctx, [[127,114],[184,64],[255,46],[217,108],[183,172],[102,199]], '#81907a');
      polygon(ctx, [[217,108],[255,46],[300,77],[270,135],[230,158]], '#506254');
      polygon(ctx, [[304,77],[366,48],[432,79],[386,122],[338,175],[325,132]], '#8b907a');
      polygon(ctx, [[386,122],[432,79],[488,151],[483,211],[415,175]], '#525e53');
      for (const p of [[[143,150],[168,130],[175,102]],[[187,182],[206,141],[229,120]],[[400,90],[418,130],[450,143]],[[439,163],[460,188],[471,191]]]) line(ctx,p,'#b6b49b8c',1.3);
      for(let i=0;i<35;i++) {
        const x=i%2?138+(i*53%90):371+(i*47%91),y=107+i*29%101;
        oval(ctx,x,y,3+i%5,1.5+i%2,-.35,i%3?'#a6b0899c':'#a1a47f60');
      }
    }
    // A narrow, irregular water source rather than an architectural spout.
    polygon(ctx, [[261,111],[283,89],[315,94],[338,117],[329,132],[307,122],[281,133]], '#1d3532', '#899e8f', 1.2);
    const flow=ctx.createLinearGradient(0,105,0,274);
    flow.addColorStop(0,'#e0ead7');flow.addColorStop(.42,'#89bbae');flow.addColorStop(1,'#638c80');
    ctx.beginPath();ctx.moveTo(282,121);ctx.bezierCurveTo(268,158,278,183,260,208);
    ctx.bezierCurveTo(245,232,211,237,185,255);
    ctx.bezierCurveTo(210,278,388,282,416,257);
    ctx.bezierCurveTo(381,243,352,226,338,202);
    ctx.bezierCurveTo(322,174,329,142,315,121);ctx.closePath();ctx.fillStyle=flow;ctx.fill();
    for(let i=0;i<13;i++){
      const q=(time*.65+i/13)%1,y=124+q*111,x=299+Math.sin(i*4+q*2.7)*14*(1+q*1.1);
      line(ctx,[[x,y],[x-8*q,y+13],[x+6*q,y+23]],i%3?'#ebf2dfcf':'#d7cda6b5',1.5+q);
    }
    for(let i=0;i<3;i++){
      const q=(time*.65+i/3)%1;
      ctx.beginPath();ctx.ellipse(301,254,15+q*105,5+q*16,0,0,tau);
      ctx.strokeStyle=`rgba(233,239,216,${(1-q)*.76})`;ctx.lineWidth=1.35;ctx.stroke();
    }
    if (!subjectOnly) for(let i=0;i<8;i++){
      const q=(time*1.1+i*.17)%1;circle(ctx,286+(i-3.5)*12*q,216-29*Math.sin(q*Math.PI),1.7+(i%3)*.4,bone);
    }
  }

  function earth(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),top=170-q*67;
    if(!subjectOnly){
      backdrop(ctx,'#4e4535');
      polygon(ctx,[[75,242],[525,242],[500,278],[90,278]],'#6a563d','#9e865c');
      for(let i=0;i<16;i++){const x=96+i*37%395,y=250+i*17%22;line(ctx,[[x,y],[x+16,y-2]],'#af946642',1);}
    }
    // Small clods fall and settle; the pile visibly grows instead of breathing.
    const soil=ctx.createLinearGradient(0,top,0,241);soil.addColorStop(0,'#c6a476');soil.addColorStop(.55,'#a28356');soil.addColorStop(1,'#775d3b');
    ctx.beginPath();ctx.moveTo(128,239);ctx.bezierCurveTo(184,233,215,top+59,257,top+15);
    ctx.bezierCurveTo(282,top-6,319,top-3,346,top+20);
    ctx.bezierCurveTo(394,top+67,411,227,471,239);ctx.closePath();ctx.fillStyle=soil;ctx.fill();ctx.strokeStyle='#d3ba8e';ctx.lineWidth=1.7;ctx.stroke();
    for(let i=0;i<95;i++){
      const f=i/95,span=100+q*45,x=300+Math.sin(i*2.399)*span*Math.sqrt(f),y=top+18+Math.sqrt(f)*(217-top-11);
      if(Math.abs(x-300) < 46 + (y-top)*.95)oval(ctx,x,y,1.2+i%4,.8+i%3,-.3,i%3?'#d4b78d88':'#71543894');
    }
    line(ctx,[[119,242],[481,242]],'#d8b78a',2.6);
    if(!subjectOnly){
      for(let i=0;i<13;i++){
        const t=(time*.67+i*.117)%1,y=30+t*t*(top-17),x=300+Math.sin(i*4.1+time*2)*32*t;
        oval(ctx,x,y,2.5+i%4,2+i%3,i*.7,i%2?'#bea079':'#94754e');
      }
    }
  }


  function stone(ctx, time, subjectOnly = false) {
    const swing=.045*Math.sin(time*6)*(.35+.65*Math.sin(time*1.7)**2);
    if (!subjectOnly) {
      backdrop(ctx, '#41483a');
      oval(ctx,300,272,217,14,0,'#17231e9c');
      // Timber crossbar and upright rack give the stone chime a readable purpose.
      for(const x of [130,470]){
        polygon(ctx,[[x-12,53],[x+12,53],[x+18,260],[x-14,260]],'#73563c','#c4a579',1.7);
        polygon(ctx,[[x-47,261],[x+47,261],[x+32,274],[x-35,274]],'#775940','#c4a579');
        for(let i=0;i<3;i++)line(ctx,[[x-5+i*5,61],[x-3+i*5,248]],'#c4a57965',1);
      }
      polygon(ctx,[[94,44],[506,44],[493,66],[107,66]],'#8c694b','#d0b082',1.4);
      for(let i=0;i<4;i++)line(ctx,[[106,49+i*4],[494,50+i*4]],'#c5a47b83',1);
    }
    ctx.save();ctx.translate(300,88);ctx.rotate(swing);
    line(ctx,[[0,-22],[0,20]],'#d0bb8e',4);
    line(ctx,[[3,-22],[3,20]],'#917c60',1.5);
    const outline=[[-111,44],[18,22],[108,118],[58,153],[9,86],[-105,110]];
    polygon(ctx,outline,'#52675a','#d4c7a3',2.2);
    polygon(ctx,[[-108,45],[18,23],[105,117],[57,143],[8,76],[-104,96]],'#9bab95','#c8c5a7',1.2);
    polygon(ctx,[[-108,45],[18,23],[8,76],[-104,96]],'#adb69b');
    polygon(ctx,[[18,23],[105,117],[57,143],[8,76]],'#849883');
    line(ctx,[[-105,110],[-104,96],[8,76],[57,143],[58,153]],'#6d8273',2.2);
    circle(ctx,0,39,8,'#273831');circle(ctx,0,40,4.5,'#8a866e');
    for(let i=0;i<24;i++){
      const x=-91+(i*37)%92,y=58+(i*13)%26;line(ctx,[[x,y],[x+3+i%5,y-2]],'#d4d6ba60',.8);
    }
    for(let i=0;i<15;i++){
      const x=30+(i*13)%47,y=x+15+(i*9)%24;line(ctx,[[x,y],[x+6,y+5]],'#c7d1b17c',1);
    }
    ctx.restore();
    if(!subjectOnly){
      // Stroke of the beater meets the chime; rings lift away from the impact.
      const cycle=(time*.62)%1,hit=Math.sin(Math.PI*Math.min(1,cycle*1.4))**2;
      ctx.save();ctx.translate(434,226);ctx.rotate(-.86+hit*.82);
      line(ctx,[[0,18],[0,-82]],'#c2986f',8);line(ctx,[[2,18],[2,-82]],'#ebc997',2);
      oval(ctx,0,-91,15,9,0,'#bd9f72');ctx.restore();
      if(cycle>.28&&cycle<.72){const radius=12+(cycle-.28)*180;ctx.beginPath();ctx.arc(399,193,radius,-.95,.65);ctx.strokeStyle=`rgba(236,221,173,${(.72-cycle)*1.6})`;ctx.lineWidth=1.7;ctx.stroke();}
    }
  }

  function cloud(ctx,time,subjectOnly=false) {
    const dx=32*time-46,dy=4*Math.sin(time);
    if(!subjectOnly){
      backdrop(ctx,'#49645d');
      ridge(ctx,[[0,235],[105,190],[176,220],[264,171],[335,230],[435,196],[530,218],[600,190]],'#34493d','#a5b99a85');
      mist(ctx,119+time*18,184,128,.22);mist(ctx,386+time*17,202,142,.3);
    }
    ctx.save();ctx.translate(300+dx,132+dy);
    // Organic edge and subtle interior lighting, with the lower part thinning into wisps.
    ctx.beginPath();ctx.moveTo(-168,29);ctx.bezierCurveTo(-180,5,-144,-15,-113,-6);
    ctx.bezierCurveTo(-124,-46,-89,-70,-52,-52);ctx.bezierCurveTo(-42,-88,18,-98,39,-54);
    ctx.bezierCurveTo(74,-70,116,-42,107,-13);ctx.bezierCurveTo(159,-24,185,9,165,37);
    ctx.bezierCurveTo(115,60,-111,69,-168,29);ctx.closePath();
    const outline=ctx.createLinearGradient(0,-84,0,65);outline.addColorStop(0,'#fbefd5');outline.addColorStop(.52,'#cddccf');outline.addColorStop(1,'#839f95');ctx.fillStyle=outline;ctx.fill();
    ctx.save();ctx.clip();
    const masses=[[-119,14,72,48],[-76,-17,68,55],[-19,-49,82,67],[52,-27,76,63],[120,9,78,48]];
    for(let i=0;i<masses.length;i++){
      const [x,y,rx,ry]=masses[i],f=1+.06*Math.sin(time*1.3+i);
      const shade=ctx.createRadialGradient(x-rx*.22,y-ry*.29,1,x,y,Math.max(rx,ry)*.9);
      shade.addColorStop(0,'#fff3d9c7');shade.addColorStop(.42,'#e1e8d4a4');shade.addColorStop(1,'#e2e9d500');oval(ctx,x+Math.sin(time+i)*5,y,rx*f,ry*f,0,shade);
    }
    const lower=ctx.createLinearGradient(0,6,0,65);lower.addColorStop(0,'#7b998b00');lower.addColorStop(1,'#6b8e83c9');ctx.fillStyle=lower;ctx.fillRect(-180,0,360,80);
    ctx.restore();
    for(let i=0;i<5;i++){
      const yy=34+i*5,x=-151+i*15;line(ctx,[[x,yy],[x+49,yy+2],[x+113,yy+1]],'#dce5d16b',1.2);
    }
    ctx.restore();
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

  function snow(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35);
    if(!subjectOnly) {
      backdrop(ctx,'#3e5458');
      ridge(ctx,[[0,224],[116,182],[239,220],[361,164],[500,208],[600,187]],'#6d8784','#d9e2d6');
      ridge(ctx,[[0,257],[108,237],[236,263],[350,231],[508,252],[600,237]],'#a8c0b5','#e2eee0');
      ctx.beginPath();ctx.moveTo(0,266);
      for(let i=0;i<=12;i++)ctx.lineTo(i*50,266-5*Math.sin(i*1.2)-q*8);ctx.lineTo(600,300);ctx.lineTo(0,300);ctx.closePath();ctx.fillStyle='#dbe5da';ctx.fill();
    }
    function flake(x,y,r,angle,opacity=1){
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.globalAlpha=opacity;
      for(let k=0;k<6;k++){
        const a=k*Math.PI/3,ux=Math.cos(a),uy=Math.sin(a);
        line(ctx,[[0,0],[ux*r,uy*r]],bone,Math.max(1.2,r*.075));
        for(const s of [-1,1]){
          const b=a+s*.65;line(ctx,[[ux*r*.57,uy*r*.57],[ux*r*.57-Math.cos(b)*r*.27,uy*r*.57-Math.sin(b)*r*.27]],'#eff2e0',Math.max(1,r*.065));
          line(ctx,[[ux*r*.82,uy*r*.82],[ux*r*.82-Math.cos(b)*r*.18,uy*r*.82-Math.sin(b)*r*.18]],'#eff2e0',Math.max(.9,r*.045));
        }
      }
      ctx.restore();
    }
    for(let i=0;i<32;i++){
      const f=(time*(.23+(i%5)*.013)+i*.127)%1,x=70+i*97%460+14*Math.sin(time*1.2+i),y=20+f*238;
      if(i%7===0)flake(x,y,9+i%4,time*.3+i,.8);else circle(ctx,x,y,1.3+i%3*.65,'#edf1de');
    }
    for(let i=0;i<3;i++){
      const f=(time*(.15+i*.032)+i*.31)%1,x=161+i*130+13*Math.sin(time*.7+i),y=30+f*215;
      flake(x,y,16+i*3,time*.23+i,1);
    }
  }

  function starfield(ctx,time,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#233845');
      ridge(ctx,[[0,258],[120,230],[240,252],[360,215],[480,246],[600,226]],'#263c36','#8d9a7e66');
      for(let i=0;i<36;i++)circle(ctx,39+i*91%522,15+i*41%192,1.05,'#d6e3ca69');
    }
    const positions=[[300,63],[224,130],[376,130],[300,200]];
    for(let i=0;i<positions.length;i++){
      const x=positions[i][0],y=positions[i][1],r=13+3.2*Math.sin(time*2.3+i*1.2);
      if(!subjectOnly){
        const glow=ctx.createRadialGradient(x,y,2,x,y,33);glow.addColorStop(0,'#f6d99d99');glow.addColorStop(1,'#f3ddb000');circle(ctx,x,y,33,glow);
      }
      circle(ctx,x,y,r*.78,bone);
      line(ctx,[[x-r*1.65,y],[x+r*1.65,y]],'#e7d9b2',2.5);
      line(ctx,[[x,y-r*1.65],[x,y+r*1.65]],'#e7d9b2',2.5);
      line(ctx,[[x-r*.62,y-r*.62],[x+r*.62,y+r*.62]],'#e7d9b2ab',1.1);
    }
  }

  function headmark(ctx,time,subjectOnly=false) {
    if(!subjectOnly){backdrop(ctx,'#465348');oval(ctx,300,268,110,13,0,'#17231ea0');}
    const swing=smooth(time/3.35),arm=32*swing,focus=smooth((time-.6)/1.8);
    // Front-facing person with natural body, hands and feet; head is enlarged perceptually through warm light.
    const skin='#c2a584',edge='#e3c9a2',cloth='#879983';
    for(const side of [-1,1]){
      ctx.save();ctx.translate(300,0);ctx.scale(side,1);
      polygon(ctx,[[17,181],[35,184],[45,245],[46,257],[20,258],[18,245],[10,211]],cloth,edge);
      polygon(ctx,[[20,247],[47,245],[56,258],[55,263],[20,263]],skin,edge);
      ctx.beginPath();ctx.moveTo(28,105);ctx.quadraticCurveTo(51,96,76,113-arm);
      ctx.lineTo(103,125-arm);ctx.lineTo(103,144-arm);ctx.lineTo(73,136-arm);
      ctx.quadraticCurveTo(52,128,35,132);ctx.closePath();ctx.fillStyle=cloth;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.3;ctx.stroke();
      ctx.beginPath();ctx.moveTo(102,124-arm);ctx.lineTo(115,122-arm);ctx.lineTo(124,126-arm);ctx.lineTo(125,134-arm);
      ctx.lineTo(116,143-arm);ctx.lineTo(104,141-arm);ctx.closePath();ctx.fillStyle=skin;ctx.fill();ctx.stroke();
      for(let j=0;j<3;j++)line(ctx,[[113+j*3,127-arm],[113+j*3,137-arm]],'#8e755c',.8);
      ctx.restore();
    }
    polygon(ctx,[[279,94],[321,94],[339,118],[338,159],[351,202],[249,202],[262,160],[261,118]],cloth,edge,1.5);
    polygon(ctx,[[276,104],[324,104],[300,145]],'#637961',edge,1.2);
    line(ctx,[[263,158],[337,158]],'#e2c69b',6);line(ctx,[[263,160],[337,160]],'#76674e',1.5);
    for(const x of [272,283,318,329])line(ctx,[[x,166],[x+(x-300)*.17,197]],'#4e6456',1);
    polygon(ctx,[[285,87],[315,87],[318,101],[282,101]],skin,edge);
    if(!subjectOnly){
      const light=ctx.createRadialGradient(300,34,7,300,34,81);
      light.addColorStop(0,`rgba(244,205,148,${focus*.42})`);light.addColorStop(1,'#f5d7a000');
      circle(ctx,300,34,81,light);
    }
    ctx.beginPath();ctx.ellipse(300,58,32,38,0,0,tau);ctx.fillStyle='#e6bd91';ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.8;ctx.stroke();
    ctx.beginPath();ctx.moveTo(268,55);ctx.bezierCurveTo(258,17,286,13,300,17);ctx.bezierCurveTo(325,13,342,29,332,51);ctx.quadraticCurveTo(320,35,300,39);ctx.quadraticCurveTo(281,34,268,55);ctx.fillStyle='#554f40';ctx.fill();
    for(const side of [-1,1]){oval(ctx,300+side*33,62,5,9,0,skin);line(ctx,[[300+side*7,55],[300+side*20,54]],'#705d47',1.4);circle(ctx,300+side*13,60,2,'#473f31');}
    line(ctx,[[300,52],[296,68],[303,68]],'#a98461',1.2);line(ctx,[[293,76],[300,78],[307,76]],'#8f6b53',1.3);
    // The selected oracle form JGW 0003 has a broad transverse stroke above the human figure.
    // A visible stroke at the crown isolates that cue; keep it in the gathering subject.
    const markHalf=18+focus*27,markOpacity=subjectOnly?1:focus;
    ctx.save();ctx.globalAlpha=markOpacity;line(ctx,[[300-markHalf,14],[300+markHalf,14]],'#f4d698',5);
    line(ctx,[[300-markHalf*.74,9],[300+markHalf*.74,9]],'#f8e5bc',1.1);ctx.restore();
  }

  function riverislet(ctx,time,subjectOnly=false) {
    if(!subjectOnly)backdrop(ctx,'#475f4d');
    // Two connected channels enclose an island. Filled moving water gives the land physical context.
    const bankL=[[198,0],[185,46],[145,93],[118,151],[131,218],[189,300]];
    const bankR=[[400,0],[430,51],[469,104],[489,162],[467,223],[416,300]];
    const sides=subjectOnly?[[205,31],[187,68],[146,113],[139,178],[169,233],[219,269]]:bankL;
    const other=subjectOnly?[[392,31],[419,68],[462,113],[467,178],[433,239],[387,269]]:bankR;
    const water=ctx.createLinearGradient(0,0,550,300);water.addColorStop(0,'#65897e');water.addColorStop(.5,'#93b3a1');water.addColorStop(1,'#5f8a7c');
    polygon(ctx,[...sides,...other.slice().reverse()],water,'#bed0aa75',1.5);
    if(!subjectOnly){
      for(let j=0;j<32;j++){
        const y=j*29%276+10,x=j%2?72+j*17%52:479+j*13%55;
        oval(ctx,x,y,11+j%8,5+j%5,j*.6,'#78916b9c');
      }
      line(ctx,bankL,'#d2c5a3',2);line(ctx,bankR,'#d2c5a3',2);
    }
    // Uneven alluvial sand margin, low vegetation and small internal ridges.
    ctx.beginPath();ctx.moveTo(289,49);ctx.bezierCurveTo(260,83,220,111,219,164);ctx.bezierCurveTo(214,209,249,235,301,251);
    ctx.bezierCurveTo(344,234,377,195,378,157);ctx.bezierCurveTo(376,111,336,89,312,53);ctx.closePath();
    ctx.fillStyle='#c7b48a';ctx.fill();ctx.strokeStyle='#f0dfb5';ctx.lineWidth=1.7;ctx.stroke();
    ctx.beginPath();ctx.moveTo(297,65);ctx.bezierCurveTo(270,97,237,126,237,168);ctx.bezierCurveTo(239,207,268,225,303,233);
    ctx.bezierCurveTo(343,216,360,181,358,156);ctx.bezierCurveTo(352,121,321,96,307,69);ctx.closePath();ctx.fillStyle='#7d9469';ctx.fill();
    for(let j=0;j<30;j++){
      const y=101+j*19%103,x=270+j*29%56;
      oval(ctx,x,y,8+j%5,3+j%3,-.3,j%3?'#a4b180ba':'#5d7c5a');
    }
    for(const side of [-1,1])for(let i=0;i<8;i++){
      const q=(time*(.37+i*.009)+i/8)%1, y=38+q*234, x=300+side*(60+68*Math.sin(Math.PI*q));
      line(ctx,[[x-side*6,y-14],[x,y],[x+side*3,y+12]],i%2?'#e5eedecc':'#cce1ceab',1.9);
    }
  }

  function daymoon(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),sunY=185-q*79,moonY=74+q*21;
    if(!subjectOnly){
      backdrop(ctx,'#454e50');
      const glow=ctx.createRadialGradient(169,sunY,12,169,sunY,230);
      glow.addColorStop(0,`rgba(244,193,117,${.32+q*.5})`);glow.addColorStop(1,'#f6c98b00');circle(ctx,169,sunY,230,glow);
      for(let i=0;i<28;i++){const x=28+i*89%535,y=12+i*47%110;circle(ctx,x,y,1.3,`rgba(232,239,218,${(.9-q*.72)*(i%3===0?.8:.4)})`);}
    }
    const disc=ctx.createLinearGradient(160,sunY-41,160,sunY+41);disc.addColorStop(0,'#fff0c2');disc.addColorStop(1,'#dc8f55');
    circle(ctx,186,sunY,42,disc);
    ctx.save();ctx.translate(391,moonY);ctx.beginPath();ctx.moveTo(16,-47);ctx.bezierCurveTo(-40,-61,-64,-10,-39,26);ctx.bezierCurveTo(-20,47,13,55,32,35);
    ctx.bezierCurveTo(-12,39,-37,-14,16,-47);ctx.closePath();ctx.fillStyle=bone;ctx.fill();ctx.restore();
    if(!subjectOnly){
      ridge(ctx,[[0,225],[90,201],[145,212],[240,216],[308,205],[361,219],[440,202],[520,213],[600,204]],'#3b5143','#b4c29c93');
      for(let i=0;i<13;i++){const x=110+i*13,y=233+i*3;line(ctx,[[x,y],[x+34+i,y]],`rgba(234,181,120,${.2+q*.43})`,1.2);}
    }
  }

  function ropeknot(ctx,time,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#514632');
      oval(ctx,300,234,226,37,0,'#745f4066');
      for(let i=0;i<13;i++)line(ctx,[[79,206+i*4],[521,206+i*4]],'#d7bd9027',1);
    }
    const left=smooth((time-.15)/1.35),right=smooth((time-1.55)/1.5);
    const stroke=(path,width,color)=>{
      ctx.beginPath();path(ctx);ctx.lineCap='round';ctx.lineJoin='round';
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
    };
    const rope=(path)=>{
      stroke(path,16,'#59452e');stroke(path,12,'#bd9b6b');stroke(path,5,'#e0ba86');
    };
    // One continuous cord, draped into an inverted U. Each free end is passed through
    // a loop and tightened in succession. The crossing is painted in over-under order.
    rope(p=>{p.moveTo(184,127);p.bezierCurveTo(212,91,257,62,300,60);p.bezierCurveTo(343,62,388,91,416,127);});
    function terminal(amount,side){
      ctx.save();ctx.translate(300,0);ctx.scale(side,1);ctx.translate(116,127);
      const loop=smooth(amount/.7),tight=smooth((amount-.68)/.32);
      const mix=(a,b,q)=>a+(b-a)*q;
      // Control points follow the same continuous end: straight drape -> loop -> tucked tail.
      const loose=[[25,25,45,43,50,60],[55,77,59,91,61,108],[64,117,66,120,67,121],[69,123,70,126,72,129],[73,131,74,132,75,133],[76,134,77,135,78,136]];
      const open=[[22,22,40,48,42,67],[45,101,12,108,-7,84],[-30,53,-5,26,20,38],[50,51,42,72,17,73],[5,73,-5,83,1,94],[10,103,22,112,25,119]];
      const tied=[[22,22,34,49,36,66],[38,87,15,95,1,79],[-17,60,-5,40,12,47],[34,56,26,74,12,75],[1,76,5,84,9,90],[16,98,25,106,29,115]];
      const curves=loose.map((v,i)=>v.map((n,j)=>mix(mix(n,open[i][j],loop),tied[i][j],tight)));
      rope(p=>{p.moveTo(0,0);for(const pts of curves)p.bezierCurveTo(...pts);});
      if(loop>.7){
        // Preserve the strand passing in front of the loop. The cut end emerges below.
        const x=mix(18,12,tight),y=mix(73,75,tight);
        rope(p=>{p.moveTo(x-15,y-15);p.bezierCurveTo(x-9,y-6,x+4,y+5,x+12,y+12);});
      }
      const tail=curves.at(-1).slice(-2);
      for(let i=-2;i<=2;i++)line(ctx,[[tail[0]+i*1.8,tail[1]-2],[tail[0]+i*3,tail[1]+7+Math.abs(i)]],'#d6b284',1.2);
      ctx.restore();
    }
    terminal(left,-1);terminal(right,1);
    // Short diagonal marks suggest the cord's twist without becoming a drawing of the glyph.
    for(let i=0;i<18;i++){
      const q=i/17,x=192+216*q,y=127-66*Math.sin(Math.PI*q);
      line(ctx,[[x-2,y-5],[x+3,y+4]],'#98794f',1.15);
    }
  }

  function dawn(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),horizon=190,y=209-q*92,r=54;
    if(!subjectOnly){
      backdrop(ctx,'#4b4c4b');
      const halo=ctx.createRadialGradient(300,y,12,300,y,190);
      halo.addColorStop(0,'#f6c98dc5');halo.addColorStop(.5,'#e8ad7950');halo.addColorStop(1,'#f6c98d00');
      circle(ctx,300,y,190,halo);
    }
    const disc=ctx.createLinearGradient(0,y-r,0,y+r);disc.addColorStop(0,'#fff1c7');disc.addColorStop(1,'#df9259');
    // Sun rises through a fixed horizontal plane. The horizon stays in the isolated subject.
    ctx.save();ctx.beginPath();ctx.rect(0,0,600,horizon);ctx.clip();circle(ctx,300,y,r,disc);ctx.restore();
    if(!subjectOnly){
      polygon(ctx,[[0,horizon],[600,horizon],[600,300],[0,300]],'#566049');
      ridge(ctx,[[0,208],[82,202],[155,211],[220,201],[297,205],[356,201],[435,210],[526,201],[600,207]],'#344638','#99ad8170');
      for(let i=0;i<20;i++){
        const x=40+i*79%506,y2=228+i*17%65;line(ctx,[[x,y2],[x+25+i%14,y2]],'#c8b38c59',1.2);
      }
    }
    line(ctx,subjectOnly?[[218,horizon],[382,horizon]]:[[0,horizon],[600,horizon]],'#e4c296',3);
    if(!subjectOnly)for(let i=0;i<7;i++){const x=265+i*11;line(ctx,[[x,195],[x+(i-3)*3,200]],'#e9c18b90',1.25);}
  }

  function stream(ctx,time,subjectOnly=false) {
    if(!subjectOnly)backdrop(ctx,'#665943');
    // A broad alluvial river, visibly different from 川's narrow valley.
    const upper=[[0,62],[70,51],[138,81],[202,107],[263,96],[335,63],[404,43],[478,52],[600,90]];
    const lower=[[0,174],[90,172],[150,208],[228,245],[302,228],[371,181],[448,154],[520,169],[600,205]];
    const sUpper=subjectOnly?[[72,63],[144,81],[204,105],[263,96],[335,63],[404,47],[478,61],[530,88]]:upper;
    const sLower=subjectOnly?[[72,173],[150,208],[228,245],[302,228],[371,181],[448,154],[496,168],[530,185]]:lower;
    if(!subjectOnly){
      polygon(ctx,[...upper,[600,0],[0,0]],'#947e53');
      polygon(ctx,[...lower,[600,300],[0,300]],'#706b48');
      for(let i=0;i<45;i++){
        const x=15+i*53%568,y=i%2?18+i*29%33:264+i*11%24;
        oval(ctx,x,y,3+i%8,1+i%4,-.2,'#d3bf8066');
      }
    }
    const flow=ctx.createLinearGradient(0,56,0,245);flow.addColorStop(0,'#718c7b');flow.addColorStop(.5,'#aab38a');flow.addColorStop(1,'#749487');
    polygon(ctx,[...sUpper,...sLower.slice().reverse()],flow,'#e6ca8d',2);
    for(let i=0;i<29;i++){
      const q=(time*.29+i/29)%1,x=(subjectOnly?93:0)+q*(subjectOnly?416:600);
      const y=135+39*Math.sin(q*Math.PI*2-.6)+(i%6-2.5)*12;
      line(ctx,[[x-12,y-4],[x,y],[x+12,y+4]],i%3?'#eee3b1ba':'#687c62ab',1.6);
    }
  }

  function lasting(ctx,time,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#435849');
      for(let i=0;i<9;i++){oval(ctx,76+i*67,79+(i%3)*70,86,24,-.24,'#78936e18');}
      for(let i=0;i<9;i++){line(ctx,[[0,22+i*32],[91,13+i*32],[160,26+i*32],[259,23+i*32],[350,5+i*32],[493,18+i*32],[600,10+i*32]],'#9eb18c24',1);}
    }
    // Main course receding into the distance and two tributaries joining it.
    const branches=[
      [[278,38],[260,74],[300,112],[285,147],[326,191],[304,231],[351,283]],
      [[141,62],[174,90],[202,126],[249,131],[285,147]],
      [[464,73],[434,107],[407,130],[365,159],[326,191]]
    ];
    const widths=[28,12,15];for(let j=0;j<branches.length;j++){
      for(const [color,width] of [['#b6c7a5',widths[j]+5],['#749e8d',widths[j]]]){const pts=branches[j];ctx.beginPath();ctx.moveTo(...pts[0]);for(let i=1;i<pts.length-1;i++)ctx.quadraticCurveTo(...pts[i],(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);ctx.lineTo(...pts.at(-1));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
      const ps=branches[j];
      for(let k=0;k<9;k++){
        const q=(time*.31+k/9)%1,i=Math.min(ps.length-2,Math.floor(q*(ps.length-1))),f=q*(ps.length-1)-i;
        const a=ps[i],b=ps[i+1],x=a[0]+f*(b[0]-a[0]),y=a[1]+f*(b[1]-a[1]);
        line(ctx,[[x-3,y-6],[x+1,y],[x+4,y+8]],'#e0ead6',1.4);
      }
    }
    if(!subjectOnly){
      mist(ctx,245+time*12,80,104,.22);
      for(let j=0;j<18;j++)oval(ctx,105+j*53%390,140+j*37%115,4+j%5,2,0,'#a2b08766');
    }
  }

  function timepassage(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),x=300,y=169,r=120,angle=q*Math.PI*.68;
    if(!subjectOnly){
      backdrop(ctx,'#293d47');
      ridge(ctx,[[0,241],[90,224],[162,245],[254,211],[335,249],[424,220],[600,238]],'#273b31','#90a78b91');
    }
    // Movement of a star group, with a visible arc of earlier positions, illustrates elapsed time rather than an ancient measuring instrument.
    for(let j=0;j<3;j++){
      ctx.beginPath();ctx.arc(x,y,r-j*22,Math.PI*1.11,Math.PI*1.89);ctx.strokeStyle=j%2?'#b1c4bd77':'#d7d9b388';ctx.lineWidth=1.5;ctx.stroke();
    }
    const positions=[[-.95,110],[-.55,86],[-.20,115],[.28,98],[.61,122]];
    for(let i=0;i<positions.length;i++){
      const [start,rr]=positions[i],a=Math.PI*1.10+start*.47+angle;
      const sx=x+rr*Math.cos(a),sy=y+rr*Math.sin(a);
      if(sy<216){circle(ctx,sx,sy,5.3,bone);line(ctx,[[sx-9,sy],[sx+9,sy]],'#e8d0a5',1.1);line(ctx,[[sx,sy-9],[sx,sy+9]],'#e8d0a5',1.1);}
      for(let k=1;k<4;k++){const trail=a-.08*k,tx=x+rr*Math.cos(trail),ty=y+rr*Math.sin(trail);if(ty<216)circle(ctx,tx,ty,2.4,`rgba(227,230,204,${.54-k*.10})`);}
    }
    if(!subjectOnly)line(ctx,[[130,241],[470,241]],'#b8c9b85c',1.5);
  }

  function eastbag(ctx,time,subjectOnly=false) {
    const gatherTop=smooth((time-.15)/1.3),gatherBottom=smooth((time-1.5)/1.45);
    if(!subjectOnly){
      backdrop(ctx,'#4e4c3e');oval(ctx,300,267,145,15,0,'#17231e88');
      for(let i=0;i<12;i++)line(ctx,[[113,245+i*3],[487,245+i*3]],'#c5aa7926',1);
    }
    const top=45-31*gatherTop,bottom=45-31*gatherBottom;
    const textile=ctx.createLinearGradient(212,0,389,0);
    textile.addColorStop(0,'#8e7652');textile.addColorStop(.42,'#c4aa7c');textile.addColorStop(.65,'#d0b98d');textile.addColorStop(1,'#897252');
    ctx.beginPath();ctx.moveTo(300-top,34);ctx.bezierCurveTo(290-top,50,285-top,58,274-top,80);
    ctx.bezierCurveTo(219,109,214,182,253,214);ctx.quadraticCurveTo(300-bottom,232,300-bottom,264);
    ctx.lineTo(300+bottom,264);ctx.quadraticCurveTo(300+bottom,232,347,214);
    ctx.bezierCurveTo(386,182,381,109,326+top,80);ctx.bezierCurveTo(315+top,58,310+top,50,300+top,34);
    ctx.closePath();ctx.fillStyle=textile;ctx.fill();ctx.strokeStyle='#ebd1a4';ctx.lineWidth=1.8;ctx.stroke();
    ctx.save();ctx.clip();
    // Fine woven fibres run along the expanded cloth. Folds gather at each tied opening.
    for(let i=0;i<30;i++){
      const x=216+i*5.9;line(ctx,[[x,31],[x,264]],i%2?'#d7be8f44':'#6d563546',.8);
    }
    for(let i=0;i<34;i++){
      const y=41+i*6.5;line(ctx,[[211,y],[389,y]],'#71634234',.65);
    }
    for(const side of [-1,1]){
      for(let i=0;i<5;i++){const x=300+side*(8+i*11);
        ctx.beginPath();ctx.moveTo(300+side*(top*.3+i*top*.14),39);ctx.quadraticCurveTo(x+side*13,66,x,111);
        ctx.strokeStyle='#6e583c';ctx.lineWidth=1.05;ctx.stroke();
        ctx.beginPath();ctx.moveTo(300+side*(bottom*.3+i*bottom*.14),257);ctx.quadraticCurveTo(x+side*12,231,x,199);ctx.stroke();
      }
    }
    ctx.restore();line(ctx,[[299,81],[302,115],[301,151],[300,198],[301,217]],'#6d563b99',1.4);
    for(const [w,y,q] of [[top,55,gatherTop],[bottom,242,gatherBottom]]){
      for(let i=-1;i<=1;i++)line(ctx,[[300-w-2,y+i*4],[300,y+i*3+2],[300+w+2,y+i*4]],'#624c32',4.3);
      for(let i=-1;i<=1;i++)line(ctx,[[300-w-2,y+i*4-1],[300,y+i*3+1],[300+w+2,y+i*4-1]],'#dccc97',2.4);
      const tail=(1-q)*45+14;
      ctx.beginPath();ctx.moveTo(300+w,y);ctx.bezierCurveTo(311+w,y-13,324+w,y-5,310+w,y+6);ctx.lineTo(310+w+tail,y+13+q*7);
      ctx.strokeStyle='#e1c88e';ctx.lineWidth=3;ctx.stroke();
      if(!subjectOnly && q>.04 && q<.99){
        const x=325+w+tail;oval(ctx,x,y+13,13,9,-.28,'#c9b08b');line(ctx,[[x-7,y+10],[x-15,y+7]],'#e3c8a4',2);
      }
    }
  }

  function southbell(ctx,time,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#445142');
      for(const x of [132,468]){
        polygon(ctx,[[x-12,45],[x+12,45],[x+18,263],[x-15,263]],'#6c543c','#c6a97d',1.5);
        polygon(ctx,[[x-43,263],[x+43,263],[x+32,274],[x-32,274]],'#8e6f4f','#c7ad83');
        for(let i=0;i<3;i++)line(ctx,[[x-7+i*5,61],[x-3+i*5,252]],'#c9ad7863',1);
      }
      polygon(ctx,[[98,42],[502,42],[491,61],[108,61]],'#9a7853','#d9b989',1.5);
      oval(ctx,300,270,111,11,0,'#17231e9d');
    }
    const beat=smooth((time-.35)/1.1)*(1-smooth((time-1.55)/1.05));
    const after=Math.max(0,time-1.5),swing=after>0?.057*Math.sin(after*15)*Math.exp(-after*1.9):0;
    ctx.save();ctx.translate(300,75);ctx.rotate(swing);
    line(ctx,[[0,-14],[0,3]],'#d7c397',4.5);
    ctx.beginPath();ctx.ellipse(0,10,16,17,0,0,tau);ctx.strokeStyle='#b9a26a';ctx.lineWidth=9;ctx.stroke();
    const patina=ctx.createLinearGradient(-90,0,90,0);patina.addColorStop(0,'#496b59');patina.addColorStop(.36,'#879d74');patina.addColorStop(.62,'#aca776');patina.addColorStop(1,'#476554');
    ctx.beginPath();ctx.moveTo(-39,22);ctx.bezierCurveTo(-47,54,-62,90,-85,151);
    ctx.quadraticCurveTo(-41,179,0,175);ctx.quadraticCurveTo(41,179,85,151);
    ctx.bezierCurveTo(62,90,47,54,39,22);ctx.closePath();ctx.fillStyle=patina;ctx.fill();ctx.strokeStyle='#dbc692';ctx.lineWidth=1.9;ctx.stroke();
    oval(ctx,0,152,85,25,0,'#a59e6d');oval(ctx,0,155,72,17,0,'#26382e');
    ctx.beginPath();ctx.ellipse(0,154,85,24,0,0,tau);ctx.strokeStyle='#dac598';ctx.lineWidth=3;ctx.stroke();
    for(let k=0;k<3;k++){
      const y=47+k*34,x=42+k*13;
      line(ctx,[[-x,y],[0,y+5],[x,y]],'#d0bd87aa',2);
      for(let i=-2;i<=2;i++){
        const a=i*(13+k*3);circle(ctx,a,y+12,3.8,'#4c6f5a');circle(ctx,a-1,y+11,2.5,'#d4c38f');
      }
    }
    for(let i of [-1,1])line(ctx,[[i*35,36],[i*52,86],[i*68,130]],'#caaf796d',1.3);
    ctx.restore();
    if(!subjectOnly){
      const hitX=429-56*beat,hitY=227-25*beat,endX=483-18*beat,endY=261-12*beat;
      line(ctx,[[endX,endY],[hitX,hitY]],'#d0ab75',9);
      line(ctx,[[endX,endY-3],[hitX,hitY-3]],'#e3c89b',2);
      oval(ctx,hitX,hitY,16,10,-.9,'#d3b58a');
      if(after>0&&after<1.5)for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(379,204,17+after*47+i*12,-.92,.9);ctx.strokeStyle=`rgba(238,222,179,${(1-after/1.5)*.7})`;ctx.lineWidth=1.6;ctx.stroke();}
    }
  }

  function northbacks(ctx,time,subjectOnly=false) {
    if(!subjectOnly){backdrop(ctx,'#435046');oval(ctx,300,262,184,16,0,'#17231e99');}
    const q=smooth(time/2.8),gap=81-45*q;
    for(const side of [-1,1]){
      ctx.save();ctx.translate(300+side*gap,0);ctx.scale(side,1);
      const cloth=side===1?'#8fa48e':'#ab9976',edge='#d8c29c',skin='#d5b291';
      const bend=8*Math.sin((1-q)*Math.PI),step=12*(1-q)*Math.sin(time*3+side);
      // Natural side-view people with visible nose, eye, hair, arms and open gait; both face outward.
      polygon(ctx,[[-15,172],[10,172],[25,243+step],[24,251+step],[-1,251+step],[-9,225]],'#526f61',edge);
      polygon(ctx,[[5,171],[29,173],[13,240-step],[12,251-step],[-11,251-step],[-8,228]],cloth,edge);
      polygon(ctx,[[0,248+step],[23,247+step],[37,257+step],[35,262+step],[0,261+step]],skin,edge);
      polygon(ctx,[[-11,248-step],[13,247-step],[23,257-step],[21,262-step],[-12,261-step]],skin,edge);
      ctx.beginPath();ctx.moveTo(-5,89);ctx.quadraticCurveTo(-28,108,-25,140);ctx.lineTo(-24,189);ctx.lineTo(25,191);
      ctx.quadraticCurveTo(39,160,30,122);ctx.lineTo(13,93);ctx.closePath();ctx.fillStyle=cloth;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.7;ctx.stroke();
      polygon(ctx,[[-21,154],[34,157],[29,169],[-23,167]],'#625b46',edge,1.1);
      line(ctx,[[-11,172],[-10,187]],'#657a66',1.2);line(ctx,[[10,173],[10,190]],'#657a66',1.2);
      ctx.beginPath();ctx.moveTo(-6,106);ctx.quadraticCurveTo(11,107,20,131);
      ctx.lineTo(39,151+bend);ctx.lineTo(33,165+bend);ctx.lineTo(9,149);ctx.quadraticCurveTo(-6,130,-6,106);ctx.fillStyle='#667a67';ctx.fill();ctx.stroke();
      oval(ctx,40,161+bend,10,7,.22,skin);
      polygon(ctx,[[-6,80],[12,80],[14,95],[-7,95]],skin,edge);
      ctx.beginPath();ctx.moveTo(-18,42);ctx.bezierCurveTo(-12,27,19,25,30,47);ctx.lineTo(35,58);ctx.lineTo(45,64);
      ctx.lineTo(36,70);ctx.quadraticCurveTo(38,83,20,87);ctx.lineTo(-12,84);ctx.quadraticCurveTo(-23,67,-18,42);
      ctx.closePath();ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-18,72);ctx.quadraticCurveTo(-37,25,-1,24);ctx.bezierCurveTo(16,20,32,33,30,45);ctx.quadraticCurveTo(9,40,-2,52);ctx.lineTo(-6,74);ctx.closePath();ctx.fillStyle='#554939';ctx.fill();
      oval(ctx,-16,50,9,13,0,'#554939');circle(ctx,25,57,2.2,'#4e4435');line(ctx,[[29,75],[36,74]],'#8e6a4d',1.4);oval(ctx,1,62,5,8,0,'#be9472');
      if(!subjectOnly){line(ctx,[[-24,111],[-25,146],[-24,187]],'#f2d29b99',2.2);}
      ctx.restore();
    }
  }

  function summerheat(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),sunX=310,sunY=52,r=28;
    if(!subjectOnly){
      backdrop(ctx,'#67523e');
      const hot=ctx.createRadialGradient(sunX,sunY,18,sunX,sunY,205);hot.addColorStop(0,'#f7c277a9');hot.addColorStop(.5,'#df976651');hot.addColorStop(1,'#f1a76b00');circle(ctx,sunX,sunY,205,hot);
      ridge(ctx,[[0,238],[108,214],[233,236],[365,209],[485,229],[600,211]],'#655f43','#bfa376ac');
      for(let i=0;i<13;i++)line(ctx,[[60+i*39,255+i%3*5],[77+i*39,257+i%3*5]],'#dec18b7c',1.4);
    }
    const disk=ctx.createLinearGradient(0,sunY-r,0,sunY+r);disk.addColorStop(0,'#fff2c8');disk.addColorStop(1,'#ed9f62');circle(ctx,sunX,sunY,r,disk);
    for(let i=0;i<12;i++){const a=i*tau/12,rr=r+7,L=8+4*Math.sin(time*3+i);line(ctx,[[sunX+rr*Math.cos(a),sunY+rr*Math.sin(a)],[sunX+(rr+L)*Math.cos(a),sunY+(rr+L)*Math.sin(a)]],'#edc68b',1.6);}
    ctx.save();ctx.translate(300,180);
    const skin='#d5ae87',cloth='#ac9870',edge='#e1c89e';
    // Standing person tilts the head toward the overhead sun, one arm shielding the eyes.
    polygon(ctx,[[-19,33],[4,33],[-3,77],[-8,95],[-29,95],[-23,73]],'#637c68',edge);
    polygon(ctx,[[7,34],[26,31],[30,75],[32,92],[11,92],[6,75]],cloth,edge);
    polygon(ctx,[[-30,92],[-8,92],[-4,104],[-30,104]],skin,edge);polygon(ctx,[[12,91],[31,90],[44,102],[12,103]],skin,edge);
    ctx.beginPath();ctx.moveTo(-6,-35);ctx.quadraticCurveTo(-24,-21,-24,1);ctx.lineTo(-29,38);
    ctx.lineTo(33,38);ctx.quadraticCurveTo(26,7,27,-15);ctx.lineTo(13,-35);ctx.closePath();ctx.fillStyle=cloth;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.4;ctx.stroke();
    line(ctx,[[-27,25],[30,25]],'#75634b',5);
    polygon(ctx,[[-16,-25],[-5,-14],[8,11],[-12,14],[-27,-3]],'#8f9d76',edge);
    oval(ctx,-9,14,7,11,.35,skin);
    polygon(ctx,[[-7,-47],[10,-46],[17,-31],[-6,-30]],skin,edge);
    ctx.save();ctx.translate(8,-58);ctx.rotate(-.18-.38*q);
    ctx.beginPath();ctx.moveTo(-21,-14);ctx.bezierCurveTo(-25,-36,7,-41,23,-24);ctx.lineTo(28,-10);ctx.lineTo(39,-8);ctx.lineTo(28,0);
    ctx.quadraticCurveTo(28,16,10,20);ctx.lineTo(-14,12);ctx.quadraticCurveTo(-24,3,-21,-14);ctx.closePath();ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle=edge;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-21,6);ctx.bezierCurveTo(-40,-37,-5,-47,18,-29);ctx.lineTo(25,-21);ctx.quadraticCurveTo(0,-27,-2,-13);ctx.lineTo(-5,4);ctx.fillStyle='#5d4a3b';ctx.fill();
    circle(ctx,20,-12,2.4,'#584334');line(ctx,[[20,7],[28,6]],'#986e51',1.1);oval(ctx,1,-1,4,7,0,'#c49c75');
    // Beads originate at the temple near the hairline (not the mouth); they travel down the cheek.
    for(let i=0;i<3;i++){
      const f=(time*.6+i*.34)%1,x=-4+i*5+f*1.5,y=-18+f*24;
      ctx.beginPath();ctx.moveTo(x,y-3.8);ctx.bezierCurveTo(x-4,y+1,x-3,y+4,x,y+4);
      ctx.bezierCurveTo(x+4,y+4,x+4,y+1,x,y-3.8);ctx.fillStyle='#e0ead7';ctx.fill();
    }
    ctx.restore();
    // The raised arm visibly sweeps up to the brow. Its palm lies above the eye to shade
    // it from the sun; it never approaches the mouth.
    const hx=71-46*q+12*Math.sin(q*Math.PI),hy=-22-60*q,elbowX=49+12*q,elbowY=-16-17*q;
    ctx.beginPath();ctx.moveTo(16,-31);ctx.quadraticCurveTo(31,-28,elbowX-5,elbowY+9);
    ctx.lineTo(elbowX+8,elbowY);ctx.quadraticCurveTo(elbowX+3,elbowY-10,28,-42);ctx.lineTo(16,-31);ctx.closePath();ctx.fillStyle='#8b9b76';ctx.fill();ctx.strokeStyle=edge;ctx.stroke();
    line(ctx,[[elbowX+2,elbowY+2],[hx+7,hy+7]],'#a98561',16);line(ctx,[[elbowX+2,elbowY+2],[hx+7,hy+7]],skin,12);
    ctx.save();ctx.translate(hx,hy);ctx.rotate(-.5+.47*q);
    ctx.beginPath();ctx.moveTo(-7,5);ctx.lineTo(-18,1);ctx.quadraticCurveTo(-22,-3,-17,-6);ctx.lineTo(5,-6);
    ctx.quadraticCurveTo(11,-4,13,2);ctx.lineTo(5,8);ctx.closePath();ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.2;ctx.stroke();
    for(let i=0;i<3;i++)line(ctx,[[-12,-4+i*2.5],[-2,-4+i*2.5]],'#a87d5c',.75);
    ctx.restore();ctx.restore();
    if(!subjectOnly)for(let k=0;k<4;k++){
      const x=212+k*48,y=128-k%2*8,drift=3*Math.sin(time*2+k);
      ctx.beginPath();ctx.moveTo(x,y+46);ctx.bezierCurveTo(x-8+drift,y+31,x+8+drift,y+20,x,y);
      ctx.strokeStyle='#e6cda156';ctx.lineWidth=1.35;ctx.stroke();
    }
  }

  function sunnySlope(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),sunx=465-35*q,suny=84-25*q;
    if(!subjectOnly){
      backdrop(ctx,'#565f4d');
      const halo=ctx.createRadialGradient(sunx,suny,12,sunx,suny,190);halo.addColorStop(0,'#ffdb98b1');halo.addColorStop(1,'#f0c78a00');circle(ctx,sunx,suny,190,halo);
      ridge(ctx,[[0,207],[62,153],[98,166],[141,108],[167,145],[226,122],[279,177],[335,139],[391,162],[449,108],[480,146],[549,128],[600,186]],'#5a735c','#cad0a38f',264);
    }
    circle(ctx,sunx,suny,33,'#f5d69a');
    // Uneven mountain chain with ridges and valleys. The warm light-facing face
    // illustrates the general sunny-side meaning, not a literal map of orientation.
    const chain=[[64,252],[106,222],[146,176],[175,185],[207,118],[234,137],[264,83],[286,116],[320,96],[350,157],[383,147],[418,205],[449,235],[470,252]];
    polygon(ctx,chain,'#526d59','#d7cf9f',1.6);
    const lit=[[264,83],[286,116],[320,96],[350,157],[383,147],[418,205],[449,235],[470,252],[292,252],[314,211],[277,192],[293,159],[267,131]];
    const light=ctx.createLinearGradient(278,100,416,254);light.addColorStop(0,'#d0bd7d');light.addColorStop(.52,'#b5b27c');light.addColorStop(1,'#91a272');
    polygon(ctx,lit,light,'#e0d19b',1);
    polygon(ctx,[[64,252],[106,222],[146,176],[175,185],[207,118],[234,137],[264,83],[267,131],[293,159],[277,192],[314,211],[292,252]],'#3c594d');
    for(const side of [
      [[207,118],[194,160],[205,182],[183,219],[155,241]],
      [[264,83],[242,141],[250,175],[225,216],[217,252]],
      [[320,96],[311,143],[330,177],[320,207],[357,248]],
      [[383,147],[369,185],[396,215],[384,247]]
    ])line(ctx,side,'#e1d2a286',1.3);
    for(let i=0;i<5;i++){
      const x=302+i*25,y=162+i*18;line(ctx,[[sunx-18+i*5,suny+20+i*3],[x,y]],`rgba(248,224,155,${.45+q*.3})`,1.7);
    }
    for(let i=0;i<17;i++){
      const x=300+i*37%148,y=200+i*17%46;line(ctx,[[x,y],[x+4+i%3,y-7]],'#dedba2a0',1.25);
    }
    if(!subjectOnly)for(let i=0;i<19;i++){
      const x=382+i*41%194,y=256+i*11%24;line(ctx,[[x,y],[x+9,y-12]],'#c2b98a85',1.2);
    }
  }

  function shadySlope(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.2),cx=237+68*q;
    if(!subjectOnly){
      backdrop(ctx,'#425854');
      const light=ctx.createRadialGradient(325,55,13,325,55,130);
      light.addColorStop(0,`rgba(238,211,156,${.53*(1-q)})`);light.addColorStop(1,'#efce8d00');circle(ctx,325,55,130,light);
      circle(ctx,325,55,38,'#f0d099');
      ridge(ctx,[[0,230],[105,202],[210,225],[325,198],[459,220],[600,202]],'#354b42','#899f8d87');
      mist(ctx,340+time*12,170,116,.18);
    }
    // The weather meaning is deliberately illustrated: a thick cloud obscures the sun,
    // while a bird rests below. It is not a literal reconstruction of a disputed glyph.
    ctx.save();ctx.translate(cx,59);
    ctx.beginPath();ctx.moveTo(-134,21);ctx.bezierCurveTo(-147,-6,-102,-24,-85,-17);
    ctx.bezierCurveTo(-89,-52,-37,-66,-14,-43);ctx.bezierCurveTo(23,-70,66,-50,70,-21);
    ctx.bezierCurveTo(120,-30,151,1,134,29);ctx.bezierCurveTo(80,50,-86,43,-134,21);ctx.closePath();
    const tone=ctx.createLinearGradient(0,-57,0,45);tone.addColorStop(0,'#b4c5b9');tone.addColorStop(.55,'#778f86');tone.addColorStop(1,'#4a645f');ctx.fillStyle=tone;ctx.fill();ctx.strokeStyle='#bccbc296';ctx.lineWidth=1.6;ctx.stroke();
    for(let i=0;i<6;i++)line(ctx,[[-98+i*23,17+i%2*5],[-69+i*23,20+i%2*5],[-46+i*23,18+i%2*5]],'#b3c7b66e',1.4);
    ctx.restore();
    if(!subjectOnly){
      line(ctx,[[122,253],[236,232],[308,227],[431,214]],'#887853',9);line(ctx,[[126,250],[237,229],[308,224],[429,211]],'#bfa278',2);
      for(let i=0;i<5;i++){const x=365+i*14,y=207-i*5;oval(ctx,x,y,13,5,-.4,'#80946f');}
    }
    ctx.save();ctx.translate(302,175+12*(1-q));ctx.rotate(-.12*(1-q));
    // Perched bird, clearly recognizable as a side profile rather than a stick figure.
    polygon(ctx,[[-37,22],[-84,61],[-67,63],[-21,36]],'#8f9f82','#c6c6a6',1.3);
    ctx.beginPath();ctx.ellipse(0,8,43,30,-.18,0,tau);ctx.fillStyle='#a9ad8a';ctx.fill();ctx.strokeStyle='#d8cba7';ctx.lineWidth=1.6;ctx.stroke();
    circle(ctx,32,-20,23,'#d5c7a3');polygon(ctx,[[50,-19],[73,-11],[50,-5]],'#c29a67','#e4cd9d',1.2);
    circle(ctx,38,-24,3.2,'#28352d');circle(ctx,39,-25,1.1,bone);
    ctx.beginPath();ctx.moveTo(-25,-11);ctx.bezierCurveTo(-7,-25,17,-9,22,9);ctx.quadraticCurveTo(-9,29,-44,28);ctx.quadraticCurveTo(-40,6,-25,-11);ctx.fillStyle='#748b76';ctx.fill();ctx.strokeStyle='#a4b18e';ctx.stroke();
    for(let i=0;i<5;i++)line(ctx,[[-28+i*6,0+i*3],[-23+i*6,14+i*2],[-35+i*5,22+i]],'#c7cfac99',1.2);
    for(const x of [-5,11]){line(ctx,[[x,33],[x+3,47],[x+11,48]],'#ccad7a',2.4);line(ctx,[[x+3,47],[x-4,48]],'#ccad7a',2);}
    ctx.restore();
  }

  function countThree(ctx,time,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#524d3d');
      polygon(ctx,[[111,45],[489,45],[515,259],[85,259]],'#6c5940','#b69c72',1.8);
      for(let i=0;i<16;i++){const y=51+i*13;line(ctx,[[108,y],[490,y+2]],'#b3986442',1);}
      for(let i=0;i<8;i++)line(ctx,[[136+i*44,53],[123+i*47,249]],'#dfc28a22',1.1);
    }
    for(let i=0;i<3;i++){
      const t=smooth((time-i*.95)/.66),y=78+i*65;
      if(t<.001)continue;
      const x=300+72*(1-t),angle=(1-t)*.32;
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);
      const tone=ctx.createLinearGradient(0,-8,0,8);tone.addColorStop(0,'#ddc99b');tone.addColorStop(.46,'#bb9d65');tone.addColorStop(1,'#9b8052');
      polygon(ctx,[[-112,-7],[110,-7],[117,0],[110,7],[-112,7],[-118,0]],tone,'#ead5a7',1.1);
      line(ctx,[[-104,-3],[102,-3]],'#efdcb27f',1.2);
      for(let n=0;n<4;n++)line(ctx,[[-80+n*50,-4],[-80+n*50,4]],'#8b6c4655',1);
      if(!subjectOnly&&t<.98){
        // Hand guides the right edge onto the board while each rod is being placed.
        const hx=124,hy=-1;polygon(ctx,[[hx+22,-12],[hx+65,-14],[hx+65,15],[hx+22,14]],'#859783','#c9b58f');
        ctx.beginPath();ctx.moveTo(hx+22,-11);ctx.quadraticCurveTo(hx+4,-15,hx-5,-7);ctx.lineTo(hx-12,0);ctx.lineTo(hx-5,8);ctx.lineTo(hx+9,2);
        ctx.quadraticCurveTo(hx+2,12,hx+13,15);ctx.quadraticCurveTo(hx+27,11,hx+22,-11);ctx.fillStyle='#d4b28a';ctx.fill();ctx.strokeStyle='#ead0a7';ctx.stroke();
      }
      ctx.restore();
    }
  }

  function outsideGate(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),x=177+249*q;
    if(!subjectOnly){
      backdrop(ctx,'#45594c');
      ridge(ctx,[[0,193],[85,164],[154,193],[255,170],[368,183],[486,158],[600,173]],'#526a55','#a4b29180');
      // A courtyard on the left, unpaved meadow on the right; the wall runs
      // perpendicular to the walking path, so the person truly crosses its opening.
      polygon(ctx,[[0,159],[302,159],[303,300],[0,300]],'#a49975');
      polygon(ctx,[[303,159],[600,159],[600,300],[303,300]],'#738b63');
      for(let i=0;i<10;i++){const y=168+i*13;line(ctx,[[0,y],[302,y]],'#d5c49b65',1);for(let j=0;j<6;j++){const xj=j*52+(i%2)*24;line(ctx,[[xj,y],[xj,y+13]],'#d5c49b44',1);}}
      for(let i=0;i<22;i++){const xp=340+i*49%240,yp=173+i*17%115;line(ctx,[[xp,yp],[xp+5,yp-9]],'#b9cfa086',1.6);}
      polygon(ctx,[[38,102],[143,102],[143,161],[38,161]],'#b2a17c','#e0cc9d',1.2);polygon(ctx,[[17,105],[90,72],[163,105]],'#826a4a','#c8a97e',1.6);polygon(ctx,[[72,122],[105,122],[105,161],[72,161]],'#514632');
      // Rear wall segment follows the depth axis; far end recedes toward the horizon.
      polygon(ctx,[[368,16],[384,21],[341,186],[327,179]],'#b4a781','#dbc7a3',1.6);polygon(ctx,[[352,13],[368,16],[327,179],[315,171]],'#827856','#c9b38b');
      line(ctx,[[352,13],[384,21]],'#e1d2b0',3);
      polygon(ctx,[[0,241],[294,211],[322,213],[600,264],[600,294],[321,243],[290,241],[0,268]],'#c4b184');
    }
    // The open gate is seen obliquely. Its near/far posts stand at the two ends
    // of the wall, not across the laterally moving character.
    polygon(ctx,[[329,46],[341,52],[341,186],[327,179]],'#77583d','#c9a77c',1.4);
    polygon(ctx,[[245,95],[260,101],[257,251],[242,245]],'#97734c','#c9a77c',1.4);
    polygon(ctx,[[319,43],[346,43],[267,103],[235,95]],'#806145','#d3b380',1.5);
    ctx.save();ctx.translate(x,176);ctx.scale(.8,.8);
    const step=Math.sin(q*3*tau)*12;
    polygon(ctx,[[-12,15],[6,15],[9,73+step],[-7,73+step]],'#839586','#dac29a');
    polygon(ctx,[[4,15],[20,15],[18,73-step],[1,73-step]],'#6c806b','#dac29a');
    polygon(ctx,[[-8,71+step],[9,72+step],[18,79+step],[-6,80+step]],'#c9b08a','#d8c29a');
    polygon(ctx,[[1,71-step],[18,71-step],[27,79-step],[2,80-step]],'#c9b08a','#d8c29a');
    polygon(ctx,[[-10,-48],[12,-48],[23,-17],[24,25],[-21,25],[-18,-14]],'#d4c7a2','#ead1a8',1.5);
    line(ctx,[[-18,10],[22,10]],'#977c56',4);
    line(ctx,[[13,-35],[26,-17+step*.5],[14,-8+step*.8]],'#d0b392',12);
    oval(ctx,14,-8+step*.8,7,6,0,'#d2b091');
    ctx.beginPath();ctx.moveTo(-12,-53);ctx.quadraticCurveTo(-25,-80,-8,-91);ctx.quadraticCurveTo(15,-100,21,-76);ctx.lineTo(30,-66);ctx.lineTo(21,-61);ctx.quadraticCurveTo(22,-45,7,-44);ctx.closePath();ctx.fillStyle='#d8b995';ctx.fill();
    ctx.beginPath();ctx.moveTo(-17,-64);ctx.quadraticCurveTo(-33,-99,-6,-101);ctx.quadraticCurveTo(15,-101,22,-80);ctx.quadraticCurveTo(4,-84,-8,-67);ctx.fillStyle='#514b3c';ctx.fill();circle(ctx,15,-70,1.8,ink);ctx.restore();
    if(!subjectOnly){
      // Front wall segment in front of the threshold; it remains clear of the person.
      polygon(ctx,[[242,246],[257,251],[231,300],[216,300]],'#a79a71','#dbc7a3',1.1);
      line(ctx,[[242,246],[257,251]],'#d8c7aa',2);
    }
  }

  function wildMeadow(ctx,time,subjectOnly=false) {
    const wind=5*Math.sin(time*2.2);
    if(!subjectOnly){
      backdrop(ctx,'#415847');
      ridge(ctx,[[0,213],[96,177],[197,217],[262,181],[359,201],[452,168],[600,204]],'#526c51','#abbe917f');
      // A distant village makes the open land beyond it legible as the outskirts.
      for(let i=0;i<3;i++){const x=48+i*58,y=178+i%2*12;polygon(ctx,[[x,y],[x+32,y],[x+32,y+28],[x,y+28]],'#b2a27c');polygon(ctx,[[x-8,y],[x+15,y-15],[x+39,y]],'#856748');}
      polygon(ctx,[[0,226],[600,218],[600,300],[0,300]],'#6f885e');
    }
    ctx.beginPath();ctx.moveTo(123,228);ctx.bezierCurveTo(164,214,220,203,300,201);ctx.bezierCurveTo(379,204,437,220,481,236);
    ctx.quadraticCurveTo(300,270,123,228);ctx.closePath();ctx.fillStyle='#b1a77c';ctx.fill();ctx.strokeStyle='#d7c49b';ctx.lineWidth=1.7;ctx.stroke();
    for(const x of [179,412]){
      const w=x===179?wind:-wind;polygon(ctx,[[x-10,225],[x-3,163],[x-8,113],[x+5,113],[x+8,165],[x+12,225]],'#9d7851','#dac19a');
      for(let i=0;i<6;i++){
        const side=i%2?1:-1,yy=98+i*14;line(ctx,[[x,179-i*9],[x+side*20,yy+10],[x+side*(36+w),yy]],'#c3a477',2.5);
      }
      for(let i=0;i<94;i++){
        const a=i*2.39996,r=Math.sqrt(i/94),xx=x+Math.cos(a)*62*r+w,yy=103+Math.sin(a)*58*r;
        oval(ctx,xx,yy,4+i%4,2+i%2,a,i%3?'#93aa7cba':'#b8bb89cf');
      }
      line(ctx,[[x-5,223],[x-19,233],[x-36,238]],'#936d47',2.4);line(ctx,[[x+6,225],[x+24,233]],'#936d47',2.2);
    }
    for(let i=0;i<32;i++){const x=135+i*67%330,y=211+i*17%25;line(ctx,[[x,y],[x+wind*.5,y-7-i%6]],'#dbe0ac',1.1);}
    if(!subjectOnly)for(let i=0;i<25;i++){const x=20+i*83%561,y=248+i*11%48;line(ctx,[[x,y],[x+wind,y-8-i%7]],'#bfd39a',1.3);}
  }

  function sleepingDream(ctx,time,subjectOnly=false) {
    const breathe=Math.sin(time*2)*2.3,q=smooth((time-.25)/1.8);
    if(!subjectOnly){
      backdrop(ctx,'#2c4145');
      ctx.beginPath();ctx.ellipse(465,65,31,31,0,0,tau);ctx.fillStyle='#e9dcbc';ctx.fill();circle(ctx,476,54,30,'#3c5254');
      for(let i=0;i<14;i++)circle(ctx,35+i*59%510,28+i*37%97,1.5,'#dfdfc7a0');
      polygon(ctx,[[112,229],[492,229],[492,267],[111,267]],'#574c38');
    }
    // Bed or low wooden couch is a real support under the sleeping body (the 爿 cue).
    polygon(ctx,[[105,205],[497,205],[497,223],[105,223]],'#a17a52','#d6b68a',1.5);
    for(const x of [117,475])polygon(ctx,[[x-10,219],[x+10,219],[x+12,258],[x-8,258]],'#846043','#ccad7c');
    polygon(ctx,[[113,191],[490,191],[490,205],[113,205]],'#b8b48d','#e0cf9f');
    oval(ctx,183,184,47,13,0,'#d9cba7');line(ctx,[[142,182],[211,182]],'#bda885',1.2);
    // Sleeping person lying on their side, closed eye visible, hand by the cheek.
    ctx.beginPath();ctx.moveTo(210,159);ctx.bezierCurveTo(259,125+breathe,301,137+breathe,343,151);ctx.lineTo(439,170);
    ctx.quadraticCurveTo(464,179,457,196);ctx.lineTo(205,196);ctx.quadraticCurveTo(191,185,210,159);ctx.fillStyle='#8a9c86';ctx.fill();ctx.strokeStyle='#c7d0ac';ctx.lineWidth=1.7;ctx.stroke();
    for(let i=0;i<5;i++){const x=245+i*39;line(ctx,[[x,147+i*4],[x+15,188]],'#c0c7aa72',1.4);}
    ctx.save();ctx.translate(173,163);ctx.rotate(.08);
    oval(ctx,0,7,31,28,0,'#d6b48d');ctx.beginPath();ctx.moveTo(-30,7);ctx.bezierCurveTo(-36,-19,-9,-31,14,-18);ctx.quadraticCurveTo(-3,-11,-6,10);ctx.lineTo(-24,27);ctx.fillStyle='#594a38';ctx.fill();
    line(ctx,[[3,6],[16,9],[24,7]],'#715d49',1.9);line(ctx,[[24,11],[31,14],[25,18]],'#ad8967',1.2);line(ctx,[[23,22],[29,23]],'#9b7457',1.2);
    ctx.restore();line(ctx,[[217,170],[210,178],[192,184]],'#d2ae89',11);oval(ctx,190,183,12,7,-.3,'#d2b392');
    if(!subjectOnly){
      // In the story example Zhuang Zhou dreamed of a butterfly. A translucent vignette
      // makes the distinction between actual sleeper and imagined scene explicit.
      ctx.save();ctx.globalAlpha=.8*q;ctx.translate(319,85-9*q);
      const halo=ctx.createRadialGradient(0,0,10,0,0,84);halo.addColorStop(0,'#d9d5a478');halo.addColorStop(1,'#d9d5a400');circle(ctx,0,0,84,halo);
      const flap=12+12*Math.abs(Math.sin(time*4.2));
      for(const side of [-1,1]){
        ctx.save();ctx.scale(side,1);ctx.beginPath();ctx.moveTo(0,5);ctx.bezierCurveTo(19,-40,56,-28,49,-8);ctx.quadraticCurveTo(38,6,10,8);
        ctx.bezierCurveTo(47,7,39,40,17,28);ctx.lineTo(0,12);ctx.fillStyle='#d3ba80';ctx.fill();ctx.strokeStyle='#f4e5b2';ctx.lineWidth=1.2;ctx.stroke();oval(ctx,27,-4,9,flap*.4,-.4,'#a37454');oval(ctx,23,19,6,9,.45,'#a7b999');ctx.restore();
      }
      line(ctx,[[0,-8],[0,23]],'#6a5540',3.4);line(ctx,[[0,-7],[-9,-18]],'#d6c294',1.2);line(ctx,[[0,-7],[9,-18]],'#d6c294',1.2);ctx.restore();
      for(let k=0;k<3;k++)circle(ctx,209+k*17,126-k*11,3+k*1.5,`rgba(222,229,198,${q*.35})`);
    }
  }

  function natureWalker(ctx,x,y,scale,phase,side=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale*side,scale);
    const step=12*Math.sin(phase),edge='#d8c29c',skin='#d1b18b',cloth='#a7ae86';
    polygon(ctx,[[-13,-70],[3,-70],[-9+step,-15],[5+step,-2],[-14+step,-2],[-23+step,-15]],'#768b75',edge,1.1);
    polygon(ctx,[[1,-70],[17,-70],[24-step,-15],[35-step,-2],[15-step,-2],[9-step,-15]],'#879681',edge,1.1);
    line(ctx,[[-14+step,-2],[8+step,-2]],'#d6c3a0',3);line(ctx,[[16-step,-2],[36-step,-2]],'#d6c3a0',3);
    ctx.beginPath();ctx.moveTo(-9,-130);ctx.quadraticCurveTo(-25,-111,-18,-79);ctx.lineTo(-23,-67);ctx.lineTo(27,-67);ctx.quadraticCurveTo(20,-99,22,-111);ctx.lineTo(11,-130);ctx.closePath();ctx.fillStyle=cloth;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.4;ctx.stroke();
    line(ctx,[[-19,-82],[25,-82]],'#735f41',5);
    line(ctx,[[12,-117],[26,-100+step*.35],[36,-83+step*.6]],'#d4b38d',10);oval(ctx,36,-83+step*.6,6,5,0,skin);
    polygon(ctx,[[-6,-145],[10,-145],[13,-130],[-7,-130]],skin,edge);
    ctx.beginPath();ctx.moveTo(-18,-159);ctx.quadraticCurveTo(-27,-183,-8,-190);ctx.quadraticCurveTo(16,-194,21,-174);ctx.lineTo(29,-164);ctx.lineTo(21,-160);ctx.quadraticCurveTo(20,-143,5,-144);ctx.lineTo(-11,-146);ctx.closePath();ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle=edge;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-18,-153);ctx.bezierCurveTo(-35,-194,-8,-204,15,-192);ctx.quadraticCurveTo(23,-185,21,-175);ctx.quadraticCurveTo(5,-183,-5,-163);ctx.lineTo(-9,-152);ctx.fillStyle='#534938';ctx.fill();circle(ctx,16,-169,2,'#594938');ctx.restore();
  }

  function raisedTower(ctx,time,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#465b50');
      ridge(ctx,[[0,238],[80,212],[163,226],[258,191],[364,225],[455,193],[600,219]],'#526b59','#b3be997e');
      // A smaller house is shown at ground level to make the elevated structure's height explicit.
      polygon(ctx,[[53,199],[142,199],[142,258],[53,258]],'#b6a77f','#c8b789');polygon(ctx,[[37,199],[95,166],[156,199]],'#7c694a','#d0b483');
      polygon(ctx,[[85,221],[108,221],[108,258],[85,258]],'#4b5140');
    }
    const q=smooth(time/3.35);
    polygon(ctx,[[187,177],[417,177],[470,264],[132,264]],'#948360','#d8bf92',1.8);
    polygon(ctx,[[188,177],[416,177],[437,192],[168,192]],'#b9a57e','#e0c89a');
    for(let i=0;i<4;i++)line(ctx,[[170-i*8,203+i*14],[431+i*8,203+i*14]],'#c3b08b75',1.5);
    const stairs=[[274,192],[329,192],[369,263],[234,263]];polygon(ctx,stairs,'#b8a17a','#e2c69a',1.5);
    for(let i=0;i<9;i++){const y=198+i*7.6,d=i*4.5;line(ctx,[[273-d,y],[329+d,y]],'#715c43',1.2);}
    polygon(ctx,[[190,171],[412,171],[429,184],[173,184]],'#77593f','#c8a97e');
    for(const x of [209,390]){
      polygon(ctx,[[x-9,96],[x+9,96],[x+9,169],[x-9,169]],'#957150','#d3b18a',1.3);
      line(ctx,[[x+3,98],[x+3,166]],'#d8b89191',1.5);
    }
    polygon(ctx,[[224,105],[376,105],[376,172],[224,172]],'#b7a582','#e0cbab',1.3);
    polygon(ctx,[[275,124],[325,124],[325,172],[275,172]],'#435a4b');
    for(const x of [236,343]){
      polygon(ctx,[[x,122],[x+34,122],[x+34,147],[x,147]],'#5d7060','#dfc59c');
      line(ctx,[[x+17,122],[x+17,147]],'#c2b195',1.2);
    }
    polygon(ctx,[[180,98],[300,44],[420,98],[402,107],[197,107]],'#846a4a','#e0bd8c',1.8);
    polygon(ctx,[[188,92],[300,40],[417,92],[405,97],[198,97]],'#a8895d','#ddbe8d');
    for(let k=0;k<10;k++){const x=202+k*21;line(ctx,[[x,95],[300+(x-300)*.19,51]],'#d9b9818f',1);}
    if(!subjectOnly)natureWalker(ctx,301-13*q,261-66*q,.24,8*q,1);
  }

  function eavesRoof(ctx,time,subjectOnly=false) {
    if(!subjectOnly){backdrop(ctx,'#394e47');oval(ctx,300,264,203,16,0,'#7085755c');}
    // The roof extends beyond the columns. Rain follows the overhang, leaving the interior dry.
    polygon(ctx,[[150,113],[451,113],[451,253],[150,253]],'#a99b75','#d7c59d',1.3);
    polygon(ctx,[[181,128],[418,128],[418,253],[181,253]],'#695d47','#bda47b');
    for(const x of [166,435])polygon(ctx,[[x-10,114],[x+10,114],[x+13,254],[x-12,254]],'#886444','#d9b98b',1.4);
    polygon(ctx,[[94,110],[300,33],[506,110],[482,128],[120,128]],'#998358','#e1bf8c',1.8);
    polygon(ctx,[[112,105],[300,27],[488,105],[476,111],[124,111]],'#ad9360','#d2b77e',1.2);
    for(let i=0;i<17;i++){const x=129+i*22;line(ctx,[[x,110],[300+.25*(x-300),42]],'#e0c2898f',1.35);}
    line(ctx,[[120,128],[482,128]],'#e4c79a',3);
    for(const x of [106,494])for(let i=0;i<6;i++){
      const q=(time*(.7+i*.021)+i*.17)%1,y=127+q*126;
      ctx.beginPath();ctx.moveTo(x,y-6);ctx.bezierCurveTo(x-4,y+1,x-3,y+5,x,y+5);ctx.bezierCurveTo(x+4,y+5,x+4,y,x,y-6);ctx.fillStyle='#b8d6c7';ctx.fill();
    }
    if(!subjectOnly){
      natureWalker(ctx,306,250,.42,time*.3,1);
      for(let i=0;i<26;i++){const x=16+i*59%568,y=46+((time*.8+i*.127)%1)*213;if(x>91&&x<510)continue;line(ctx,[[x,y],[x-3,y+13]],'#c5ded1a3',1.4);}
    }
  }

  function highLand(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35);
    if(!subjectOnly){
      backdrop(ctx,'#415e59');
      polygon(ctx,[[0,194],[600,194],[600,300],[0,300]],'#698b82');
      polygon(ctx,[[0,232],[104,214],[181,206],[276,198],[365,220],[393,300],[0,300]],'#a08e64');
      for(let i=0;i<26;i++)line(ctx,[[i*31%590,215+i%5*13],[18+i*31%590,216+i%5*13]],'#b1c6ad85',1.1);
    }
    const mount=[[subjectOnly?68:0,260],[139,212],[182,211],[228,160],[273,135],[360,139],[398,185],[455,203],[504,248],[subjectOnly?478:412,267],[subjectOnly?68:0,267]];
    polygon(ctx,mount,'#9f926b','#d4bf91',1.6);
    polygon(ctx,[[182,211],[228,160],[273,135],[360,139],[398,185],[369,194],[283,193],[226,183]],'#7f986c','#c0c28f');
    for(let i=0;i<29;i++){const x=183+i*37%221,y=191+i*11%29;line(ctx,[[x,y],[x+4,y-6-i%4]],'#bdc7939b',1.2);}
    polygon(ctx,[[subjectOnly?68:0,260],[139,212],[182,211],[226,183],[283,193],[369,194],[398,185],[455,203],[504,248],[470,266],[subjectOnly?68:0,266]],'#9b825a','#cbb181',1.1);
    if(!subjectOnly){
      // A goose descends to land on the broad high ground, echoing the Zhouyi example.
      const x=143+164*q,y=58+99*q,flap=14*(1-q)*Math.sin(time*6);
      ctx.save();ctx.translate(x,y);ctx.rotate(-.09*(1-q));
      oval(ctx,0,0,29,13,-.18,'#d3c7a2');
      ctx.beginPath();ctx.moveTo(20,-4);ctx.quadraticCurveTo(36,-13,38,-29);ctx.lineTo(46,-26);ctx.quadraticCurveTo(40,-4,24,5);ctx.fillStyle='#e3d8b5';ctx.fill();circle(ctx,45,-29,8,'#e2cc9f');polygon(ctx,[[52,-29],[64,-25],[51,-24]],'#d09b54');
      ctx.beginPath();ctx.moveTo(-8,-8);ctx.quadraticCurveTo(-23,-32-flap,-48,-22-flap);ctx.quadraticCurveTo(-24,-1,5,9);ctx.fillStyle='#9d9c79';ctx.fill();ctx.strokeStyle='#d6c7a1';ctx.stroke();
      polygon(ctx,[[-24,3],[-43,11],[-26,13]],'#c4b78c');
      for(const xx of [-7,5]){line(ctx,[[xx,10],[xx+2,15+4*q],[xx+9,15+4*q]],'#d6aa6c',1.8);}
      ctx.restore();
    }
  }

  function downHill(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35);
    if(!subjectOnly){
      backdrop(ctx,'#435955');
      ridge(ctx,[[0,160],[82,94],[159,134],[251,79],[322,150],[390,99],[463,152],[600,174]],'#546d60','#a9b99b75');
      ridge(ctx,[[0,241],[41,199],[100,218],[172,194],[245,232],[338,200],[423,217],[510,185],[600,215]],'#617b63','#9ab18e75');
    }
    const hill=[[35,269],[62,202],[99,171],[132,134],[150,112],[188,118],[210,143],[240,150],[265,178],[288,183],[319,206],[345,211],[376,239],[413,245],[451,259],[511,273],[548,300],[24,300]];
    polygon(ctx,hill,'#748664','#b8c29a',1.2);
    polygon(ctx,[[150,112],[188,118],[210,143],[240,150],[265,178],[288,183],[319,206],[345,211],[376,239],[413,245],[451,259],[511,273],[478,296],[103,296],[126,211]],'#637858');
    const route=[[151,128],[174,131],[200,151],[220,161],[244,165],[259,185],[286,195],[304,199],[326,220],[352,226],[373,241],[397,251],[426,258],[458,270]];
    const point=f=>{
      const p=f*(route.length-1),i=Math.min(route.length-2,Math.floor(p)),a=p-i;
      return {x:route[i][0]+a*(route[i+1][0]-route[i][0]),y:route[i][1]+a*(route[i+1][1]-route[i][1])};
    };
    // Rough earthen footpath blends into the mountain: variable edge, granular stones, no railing/outline.
    polygon(ctx,[...route.map(([x,y],i)=>[x,y-7-(i%3)*3]),...route.slice().reverse().map(([x,y],i)=>[x,y+11+(i%4)*2])],'#ad9872');
    for(let i=0;i<74;i++){
      const f=(i*17%77)/77,a=point(f),x=a.x+(i%5)-2,y=a.y+(i*11%16)-5;
      oval(ctx,x,y,1.2+i%3,1.2,((i%7)-3)*.2,i%3?'#d8c49877':'#7b704e99');
    }
    for(let i=0;i<24;i++){
      const f=(i*19%101)/101,a=point(f),x=a.x-18-i%4*4,y=a.y+28+i%3*12;
      polygon(ctx,[[x-4,y],[x-1,y-5-i%4],[x+5,y-6],[x+10,y]],'#859176','#aab28a75',.8);
      line(ctx,[[x+8,y+7],[x+13,y-4],[x+16,y+3]],'#b2bf89',1.3);
    }
    // Imprints stay at the actual treading positions after the person has passed.
    for(let n=0;n<8;n++){
      const f=.035+n*.115;
      if(q<f+.052)continue;
      const a=point(f),offset=(n%2)?2:7;
      ctx.save();ctx.translate(a.x,a.y+offset);ctx.rotate(-1.02);
      oval(ctx,-3,3,3.1,5.2,.2,'#797052');oval(ctx,-3,-3,4,5.9,-.15,'#797052');ctx.restore();
    }
    const a=point(q*.90+.045);
    // Anchor both sandals within the width of the earthen track, with a slight forward lean.
    natureWalker(ctx,a.x-5,a.y+4,.48,q*4*tau,1);
  }

  function farRoad(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),x=294+65*Math.sin(q*4),y=270-q*174,scale=.66-.43*q;
    if(!subjectOnly){
      backdrop(ctx,'#445954');
      ridge(ctx,[[0,128],[96,81],[166,121],[248,51],[300,100],[386,67],[445,108],[520,62],[600,123]],'#5a7162','#b6c2a17f');
      ridge(ctx,[[0,226],[89,179],[172,218],[258,188],[349,220],[437,174],[600,217]],'#5c785d','#9db48d');
    }
    ctx.beginPath();ctx.moveTo(278,96);ctx.bezierCurveTo(351,145,267,169,261,207);ctx.bezierCurveTo(258,234,201,260,177,285);
    ctx.lineTo(454,285);ctx.bezierCurveTo(398,246,329,236,327,207);ctx.bezierCurveTo(309,163,360,137,294,96);ctx.closePath();ctx.fillStyle='#bcab7c';ctx.fill();ctx.strokeStyle='#e1cfa2';ctx.lineWidth=1.5;ctx.stroke();
    for(let i=0;i<17;i++){const f=(i/17+q*.4)%1,xx=282+34*Math.sin(f*5),yy=100+f*f*174;line(ctx,[[xx,yy],[xx+7+6*f,yy+2]],'#e2cb9980',1.3);}
    if(!subjectOnly)for(let i=0;i<16;i++){const side=i%2?1:-1,xx=300+side*(142+i*5),yy=201+i*7%76;line(ctx,[[xx,yy],[xx+5,yy-18]],'#aabc8d',1.4);}
    // Follow the visible winding road into distance; shrinking figure emphasizes receding distance.
    const walkX=295+20*Math.sin(q*6);
    natureWalker(ctx,walkX,y,scale,q*5*tau,1);
  }

  function yearField(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),grow=smooth((time-.45)/2.1),ripe=smooth((time-1.8)/1.2),harvest=smooth((time-2.8)/.55);
    if(!subjectOnly){
      backdrop(ctx,'#46594b');
      ridge(ctx,[[0,191],[89,151],[174,191],[267,152],[365,188],[455,146],[600,181]],'#56715a','#aebc917d');
      const sx=98+405*q,sy=67-29*Math.sin(q*Math.PI);circle(ctx,sx,sy,24,'#e5bb82');
      polygon(ctx,[[90,236],[204,188],[398,188],[525,236],[493,280],[108,280]],'#9c8057','#c2ac7a');
      for(let i=0;i<6;i++){const x=132+i*59;line(ctx,[[x,267],[245+(x-280)*.37,191]],'#c8b88b7b',1.3);}
    }
    const stalks=[];
    for(let row=0;row<3;row++)for(let col=0;col<7;col++){
      const x=154+col*48+row*6,y=207+row*20,h=12+grow*(40+row*9)+(col%3)*grow*6;
      stalks.push([x,y,h]);
      if(grow<.12){oval(ctx,x,y,3,2,.3,'#e0c08b');continue;}
      const remain=(harvest>.5&&col>4)?h*(1-harvest):h,tipx=x+7*Math.sin(time*1.3+col+row)*grow,tipy=y-remain;
      const color=ripe>.45?'#dab875':'#89b681';
      line(ctx,[[x,y],[x,tipy+remain*.44],[tipx,tipy]],color,1.9);
      for(const side of [-1,1])line(ctx,[[x,y-remain*.3],[x+side*10*grow,y-remain*.56],[x+side*15*grow,y-remain*.68]],ripe>.5?'#b5b481':'#a9c398',1.6);
      if(ripe>.2&&remain>15)for(let i=0;i<5;i++)oval(ctx,tipx+i*2,tipy+i*3,2.1+ripe,3.4+ripe,.6,'#efcd8b');
    }
    // Seed scattering at the beginning, then cut stalks gathered at the end.
    if(!subjectOnly&&q<.42){
      polygon(ctx,[[465,32],[527,14],[547,41],[478,62]],'#9ea887','#d4bd96');
      oval(ctx,451,63,21,10,-.35,'#d2b28a');
      for(let i=0;i<13;i++){const f=(time*.8+i*.09)%1,x=448-(i%5)*13*f,y=69+f*108;oval(ctx,x,y,2.2,1.7,i*.4,'#e8c88e');}
    }
    if(harvest>.12){
      const x=391+35*harvest,y=231-7*harvest;
      for(let i=0;i<10;i++)line(ctx,[[x-20+i*4,y+11],[x-36+i*5,y-37]],'#dbb875',2);
      line(ctx,[[x-24,y-8],[x+24,y-7]],'#8d6f44',5);
    }
  }

  function youngestSeason(ctx,time,subjectOnly=false) {
    const q=smooth(time/3.35),wind=5*Math.sin(time*2);
    if(!subjectOnly){
      backdrop(ctx,'#455d45');ridge(ctx,[[0,230],[115,204],[228,226],[349,200],[489,220],[600,211]],'#607552','#b6c5978a');
      natureWalker(ctx,130,261,.95,time*.18,1);
    }
    // Young grain is shorter than the mature stalk in context; retain only young plant
    // and small child when gathering, the two components highlighted by the cited reading.
    if(!subjectOnly){
      line(ctx,[[453,261],[452,158],[454,66]],'#bbad77',3);
      for(let i=0;i<10;i++)oval(ctx,454+i*3,61+i*3,3.5,6,.75,'#dfbc7e');
      for(let i=0;i<2;i++)line(ctx,[[453,207-i*42],[483,177-i*36],[496,150-i*32]],'#99ad7c',2.5);
    }
    const gx=365,gy=259;
    line(ctx,[[gx,gy],[gx+wind*.3,209],[gx+wind,157]],'#a8bf86',3);
    for(const side of [-1,1]){
      ctx.beginPath();ctx.moveTo(gx,240);ctx.quadraticCurveTo(gx+side*21,206,gx+side*46+wind,194);
      ctx.strokeStyle='#8db57b';ctx.lineWidth=3;ctx.stroke();
    }
    ctx.beginPath();ctx.moveTo(gx+wind,157);ctx.quadraticCurveTo(gx+5+wind,147,gx+14+wind,160);ctx.strokeStyle='#cfca8c';ctx.lineWidth=2;ctx.stroke();
    for(let i=0;i<5;i++)oval(ctx,gx+i*3+wind,151+i*3,2.8,4.5,.5,'#d8ca91');
    // Child has visibly younger proportions: large head, short limbs, shorter body.
    ctx.save();ctx.translate(274,259);
    const skin='#d7b894',cloth='#a8ac80',edge='#e0c7a1',reach=15*q;
    polygon(ctx,[[-11,-50],[3,-50],[-6,-11],[5,-3],[-16,-3]],'#778e79',edge);polygon(ctx,[[2,-50],[14,-50],[21,-9],[29,-2],[10,-2],[6,-9]],'#879782',edge);
    polygon(ctx,[[-14,-98],[14,-98],[23,-68],[23,-46],[-22,-46],[-22,-68]],cloth,edge);
    line(ctx,[[-22,-59],[23,-59]],'#8c7754',4);
    line(ctx,[[14,-87],[29,-72-reach],[44,-78-reach]],'#d1b18b',10);oval(ctx,44,-78-reach,6,7,.1,skin);
    oval(ctx,0,-119,25,28,0,skin);ctx.beginPath();ctx.moveTo(-23,-118);ctx.quadraticCurveTo(-33,-151,-1,-151);ctx.quadraticCurveTo(24,-151,26,-123);ctx.quadraticCurveTo(6,-135,-23,-118);ctx.fillStyle='#584e3a';ctx.fill();circle(ctx,9,-118,2,'#594a38');line(ctx,[[10,-108],[17,-106]],'#9e7759',1.1);ctx.restore();
  }

  function autumnCricket(ctx,time,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#39473b');ridge(ctx,[[0,235],[95,205],[184,225],[286,193],[392,227],[486,201],[600,218]],'#445d45','#9aa98090');
      circle(ctx,469,50,24,'#e2d5ae');
      for(let i=0;i<5;i++){
        const x=59+i*107,y=255,h=151+(i%2)*20;line(ctx,[[x,y],[x+3,176],[x+8,h]],'#ba9e68',2);
        for(let n=0;n<8;n++)oval(ctx,x+7+n*3,h+n*3,2.4,5,.66,'#dabb79');
      }
      for(let i=0;i<10;i++){const x=40+i*61%535,y=267+i*19%18;oval(ctx,x,y,7,3,-.5,'#b6a16b');}
    }
    // Deliberate side-view of a cricket, with six legs, enlarged hind legs and antennae.
    const wing=7*Math.sin(time*17),x=302,y=168;
    ctx.save();ctx.translate(x,y);ctx.rotate(-.08);
    for(const side of [-1,1]){
      ctx.save();ctx.translate(-12,side*4);line(ctx,[[28,17],[53,40],[69,57]],'#c8ad76',3.2);line(ctx,[[36,13],[67,23],[82,41]],'#ae9464',2.6);
      line(ctx,[[-29,7],[-12,46],[-62,60],[-76,57]],'#c4af79',4.4);
      line(ctx,[[-29,7],[-12,46]],'#8a764f',9);line(ctx,[[-12,46],[-62,60]],'#bfa772',3.6);ctx.restore();
    }
    oval(ctx,-25,3,61,23,-.05,'#8f8057');oval(ctx,21,-3,27,25,.12,'#a69a6c');circle(ctx,51,-7,19,'#c2b382');circle(ctx,61,-10,5,'#354135');circle(ctx,62,-12,1.4,bone);
    line(ctx,[[65,-16],[92,-51],[121,-58]],'#d9c49d',1.8);line(ctx,[[67,-10],[101,-34],[128,-31]],'#d9c49d',1.7);
    ctx.save();ctx.rotate(-.14+wing*.006);
    ctx.beginPath();ctx.moveTo(15,-14);ctx.bezierCurveTo(-14,-30,-56,-23,-82,1);ctx.quadraticCurveTo(-33,16,15,-1);ctx.closePath();ctx.fillStyle='#b5a577';ctx.fill();ctx.strokeStyle='#dcca97';ctx.lineWidth=1.4;ctx.stroke();
    for(let i=0;i<6;i++)line(ctx,[[7,-10],[-24-i*7,-15+i*3],[-76+i*9,0]],'#756a4d90',1.1);
    ctx.restore();ctx.restore();
    if(!subjectOnly){
      for(let i=0;i<3;i++){const phase=(time*1.3+i*.25)%1;ctx.beginPath();ctx.arc(351,147,28+phase*47,-Math.PI*.75,-Math.PI*.18);ctx.strokeStyle=`rgba(237,217,164,${(1-phase)*.62})`;ctx.lineWidth=1.3;ctx.stroke();}
    }
  }

  function singleTally(ctx,time,subjectOnly=false) {
    const q=smooth((time-.12)/1.95);
    if(!subjectOnly) {
      backdrop(ctx,'#534938');
      // Flat clay tablet beside one countable pebble. This is a visual number exercise.
      polygon(ctx,[[57,68],[193,51],[245,220],[91,244]],'#8d7c5c','#d0b98a',2);
      for(let i=0;i<12;i++)line(ctx,[[67+i*11,84+i%3*3],[90+i*11,216-i%3*5]],'#cbb18333',1);
      oval(ctx,152,167,40,14,0,'#302e2580');
      polygon(ctx,[[253,71],[523,57],[554,214],[275,234]],'#b09870','#dcc89a',2);
      for(let i=0;i<14;i++){let x=269+i*17;line(ctx,[[x,87],[x+9,214]],'#ddc18b22',1);}
    }
    oval(ctx,151,143,40,31,-.16,'#9ba294');
    oval(ctx,142,137,27,20,-.35,'#bbc1aa');
    line(ctx,[[121,143],[130,129],[155,124]],'#e0e0ca',2.4);
    line(ctx,[[310,148],[310+173*q,148]],'#674a31',9);
    line(ctx,[[310,146],[310+173*q,146]],'#ebd7a6',2.5);
    if(!subjectOnly&&q<.995){
      const x=310+173*q;
      line(ctx,[[x,148],[x+46,72]],'#a88752',11);
      line(ctx,[[x,148],[x+10,129]],'#4b3b27',4);
      polygon(ctx,[[x+34,87],[x+52,70],[x+65,29],[x+89,37],[x+71,86],[x+47,108]],'#d6b28b','#ebcfa5');
      line(ctx,[[x+45,91],[x+39,112],[x+32,106]],'#c39f77',6);
    }
  }

  function partedEight(ctx,time,subjectOnly=false) {
    const q=smooth((time-.2)/2.2),a=20+Math.PI*0.07*q;
    if(!subjectOnly) {
      backdrop(ctx,'#485746');
      polygon(ctx,[[73,45],[523,45],[554,254],[48,254]],'#665d45','#c2a77a',2);
      for(let i=0;i<13;i++)line(ctx,[[66,58+i*15],[540,58+i*15]],'#b3a0783b',1);
      // Diverging tracks describe the movement rather than pretending to depict eight objects.
      for(const side of [-1,1]){
        ctx.beginPath();ctx.moveTo(300+side*22,108);ctx.quadraticCurveTo(300+side*50,153,300+side*155,211);
        ctx.strokeStyle='#e2d7af80';ctx.lineWidth=2;ctx.setLineDash([7,8]);ctx.stroke();ctx.setLineDash([]);
      }
    }
    for(const side of [-1,1]){
      ctx.save();ctx.translate(300+side*(31+119*q),127+35*q);ctx.rotate(side*(-.20-.64*q));
      polygon(ctx,[[-12,-74],[12,-74],[16,-64],[14,61],[9,73],[-11,72],[-16,60],[-16,-63]],'#bc9d65','#ebd4a4',1.4);
      line(ctx,[[-7,-65],[-7,62]],'#f0dcb0',2);
      line(ctx,[[8,-55],[8,51]],'#8c6c45',2);
      for(let n=0;n<7;n++)line(ctx,[[-10,-48+n*16],[11,-46+n*16]],'#8b70463d',1);
      ctx.restore();
    }
  }

  function countingTen(ctx,time,subjectOnly=false) {
    const group=smooth((time-2.06)/1.1);
    if(!subjectOnly) {
      backdrop(ctx,'#544b3a');
      polygon(ctx,[[63,54],[538,54],[558,245],[42,245]],'#66563e','#cbb184',2);
      for(let i=0;i<13;i++)line(ctx,[[66,62+i*14],[542,62+i*14]],'#d3b88b25',1);
      for(let i=0;i<10;i++){
        const x=94+(i%5)*96,y=105+Math.floor(i/5)*94;
        circle(ctx,x,y,26,'#c5b17d21');
      }
    }
    for(let i=0;i<10;i++){
      const place=smooth((time-i*.15)/.55);
      if(place<.001)continue;
      const cx=108+(i%5)*94,cy=105+Math.floor(i/5)*95,dx=cx+(218+i*18-cx)*group,dy=cy+(150-cy)*group;
      ctx.save();ctx.translate(dx+(1-place)*14,dy-(1-place)*68);ctx.rotate(Math.PI*.5*(1-group));
      polygon(ctx,[[-4,-31],[4,-31],[6,-25],[5,30],[-5,31],[-6,-25]],'#c2a16a','#f0d7a3',.8);
      line(ctx,[[-2,-25],[-2,25]],'#e3c895',1);
      ctx.restore();
    }
    if(group>.87){
      const alpha=smooth((group-.87)/.13);
      ctx.globalAlpha=alpha;line(ctx,[[210,136],[386,136],[386,142],[210,142]],'#d9bd8d',4);
      line(ctx,[[210,161],[386,161],[386,167],[210,167]],'#d9bd8d',4);ctx.globalAlpha=1;
    }
  }

  function bentElbow(ctx,time,subjectOnly=false) {
    const q=smooth((time-.15)/2.15),angle=.15+q*1.75,ex=350,ey=173;
    const wx=ex+Math.cos(angle)*108,wy=ey-Math.sin(angle)*108;
    if(!subjectOnly){
      backdrop(ctx,'#445347');
      ridge(ctx,[[0,249],[120,229],[230,252],[391,231],[600,253]],'#566d56','#a9b89560');
    }
    // One figure seen in profile; exposed arm rotates at the elbow, not at the wrist.
    polygon(ctx,[[175,122],[236,104],[278,133],[279,205],[260,235],[178,222]],'#849681','#bfc4a1',2);
    line(ctx,[[184,203],[267,213]],'#e1bc87',7);
    polygon(ctx,[[178,218],[216,230],[210,284],[169,284]],'#887f62','#baa98d');
    polygon(ctx,[[228,232],[260,226],[277,284],[234,284]],'#8a8063','#baaa8d');
    oval(ctx,207,75,33,39,.14,'#d3af8a');
    polygon(ctx,[[171,72],[174,43],[200,32],[232,39],[240,64],[221,57],[197,53],[184,71]],'#554a38');
    polygon(ctx,[[233,71],[250,83],[235,87]],'#d3af8a');
    circle(ctx,228,70,2.8,'#514738');
    line(ctx,[[231,97],[242,96]],'#907051',1.5);
    polygon(ctx,[[245,129],[273,126],[289,146],[273,170],[252,162]],'#acb397','#d5c6aa');
    line(ctx,[[277,145],[ex,ey]],'#b79474',34);
    line(ctx,[[277,139],[ex,ey-4]],'#d8b78f',24);
    line(ctx,[[ex,ey],[wx,wy]],'#b79474',32);
    line(ctx,[[ex,ey-4],[wx,wy-3]],'#d8b78f',22);
    circle(ctx,ex,ey,13,'#d5b18a');
    ctx.save();ctx.translate(wx,wy);ctx.rotate(-angle);
    oval(ctx,18,0,21,12,0,'#dcba91');
    for(let i=0;i<4;i++)line(ctx,[[24,-9+i*5],[37,-9+i*5]],'#efd4ad',3);
    ctx.restore();
    if(!subjectOnly){
      ctx.beginPath();ctx.arc(ex,ey,26,0,tau);ctx.strokeStyle='#f1cf8f';ctx.lineWidth=2.4;ctx.stroke();
      ctx.beginPath();ctx.arc(ex,ey,33,-angle,.1);ctx.strokeStyle='#e7c891a0';ctx.lineWidth=1.6;ctx.stroke();
    }
  }

  // Four distinct concrete readings: river crossing, ancestral altar, shelter, settled kneeling.
  function fordStream(ctx,t,subjectOnly=false) {
    const u=smooth((t-.12)/3.08), x=125+350*u, scale=.94;
    const waterY=219;
    if(!subjectOnly){
      backdrop(ctx,'#4a5953');
      ridge(ctx,[[0,152],[75,128],[133,157],[196,122],[267,154],[349,132],[409,159],[485,119],[600,145]],'#35453d','#87987988');
      polygon(ctx,[[0,190],[133,184],[191,227],[202,300],[0,300]],'#796d4e','#b9a57f',1.5);
      polygon(ctx,[[472,189],[600,169],[600,300],[398,300],[422,228]],'#796d4e','#b9a57f',1.5);
      for(let i=0;i<20;i++){let xx=10+(i*73)%171;oval(ctx,xx,230+(i*37)%57,5+i%7,2.1,-.15,'#bba57b80');oval(ctx,438+((i*61)%156),230+(i*39)%57,4+i%7,2.1,.18,'#bba57b70')}
    }
    const water=ctx.createLinearGradient(0,185,0,300);water.addColorStop(0,'#4d92909f');water.addColorStop(1,'#294e59db');
    ctx.beginPath();ctx.moveTo(131,184);ctx.bezierCurveTo(184,190,208,243,198,300);ctx.lineTo(399,300);ctx.bezierCurveTo(406,253,443,215,476,189);ctx.bezierCurveTo(322,203,285,166,131,184);ctx.closePath();ctx.fillStyle=water;ctx.fill();
    for(let i=0;i<14;i++){const y=198+(i*19+t*9)%95, xx=187+(i*47)%210;ctx.beginPath();ctx.moveTo(xx,y);ctx.quadraticCurveTo(xx+26,y-7,xx+58,y);ctx.strokeStyle='#c4e4da77';ctx.lineWidth=1.9;ctx.stroke();}
    // Two grounded shore marks remain in the subject as a readable foot/water relationship.
    if(u>.24)for(const [xx,yy] of [[141,247],[166,261]]){
      ctx.save();ctx.translate(xx,yy);ctx.rotate(-.38);
      oval(ctx,0,0,6,12,-.2,'#cbb48b9c');for(let j=0;j<4;j++)circle(ctx,-5+j*3,-13-j%2,1.9,'#dfcba2a8');ctx.restore();
    }
    const walk=Math.sin(t*7), phase=Math.sin(t*7+Math.PI);
    const ground=243+(x>182&&x<446?16*Math.sin(Math.PI*(x-182)/264):0);
    ctx.save();ctx.translate(x,ground-5);ctx.scale(scale,scale);
    const hips=[0,-85], stride=24;
    for(const [p,back] of [[walk,true],[phase,false]]){
      const fy= -Math.max(0,p)*20, fx=p*stride, knee=[fx*.46,-43+fy*.35];
      line(ctx,[hips,knee,[fx,fy]],back?'#97846b':'#c9a583',17);
      line(ctx,[[fx-4,fy],[fx+15,fy+1]],back?'#ae9877':'#e0b994',11);
      for(let j=0;j<3;j++)line(ctx,[[fx+10,fy-3+j*3],[fx+18,fy-3+j*3]],'#b89272',1.6);
    }
    polygon(ctx,[[-27,-141],[18,-143],[29,-109],[24,-67],[-23,-67],[-35,-104]],'#a6af95','#e2d9b6',1.8);
    polygon(ctx,[[-22,-77],[23,-80],[23,-65],[-22,-61]],'#657c6f','#b3bea7');
    line(ctx,[[-28,-98],[23,-103]],'#bfad82',6);line(ctx,[[-17,-140],[10,-104]],'#d6d6b7',2);
    const a=Math.sin(t*7)*10;line(ctx,[[-21,-127],[-34-a,-103],[-23-a,-80]],'#c8ab85',12);line(ctx,[[17,-129],[35+a,-115],[45+a,-94]],'#d4b18b',12);
    oval(ctx,-1,-166,25,29,0,'#c7a581');polygon(ctx,[[-27,-168],[-24,-187],[-3,-196],[20,-190],[24,-170],[12,-178],[-9,-179],[-19,-164]],'#514a3a');polygon(ctx,[[21,-166],[30,-155],[21,-154]],'#c7a581');circle(ctx,15,-165,2.1,'#41392f');
    ctx.restore();
    if(x>184&&x<448){
      ctx.save();ctx.globalAlpha=.6;
      const r=12+((t*30)%23);for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(x+(i-1)*13,ground+1,r+i*8,4+i*2,0,0,tau);ctx.strokeStyle='#c4e6df';ctx.lineWidth=1.8;ctx.stroke()}
      ctx.restore();
    }
  }
  function hallShell(ctx,x,y,s,lit) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    // frontal timber cutaway: stepped foundation, posts, roof edge, rafters
    polygon(ctx,[[-176,92],[176,92],[195,116],[-195,116]],'#82745f','#bea988',1.6);
    polygon(ctx,[[-163,77],[163,77],[176,92],[-176,92]],'#ab8c66','#d3b78a',1.3);
    polygon(ctx,[[-151,-55],[151,-55],[151,77],[-151,77]],lit?'#6b5b48':'#827a61','#d0b48b',1.8);
    for(let i=0;i<10;i++)line(ctx,[[-143+i*31,-49],[-143+i*31,73]],'#bca58035',1);
    for(const q of [-148,148]){polygon(ctx,[[q-10,-61],[q+10,-61],[q+11,77],[q-11,77]],'#84684e','#dbb78b',1.8);line(ctx,[[q-5,-53],[q-5,72]],'#daa97690',2);}
    polygon(ctx,[[-198,-56],[0,-140],[198,-56],[181,-42],[0,-118],[-180,-42]],'#92704b','#debb88',2);
    polygon(ctx,[[-168,-58],[0,-129],[168,-58],[147,-60],[0,-115],[-148,-60]],'#b99461');
    for(let i=0;i<12;i++){let lx=-176+i*15;line(ctx,[[lx,-51],[lx*.74,-74-Math.abs(lx)*.08]],'#e1be8a65',1.5);line(ctx,[[-lx,-51],[-lx*.74,-74-Math.abs(lx)*.08]],'#e1be8a65',1.5)}
    line(ctx,[[-160,-43],[160,-43]],'#dcbd8b',4);
    ctx.restore();
  }
  function ancestorTablet(ctx,x,y,a=1){
    ctx.save();ctx.translate(x,y);ctx.scale(a,a);
    polygon(ctx,[[-18,-46],[-14,-54],[14,-54],[18,-46],[18,18],[-18,18]],'#cfac72','#f3d8a0',1.8);
    polygon(ctx,[[-25,17],[25,17],[28,25],[-28,25]],'#ad8a54','#eed09a',1.5);
    line(ctx,[[0,-40],[0,10]],'#9a753d',2);line(ctx,[[-11,-32],[11,-32]],'#ead0a2',2);
    ctx.restore();
  }
  function ancestralHall(ctx,t,subjectOnly=false) {
    const q=smooth((t-.3)/2.2);
    if(!subjectOnly){backdrop(ctx,'#574d39');ridge(ctx,[[0,255],[93,243],[181,252],[271,252],[402,249],[509,245],[600,251]],'#655f49','#cab48c80');}
    hallShell(ctx,300,149,1.03,true);
    // Dedicated central stand distinguishes a shrine from a room.
    polygon(ctx,[[229,201],[371,201],[380,211],[220,211]],'#ba9362','#edc893',1.8);
    for(const x of [237,363])polygon(ctx,[[x-6,211],[x+6,211],[x+9,225],[x-9,225]],'#9b754a','#d9b27c');
    for(const x of [254,346]){
      oval(ctx,x,194,18,7,0,'#b6a378');polygon(ctx,[[x-15,194],[x+15,194],[x+11,201],[x-11,201]],'#82957a','#d2d5a4',1.2);oval(ctx,x,192,12,3.5,0,'#e3ce9d');
    }
    const bx=394-94*q,by=143+32*q;
    if(q<.99&&!subjectOnly){
      const h=1-smooth((t-2.1)/.45);
      ctx.save();ctx.globalAlpha=h;
      polygon(ctx,[[534,95],[480,116],[414,132],[bx+22,by-12],[bx+17,by+11],[417,156],[479,144],[541,122]],'#8a9b86','#d5cdb0',1.5);
      line(ctx,[[bx+32,by-7],[bx+12,by-10]],'#d9bb91',10);line(ctx,[[bx+29,by+8],[bx+10,by+8]],'#cfae86',9);ctx.restore();
    }
    ancestorTablet(ctx,bx,by,.94);
    if(q>.99){const glow=ctx.createRadialGradient(300,158,5,300,158,80);glow.addColorStop(0,'#e9c78a34');glow.addColorStop(1,'#e9c78a00');circle(ctx,300,158,80,glow);}
  }
  function dwellingRoom(ctx,t,subjectOnly=false){
    const q=smooth((t-.12)/2.4),x=444-146*q;
    if(!subjectOnly){backdrop(ctx,'#4b5141');ridge(ctx,[[0,251],[100,238],[238,245],[349,251],[485,241],[600,252]],'#5d6f52','#a8b89267');for(let i=0;i<20;i++)line(ctx,[[8+i*30,272],[14+i*30,263],[15+i*30,272]],'#acbd8a60',1)}
    hallShell(ctx,285,147,.96,false);
    // Window, bedding and basket make the room unmistakably domestic.
    polygon(ctx,[[152,130],[199,130],[199,169],[152,169]],'#38463a','#cbb58a',2);
    line(ctx,[[176,132],[176,168]],'#b9a782',2);line(ctx,[[154,149],[197,149]],'#b9a782',2);
    polygon(ctx,[[160,195],[244,195],[252,220],[152,220]],'#c7b583','#eee0b0',1.2);
    for(let i=0;i<12;i++)line(ctx,[[160+i*7,197],[156+i*8,218]],'#97886688',1);
    oval(ctx,196,192,25,9,-.03,'#ede1b8');
    polygon(ctx,[[326,190],[365,190],[359,222],[334,222]],'#a68c5f','#e3c693',1.5);oval(ctx,346,190,20,7,0,'#c6aa76');
    for(let i=0;i<5;i++)line(ctx,[[330,195+i*5],[362-i,195+i*5]],'#7c6342',1.25);
    ctx.save();ctx.translate(x,215);
    const stride=Math.sin(t*8)*(1-smooth((t-1.9)/.5));
    line(ctx,[[0,-49],[-12+stride*11,-25],[-13+stride*19,1]],'#897655',12);line(ctx,[[5,-49],[12-stride*10,-26],[13-stride*17,1]],'#b8976b',12);line(ctx,[[-15+stride*19,1],[-25+stride*19,1]],'#ded1af',6);line(ctx,[[13-stride*17,1],[3-stride*17,1]],'#ded1af',6);
    polygon(ctx,[[-22,-100],[19,-98],[25,-56],[20,-43],[-24,-43],[-27,-58]],'#869d88','#d5d8b5',1.6);line(ctx,[[-23,-59],[24,-59]],'#c3ad78',5);line(ctx,[[-12,-95],[13,-65]],'#dcdaba',2);
    line(ctx,[[-18,-89],[-30,-70],[-15,-56]],'#d7b992',10);line(ctx,[[18,-90],[28,-75],[16,-62]],'#caa980',9);
    oval(ctx,0,-119,20,24,0,'#cfaf89');polygon(ctx,[[-22,-120],[-17,-139],[7,-143],[19,-135],[21,-120],[6,-127],[-9,-126],[-15,-115]],'#4b4635');circle(ctx,-10,-120,2.1,'#41392f');polygon(ctx,[[-18,-118],[-25,-110],[-17,-108]],'#cfaf89');
    ctx.restore();
  }
  function settledKneel(ctx,t,subjectOnly=false){
    const q=smooth((t-.1)/2.3), hipY=191+32*q, shoulderY=111+32*q, kneeX=358, kneeY=235;
    if(!subjectOnly){
      backdrop(ctx,'#5a5143');polygon(ctx,[[94,250],[503,250],[543,285],[51,285]],'#706c54','#c8b78e',1.2);
      // Low roof seen in interior/cutaway; the viewer sees an actual person kneeling.
      for(let i=0;i<13;i++)line(ctx,[[99+i*33,254],[82+i*36,282]],'#c0ac7a45',1);
    }
    // clear roof silhouette and two timber supports, different composition from room/hall
    polygon(ctx,[[124,90],[296,21],[480,93],[466,104],[296,40],[135,104]],'#ab8359','#e1bc84',2);
    line(ctx,[[148,97],[148,248]],'#ba9567',9);line(ctx,[[451,97],[451,248]],'#ba9567',9);
    polygon(ctx,[[230,239],[403,239],[416,258],[216,258]],'#a49060','#dcc290',1.4);
    for(let i=0;i<13;i++)line(ctx,[[230+i*13,241],[221+i*14,256]],'#6e624b88',1);
    // Feet remain planted, bent shin and thigh move into contact as the person lowers.
    ctx.save();
    line(ctx,[[kneeX,kneeY],[309,241],[262,235]],'#a99677',24);
    line(ctx,[[263,235],[246,237]],'#d2b18b',13);
    oval(ctx,265,230,12,7,.1,'#e2c49b');
    line(ctx,[[291,hipY],[kneeX,kneeY]],'#c2a983',30);
    polygon(ctx,[[271,hipY-12],[307,hipY-10],[361,kneeY-13],[367,kneeY+8],[308,kneeY+6],[275,hipY+14]],'#879880','#ccd2aa',1.5);
    polygon(ctx,[[270,shoulderY],[310,shoulderY],[326,hipY-3],[302,hipY+10],[268,hipY-4],[257,shoulderY+38]],'#a4b29a','#e5d7b5',1.8);
    line(ctx,[[274,shoulderY+5],[304,hipY-8]],'#e9d7b2',3);line(ctx,[[269,hipY-10],[314,hipY-9]],'#c0a677',6);
    line(ctx,[[305,shoulderY+15],[318,shoulderY+48],[348,kneeY-14]],'#c9aa85',14);
    oval(ctx,351,kneeY-13,13,7,.12,'#e1c29a');
    oval(ctx,293,shoulderY-30,25,31,0,'#d2b08a');
    polygon(ctx,[[265,shoulderY-32],[269,shoulderY-55],[291,shoulderY-63],[313,shoulderY-52],[317,shoulderY-34],[308,shoulderY-42],[287,shoulderY-46],[276,shoulderY-29]],'#514232');
    oval(ctx,266,shoulderY-36,15,13,0,'#514232');polygon(ctx,[[315,shoulderY-30],[323,shoulderY-20],[315,shoulderY-17]],'#d2b08a');circle(ctx,307,shoulderY-29,2.1,'#42372d');line(ctx,[[309,shoulderY-10],[316,shoulderY-10]],'#8a6c57',1.4);
    ctx.restore();
  }

  // Four supported symbolic/action constructions; all drawn from real objects.
  function symbolTable(ctx) {
    backdrop(ctx, '#524d3b');
    polygon(ctx,[[65,75],[535,75],[573,254],[27,254]],'#8d7250','#bd9e69',2);
    for(let i=0;i<12;i++)line(ctx,[[65-i*3,82+i*14],[535+i*3,82+i*14]],'#d6b88838',1.2);
    line(ctx,[[27,254],[573,254]],'#e0b980',2);
  }
  function symbolHand(ctx,x,y,angle=0) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    polygon(ctx,[[-16,-9],[18,-15],[92,-15],[92,17],[25,16],[-8,12]],'#879882','#9fad95',1.4);
    oval(ctx,0,0,23,14,0,'#d4ad83');
    for(let i=0;i<4;i++)oval(ctx,-12+i*7,8,4,9,.15,'#edc9a0');
    oval(ctx,-19,-6,8,5,-.55,'#efcca1');ctx.restore();
  }
  function initialCloth(ctx,t,subjectOnly=false) {
    const q=smooth((t-.6)/2.1), pull=smooth((t-2.65)/.65);
    if(!subjectOnly)symbolTable(ctx);
    // The right-hand panel moves only after the cut reaches its bottom.
    const seam=[[302,105],[298,130],[330,170],[330,238]];
    const seamPt=(s)=>{let l=s*3,i=Math.min(2,Math.floor(l)),v=l-i;return [seam[i][0]+(seam[i+1][0]-seam[i][0])*v,seam[i][1]+(seam[i+1][1]-seam[i][1])*v]};
    const cloth=(points,dx,color)=>{
      ctx.save();ctx.translate(dx,0);ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.clip();
      for(let x=125;x<435;x+=7)line(ctx,[[x,75],[x-12,248]],'#f2d7a13d',1);
      for(let y=85;y<245;y+=8)line(ctx,[[120,y],[445,y]],'#654c343b',1);
      ctx.restore();
    };
    cloth([[135,105],[302,105],[298,130],[330,170],[330,238],[124,238]],0,'#c6a87a');
    cloth([[302,105],[430,105],[445,238],[330,238],[330,170],[298,130]],pull*27,'#c6a87a');
    line(ctx,[[151,118],[151,223],[313,223]],'#f0d4a2',2);
    const cut=seamPt(q);
    if(!subjectOnly) {
      for(let i=0;i<24;i++){let a=seamPt(i/24),b=seamPt((i+.5)/24);line(ctx,[a,b],'#e5dbc280',1.5)}
      ctx.save();ctx.translate(cut[0]+3,cut[1]);ctx.rotate(-.45);
      polygon(ctx,[[0,-2],[26,-25],[62,-22],[54,-5],[24,4]],'#d7d6c1','#f2e8c5',1.3);
      polygon(ctx,[[53,-23],[106,-24],[110,-8],[54,-6]],'#604c37','#bd9e69',1.6);
      for(let i=0;i<3;i++)line(ctx,[[65+i*12,-22],[65+i*12,-8]],'#b49a6c',1.4);
      symbolHand(ctx,88,-15,0);ctx.restore();
    } else {
      // Keep the cloth silhouette and knife as the morph subject.
      ctx.save();ctx.translate(373,174);ctx.rotate(.45);
      polygon(ctx,[[0,-3],[34,-26],[70,-22],[65,-5],[30,6]],'#d7d6c1','#f2e8c5',1.3);
      polygon(ctx,[[65,-22],[116,-20],[118,-6],[65,-5]],'#806b48','#c6ab7a',1.5);ctx.restore();
    }
  }
  function overflow(ctx,t,subjectOnly=false) {
    const q=smooth((t-.45)/2.1), spill=smooth((t-2.1)/.58), y=189-36*q;
    if(!subjectOnly){
      backdrop(ctx,'#334a45');oval(ctx,300,260,165,19,0,'#0e211f76');
      oval(ctx,300,263,110+57*spill,8+10*spill,0,'#6eb3c5'+Math.round(spill*110).toString(16).padStart(2,'0'));
    }
    // Wide bowl, rising waterline and continuous real spill over the lip.
    ctx.beginPath();ctx.moveTo(155,148);ctx.quadraticCurveTo(178,229,242,243);ctx.quadraticCurveTo(300,254,358,243);ctx.quadraticCurveTo(420,222,445,148);ctx.closePath();
    const glaze=ctx.createLinearGradient(155,145,445,242);glaze.addColorStop(0,'#b79762');glaze.addColorStop(.4,'#d6bb84');glaze.addColorStop(1,'#725f3f');ctx.fillStyle=glaze;ctx.fill();ctx.strokeStyle='#e5c99a';ctx.lineWidth=2;ctx.stroke();
    oval(ctx,300,149,145,28,0,'#5b523a');oval(ctx,300,149,133,23,0,'#314c49');
    ctx.save();ctx.beginPath();ctx.ellipse(300,149,132,23,0,0,tau);ctx.clip();oval(ctx,300,y,138,23,0,'#83b7ba');for(let i=0;i<4;i++)line(ctx,[[190+i*49,y-3],[225+i*49,y-5],[242+i*49,y-1]],'#d3efdf',1.5);ctx.restore();
    line(ctx,[[156,148],[180,161],[227,168],[300,171],[373,168],[420,161],[444,148]],'#e9d1a5',2.4);
    for(let j=0;j<3;j++)line(ctx,[[190+9*j,200+10*j],[265,220+11*j],[335,220+11*j],[410-9*j,200+10*j]],'#ebd2a647',1.4);
    oval(ctx,300,245,69,8,0,'#b08e60');
    if(spill>0){
      for(let side of [-1,1])for(let n=0;n<4;n++){
       let p=(t*1.45+n*.23)%1, x=300+side*(142+13*p);
       line(ctx,[[300+side*132,156],[x,164+68*p],[x+side*8,190+65*p]],'#80bbc4',4.8*spill);
       if(!subjectOnly)oval(ctx,x+side*9,220+40*p,3,6,side*.3,'#b5d9d7');
      }
    }
    if(!subjectOnly&&t<2.9){
      // Pitcher lip stays visible while pouring; water visibly enters bowl.
      const a=smooth((t-.2)/.45)*(1-smooth((t-2.5)/.4));
      ctx.save();ctx.translate(320,50);ctx.rotate(-.48*a);
      ctx.beginPath();ctx.moveTo(-62,-13);ctx.quadraticCurveTo(-75,27,-41,39);ctx.quadraticCurveTo(4,54,33,27);ctx.lineTo(18,-14);ctx.closePath();ctx.fillStyle='#bf9b62';ctx.fill();ctx.strokeStyle='#ead3a5';ctx.lineWidth=2;ctx.stroke();
      oval(ctx,-21,-12,42,10,0,'#5f573b');oval(ctx,-23,-12,33,6,0,'#91c9cc');
      line(ctx,[[-60,-10],[-87,-13],[-95,5],[-85,27],[-60,25]],'#ab8655',7);
      symbolHand(ctx,-82,-3,Math.PI);
      ctx.restore();
      if(a>.1){ctx.beginPath();ctx.moveTo(270,47);ctx.quadraticCurveTo(238,80,264,139);ctx.strokeStyle='#9bced2';ctx.lineWidth=9*a;ctx.stroke();}
    }
  }
  function closeVessel(ctx,t,subjectOnly=false) {
    const p=smooth((t-.45)/2.25), lift=52*(1-p), top=138-lift;
    if(!subjectOnly){symbolTable(ctx);oval(ctx,300,252,128,14,0,'#33291e68')}
    const body=ctx.createLinearGradient(170,150,430,235);body.addColorStop(0,'#9e8053');body.addColorStop(.4,'#cfb385');body.addColorStop(1,'#806641');
    ctx.beginPath();ctx.moveTo(180,144);ctx.quadraticCurveTo(187,218,231,238);ctx.lineTo(369,238);ctx.quadraticCurveTo(416,223,420,144);ctx.closePath();ctx.fillStyle=body;ctx.fill();ctx.strokeStyle='#dbc291';ctx.lineWidth=2;ctx.stroke();
    oval(ctx,300,144,120,24,0,'#5c4932');oval(ctx,300,145,105,17,0,'#383a2c');
    if(!subjectOnly&&p<.83)for(let i=0;i<5;i++)oval(ctx,250+i*24,144+(i%2)*4,9,4,-.25,'#ebc97a');
    // Raised cover with bevel and knob, moving vertically to matching rim.
    ctx.beginPath();ctx.moveTo(177,top);ctx.bezierCurveTo(184,top-27,234,top-55,289,top-59);ctx.quadraticCurveTo(371,top-55,423,top);ctx.closePath();ctx.fillStyle='#c7aa76';ctx.fill();ctx.strokeStyle='#f0d5a0';ctx.lineWidth=2;ctx.stroke();
    oval(ctx,300,top,123,19,0,'#b49864');line(ctx,[[180,top],[231,top+9],[300,top+13],[369,top+9],[420,top]],'#f5dbad',2.5);
    oval(ctx,300,top-59,18,9,0,'#e8d1a2');oval(ctx,300,top-65,13,9,0,'#9c7a4c');oval(ctx,300,top-68,16,5,0,'#c8a878');
    for(let i=0;i<6;i++)line(ctx,[[210+i*31,177],[214+i*29,219]],'#ead6a43d',1.5);
    if(!subjectOnly&&p<.98)symbolHand(ctx,312,Math.max(13,top-66),0);
  }
  function filledLadle(ctx,t,subjectOnly=false) {
    const p=smooth((t-.6)/2), q=smooth((t-.1)/.8);
    if(!subjectOnly){backdrop(ctx,'#4e4a35');oval(ctx,300,258,182,18,0,'#15231d80');
      ctx.beginPath();ctx.moveTo(98,187);ctx.lineTo(126,257);ctx.quadraticCurveTo(218,281,311,252);ctx.lineTo(337,187);ctx.closePath();ctx.fillStyle='#9e7a45';ctx.fill();ctx.strokeStyle='#d3b27c';ctx.lineWidth=2;ctx.stroke();
      oval(ctx,218,185,120,29,0,'#e2bc72');for(let i=0;i<45;i++){let x=218+((i*29)%182)-91,y=184+((i*13)%30)-15;oval(ctx,x,y,4,2.1,(i%5)*.4,'#987143')}
    }
    const x=196+96*p,y=187-83*p;
    ctx.save();ctx.translate(x,y);ctx.rotate(-.14-p*.22);
    // Long carved wooden handle connects into the bottom of the cupped scoop.
    polygon(ctx,[[27,-9],[245,-12],[250,-2],[245,8],[29,12]],'#b38b55','#e3bd85',2);
    line(ctx,[[60,-4],[196,-6],[241,-5]],'#e7c394',1.7);
    ctx.beginPath();ctx.moveTo(-58,-4);ctx.quadraticCurveTo(-49,44,1,40);ctx.quadraticCurveTo(42,37,58,-4);ctx.closePath();ctx.fillStyle='#9a7148';ctx.fill();ctx.strokeStyle='#ebc88d';ctx.lineWidth=2;ctx.stroke();
    oval(ctx,0,-4,58,18,0,'#d3b17b');oval(ctx,0,-4,49,13,0,'#5f4d31');
    if(q>0)for(let i=0;i<26;i++){let a=(i*137.5)*Math.PI/180,rr=Math.sqrt(i/26);oval(ctx,Math.cos(a)*44*rr,Math.sin(a)*10*rr-6*q,4.8,2.3,a,'#e8cb86')}
    line(ctx,[[-56,0],[-40,9],[0,15],[40,9],[56,0]],'#f0d298',2.4);
    if(!subjectOnly)symbolHand(ctx,209,-3,-.08);
    ctx.restore();
  }

  function lightningStroke(ctx,t,subjectOnly=false) {
    const q=smooth((t+.10)/1.65), fork=smooth((t-1.2)/1.5);
    if(!subjectOnly){
      backdrop(ctx,'#33444b');ridge(ctx,[[0,252],[80,211],[145,230],[231,192],[316,231],[386,207],[494,237],[600,215]],'#263837','#51635b',300);
      for(let i=0;i<10;i++)oval(ctx,35+i*59,32+(i%3)*17,55,24+.8*i,0,'#526368');
      for(let i=0;i<14;i++)oval(ctx,20+i*47,59-(i%3)*13,54,24,0,'#78878365');
      for(let i=0;i<60;i++){let x=(i*97+12)%600,y=102+((i*47+t*76)%174);line(ctx,[[x,y],[x-8,y+17]],'#a5cad061',1.4)}
    }
    const bolt=[[284,27],[257,67],[286,94],[325,111],[296,155],[266,173],[311,205],[332,235],[378,255]];
    const part=(pts,n)=>{let last=(pts.length-1)*n,i=Math.min(pts.length-2,Math.floor(last)),a=last-i;return pts.slice(0,i+1).concat([[pts[i][0]+(pts[i+1][0]-pts[i][0])*a,pts[i][1]+(pts[i+1][1]-pts[i][1])*a]])};
    const paint=(pts,n,w)=>{
      if(n<=0)return;
      if(!subjectOnly){ctx.save();ctx.shadowColor='#afdddd';ctx.shadowBlur=16;line(ctx,part(pts,n),'#8ac8e7',w+6);ctx.restore()}
      line(ctx,part(pts,n),'#d5eef0',w+2);line(ctx,part(pts,n),'#fff4cf',w);
    };
    paint(bolt,q,4.5);
    paint([[286,94],[250,110],[211,101],[185,124]],fork,2.7);
    paint([[296,155],[341,166],[363,148],[396,157]],fork,2.6);
    paint([[311,205],[280,219],[269,245]],fork,2.1);
  }
  function crackingShell(ctx,t,subjectOnly=false) {
    const main=smooth((t-.55)/1.2), branch=smooth((t-1.4)/1.25);
    if(!subjectOnly){symbolTable(ctx);oval(ctx,300,256,132,11,0,'#4e352175')}
    // Underside of a carved shell: central longitudinal boundaries and paired plates.
    ctx.save();ctx.translate(300,153);ctx.rotate(-.11);
    ctx.beginPath();ctx.moveTo(-18,-117);ctx.bezierCurveTo(-86,-117,-118,-67,-103,12);ctx.bezierCurveTo(-95,76,-46,112,-17,105);ctx.quadraticCurveTo(0,91,17,105);ctx.bezierCurveTo(70,108,109,58,109,-9);ctx.bezierCurveTo(105,-73,68,-114,18,-117);ctx.quadraticCurveTo(0,-102,-18,-117);ctx.closePath();
    const g=ctx.createRadialGradient(-30,-28,9,0,0,122);g.addColorStop(0,'#f1dec0');g.addColorStop(.62,'#bfa477');g.addColorStop(1,'#8d744f');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#e2c695';ctx.lineWidth=2.3;ctx.stroke();
    line(ctx,[[-14,-114],[-8,-72],[-10,-25],[-5,28],[0,104]],'#8f755f83',2.1);
    for(let i=0;i<4;i++){
      let y=-73+i*39,w=91-9*Math.abs(1.5-i);
      line(ctx,[[-w,y-9],[-34,y+7],[-10,y+3],[34,y+7],[w,y-9]],'#8b735868',1.9);
      line(ctx,[[-w+6,y-3],[-36,y+11],[-10,y+7],[34,y+11],[w-6,y-3]],'#ede0b663',1.3);
    }
    for(let i=0;i<26;i++)oval(ctx,-79+(i*31)%156,-90+(i*53)%172,1.4,1,0,'#604a353b');
    // Ink-dark crack emerges across plates and forms a continuous junction.
    if(main>0) {
      const pts=[[15,-88],[13,-50],[20,-22],[17,15],[24,56],[20,82]];
      const run=4.999*main,j=Math.floor(run),v=run-j;
      let arr=pts.slice(0,j+1).concat([[pts[j][0]+(pts[j+1][0]-pts[j][0])*v,pts[j][1]+(pts[j+1][1]-pts[j][1])*v]]);
      line(ctx,arr,'#61412e',5.2);line(ctx,arr,'#241d16',2.7);
      const end=[17+64*branch,15-29*branch];line(ctx,[[17,15],[31+13*branch,8-8*branch],end],'#60412e',4.4);line(ctx,[[17,15],[31+13*branch,8-8*branch],end],'#211c15',2.6);
    }
    if(!subjectOnly&&t<2.85){
      let x=64+20*smooth((t-2)/.7),y=-53+7*smooth((t-2)/.7),a=1-smooth((t-2)/.7);
      ctx.save();ctx.translate(x,y);ctx.rotate(-.52);line(ctx,[[0,0],[85,-20]],'#775b3c',12);
      oval(ctx,0,0,8,5,0,'#cf7958');oval(ctx,-4,0,6*a,4*a,0,'#f7b15f');symbolHand(ctx,79,-20,-.2);ctx.restore();
    }
    ctx.restore();
  }
  function bodyPattern(ctx,t,subjectOnly=false) {
    const q=smooth((t-.5)/2.1);
    if(!subjectOnly){backdrop(ctx,'#51483a');oval(ctx,300,268,88,10,0,'#1b241b87');ridge(ctx,[[0,262],[95,237],[195,255],[397,253],[506,243],[600,262]],'#374337','#5a6a51')}
    // A frontal adult body with cloth wrapped at waist; upper torso carries a painted motif.
    const skin='#d7b08a';
    line(ctx,[[251,114],[220,147],[193,173]],'#b98e68',25);
    line(ctx,[[347,114],[382,147],[407,173]],'#b98e68',25);
    line(ctx,[[250,109],[219,142],[193,171]],skin,17);
    line(ctx,[[349,109],[382,142],[407,171]],skin,17);
    oval(ctx,186,177,12,8,-.5,skin);oval(ctx,414,177,12,8,.5,skin);
    polygon(ctx,[[253,114],[274,91],[326,91],[349,114],[337,192],[319,208],[281,208],[263,192]],skin,'#efc79c',1.5);
    polygon(ctx,[[266,187],[334,187],[348,252],[254,252]],'#788b75','#b2bc96',1.8);
    line(ctx,[[260,199],[339,200]],'#dcc28c',6);
    line(ctx,[[279,209],[276,251]],'#a6b193',1.5);line(ctx,[[320,209],[331,248]],'#a6b193',1.5);
    line(ctx,[[280,251],[277,270]],skin,19);line(ctx,[[320,251],[323,270]],skin,19);
    oval(ctx,273,274,15,5,.1,'#a38c67');oval(ctx,329,274,15,5,-.1,'#a38c67');
    polygon(ctx,[[282,90],[285,79],[315,79],[318,92]],skin);
    oval(ctx,300,65,34,36,0,skin);
    polygon(ctx,[[268,63],[267,44],[280,29],[304,26],[324,35],[333,55],[318,43],[295,43],[281,49]],'#4a4435');
    circle(ctx,288,65,2.3,'#40392e');circle(ctx,312,65,2.3,'#40392e');line(ctx,[[300,66],[298,76],[303,77]],'#a67f5e',1.2);line(ctx,[[291,82],[308,82]],'#8d654e',1.5);
    // Painted crossed body design. Brush contact follows the actual growing path.
    const pts=[[277,121],[290,131],[303,145],[323,163]],pts2=[[323,121],[310,133],[296,145],[277,163]];
    const trace=(points,f)=>{let n=Math.min(2.9999,f*3),j=Math.floor(n),a=n-j;return points.slice(0,j+1).concat([[points[j][0]+(points[j+1][0]-points[j][0])*a,points[j][1]+(points[j+1][1]-points[j][1])*a]])}
    const a=Math.min(1,q*2),b=Math.max(0,q*2-1);
    if(a>0)line(ctx,trace(pts,a),'#6e5144',4.3);if(b>0)line(ctx,trace(pts2,b),'#6e5144',4.3);
    if(q>.85)for(let x of [288,312])circle(ctx,x,147,2.6,'#856353');
    if(!subjectOnly&&q<.98){
      const tip=(a<1?trace(pts,a):trace(pts2,b)).at(-1);ctx.save();ctx.translate(...tip);ctx.rotate(.35);
      polygon(ctx,[[0,0],[13,-5],[22,-4],[22,4],[13,5]],'#80634b');
      line(ctx,[[22,0],[96,0]],'#aa8956',6);symbolHand(ctx,79,0,0);ctx.restore();
    }
  }
  function straightGaze(ctx,t,subjectOnly=false) {
    const p=smooth((t-.4)/1.9), targetX=445, targetY=121;
    if(!subjectOnly){backdrop(ctx,'#465348');ridge(ctx,[[0,248],[135,222],[260,235],[400,212],[600,247]],'#283a30','#546a51')}
    // Profile and large anatomical eye in a portrait with a fixed target straight ahead.
    const skin='#d8af86';ctx.save();ctx.translate(180,139);
    polygon(ctx,[[-61,87],[-22,42],[24,41],[58,88],[89,121],[-94,121]],'#81917b','#a9ba9b',1.4);
    polygon(ctx,[[-41,41],[-25,20],[20,20],[25,45],[9,67],[-24,67]],skin);
    ctx.beginPath();ctx.moveTo(-66,-78);ctx.bezierCurveTo(-20,-117,44,-93,53,-46);ctx.lineTo(69,-21);ctx.lineTo(57,-8);ctx.lineTo(57,21);ctx.quadraticCurveTo(38,57,-9,52);ctx.quadraticCurveTo(-63,36,-70,-17);ctx.closePath();ctx.fillStyle=skin;ctx.fill();ctx.strokeStyle='#efc7a0';ctx.lineWidth=1.8;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-69,8);ctx.bezierCurveTo(-96,-52,-57,-111,-12,-108);ctx.quadraticCurveTo(34,-115,51,-73);ctx.lineTo(20,-80);ctx.lineTo(-12,-70);ctx.lineTo(-36,-28);ctx.closePath();ctx.fillStyle='#544637';ctx.fill();
    oval(ctx,-44,-10,13,17,.1,'#d0a37b');line(ctx,[[-47,-16],[-40,-7],[-48,1]],'#a77d5b',1.6);
    ctx.beginPath();ctx.moveTo(18,-18);ctx.quadraticCurveTo(32,-32,50,-18);ctx.quadraticCurveTo(33,-5,18,-18);ctx.fillStyle='#f3e2c2';ctx.fill();ctx.strokeStyle='#7a624d';ctx.lineWidth=1.4;ctx.stroke();
    circle(ctx,32+9*p,-18+(1-p)*4,6,'#504b3d');circle(ctx,33+9*p,-20+(1-p)*4,2.1,'#eadcc1');line(ctx,[[16,-32],[34,-36],[48,-31]],'#604632',3.1);
    line(ctx,[[49,20],[59,19]],'#956b53',1.8);ctx.restore();
    const tx=targetX,ty=targetY;
    polygon(ctx,[[tx-11,ty-62],[tx+11,ty-62],[tx+15,ty+104],[tx-15,ty+104]],'#9c8358','#d8b980',1.7);
    oval(ctx,tx,ty,27,28,0,'#a6a880');oval(ctx,tx,ty,17,18,0,'#cdb281');oval(ctx,tx,ty,6,7,0,'#876848');
    if(!subjectOnly){
      // The curved, unfocused line recedes as pupils settle on the aligned marker.
      ctx.save();ctx.globalAlpha=1-p;ctx.setLineDash([6,7]);ctx.beginPath();ctx.moveTo(223,121);ctx.quadraticCurveTo(332,82,tx-10,ty-1);ctx.strokeStyle='#deb981';ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([]);ctx.restore();
    }
    if(p>0){ctx.save();ctx.globalAlpha=p;line(ctx,[[224,121],[tx-6,ty]],'#f0d493',2.4);ctx.restore()}
  }

  function windCenter(ctx,t,subjectOnly=false){
    const q=smooth((t-.12)/1.9), base=241;
    if(!subjectOnly){
      backdrop(ctx,'#4c5a4b');ridge(ctx,[[0,172],[77,139],[158,164],[242,139],[325,164],[413,126],[480,152],[600,137]],'#4e654e','#aaba9180');
      ridge(ctx,[[0,229],[116,211],[237,227],[361,210],[490,226],[600,215]],'#6e7b56','#c0bc8a75');
      for(let i=0;i<38;i++){const x=8+i*16,y=244+(i*37)%48;line(ctx,[[x,y],[x+8+q*5,y-12],[x+4+q*2,y-2]],'#a3b68588',1.7)}
    }
    oval(ctx,300,base,126,34,0,'#8e855c60');ctx.beginPath();ctx.ellipse(300,base,93,25,0,0,tau);ctx.strokeStyle='#dac9a384';ctx.lineWidth=2.5;ctx.stroke();
    // Ground reference stones indicate the center of a four-direction reference.
    for(const [x,y] of [[207,241],[393,241],[300,216],[300,269]]){
      oval(ctx,x,y+3,13,5,0,'#635e4b');oval(ctx,x,y,12,7,-.12,'#c2b799');oval(ctx,x-2,y-2,7,3,-.12,'#e2d7bb');
      line(ctx,[[300,base],[x,y]],'#d8caa57b',1.4);
    }
    line(ctx,[[300,251],[300,36]],'#82613c',11);line(ctx,[[298,249],[298,36]],'#ceaf77',4);circle(ctx,300,36,5.6,'#bb9869');
    for(const [i,y] of [53,83,174,201].entries()){
      const length=83+17*q+i%2*3;
      ctx.beginPath();ctx.moveTo(299,y);ctx.bezierCurveTo(317,y-13*q,340,y+11*Math.sin(t*6+i),300+length,y+13*Math.sin(t*4+i)+8*q);ctx.lineTo(300+length,y+25+9*Math.sin(t*4+i));ctx.bezierCurveTo(347,y+28+8*Math.sin(t*5+i),319,y+7,299,y+11);ctx.closePath();
      ctx.fillStyle=i%2?'#c2a271':'#d3b889';ctx.fill();ctx.strokeStyle='#f2d6a6';ctx.lineWidth=1.3;ctx.stroke();
      line(ctx,[[301,y+3],[315,y+4]],'#8e6c42',2.4);
    }
    ctx.beginPath();ctx.ellipse(300,125,14,14,0,0,tau);ctx.strokeStyle='#e1cb93';ctx.lineWidth=4;ctx.stroke();
  }
  function settlementHouse(ctx,x,y,s,west=false){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    polygon(ctx,[[-44,-9],[32,-9],[32,33],[-44,33]],'#a28461','#d1b589',1.4);
    polygon(ctx,[[32,-9],[51,-23],[51,17],[32,33]],'#79674e','#b8a37e',1.2);
    polygon(ctx,[[-55,-9],[-4,-41],[44,-9],[32,0],[-4,-27],[-43,0]],'#bfa370','#e4cb98',1.3);
    polygon(ctx,[[-4,-41],[16,-54],[58,-26],[44,-9]],'#93744d','#d8b282',1);
    for(let i=0;i<5;i++)line(ctx,[[-45+i*13,-13],[-18+i*6,-34]],'#efd5a17a',1);
    polygon(ctx,[[-13,7],[9,7],[9,33],[-13,33]],'#4c5040','#d1b38b',1.1);
    polygon(ctx,[[13,5],[25,5],[25,16],[13,16]],'#545e4b','#cdb18b');
    ctx.restore();
  }
  function walledSettlement(ctx,t,subjectOnly=false){
    const q=smooth((t-.15)/2.7);
    if(!subjectOnly){backdrop(ctx,'#52604c');ridge(ctx,[[0,220],[90,211],[186,225],[303,208],[428,224],[600,211]],'#6c7d54','#abb98d80');}
    // The earthen walls of a square settlement, in raised overview.
    polygon(ctx,[[114,92],[417,72],[493,211],[184,235]],'#827650','#c8b687',1.5);
    polygon(ctx,[[130,101],[407,88],[466,200],[192,219]],'#b69d70','#decca1',1.6);
    for(let i=0;i<11;i++)line(ctx,[[146+i*25,104],[205+i*23,214]],'#8d7f5a40',1);
    settlementHouse(ctx,194,126,.72);settlementHouse(ctx,300,118,.82);settlementHouse(ctx,396,135,.62);settlementHouse(ctx,228,181,.54);settlementHouse(ctx,364,181,.52);
    // Four connected sections and an actual gate opening.
    polygon(ctx,[[108,76],[418,57],[428,82],[118,102]],'#b69c6f','#d6bc90',1.8);
    polygon(ctx,[[118,102],[428,82],[428,99],[118,119]],'#806b4b','#c2a97d',1.2);
    for(let i=0;i<13;i++){let x=127+i*23,y=103-i*1.45;line(ctx,[[x,y],[x,y+14]],'#b59b72',1);}
    polygon(ctx,[[418,57],[438,58],[510,207],[491,218],[480,193],[428,82]],'#ac9267','#e2c799',1.8);
    polygon(ctx,[[108,76],[118,102],[184,235],[162,237],[93,97]],'#a18a61','#d6bc90',1.8);
    polygon(ctx,[[118,102],[184,235],[184,219],[118,118]],'#78644a','#aa9270',1.1);
    polygon(ctx,[[162,237],[279,226],[279,248],[175,256]],'#967852','#d6ba8e',1.8);
    polygon(ctx,[[342,221],[491,207],[510,225],[342,243]],'#967852','#d6ba8e',1.8);
    for(const [x,y] of [[279,224],[342,221]]){polygon(ctx,[[x-9,y-13],[x+9,y-13],[x+9,y+28],[x-9,y+28]],'#a7865a','#e3c68d',1.3);polygon(ctx,[[x-10,y-14],[x+10,y-14],[x+14,y-9],[x-14,y-9]],'#c19e6b','#e7cfa4')}
    // Three inhabitants walk toward the gate and through the streets.
    for(const [i,c] of [[0,'#a6b494'],[1,'#d3b88c'],[2,'#829a85']]){
      const x=302+i*12+8*Math.sin(i*1.9),y=276-(45+i*16)*q+i*3;
      const walk=Math.sin(t*8+i)*4;line(ctx,[[x,y-13],[x-4+walk,y]],'#dbc095',4);line(ctx,[[x,y-13],[x+4-walk,y]],'#c2a477',4);
      polygon(ctx,[[x-6,y-28],[x+6,y-28],[x+9,y-11],[x-9,y-11]],c,'#e5d8b7',1);circle(ctx,x,y-34,5.5,'#d2af83');
      line(ctx,[[x-6,y-26],[x-11,y-17]],'#d2b08a',3.2);line(ctx,[[x+6,y-26],[x+11,y-17]],'#d2b08a',3.2);
    }
  }
  function layeredFlame(ctx,x,y,t,s){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    for(let i=0;i<4;i++){ctx.save();ctx.rotate((i-1.5)*.20);line(ctx,[[-34,6+i*2],[35,6+i*2]],'#6f5641',11);line(ctx,[[-32,3+i*2],[32,3+i*2]],'#bc9160',3);ctx.restore();}
    for(let i=0;i<3;i++){
      const h=[83,67,48][i]*(.89+.12*Math.sin(t*5+i*1.7)),w=[35,25,14][i],shift=Math.sin(t*4+i)*[14,10,5][i];
      ctx.beginPath();ctx.moveTo(-w,0);ctx.bezierCurveTo(-w-4,-h*.4,-w*.85+shift,-h*.55,shift,-h);ctx.bezierCurveTo(w*.4+shift,-h*.57,w+9,-h*.22,w,0);ctx.quadraticCurveTo(0,18,-w,0);ctx.closePath();ctx.fillStyle=['#e69c61','#f4bc76','#ffe0a0'][i];ctx.fill();
    }
    for(let i=0;i<7;i++){let h=(i*14+t*28)%95;circle(ctx,Math.sin(i*3.2+h*.06)*13,-30-h,1.6+i%2,'#ffd79a99')}
    ctx.restore();
  }
  function doubleFlame(ctx,t,subjectOnly=false){
    if(!subjectOnly){backdrop(ctx,'#514137');
      // A receding stone courtyard provides real footing for both separate hearths.
      polygon(ctx,[[145,108],[454,108],[567,294],[33,294]],'#796f59','#bca887',1.4);
      for(let i=0;i<6;i++){const yy=115+i*34;line(ctx,[[142-i*19,yy],[457+i*19,yy]],'#b9a68670',1.2);}
      for(let i=0;i<8;i++)line(ctx,[[150+i*41,109],[38+i*75,294]],'#b6a17b50',1.2);
    }
    // Two hearths one behind the other. Both flames continue to burn independently.
    for(const [x,y,s,offset] of [[299,126,.85,1.7],[300,255,1.07,0]]){
      const aura=ctx.createRadialGradient(x,y-25,8,x,y-25,83*s);aura.addColorStop(0,'#e5a06942');aura.addColorStop(1,'#e5a06900');
      if(!subjectOnly)circle(ctx,x,y-25,83*s,aura);
      oval(ctx,x,y+13,69*s,15*s,0,'#8c8060');
      for(let i=0;i<9;i++){const a=(i+1)*Math.PI/10;oval(ctx,x+Math.cos(a)*63*s,y+Math.sin(a)*13*s,12*s,7*s,-a,'#c2b292');}
      layeredFlame(ctx,x,y,t+offset,s);
    }
  }
  function newResidence(ctx,t,subjectOnly=false){
    const q=smooth((t-.1)/2.8);
    if(!subjectOnly){
      backdrop(ctx,'#455449');ridge(ctx,[[0,183],[71,138],[130,160],[204,107],[290,151],[350,130],[432,159],[506,115],[600,159]],'#4e654e','#99ac8c77');
      ridge(ctx,[[0,244],[105,230],[205,241],[314,218],[478,243],[600,226]],'#70835c','#c7c58e6c');
      polygon(ctx,[[0,274],[216,263],[354,211],[394,218],[240,286],[0,292]],'#a58d61','#cab78a',1.4);
      for(let i=0;i<23;i++){let x=(i*59)%600,y=242+(i*37)%53;line(ctx,[[x,y],[x+6,y-8],[x+3,y]],'#c0c99d7a',1.2)}
    }
    // Exterior view of a complete house with thatched roof, not a cutaway.
    ctx.save();ctx.translate(380,167);ctx.scale(1.98,1.98);settlementHouse(ctx,0,0,1);ctx.restore();
    polygon(ctx,[[349,234],[395,234],[410,244],[337,244]],'#b7a17b','#e3c99a',1.3);
    polygon(ctx,[[354,163],[395,163],[395,232],[354,232]],'#4a5142','#dfc798',2);
    line(ctx,[[355,161],[394,161]],'#80613d',4);
    const x=115+242*q,y=258-24*q;
    ctx.save();ctx.translate(x,y);ctx.scale(.46+.02*q,.46+.02*q);
    // A traveler carrying bedroll and bundle towards a residence.
    const stride=Math.sin(t*8)*(1-smooth((t-2.6)/.3));line(ctx,[[0,-62],[-10+stride*12,-32],[-13+stride*19,0]],'#8a785e',15);line(ctx,[[8,-62],[16-stride*10,-31],[13-stride*17,0]],'#b39b79',15);
    line(ctx,[[-15+stride*19,-1],[-1+stride*19,-1]],'#e0d1af',7);line(ctx,[[13-stride*17,-1],[25-stride*17,-1]],'#e0d1af',7);
    polygon(ctx,[[-24,-117],[25,-112],[31,-59],[-27,-55],[-31,-84]],'#899c85','#d8d6b4',1.8);
    line(ctx,[[-22,-102],[-29,-78],[-4,-73]],'#d7b992',11);line(ctx,[[22,-101],[34,-85],[30,-68]],'#caa980',11);
    oval(ctx,0,-143,24,27,0,'#cfaf89');polygon(ctx,[[-24,-144],[-21,-163],[2,-169],[24,-158],[24,-144],[7,-150],[-8,-150],[-16,-140]],'#494332');circle(ctx,12,-141,2.2,'#40382b');polygon(ctx,[[20,-137],[28,-130],[19,-129]],'#cfaf89');
    // Linen bundle across the shoulder, secured with a visible strap.
    oval(ctx,-37,-112,26,34,-.24,'#c3ae7d');oval(ctx,-37,-118,17,25,-.24,'#dcc99a');
    line(ctx,[[-38,-137],[-16,-120],[19,-103]],'#aa8858',7);line(ctx,[[-47,-143],[-29,-88]],'#96774b',3);
    line(ctx,[[-51,-111],[-25,-105]],'#ac8b58',4);
    ctx.restore();
  }


  function countingHundred(ctx,t,subjectOnly=false) {
    const q=smooth((t-.2)/2.65);
    if(!subjectOnly){symbolTable(ctx);oval(ctx,302,225,204,14,0,'#433a2c4a')}
    // Ten shallow grooves each accept exactly ten pebbles in a counting-board demonstration.
    const x0=116,y0=57,dx=37,dy=19;
    polygon(ctx,[[91,38],[494,38],[509,253],[76,253]],'#8c7451','#d8bd89',2);
    for(let c=0;c<10;c++){
      const x=x0+c*dx;
      polygon(ctx,[[x-13,49],[x+13,49],[x+15,238],[x-15,238]],c%2?'#5f5040':'#6b5944','#aa9271',1);
      if(c===4)line(ctx,[[x+18,46],[x+18,241]],'#eed2a2',2.3);
      for(let r=0;r<10;r++){
       const index=c*10+r,p=smooth((q*100-index)/4), y=y0+r*dy;
       if(p>0){
         oval(ctx,x,y+8-8*p,10,7,.2,'#4b4438');
         oval(ctx,x,y-2*p,10,7,.2,((r+c)%3===0?'#bfc4af':(r+c)%3===1?'#d7d5bb':'#a5ad9e'));
         oval(ctx,x-3,y-3-2*p,3.3,2.1,-.2,'#e4e3ce99');
       }else if(!subjectOnly)oval(ctx,x,y,9,6,0,'#ada08038');
      }
    }
    if(!subjectOnly&&q<.98) {const i=Math.min(99,Math.floor(q*100)),x=x0+Math.floor(i/10)*dx,y=y0+(i%10)*dy;symbolHand(ctx,x+9,y-5,0)}
  }
  function fewGrains(ctx,t,subjectOnly=false) {
    const p=smooth((t-.55)/2.1);
    if(!subjectOnly){symbolTable(ctx);oval(ctx,298,256,177,12,0,'#3b30226c')}
    // Wide tray of grain. Palm takes the bulk to the far side; four kernels remain.
    const tray=ctx.createLinearGradient(104,83,490,240);tray.addColorStop(0,'#c4ab79');tray.addColorStop(1,'#846742');
    if(!subjectOnly){
      oval(ctx,300,175,179,72,0,'#aa8752');oval(ctx,300,166,179,72,0,'#d8b983');oval(ctx,300,166,164,60,0,tray);
      oval(ctx,300,166,152,54,0,'#92764d');
    }
    for(let i=0;i<38;i++){
      let a=i*2.39996,rr=Math.sqrt(i/38),x=300+Math.cos(a)*121*rr,y=166+Math.sin(a)*40*rr;
      if(i<4){let points=[[272,141],[316,144],[292,175],[305,199]];[x,y]=points[i];}
      else if(subjectOnly)continue;
      else {let q=smooth((p-.06-(i%8)*.045)/.65);x+=233*q;y-=84*q;if(q>.95)continue;}
      oval(ctx,x,y,7.2,3.5,a,'#e9cf83');line(ctx,[[x-3,y],[x+3,y+1]],'#b58e47',.9);
    }
    if(!subjectOnly&&p>.01&&p<.96){
       const x=171+245*p,y=165-42*p;
       symbolHand(ctx,x,y,0);
    }
  }
  function meatCut(ctx,x,y,angle,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    // Cross-section of a food portion, rind and marbling clarify meat rather than a token.
    const outline=()=>{ctx.beginPath();ctx.moveTo(-64,-16);ctx.bezierCurveTo(-54,-48,-8,-55,35,-36);ctx.quadraticCurveTo(69,-19,66,13);ctx.quadraticCurveTo(43,41,-8,39);ctx.bezierCurveTo(-43,38,-73,21,-64,-16);ctx.closePath();};
    outline();ctx.fillStyle='#956354';ctx.fill();ctx.strokeStyle='#e8bda0';ctx.lineWidth=3;ctx.stroke();
    ctx.save();outline();ctx.clip();
    ctx.beginPath();ctx.moveTo(-61,-22);ctx.quadraticCurveTo(-14,-60,43,-30);ctx.quadraticCurveTo(9,-29,-4,-11);ctx.quadraticCurveTo(-35,-16,-61,-22);ctx.fillStyle='#dfba95';ctx.fill();
    ctx.beginPath();ctx.moveTo(-48,3);ctx.bezierCurveTo(-17,-13,4,11,34,-1);ctx.quadraticCurveTo(42,4,59,3);ctx.strokeStyle='#edc7aa';ctx.lineWidth=4;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-38,22);ctx.quadraticCurveTo(-18,7,17,22);ctx.lineTo(41,15);ctx.strokeStyle='#d9a68b';ctx.lineWidth=2.5;ctx.stroke();
    ctx.restore();ctx.restore();
  }
  function manyMeat(ctx,t,subjectOnly=false) {
    const p=smooth((t-.45)/2);
    if(!subjectOnly){
      symbolTable(ctx);
      oval(ctx,300,188,190,77,0,'#9b7c57');oval(ctx,300,180,190,77,0,'#c5a373');oval(ctx,300,180,177,64,0,'#a98b5c');
      line(ctx,[[133,179],[201,229],[300,240],[399,229],[467,179]],'#dfbd8a',2);
    }
    meatCut(ctx,259,191,-.21,1.03);
    const x=391-46*p,y=72+88*p;
    if(!subjectOnly&&p<.98){symbolHand(ctx,x+54,y+4,-.12)}
    meatCut(ctx,x,y,-.12,.91);
  }
  function sheepCount(ctx,x,y,scale,t,style=0) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    const wool=['#dacdaf','#cbc0a2','#e1d6ba'][style%3],dark='#77694f';
    for(let j=0;j<4;j++){let a=-23+j*16,d=2.5*Math.sin(t*5+j*1.7);line(ctx,[[a,15],[a+d,35]],dark,5.6);line(ctx,[[a+d,35],[a+d+5,35]],'#534b3c',4)}
    oval(ctx,-2,-1,39,24,0,wool);
    for(let i=0;i<13;i++){let a=i*2.4,rr=Math.sqrt(i/13);oval(ctx,Math.cos(a)*29*rr-4,Math.sin(a)*16*rr-3,8.7,7.5,0,i%4===0?'#eee0be':wool)}
    oval(ctx,35,-10,14,17,.1,'#a8946e');oval(ctx,44,-3,9,8,0,'#bfa986');oval(ctx,35,-27,12,4,-.6,'#b09c78');oval(ctx,23,-23,10,4,.6,'#b09c78');circle(ctx,41,-11,2,'#514839');
    ctx.beginPath();ctx.arc(26,-25,9,.1,Math.PI*1.8);ctx.strokeStyle='#b6a17c';ctx.lineWidth=2.7;ctx.stroke();
    line(ctx,[[-39,-4],[-46,-12]],wool,7);ctx.restore();
  }
  function sixSheep(ctx,t,subjectOnly=false) {
    if(!subjectOnly){
      backdrop(ctx,'#43573a');ridge(ctx,[[0,171],[100,125],[175,153],[290,100],[424,156],[535,117],[600,145]],'#455e40','#7e9270');
      ridge(ctx,[[0,239],[126,202],[236,222],[338,207],[465,238],[600,206]],'#576b46','#8d9b72',300);
      for(let i=0;i<115;i++){let x=(i*73+28)%600,y=111+(i*57)%171;line(ctx,[[x,y],[x-3,y-6],[x+4,y-4]],'#aab18562',1)}
    }
    const pos=[[152,123],[304,123],[456,123],[152,221],[304,221],[456,221]];
    for(let i=0;i<6;i++){
      const p=smooth((t-.19*i-.12)/1.35),x=pos[i][0]-(1-p)*64,y=pos[i][1]+7*Math.sin(p*Math.PI);
      if(!subjectOnly)oval(ctx,x,y+38,32,5,0,'#1e2e2065');
      sheepCount(ctx,x,y,.93,t*(1-p)+i,i);
    }
  }


  function fieldFrontier(ctx,t,subjectOnly=false){
    const q=smooth((t-.1)/2.8);
    if(!subjectOnly){backdrop(ctx,'#58634a');ridge(ctx,[[0,230],[100,215],[204,227],[329,209],[451,226],[600,211]],'#6b7d52','#aab88799');}
    // Two cultivated plots with distinct rows, marked bank and stone boundary.
    polygon(ctx,[[105,52],[421,52],[451,119],[83,119]],'#89794d','#d9c38d',1.5);
    polygon(ctx,[[83,119],[451,119],[482,143],[63,143]],'#b29a66','#e3c993',2);
    polygon(ctx,[[63,143],[482,143],[535,251],[17,251]],'#7a744a','#d4bc8a',2);
    for(let i=0;i<9;i++){
      const x=112+i*36;
      line(ctx,[[x,57],[x+(i-4)*5,115]],'#ccaa6c',2.6);
      line(ctx,[[64+i*48,148],[20+i*59,247]],'#d0b27a',2.8);
      for(let j=0;j<4;j++){
        const xx=x+(i-4)*j*1.5,yy=64+j*14;
        line(ctx,[[xx,yy+6],[xx-6,yy-2],[xx,yy+2],[xx+5,yy-4]],'#adbf80',2.2);
        const x2=65+i*48+(i-4)*j*3, y2=158+j*25;
        line(ctx,[[x2,y2+7],[x2-7,y2-3],[x2,y2+2],[x2+7,y2-5]],'#b4c489',2.8);
      }
    }
    // Boundary posts seated on the earthen embankment; marker stones emerge along it.
    for(let i=0;i<9;i++){
      const u=i<5?1:smooth((t-(i-5)*.55)/.5);if(u<.01)continue;
      const x=97+i*43,y=130;oval(ctx,x,y+4,11,4.5,0,'#655c46');
      oval(ctx,x,y+2-2*u,9,7*u,-.2,'#d4c29e');oval(ctx,x-3,y-1,5,2*u,-.2,'#f4dfb3');
    }
    // A path and continuous ridge physically separate the two different parcels.
    for(let i=0;i<19;i++){const x=73+i*21,y=136;line(ctx,[[x,y],[x+10,y-3]],'#8b7551a0',1.3);}
    if(q>.1){ctx.save();ctx.globalAlpha=.85;line(ctx,[[70,122],[447,122]],'#e7c98f',3);ctx.restore();}
    if(!subjectOnly&&t<2.32){
      const i=Math.min(8,5+Math.floor(t/.55)),f=(t%.55)/.55,xx=97+i*43,yy=130-27*(1-smooth(f));
      ctx.save();ctx.globalAlpha=1-smooth((t-2.1)/.22);
      // Small crouching person on the path, arm connected to the shoulder.
      const px=xx+20,py=121;
      line(ctx,[[px,py-19],[px+14,py-3],[px+6,py+6]],'#ab926d',8);
      line(ctx,[[px-4,py-14],[px-13,py+3],[px+2,py+5]],'#bda27c',8);
      polygon(ctx,[[px-14,py-41],[px+7,py-37],[px+11,py-10],[px-10,py-11]],'#8a9c82','#d3d8b7',1.1);
      oval(ctx,px-11,py-49,10,12,-.12,'#d6b48c');
      polygon(ctx,[[px-19,py-53],[px-16,py-60],[px-5,py-61],[px,py-54],[px-6,py-51],[px-16,py-54]],'#594c38');
      line(ctx,[[px-11,py-33],[px-22,yy-8],[xx+5,yy]],'#d6b48c',7);
      oval(ctx,xx,yy,7.5,5.5,-.2,'#d4c29e');ctx.restore();
    }
  }
  function lamplitSilk(ctx,t,subjectOnly=false){
    const q=smooth((t-.15)/1.6);
    if(!subjectOnly){
      backdrop(ctx,'#403a31');polygon(ctx,[[75,190],[525,190],[566,282],[34,282]],'#685846','#bba784',1.8);
      for(let i=0;i<11;i++)line(ctx,[[76+i*44,194],[37+i*52,278]],'#c1a27c35',1);
    }
    // Small oil lamp off to one side, not touching threads.
    oval(ctx,141,229,47,11,0,'#54483b');
    polygon(ctx,[[101,209],[181,209],[166,229],[115,229]],'#a58f6d','#ddc59b',1.5);
    oval(ctx,141,209,40,12,0,'#c7b58a');oval(ctx,141,209,30,7,0,'#776944');
    line(ctx,[[137,205],[144,188]],'#504032',4);
    ctx.beginPath();ctx.moveTo(135,194);ctx.quadraticCurveTo(126,178,143+Math.sin(t*6)*4,156);ctx.quadraticCurveTo(160,180,151,194);ctx.closePath();ctx.fillStyle='#f2ad67';ctx.fill();
    ctx.beginPath();ctx.moveTo(140,192);ctx.quadraticCurveTo(131,178,144,168);ctx.quadraticCurveTo(153,184,147,193);ctx.closePath();ctx.fillStyle='#ffe4ad';ctx.fill();
    if(!subjectOnly){const a=ctx.createRadialGradient(145,180,8,145,180,190+40*q);a.addColorStop(0,'#eac18e5c');a.addColorStop(1,'#eac18e00');circle(ctx,145,180,230,a);}
    // Two delicate loops are held against a dark woven backdrop, then separated.
    const xl=302-31*q,xr=366+31*q, top=62, bottom=214;
    for(const x of [xl,xr]){
      const hue='#ead3a1';
      ctx.beginPath();ctx.moveTo(x,top);ctx.bezierCurveTo(x-34,top+34,x+32,top+37,x,bottom-73);ctx.bezierCurveTo(x-30,bottom-40,x+28,bottom-32,x,bottom);ctx.bezierCurveTo(x-14,bottom-5,x+12,bottom-29,x,bottom-45);ctx.bezierCurveTo(x-13,bottom-70,x+13,top+42,x,top);
      ctx.strokeStyle=hue;ctx.lineWidth=2.0+q*.8;ctx.stroke();
      line(ctx,[[x,top],[x,top-15]],'#c8b587',1.6);line(ctx,[[x,bottom],[x,bottom+13]],'#c8b587',1.6);
      for(let i=0;i<3;i++)circle(ctx,x+(i-1)*3,bottom+13+i,1.3,'#e5cf95');
    }
    if(!subjectOnly){
      // Both cloth sleeves enter from the frame edge; fingertips pinch the threads.
      polygon(ctx,[[196,0],[230,0],[xl+10,top-6],[xl-7,top+7],[236,30]],'#819384','#c8d0b5',1.6);
      polygon(ctx,[[508,0],[544,0],[xr+7,top+7],[xr-9,top-6],[487,27]],'#819384','#c8d0b5',1.6);
      line(ctx,[[xl+5,top-10],[xl-1,top+2]],'#e0bf96',8);line(ctx,[[xr-7,top-10],[xr+1,top+2]],'#e0bf96',8);
    }
  }
  function jadeImmersion(ctx,t,subjectOnly=false){
    const q=smooth((t-.1)/2.45),x=300,y=82+126*q;
    if(!subjectOnly){
      backdrop(ctx,'#46554a');
      ridge(ctx,[[0,130],[63,116],[148,129],[222,146],[309,143],[411,128],[507,115],[600,129]],'#485f47','#9bac88a0');
      polygon(ctx,[[0,141],[166,121],[225,146],[190,213],[142,285],[0,300]],'#9b8b65','#c5b286');
      polygon(ctx,[[600,139],[448,122],[386,146],[423,219],[456,285],[600,300]],'#9b8b65','#c5b286');
      for(let i=0;i<20;i++){oval(ctx,9+(i*31)%182,149+(i*9)%20,5+i%5,2.2,-.2,'#c6b28a77');oval(ctx,420+(i*41)%160,145+(i*11)%24,4+i%4,2.4,-.2,'#c6b28a77');}
    }
    const water=ctx.createLinearGradient(0,147,0,289);water.addColorStop(0,'#6fa59e');water.addColorStop(1,'#2f5865');
    ctx.beginPath();ctx.moveTo(225,146);ctx.quadraticCurveTo(190,207,142,285);ctx.lineTo(456,285);ctx.quadraticCurveTo(423,219,386,146);ctx.closePath();ctx.fillStyle=water;ctx.fill();ctx.strokeStyle='#b0d5cb';ctx.lineWidth=1.4;ctx.stroke();
    // Pale jade disk, seen first above then visibly beneath the surface.
    ctx.save();ctx.translate(x,y);ctx.rotate(-.16+q*.22);
    ctx.beginPath();ctx.ellipse(0,0,30,23,0,0,tau);ctx.ellipse(0,0,10,8,0,0,tau,true);ctx.fillStyle='#8eafa0';ctx.fill('evenodd');ctx.strokeStyle='#e3ecd1';ctx.lineWidth=2.5;ctx.stroke();
    ctx.beginPath();ctx.ellipse(-1,-1,23,17,0,.15,tau-.1);ctx.strokeStyle='#d4e4c8';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
    if(!subjectOnly&&q<.44){
      const a=1-smooth((q-.30)/.14);ctx.save();ctx.globalAlpha=a;
      polygon(ctx,[[468,0],[508,7],[428,47],[339,y-22],[315,y-14],[308,y-30],[334,y-40],[411,26]],'#93a28b','#d9dbc1',1.8);
      line(ctx,[[335,y-20],[310,y-19]],'#dab991',10);line(ctx,[[336,y-29],[310,y-30]],'#cba780',8);ctx.restore();
    }
    if(y>139){
      ctx.save();ctx.beginPath();ctx.moveTo(225,146);ctx.quadraticCurveTo(190,207,142,285);ctx.lineTo(456,285);ctx.quadraticCurveTo(423,219,386,146);ctx.closePath();ctx.clip();ctx.fillStyle='#4c998f57';ctx.fillRect(100,146,400,144);ctx.restore();
      for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(x,146,20+i*15+q*12,3+i*2.8,0,0,tau);ctx.strokeStyle='#d0ebe49b';ctx.lineWidth=1.6;ctx.stroke();}
      for(let i=0;i<4;i++){const yy=y-25-(i*12+t*16)%48;if(yy>149){ctx.beginPath();ctx.arc(x+Math.sin(i*4)*18,yy,2.7+i*.4,0,tau);ctx.strokeStyle='#c8e5d9ab';ctx.lineWidth=1.5;ctx.stroke();}}
    }
    for(let i=0;i<11;i++){const yy=157+(i*19+t*5)%119,xx=183+(i*43)%205;ctx.beginPath();ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+17,yy-5,xx+38,yy);ctx.strokeStyle='#c4e4da5d';ctx.lineWidth=1.7;ctx.stroke();}
  }
  function indigoHue(ctx,t,subjectOnly=false){
    const q=smooth((t-.18)/2.65),y=145-89*q;
    if(!subjectOnly){backdrop(ctx,'#4c554d');polygon(ctx,[[63,205],[543,205],[574,280],[26,280]],'#8b7959','#c9b486',1.8);for(let i=0;i<10;i++)line(ctx,[[67+i*53,209],[37+i*61,277]],'#bba47d45',1.2);}
    // Indigo plant beside a dye vat: oblong leaves are the source of blue dye.
    for(let i=0;i<5;i++){
      const x=141+i*8,angle=(i-2)*.42;ctx.save();ctx.translate(x,224);ctx.rotate(angle);
      line(ctx,[[0,0],[0,-92]],'#9ba96f',3.6);
      for(let j=0;j<5;j++){const yy=-19-j*14;oval(ctx,-12,yy,16,6,-.55,'#71986d');oval(ctx,11,yy-6,16,5.5,.55,'#8caa76');line(ctx,[[0,yy],[11,yy-5]],'#c0cc91',.9);}
      ctx.restore();
    }
    // A hand-lifted blue cloth emerges from an open dye vat, drips return to the vat.
    oval(ctx,343,260,111,14,0,'#5d5748');
    polygon(ctx,[[229,160],[457,160],[433,257],[252,257]],'#88735b','#d4b68b',2);
    for(let i=0;i<11;i++)line(ctx,[[235+i*21,168],[255+i*17,253]],'#d7bc8b70',1.5);
    oval(ctx,343,162,116,31,0,'#b6a17e');oval(ctx,343,161,100,23,0,'#33546c');
    ctx.beginPath();ctx.moveTo(295,y+7);ctx.quadraticCurveTo(324,y+5,337,y+2);ctx.quadraticCurveTo(356,y-5,373,y);ctx.bezierCurveTo(366,y+40,388,y+66,387,Math.min(y+103,159));ctx.quadraticCurveTo(365,Math.min(y+116,168),346,Math.min(y+103,163));ctx.quadraticCurveTo(319,Math.min(y+113,167),285,Math.min(y+104,159));ctx.bezierCurveTo(301,y+59,287,y+36,295,y+7);ctx.closePath();
    const col=ctx.createLinearGradient(280,y,375,y+65);col.addColorStop(0,'#597e9b');col.addColorStop(.45,'#32647e');col.addColorStop(1,'#294f72');ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='#8cadaf';ctx.lineWidth=2;ctx.stroke();
    for(let i=0;i<5;i++){let x=302+i*15;ctx.beginPath();ctx.moveTo(x,y+8);ctx.bezierCurveTo(x-6,y+42,x+9,y+58,x-3,Math.min(y+96,155));ctx.strokeStyle='#b4c7d255';ctx.lineWidth=1.3;ctx.stroke();}
    if(!subjectOnly){polygon(ctx,[[451,0],[491,4],[429,30],[382,y+6],[369,y-3],[380,y-13],[423,13]],'#a3a894','#d9dac2',1.4);line(ctx,[[382,y+2],[369,y+5]],'#e0ba91',10);line(ctx,[[382,y-5],[369,y-6]],'#d8b087',7);}
    if(q>.25){for(let i=0;i<5;i++){let yy=y+100+(i*14+t*27)%Math.max(4,158-y-100);if(yy<160){oval(ctx,292+i*21,yy,2.2,4.2,0,'#88b8c2');}}}
  }


  // Daytime is depicted with a sunlit gnomon; the early glyph's precise construction is debated.
  function variantDaylight(ctx,t,subjectOnly=false){
    let q=smooth(t/3.35),sx=108+384*q,sy=177-117*Math.sin(Math.PI*(.12+.76*q));
    const shadow=-(sx-300)*.57, long=1.1+Math.abs(sx-300)/120;
    if(!subjectOnly){
      const sky=ctx.createLinearGradient(0,0,0,300);
      sky.addColorStop(0,'#3e625f');sky.addColorStop(.65,'#adc0a3');sky.addColorStop(1,'#536747');
      ctx.fillStyle=sky;ctx.fillRect(0,0,600,300);
      ridge(ctx,[[0,197],[76,155],[144,187],[208,144],[282,181],[348,151],[418,180],[492,150],[600,192]],'#536a5d','#c2c7a4',220);
      ridge(ctx,[[0,225],[100,204],[211,226],[328,206],[448,221],[600,198]],'#727b58','#bdc49d',300);
      for(let i=0;i<25;i++){
        let x=(i*41)%600,y=248+(i*17)%45;
        line(ctx,[[x,y],[x+5,y-7]],'#b6b18774',1);
      }
      const sunlight=ctx.createRadialGradient(sx,sy,9,sx,sy,82);sunlight.addColorStop(0,'#f5e2ae80');sunlight.addColorStop(1,'#f5e2ae00');circle(ctx,sx,sy,85,sunlight);
    }
    circle(ctx,sx,sy,23,'#f6dd9c');circle(ctx,sx-3,sy-3,19,'#fff0bc');
    // A marked stone plinth and a plain upright timber cast a changing shadow.
    polygon(ctx,[[205,239],[320,198],[410,235],[307,278]],'#a9a28b','#e1d4b3',2);
    polygon(ctx,[[205,239],[307,278],[410,235],[407,246],[307,288],[206,250]],'#696a5b','#bdba9c',1.5);
    for(let i=0;i<7;i++){
      let x=239+i*23,y=248-Math.abs(i-3)*4;
      line(ctx,[[x,y],[x+5,y+8]],'#d5cfb3',1.7);
    }
    polygon(ctx,[[293,237],[304,241],[304+shadow,243+21*long],[294+shadow,239+21*long]],'#253b36aa');
    polygon(ctx,[[293,237],[306,241],[306,104],[293,100]],'#ac7750','#ecdab5',1.7);
    polygon(ctx,[[306,241],[311,237],[311,101],[306,104]],'#674e39','#a18358',1.2);
    polygon(ctx,[[293,100],[300,97],[311,101],[306,104]],'#f8d5a4','#e8c89a',1.0);
    for(let i=0;i<5;i++)line(ctx,[[299,118+i*23],[300,133+i*23]],'#6a5439',1);
  }
  // A stone on a line is progressively lowered into a visibly deep cutaway pool.
  function variantDepth(ctx,t,subjectOnly=false){
    const q=smooth(t/3.35),weightY=150+100*q;
    if(!subjectOnly){
      backdrop(ctx,'#435c52');
      ridge(ctx,[[0,106],[88,67],[137,95],[205,64],[270,95],[390,57],[470,90],[600,64]],'#516658','#9ba987',155);
      ctx.fillStyle='#687350';ctx.fillRect(0,138,600,162);
    }
    // Retain the actual water cross-section and banks in the morph silhouette.
    polygon(ctx,[[63,145],[130,145],[171,180],[215,194],[245,222],[298,279],[385,283],[433,247],[474,186],[530,145],[560,145],[560,300],[63,300]],'#826c4d','#ae9470',1.5);
    ctx.beginPath();ctx.moveTo(135,145);ctx.lineTo(526,145);ctx.bezierCurveTo(485,165,462,237,421,263);ctx.bezierCurveTo(384,300,317,285,291,268);ctx.bezierCurveTo(251,244,240,215,214,204);ctx.quadraticCurveTo(167,190,135,145);ctx.closePath();
    const water=ctx.createLinearGradient(0,140,0,283);
    water.addColorStop(0,'#84b8b5');water.addColorStop(.28,'#478b90');water.addColorStop(1,'#1d4854');ctx.fillStyle=water;ctx.fill();
    line(ctx,[[136,145],[526,145]],'#e1e2bc',2.0);
    for(let i=0;i<7;i++){
      let x=170+i*47+Math.sin(t*2+i)*8,y=152+(i%3)*8;
      line(ctx,[[x,y],[x+19,y+1],[x+30,y]],'#d3e4ce88',1.5);
    }
    for(let i=0;i<7;i++){
      const x=256+i*22,y=207+Math.sin(i*1.7)*14;
      line(ctx,[[x,y],[x+20,y+4]],'#80bcc45a',1.2);
    }
    // Kneeling figure rests on the left bank, arm reaching out and holding the line.
    oval(ctx,92,143,52,7,0,'#273b3099');
    polygon(ctx,[[46,108],[76,100],[107,115],[139,136],[106,142],[68,142],[42,133]],'#807e67','#dfd4b4',1.3);
    oval(ctx,123,142,22,7,-.1,'#514e3c');oval(ctx,50,140,22,7,.08,'#514e3c');
    polygon(ctx,[[72,69],[96,76],[113,112],[76,129],[42,103]],'#a3aa8d','#e4dac2',1.8);
    oval(ctx,85,56,20,25,.12,'#d8b48d');
    ctx.beginPath();ctx.ellipse(79,45,20,18,.08,Math.PI,2*Math.PI);ctx.fillStyle='#283c36';ctx.fill();oval(ctx,66,47,8,11,-.2,'#283c36');
    line(ctx,[[100,83],[137,92],[155,113]],'#87977e',20);line(ctx,[[101,81],[137,89],[157,107]],'#c6c6a6',2);
    line(ctx,[[155,113],[193,108],[220,115]],'#d8b48d',9);oval(ctx,221,115,8,5,0,'#d8b48d');
    // Long reed held firmly in the hand; cord stays attached to its outer tip.
    line(ctx,[[180,124],[368,113]],'#72634b',5.6);line(ctx,[[180,122],[368,111]],'#ddc68f',1.6);
    line(ctx,[[368,113],[368,weightY]],'#eadbb2',2.3);
    polygon(ctx,[[358,weightY],[370,weightY-3],[380,weightY+8],[374,weightY+19],[361,weightY+20],[353,weightY+8]],'#998b72','#e5dbbc',1.2);
    if(weightY>170){oval(ctx,368,147,15+3*Math.sin(t*4),3.5,0,'#a7d1c5');line(ctx,[[368,113],[368,weightY]],'#e3d9b9',1.6);}
  }
  // The existing 莫 lesson's grass-and-sun composition, now drawn and morphed in Canvas.
  function moSunset(ctx,t,subjectOnly=false){
    const q=smooth(t/3.35),sy=91+96*q;
    if(!subjectOnly){
      const g=ctx.createLinearGradient(0,0,0,300);g.addColorStop(0,'#344842');g.addColorStop(.52,'#826d56');g.addColorStop(.82,'#c89163');g.addColorStop(1,'#35463d');
      ctx.fillStyle=g;ctx.fillRect(0,0,600,300);
      ridge(ctx,[[0,181],[75,153],[145,175],[221,169],[292,180],[390,151],[468,179],[538,145],[600,172]],'#697161','#b6ad8d',231);
      ridge(ctx,[[0,245],[104,219],[185,243],[276,224],[380,242],[500,217],[600,242]],'#384f42','#839179',300);
      const a=ctx.createRadialGradient(300,sy,6,300,sy,116);a.addColorStop(0,'#f4c99185');a.addColorStop(1,'#f4c99100');circle(ctx,300,sy,116,a);
    }
    circle(ctx,300,sy,39,'#edac6d');circle(ctx,298,sy-1,34,'#f4c38a');
    // Four clumps, high distant grass and low foreground grass, enclose the disc.
    function tuft(x,y,scale,flip){
      ctx.save();ctx.translate(x,y);ctx.scale(flip*scale,scale);
      for(let i=0;i<7;i++){
        let a=(i-3)*14, h=63+((i*23)%35), sway=Math.sin(t*1.6+i)*4;
        ctx.beginPath();ctx.moveTo(0,5);ctx.quadraticCurveTo(a*.50+sway,-h*.65,a+sway,-h);
        ctx.quadraticCurveTo(a*.37+sway+8,-h*.35,2,5);ctx.closePath();
        ctx.fillStyle=i%2?'#84976f':'#b7b68e';ctx.fill();
        line(ctx,[[0,4],[a*.4,-h*.5],[a+sway,-h]],'#354b3e',.9);
        if(i%3===0){oval(ctx,a+sway,-h,3.6,7,-a/70,'#cfca96');}
      }
      ctx.restore();
    }
    tuft(191,176,.89,-1);tuft(411,173,.87,1);
    tuft(234,291,1.15,1);tuft(369,290,1.18,-1);
    if(!subjectOnly){
      tuft(80,282,.75,-1);tuft(529,295,.93,1);
      for(let i=0;i<24;i++){let x=(i*83+15)%600,y=287+(i*19)%12;line(ctx,[[x,y],[x+Math.sin(i)*4,y-8-(i%5)*2]],'#718466',1.3);}
    }
  }


  // The 齊侯敦 inscription names the bronze grain vessel. Show its lid opening.
  function dunGrainVessel(ctx,t,subjectOnly=false){
    let q=smooth(t/3.35),lidY=146-83*q,lidX=300+54*q;
    if(!subjectOnly){
      backdrop(ctx,'#4b5b48');
      polygon(ctx,[[88,216],[512,216],[580,270],[20,270]],'#7d7058','#c9b293',1.6);
      ctx.fillStyle='#5c5844';ctx.fillRect(20,270,560,30);
      for(let i=0;i<10;i++){line(ctx,[[90+i*48,220],[62+i*53,268]],'#b9a58155',1);}
    }
    oval(ctx,300,257,122,13,0,'#29362f99');
    // Three attached low bronze feet, a rounded bowl, open mouth, and two handles.
    for(const [x,y] of [[249,223],[350,223],[300,239]]){
      polygon(ctx,[[x-13,y],[x+14,y],[x+11,y+29],[x-16,y+29]],'#707e62','#b4ba91',1.5);oval(ctx,x-2,y+28,15,4,0,'#425a4a');
    }
    ctx.beginPath();ctx.moveTo(191,150);ctx.bezierCurveTo(184,211,228,237,300,241);ctx.bezierCurveTo(372,237,416,210,410,150);ctx.closePath();
    const metal=ctx.createLinearGradient(189,150,411,220);metal.addColorStop(0,'#405b4b');metal.addColorStop(.48,'#889b74');metal.addColorStop(.72,'#627e5e');metal.addColorStop(1,'#394e40');ctx.fillStyle=metal;ctx.fill();ctx.strokeStyle='#c5ca9e';ctx.lineWidth=2;ctx.stroke();
    for(const x of [193,407]){ctx.beginPath();ctx.ellipse(x+Math.sign(x-300)*10,182,20,26,0,0,tau);ctx.strokeStyle='#c5c6a0';ctx.lineWidth=10;ctx.stroke();ctx.strokeStyle='#536e52';ctx.lineWidth=5;ctx.stroke();}
    for(let band of [176,191,216]){
      ctx.beginPath();ctx.ellipse(300,band,103-(band-176)*.51,12,0,0,Math.PI);ctx.strokeStyle='#c3bc91';ctx.lineWidth=1.6;ctx.stroke();
    }
    for(let i=0;i<12;i++){
      let x=211+i*16,y=196+7*Math.sin(i/11*Math.PI);
      line(ctx,[[x-4,y-5],[x-4,y+4],[x+5,y+4],[x+5,y-3],[x,y-3],[x,y+1]],'#c4b992',1.3);
    }
    oval(ctx,300,149,112,28,0,'#91a37d');oval(ctx,300,149,101,21,0,'#34463a');
    oval(ctx,300,154,89,17,0,'#d6ac67');
    for(let i=0;i<59;i++){let x=220+(i*37%159),y=139+(i*13%30); if(((x-300)/84)**2+((y-154)/16)**2<1)oval(ctx,x,y,3.4,1.8,i*.52,i%3?'#e8ca83':'#b98d4f');}
    // Bronze lid lifted by the central knob.
    ctx.beginPath();ctx.moveTo(lidX-109,lidY);ctx.quadraticCurveTo(lidX-85,lidY-42,lidX,lidY-45);ctx.quadraticCurveTo(lidX+85,lidY-42,lidX+109,lidY);ctx.quadraticCurveTo(lidX,lidY+22,lidX-109,lidY);ctx.closePath();
    ctx.fillStyle='#78916a';ctx.fill();ctx.strokeStyle='#c9caa1';ctx.lineWidth=2;ctx.stroke();oval(ctx,lidX,lidY,108,11,0,'#5a7757');
    for(let i=0;i<8;i++){let x=lidX-74+i*21;line(ctx,[[x,lidY-18],[x+7,lidY-12],[x+13,lidY-19]],'#d6c69a',1.35);}
    oval(ctx,lidX,lidY-44,17,8,0,'#a2aa84');oval(ctx,lidX,lidY-47,10,6,0,'#444f40');
    // Sleeve enters beside, with fingers exactly on the raised knob.
    polygon(ctx,[[485,0],[550,0],[467,36],[lidX+29,lidY-51],[lidX+13,lidY-62]],'#c0bc9d','#e2d9bd',1.5);
    line(ctx,[[lidX+24,lidY-53],[lidX+10,lidY-45],[lidX-3,lidY-48]],'#ddbb90',12);
    if(q>.25)for(let i=0;i<5;i++){let x=270+i*15,y=142-(t*24+i*12)%65;
      ctx.beginPath();ctx.moveTo(x,y+12);ctx.bezierCurveTo(x+12,y-2,x-11,y-12,x+8,y-23);ctx.strokeStyle='#e1e2c078';ctx.lineWidth=2.2;ctx.stroke();
    }
  }

  // The early difficulty glyph places a person beside a drum. A watchkeeper
  // rings an alarm during a storm, showing the attested explanation concretely.
  function alarmDifficulty(ctx,t,subjectOnly=false){
    const hit=(1-Math.cos(t*4.6))/2,mx=303-hit*54,my=105+hit*13;
    if(!subjectOnly){
      backdrop(ctx,'#52615b');
      ridge(ctx,[[0,129],[76,55],[148,114],[207,40],[294,108],[369,70],[448,119],[525,57],[600,113]],'#4c625b','#94af9d',200);
      ridge(ctx,[[0,223],[90,180],[196,227],[307,198],[429,240],[600,213]],'#776d57','#b0a48a',300);
      // Abruptly flooded footpath beyond the watch shelter.
      polygon(ctx,[[405,183],[452,176],[483,205],[532,207],[600,249],[600,300],[434,300],[395,260]],'#538c91','#b1cebe',1.6);
      for(let i=0;i<8;i++)line(ctx,[[421+i*20,218+i*8],[448+i*20,216+i*8]],'#c4dcce88',2);
      for(let i=0;i<55;i++){let x=(i*83+Math.floor(t*72))%600,y=(i*41+t*105)%300;line(ctx,[[x,y],[x-7,y+19]],'#bfcfc36a',1.1);}
    }
    // Rain shelter and watch drum: vertical drum mouth faces the player.
    polygon(ctx,[[58,76],[149,23],[283,76],[259,93],[150,51],[76,94]],'#90785d','#d9c09b',2);
    for(let i=0;i<9;i++){let x=96+i*18;line(ctx,[[x,75],[150+(x-150)*.52,46]],'#b6a282',1.15);}
    polygon(ctx,[[73,95],[84,94],[84,245],[73,245]],'#a18b66','#d1bb92');
    // Drum supported by crossed legs and rails.
    line(ctx,[[108,173],[89,254]],'#a78a65',11);line(ctx,[[203,178],[229,254]],'#a78a65',11);line(ctx,[[87,254],[239,254]],'#d1bb8d',7);
    polygon(ctx,[[130,92],[211,91],[211,191],[130,190]],'#925e48','#d2a87f',2);
    oval(ctx,130,141,40,49,0,'#684b3c');oval(ctx,207,142,44,53,0,'#d8b78c');
    oval(ctx,207,142,35,44,0,'#ac825d');
    for(let i=0;i<14;i++){let a=i*tau/14;circle(ctx,207+40*Math.cos(a),142+48*Math.sin(a),2.7,'#665342');}
    // Seated watcher raises the drum striker, then meets the hide on the right.
    oval(ctx,350,260,76,9,0,'#303c35aa');
    polygon(ctx,[[337,211],[379,215],[404,248],[362,260],[302,254],[288,239]],'#7e8874','#dad3b5',1.3);
    oval(ctx,305,255,20,7,-.1,'#494e41');oval(ctx,402,253,19,7,0,'#494e41');
    polygon(ctx,[[327,93],[353,100],[385,205],[327,224],[300,177]],'#8f9b81','#ddd5b8',1.7);
    oval(ctx,338,70,23,30,-.2,'#d1ad86');oval(ctx,350,56,21,16,.25,'#26352f');oval(ctx,365,66,7,14,.1,'#26352f');line(ctx,[[321,72],[315,78],[322,81]],'#8f745c',1.4);circle(ctx,327,69,2,'#28382f');
    line(ctx,[[320,112],[298,141],[mx+25,my+13]],'#a4ad91',21);line(ctx,[[mx+25,my+13],[mx+12,my+5]],'#d0ad85',10);
    line(ctx,[[mx+16,my+8],[mx-13,my+1]],'#876d50',5.2);oval(ctx,mx-14,my+1,6,8,.3,'#c1a77d');
    if(hit>.72){for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(242,142,10+11*i,18+12*i,0,-.7,.7);ctx.strokeStyle='#e4dbb9'+['90','70','50'][i];ctx.lineWidth=1.4;ctx.stroke();}}
  }

  // The transmitted example is laying out mats and low stands, not a modern
  // picture of a disputed prehistoric component. The weave rolls out by hand.
  function spreadMats(ctx,t,subjectOnly=false){
    let q=smooth(t/3.35),endX=265+195*q;
    if(!subjectOnly){
      backdrop(ctx,'#58614d');polygon(ctx,[[54,80],[547,80],[547,148],[54,148]],'#81705a','#c0aa8c',1.6);
      polygon(ctx,[[31,148],[569,148],[600,300],[0,300]],'#aa9374','#d6c09d',2);
      for(let i=0;i<14;i++)line(ctx,[[50+i*38,150],[i*45,300]],'#d6bd9562',1.1);
      for(let x of [81,519]){polygon(ctx,[[x-11,71],[x+11,71],[x+11,148],[x-11,148]],'#786a51','#d7be93',1.6);}
    }
    // Low furniture offered with the mat.
    polygon(ctx,[[343,74],[489,74],[523,100],[366,100]],'#b49a72','#e2c9a2',1.6);
    polygon(ctx,[[366,100],[523,100],[523,112],[366,112]],'#6d614a','#c0a786');
    for(let [x,y] of [[367,110],[511,110]])polygon(ctx,[[x,y],[x+10,y],[x+10,y+46],[x,y+46]],'#8e7657','#c8aa80',1.1);
    // Rectangular woven mat lies flat, with the rolled end kept under the hands.
    polygon(ctx,[[129,168],[endX,168],[endX+28,256],[151,256]],'#bcb38a','#e2cea0',1.7);
    ctx.save();ctx.beginPath();ctx.moveTo(129,168);ctx.lineTo(endX,168);ctx.lineTo(endX+28,256);ctx.lineTo(151,256);ctx.closePath();ctx.clip();
    for(let i=0;i<45;i++){let x=129+i*9;line(ctx,[[x,168],[x+22,256]],i%2?'#887a57':'#d3c396',1.2);}
    for(let i=0;i<15;i++){let y=170+i*6;line(ctx,[[128,y],[endX+28,y]],i%2?'#9c8f69':'#dad0a4',1.0);}
    ctx.restore();line(ctx,[[133,174],[endX+3,174]],'#e6d8ae',4);line(ctx,[[150,251],[endX+25,251]],'#6c7158',4);
    oval(ctx,endX+13,212,14,45,-.25,'#7a6f52');oval(ctx,endX+14,212,10,42,-.25,'#d7c79a');line(ctx,[[endX+2,172],[endX+27,253]],'#eee2ba',1.7);
    // The worker crawls along the mat's rolling edge; both hands remain on it.
    const hx=endX-14;
    oval(ctx,hx-70,160,38,6,0,'#343e33aa');
    polygon(ctx,[[hx-99,121],[hx-62,120],[hx-38,146],[hx-75,165],[hx-117,157]],'#858c76','#d2d0ad',1.4);
    oval(ctx,hx-115,157,21,7,-.25,'#4b5643');oval(ctx,hx-62,161,19,6,0,'#4b5643');
    polygon(ctx,[[hx-66,76],[hx-35,89],[hx-30,119],[hx-68,139],[hx-96,111]],'#a9ae91','#e1d8b9',1.7);
    oval(ctx,hx-40,66,20,25,.32,'#d9b28a');oval(ctx,hx-47,54,18,14,.25,'#2e3a30');oval(ctx,hx-62,61,7,10,-.1,'#2e3a30');
    line(ctx,[[hx-34,94],[hx-9,123],[endX-1,168]],'#969f85',16);line(ctx,[[endX-1,166],[endX+5,181]],'#d9b38c',9);
    line(ctx,[[hx-57,104],[hx-25,145],[endX+12,177]],'#aeb49a',17);line(ctx,[[endX+12,177],[endX+14,193]],'#e0bc94',9);
  }


  // Counted pieces are a teaching diagram for ancient calendrical inscriptions,
  // not a reconstructed Shang calendar implement.
  function dateMarker(ctx,x,y,w,h,active=false){
    polygon(ctx,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],active?'#d0ad66':'#8d9b83',active?'#f2d9a0':'#d1ceb0',1.5);
    for(let i=0;i<3;i++)line(ctx,[[x+w*(.23+i*.25),y+4],[x+w*(.23+i*.25),y+h-4]],active?'#a8844e':'#657d6e',.8);
  }
  function chouDate(ctx,t,subjectOnly=false){
    const q=smooth(t/3.35),px=153+24*q,py=68+48*q;
    if(!subjectOnly){backdrop(ctx,'#455f53');polygon(ctx,[[35,127],[565,127],[600,278],[0,278]],'#7f765c','#b5ab8b',1.8);ctx.fillStyle='#554f42';ctx.fillRect(0,278,600,22);
      for(let i=0;i<11;i++)line(ctx,[[45+i*49,130],[i*55,278]],'#beb18c55',1.1);}
    // Twelve branch markers, second one selected; lower pair illustrates 丁丑.
    for(let i=0;i<12;i++){let x=83+(i%6)*77,y=153+Math.floor(i/6)*54;dateMarker(ctx,x,y,56,36,i===1&&q>.45);}
    // A finger lowers a distinct wooden tally onto the second branch.
    oval(ctx,188,197,37,7,0,'#35463877');
    polygon(ctx,[[px-32,0],[px+12,0],[px+22,py-20],[px+10,py-9],[px-16,py-18]],'#b4b29a','#ddd5b9',1.5);
    polygon(ctx,[[px-14,py-19],[px+13,py-17],[px+17,py+8],[px+2,py+17],[px-12,py+11]],'#d9b28b','#e2c3a0',1.3);
    line(ctx,[[px+9,py+9],[px+11,py+36]],'#d9b28b',12);oval(ctx,px+11,py+36,6,5,0,'#e7c6a3');
    for(let i=0;i<3;i++)line(ctx,[[px-13+i*7,py+2],[px-12+i*7,py+12]],'#9f7b60',1);
    if(q>.45){line(ctx,[[160,195],[160,199],[214,199],[214,195]],'#f5ce82',3);if(!subjectOnly){ctx.save();ctx.fillStyle='#f1d095';ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.fillText('2 / 12',252,136);ctx.restore();}}
  }
  function haiDate(ctx,t,subjectOnly=false){
    const q=smooth(t/3.35),cx=300,cy=155,rx=180,ry=91;
    if(!subjectOnly){
      const sky=ctx.createLinearGradient(0,0,0,300);sky.addColorStop(0,'#172d3a');sky.addColorStop(1,'#4f6557');ctx.fillStyle=sky;ctx.fillRect(0,0,600,300);
      for(let i=0;i<40;i++)circle(ctx,20+(i*83)%560,14+(i*37)%128,i%5===0?1.9:1,'#eadfc1aa');
      ctx.beginPath();ctx.arc(505,62,32,-1.1,2.25);ctx.quadraticCurveTo(499,73,505+16,-17+62);ctx.fillStyle='#e9dfbc';ctx.fill();
      ridge(ctx,[[0,207],[97,158],[173,199],[266,164],[385,210],[485,172],[600,204]],'#35473f','#748780',300);
    }
    oval(ctx,cx,cy,rx+20,ry+19,0,'#786d52');oval(ctx,cx,cy-5,rx+12,ry+13,0,'#9a9974');oval(ctx,cx,cy-5,rx-19,ry-15,0,'#65745c');
    // Move a small tally around the last few branch positions.
    for(let i=0;i<12;i++){let a=-Math.PI/2+i*tau/12,x=cx+rx*.89*Math.cos(a),y=cy+ry*.82*Math.sin(a);
      oval(ctx,x,y,13,9,0,i===11&&q>.7?'#efc985':'#c0c2a0');
      line(ctx,[[x-5,y-2],[x+5,y+2]],'#66775e',1.4);}
    let a=-Math.PI/2+(9+2*q)*tau/12,x=cx+rx*.89*Math.cos(a),y=cy+ry*.82*Math.sin(a);
    circle(ctx,x,y,12,'#e4af68');circle(ctx,x-2,y-3,7,'#f4dcaa');
    // Lamp anchors the scene as a night record rather than the earlier solar lesson.
    polygon(ctx,[[276,162],[324,162],[311,180],[289,180]],'#aa8055','#dfbb82',1.3);oval(ctx,300,161,24,7,0,'#7e573b');
    ctx.beginPath();ctx.moveTo(295,156);ctx.quadraticCurveTo(287,146,301,123+2*Math.sin(t*7));ctx.quadraticCurveTo(313,145,305,156);ctx.fillStyle='#f6c879';ctx.fill();circle(ctx,301,151,4,'#ffebba');
    const halo=ctx.createRadialGradient(300,148,3,300,148,59);halo.addColorStop(0,'#f9cc7355');halo.addColorStop(1,'#f9cc7300');circle(ctx,300,148,59,halo);
    if(q>.55&&!subjectOnly){ctx.fillStyle='#f2d49b';ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.fillText('12 / 12',300,207);}
  }
  function xuDate(ctx,t,subjectOnly=false){
    const q=smooth(t/3.35),tagX=524-145*q,tagY=123+52*q;
    if(!subjectOnly){backdrop(ctx,'#536352');polygon(ctx,[[56,213],[541,213],[580,270],[21,270]],'#8f7c5d','#c3b493',1.5);ctx.fillStyle='#6b604b';ctx.fillRect(21,270,559,30);}
    // Bronze ding on a low stand; its dated inscription supplies this lesson.
    oval(ctx,229,250,111,10,0,'#25383299');
    // The museum describes the Kang ding as a round-bellied tripod with two upright ears.
    for(let [x,y] of [[171,191],[285,191],[228,208]]){polygon(ctx,[[x-13,y],[x+14,y],[x+11,y+42],[x-11,y+42]],'#627b5d','#a7b18d',1.5);oval(ctx,x,y+41,12,4,0,'#425c48');}
    ctx.beginPath();ctx.moveTo(120,114);ctx.bezierCurveTo(114,167,141,210,226,221);ctx.bezierCurveTo(297,216,336,174,331,114);ctx.closePath();
    const patina=ctx.createLinearGradient(120,114,331,214);patina.addColorStop(0,'#415e4b');patina.addColorStop(.45,'#8ca17a');patina.addColorStop(1,'#42614e');ctx.fillStyle=patina;ctx.fill();ctx.strokeStyle='#c8cb9f';ctx.lineWidth=2;ctx.stroke();
    oval(ctx,225,114,105,27,0,'#a4b493');oval(ctx,225,113,92,20,0,'#344c3d');
    for(let x of [138,282]){line(ctx,[[x,112],[x,68],[x+32,68],[x+32,110]],'#b1b893',11);line(ctx,[[x,109],[x,68],[x+32,68],[x+32,109]],'#52725b',5);}
    for(let i=0;i<11;i++){let x=134+i*18,y=143+11*Math.sin(i/10*Math.PI);line(ctx,[[x,y+4],[x+4,y-3],[x+13,y-3],[x+10,y+5],[x+3,y+5]],'#c1bc8c',1.8);}
    ctx.beginPath();ctx.ellipse(225,156,96,12,0,0,Math.PI);ctx.strokeStyle='#c7c39a';ctx.lineWidth=2;ctx.stroke();
    // Dated note is a modern visual aid, not a forged bronze inscription.
    polygon(ctx,[[tagX-11,tagY-65],[tagX+37,tagY-65],[tagX+37,tagY+1],[tagX-11,tagY+1]],'#d9c295','#f1dbb0',1.6);
    line(ctx,[[tagX-5,tagY-56],[tagX+31,tagY-56]],'#8d7754',1.3);
    if(!subjectOnly){ctx.fillStyle='#5c5946';ctx.font='bold 19px sans-serif';ctx.textAlign='center';ctx.fillText('3',tagX+13,tagY-29);}
    for(let i=0;i<3;i++)line(ctx,[[tagX+5+i*8,tagY-19],[tagX+5+i*8,tagY-10]],'#8d7754',1.2);
    polygon(ctx,[[535,0],[567,9],[tagX+38,tagY-65],[tagX+15,tagY-82]],'#a3a88e','#d8c9ac',1.2);
    line(ctx,[[tagX+33,tagY-67],[tagX+14,tagY-63]],'#dbb78e',9);
    for(let i=0;i<12;i++){let x=350+(i%6)*34,y=215+Math.floor(i/6)*27;dateMarker(ctx,x,y,25,20,i===10&&q>.5);}
    if(q>.5&&!subjectOnly){ctx.fillStyle='#e8cb91';ctx.font='bold 17px sans-serif';ctx.fillText('11 / 12',435,205)}
  }
  function wuDate(ctx,t,subjectOnly=false){
    const q=smooth(t/3.35),handX=472+29*q,handY=84+89*q;
    if(!subjectOnly){backdrop(ctx,'#536358');polygon(ctx,[[73,67],[535,67],[575,278],[27,278]],'#80755b','#cdbb98',1.7);for(let i=0;i<10;i++)line(ctx,[[75+i*45,70],[30+i*54,279]],'#c2b18c55',1.2);}
    // Plastron with its natural seams, placed beside date counters. No invented inscription.
    ctx.beginPath();ctx.moveTo(146,86);ctx.quadraticCurveTo(201,66,261,102);ctx.bezierCurveTo(301,136,282,215,220,250);ctx.quadraticCurveTo(165,271,116,220);ctx.bezierCurveTo(76,182,91,121,146,86);ctx.closePath();
    const boneShade=ctx.createLinearGradient(105,90,270,248);boneShade.addColorStop(0,'#ede0b9');boneShade.addColorStop(1,'#b3a489');ctx.fillStyle=boneShade;ctx.fill();ctx.strokeStyle='#f2e3c1';ctx.lineWidth=2;ctx.stroke();
    line(ctx,[[178,88],[188,132],[184,181],[195,237]],'#877d69',2);
    line(ctx,[[123,139],[188,132],[264,143]],'#9a8b71',1.4);line(ctx,[[99,181],[184,181],[280,187]],'#9a8b71',1.4);line(ctx,[[127,220],[191,217],[248,230]],'#9a8b71',1.4);
    for(let i=0;i<29;i++)circle(ctx,126+(i*67)%119,116+(i*31)%105,.9,'#c2b091');
    // Ten stem markers in a straight two-row counter, fifth selected.
    for(let i=0;i<10;i++){let x=325+(i%5)*42,y=185+Math.floor(i/5)*36;dateMarker(ctx,x,y,32,26,i===4&&q>.5);}
    // Scribe lowers a marked token beside the fifth slot rather than carving a false text.
    polygon(ctx,[[518,3],[555,25],[handX+33,handY-13],[handX+4,handY-18]],'#a4a88d','#c9c9a8',1.5);
    oval(ctx,handX+14,handY-2,13,18,-.2,'#d6b38a');line(ctx,[[handX+18,handY-2],[handX+10,handY+9],[handX+8,handY+15]],'#d6b38a',12);for(let i=0;i<3;i++)line(ctx,[[handX+14+i*4,handY+2],[handX+10+i*4,handY+10]],'#a17c5c',1.3);
    oval(ctx,handX+8,handY+24,13,6,0,'#c8a472');line(ctx,[[handX+4,handY+20],[handX+11,handY+27]],'#8e7151',1.3);
    if(q>.5&&!subjectOnly){ctx.fillStyle='#f0d59c';ctx.font='bold 18px sans-serif';ctx.textAlign='center';ctx.fillText('5 / 10',426,169);}
  }

  const scenes = {
    "branch-chou-date": { draw: chouDate },
    "branch-hai-date": { draw: haiDate },
    "branch-xu-date": { draw: xuDate },
    "stem-wu-date": { draw: wuDate },
    "variant-dun-vessel": { draw: dunGrainVessel },
    "variant-difficulty": { draw: alarmDifficulty },
    "variant-display-goods": { draw: spreadMats },
    "variant-depth": { draw: variantDepth },
    "variant-daylight": { draw: variantDaylight },
    mo: { draw: moSunset },
    "field-frontier": { draw: fieldFrontier },
    "lamplit-silk": { draw: lamplitSilk },
    "jade-immersion": { draw: jadeImmersion },
    "indigo-hue": { draw: indigoHue },
    "wind-center": { draw: windCenter },
    "walled-settlement": { draw: walledSettlement },
    "double-flame": { draw: doubleFlame },
    "new-residence": { draw: newResidence },
    "ford-river": { draw: fordStream },
    "ancestral-hall": { draw: ancestralHall },
    "dwelling-room": { draw: dwellingRoom },
    "settled-kneel": { draw: settledKneel },

    "count-hundred": { draw: countingHundred },
    "few-grains": { draw: fewGrains },
    "many-meat": { draw: manyMeat },
    "six-sheep": { draw: sixSheep },
    "lightning-stroke": { draw: lightningStroke },
    "cracking-shell": { draw: crackingShell },
    "body-pattern": { draw: bodyPattern },
    "straight-gaze": { draw: straightGaze },
    "initial-cloth": { draw: initialCloth },
    overflow: { draw: overflow },
    "close-vessel": { draw: closeVessel },
    "filled-ladle": { draw: filledLadle },
    one: { draw: singleTally },
    eight: { draw: partedEight },
    ten: { draw: countingTen },
    nine: { draw: bentElbow },
    yearcycle: { draw: yearField },
    youngest: { draw: youngestSeason },
    autumn: { draw: autumnCricket },
    high: { draw: raisedTower },
    eaves: { draw: eavesRoof },
    land: { draw: highLand },
    descend: { draw: downHill },
    distant: { draw: farRoad },
    three: { draw: countThree },
    outside: { draw: outsideGate },
    wild: { draw: wildMeadow },
    dream: { draw: sleepingDream },
    summer: { draw: summerheat },
    sunny: { draw: sunnySlope },
    shade: { draw: shadySlope },
    east: { draw: eastbag },
    south: { draw: southbell },
    north: { draw: northbacks },
    winter: { draw: ropeknot },
    brightness: { draw: daymoon },
    timebranch: { draw: timepassage },
    dawn: { draw: dawn },
    stars: { draw: starfield },
    heaven: { draw: headmark },
    stream: { draw: stream },
    islet: { draw: riverislet },
    lasting: { draw: lasting },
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
