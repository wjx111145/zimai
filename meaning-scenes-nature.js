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
    const swing=smooth(time/3.35),arm=15*swing;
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
      const aura=ctx.createRadialGradient(300,59,22,300,59,72);
      aura.addColorStop(0,'#f5d7a078');aura.addColorStop(1,'#f5d7a000');
      circle(ctx,300,59,72,aura);
    }
    ctx.beginPath();ctx.ellipse(300,58,32,38,0,0,tau);ctx.fillStyle='#e6bd91';ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.8;ctx.stroke();
    ctx.beginPath();ctx.moveTo(268,55);ctx.bezierCurveTo(258,17,286,13,300,17);ctx.bezierCurveTo(325,13,342,29,332,51);ctx.quadraticCurveTo(320,35,300,39);ctx.quadraticCurveTo(281,34,268,55);ctx.fillStyle='#554f40';ctx.fill();
    for(const side of [-1,1]){oval(ctx,300+side*33,62,5,9,0,skin);line(ctx,[[300+side*7,55],[300+side*20,54]],'#705d47',1.4);circle(ctx,300+side*13,60,2,'#473f31');}
    line(ctx,[[300,52],[296,68],[303,68]],'#a98461',1.2);line(ctx,[[293,76],[300,78],[307,76]],'#8f6b53',1.3);
    if(!subjectOnly){line(ctx,[[260,13],[339,13]],'#f3cc88',2);line(ctx,[[260,13],[260,23]],'#f3cc88',1.5);line(ctx,[[339,13],[339,23]],'#f3cc88',1.5);}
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
      backdrop(ctx,'#4d4b3a');
      oval(ctx,300,201,227,48,0,'#6f5d4260');
      for(let i=0;i<9;i++){const y=147+i*12;line(ctx,[[91,y],[509,y+1]],'#d7b98b18',1);}
    }
    const tight=smooth(time/3.35),spread=30*(1-tight);
    function strand(path,width,color){
      ctx.beginPath();path(ctx);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
    }
    const main=p=>{
      p.moveTo(139-spread,191);p.bezierCurveTo(102-spread,161,180-spread,116,196-spread,167);p.bezierCurveTo(211-spread,217,108-spread,204,148-spread,159);p.bezierCurveTo(178-spread,125,215,110,241,104);
      p.bezierCurveTo(280,94,320,94,359,104);p.bezierCurveTo(385,110,422+spread,125,452+spread,159);p.bezierCurveTo(492+spread,204,389+spread,217,404+spread,167);p.bezierCurveTo(420+spread,116,498+spread,161,461+spread,191);
    };
    strand(main,14,'#665039');strand(main,11,'#c4a474');
    for(let i=0;i<2;i++){
      const x=i?451+spread:149-spread;
      // The pale crossing over the darker loop makes the knot's over-under structure explicit.
      strand(p=>{p.moveTo(x-17,166);p.bezierCurveTo(x-8,172,x+3,179,x+15,187)},14,'#665039');
      strand(p=>{p.moveTo(x-17,166);p.bezierCurveTo(x-8,172,x+3,179,x+15,187)},10,'#e0bd88');
    }
    for(let i=0;i<15;i++){const x=218+i*11,y=104-9*Math.sin((x-218)/164*Math.PI);line(ctx,[[x-2,y-5],[x+3,y+4]],'#94744d',1.2);}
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

  const scenes = {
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
