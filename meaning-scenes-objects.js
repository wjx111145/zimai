'use strict';

(() => {
  const bone = '#f3ead7';
  const copper = '#e9b98c';
  const shade = '#ad8969';
  const dark = '#17231e';
  const teal = '#78998c';
  const turn = 2 * Math.PI;

  function shape(ctx, d, fill, stroke, width = 1) {
    const path = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
  }

  function ellipse(ctx, x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, turn);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function backdrop(ctx, water = false) {
    const light = ctx.createRadialGradient(306, 138, 10, 306, 145, 328);
    light.addColorStop(0, water ? '#293b32' : '#304034');
    light.addColorStop(1, dark);
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 600, 300);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 1; i <= 125; i++) {
      const x = (i * 317 + i * i * 37) % 600;
      const y = (i * 173 + i * i * 19) % 300;
      ctx.fillStyle = i % 3 ? '#dfcdae11' : '#131e1966';
      ctx.fillRect(x, y, 1 + i % 4, 1);
    }
  }

  function ground(ctx, y = 236, shift = 0) {
    shape(ctx, `M55 ${y + 4} Q140 ${y - 3} 226 ${y + 2} T417 ${y + 2} Q493 ${y + 2} 550 ${y - 2}`, null, '#c4b5984f');
    for (let i = 0; i < 17; i++) {
      const x = 62 + ((i * 103 + 480 - shift) % 480);
      const at = y + 7 + i * 7 % 30;
      shape(ctx, `M${x} ${at} l${6 + i * 5 % 24} -1`, null, '#bdac8960', 0.65);
    }
  }

  function waterLines(ctx, t, y, count = 5) {
    for (let i = 0; i < count; i++) {
      const dy = y + i * 17;
      const x = 50 + ((i * 106 + t * 18) % 490);
      const length = 35 + (i * 47) % 89;
      shape(ctx, `M${x} ${dy} q${length * .25} -4 ${length * .5} 0 t${length * .5} 0`, null, i % 2 ? '#b5cdb255' : '#7f9d8b85', 1.2);
      shape(ctx, `M${80 + i * 57} ${dy + 5} l${15 + i * 8} 0`, null, '#7f9d8b45', 0.8);
    }
  }

  function shadow(ctx, x, y, spread, alpha = .47) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ellipse(ctx, x, y, spread, 8, '#101d17');
    ctx.restore();
  }

  function dust(ctx, x, y, t) {
    for (let i = 0; i < 8; i++) {
      const age = (t * 2.35 + i * .139) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - age) * .35;
      ellipse(ctx, x - i * 9 - age * 27, y - (5 + i % 3 * 4) * age, (2 + i % 4) * (1 + age), 1.4 + age * 2, copper);
      ctx.restore();
    }
  }

  const fore = [
    [23, 29, 36, 46, 54, 42],
    [65, 27, 92, 58, 103, 66],
    [64, 40, 77, 80, 88, 88],
    [36, 45, 29, 80, 36, 89],
    [13, 38, 19, 70, 25, 76]
  ];
  const rear = [
    [-42, 31, -18, 60, -8, 66],
    [-61, 36, -54, 77, -48, 85],
    [-78, 34, -103, 72, -110, 79],
    [-84, 18, -112, 49, -122, 53],
    [-61, 24, -39, 44, -28, 48]
  ];

  function stride(poses, phase) {
    const step = ((phase % 1 + 1) % 1) * poses.length;
    const index = Math.floor(step);
    const start = poses[index];
    const next = poses[(index + 1) % poses.length];
    const f = step - index;
    return start.map((value, i) => value + (next[i] - value) * f);
  }

  function leg(ctx, x, y, pose, color, thickness = 10) {
    const [kx, ky, ax, ay, hx, hy] = pose;
    shape(ctx, `M${x} ${y} Q${x + (kx - x) * .52} ${y + 12} ${kx} ${ky}`, null, color, thickness);
    shape(ctx, `M${kx} ${ky} L${ax} ${ay} L${hx} ${hy}`, null, color, thickness * .53);
    shape(ctx, `M${hx - 4} ${hy - 3} L${hx + 3} ${hy - 3} l3 6 h-9 Z`, color);
  }

  function drawGallopingHorse(ctx, t) {
    const phase = t * 2.1 + .34;
    const x = 218 + 151 * (1 - Math.exp(-.51 * t));
    const lift = Math.cos(phase * turn) * 8 + Math.sin(phase * turn * 2) * 3;
    ctx.save();
    ctx.translate(x, 142 - lift);
    ctx.rotate(Math.sin(phase * turn) * .055);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const tail = Math.sin(phase * turn) * 11;
    shape(ctx, `M-70 -16 C-92 -24 -96 ${-3 + tail} -119 ${2 + tail} C-116 ${14 + tail} -125 ${19 + tail} -139 ${19 + tail} C-124 ${4 + tail} -128 ${-14 + tail} -111 ${-17 + tail} Q-98 -29 -73 -22 Z`, shade, copper, 1.1);
    leg(ctx, -54, 10, stride(rear, phase + .19), '#a98a73');
    leg(ctx, 36, 11, stride(fore, phase + .18), '#a98a73');

    shape(ctx, 'M-78 1 C-85 -14 -74 -33 -57 -32 C-31 -31 -24 -19 3 -23 L32 -30 C48 -45 57 -58 63 -72 L60 -92 Q70 -88 76 -78 L85 -90 L86 -77 C99 -76 106 -71 107 -66 L122 -56 Q128 -50 122 -43 L114 -38 L101 -40 L85 -50 Q78 -48 74 -37 L58 -7 Q49 12 34 17 C12 21 -11 22 -27 17 L-44 12 Q-64 26 -78 1 Z', bone, copper, 1.4);
    shape(ctx, 'M-73 5 Q-62 -8 -42 4 C-11 16 13 18 32 12 Q45 9 53 -11 C48 12 39 19 17 21 Q-11 23 -38 14 L-52 16 Q-65 19 -73 5 Z', '#d4b59a');
    shape(ctx, 'M62 -72 Q55 -75 49 -59 L39 -51 L43 -49 L35 -39 L40 -40 L29 -30 Q45 -32 55 -47 L72 -75 Z', shade, copper, 1.05);
    shape(ctx, 'M63 -69 C54 -68 49 -48 37 -44 M69 -71 C58 -67 56 -51 47 -45 M-60 -15 Q-48 -14 -42 -4 M37 -15 Q46 -3 39 9 M100 -63 L110 -54 M110 -46 Q117 -44 120 -47', null, '#826c56', 1.3);
    ellipse(ctx, 98, -64, 2.4, 2, dark);
    ellipse(ctx, 118, -52, 2.5, 1.4, '#5a493d');
    leg(ctx, -55, 9, stride(rear, phase), bone);
    leg(ctx, 43, 8, stride(fore, phase), bone);
    ctx.restore();
  }

  function gallop(ctx, t) {
    backdrop(ctx);
    const x = 218 + 151 * (1 - Math.exp(-.51 * t));
    ground(ctx, 231, t * 65);
    shadow(ctx, x + 4, 233, 83);
    dust(ctx, x - 66, 230, t);
    drawGallopingHorse(ctx, t);
  }

  function grazingOx(ctx, t, scenery = true) {
    const phase = .8 * t;
    const tilt = .13 + .38 * (1 - Math.cos(phase * turn * .35)) / 2;
    const x = 283 - Math.sin(phase * .53) * 10;
    if (scenery) {
      backdrop(ctx);
      ground(ctx, 234);
      shadow(ctx, x, 236, 96);
      for (let i = 0; i < 6; i++) {
        const grassX = 372 + i * 13;
        shape(ctx, `M${grassX} 239 q-4 -15 -10 -20 M${grassX} 239 q1 -13 6 -19`, null, '#91ac7d80', 1.15);
      }
    }
    ctx.save();
    ctx.translate(x, 152);
    const swish = Math.sin(t * 2.6) * 18;
    shape(ctx, `M-86 -19 Q${-112 + swish} -12 -99 22 Q-95 37 ${-118 + swish} 53`, null, '#bdad8c', 3.6);
    ellipse(ctx, -118 + swish, 53, 5.3, 3.8, copper);
    leg(ctx, -56, 9, [-52, 38, -42, 64, -44, 80], '#a89778', 12);
    leg(ctx, 49, 9, [54, 34, 58, 62, 59, 80], '#a89778', 12);
    shape(ctx, 'M-86 -10 C-91 -25 -73 -40 -46 -39 C-18 -37 7 -29 27 -36 C47 -42 55 -41 65 -25 L78 -16 Q79 10 55 21 C26 32 -7 27 -27 20 Q-55 30 -72 16 Z', '#ddc9a7', copper, 1.5);
    shape(ctx, 'M-79 -8 Q-66 -18 -54 -13 M-68 7 Q-57 6 -52 18 M-13 13 Q4 21 25 17 M43 -14 Q49 1 41 20', null, '#8a795c', 1.4);
    leg(ctx, -62, 14, [-68, 38, -69, 66, -66, 81], '#ddc9a7', 13);
    leg(ctx, 45, 15, [42, 40, 42, 67, 44, 81], '#ddc9a7', 13);
    ctx.save();
    ctx.translate(62, -20);
    ctx.rotate(tilt);
    shape(ctx, 'M4 -21 Q-5 -33 -15 -37 Q-12 -17 4 -11', '#c2aa83');
    shape(ctx, 'M14 -23 Q7 -35 9 -44 Q-3 -38 2 -26 L6 -17 Z', '#d1c6a6');
    shape(ctx, 'M2 -12 Q16 -24 36 -21 L52 -11 L65 0 Q75 14 62 22 L49 21 L23 10 L4 6 Q-4 -4 2 -12 Z', '#d7bf96', copper, 1.15);
    shape(ctx, 'M20 -17 Q15 -29 20 -45 Q28 -55 35 -53 Q27 -43 31 -33 Q32 -28 40 -24 L33 -18 Z', bone, '#af9b77', 1.2);
    shape(ctx, 'M25 -11 Q10 -25 10 -16 Q13 -3 22 -5', '#9e8765');
    ellipse(ctx, 45, -5, 2.3, 2, dark);
    shape(ctx, `M55 9 Q63 11 66 ${13 + Math.sin(t * 12) * 2}`, null, '#735c42', 1.3);
    ctx.restore();
    ctx.restore();
  }

  function leapingSheep(ctx, t, scenery = true) {
    const phase = (t * .74 + .18) % 1;
    const jump = Math.max(0, Math.sin(phase * turn)) * 25;
    const x = 242 + t * 22;
    if (scenery) {
      backdrop(ctx);
      ground(ctx, 233);
      shadow(ctx, x, 235, 66 - jump * .52);
    }
    ctx.save();
    ctx.translate(x, 161 - jump);
    ctx.rotate(Math.sin(phase * turn) * .075);
    const tuck = jump * .78;
    leg(ctx, -43, 14, [-49, 34 - tuck * .24, -62, 60 - tuck, -59, 68 - tuck], '#ad927c', 7);
    leg(ctx, 31, 15, [36, 39 - tuck * .24, 48, 62 - tuck, 51, 69 - tuck], '#ad927c', 7);
    shape(ctx, 'M-64 -6 Q-79 -15 -70 -29 Q-57 -33 -57 -23 M-67 -4 C-78 -16 -70 -30 -61 -31 C-61 -46 -42 -50 -31 -44 C-23 -53 -6 -54 5 -46 C17 -54 34 -53 42 -42 C59 -40 62 -29 57 -18 C66 -10 64 4 54 11 C56 25 41 28 31 22 C19 31 6 30 -2 25 C-12 31 -27 29 -34 23 C-45 29 -60 24 -60 15 Q-73 18 -67 -4 Z', bone, copper, 1.2);
    shape(ctx, 'M-50 -19 Q-49 -28 -40 -28 M-27 -31 Q-18 -39 -10 -33 M-2 -12 Q-7 -23 4 -24 M15 -34 Q24 -41 33 -31 M-41 9 Q-33 16 -26 9 M23 7 Q31 16 40 9', null, '#bba18a', 1.3);
    leg(ctx, -46, 19, [-46 + tuck * .45, 41 - tuck * .45, -45 + tuck, 59 - tuck, -42 + tuck, 69 - tuck], '#d9bfa5', 7.5);
    leg(ctx, 38, 16, [43 - tuck * .34, 39 - tuck * .4, 44 - tuck * .76, 59 - tuck, 47 - tuck * .76, 69 - tuck], '#d9bfa5', 7.5);
    ctx.save();
    ctx.translate(51, -21);
    ctx.rotate(.13 * Math.sin(phase * turn));
    shape(ctx, 'M0 -2 Q7 -15 20 -14 Q37 -10 41 6 L47 19 Q45 27 32 25 L21 20 L8 6 Z', '#c7a588', copper, 1.1);
    shape(ctx, 'M15 -7 C0 -8 -6 -22 1 -34 C9 -48 31 -46 38 -31 C45 -17 35 -7 25 -9 C13 -10 15 -23 21 -23 C27 -23 26 -16 22 -18', null, '#6e5948', 7);
    shape(ctx, 'M15 -7 C0 -8 -6 -22 1 -34 C9 -48 31 -46 38 -31 C45 -17 35 -7 25 -9 C13 -10 15 -23 21 -23 C27 -23 26 -16 22 -18', null, copper, 3.9);
    ellipse(ctx, 32, 5, 2.2, 1.9, dark);
    ellipse(ctx, 43, 19, 1.8, 1.3, '#5a4738');
    ctx.restore();
    ctx.restore();
  }

  function swimmingFish(ctx, t, scenery = true) {
    const phase = t * 9;
    const x = 212 + t * 33;
    const y = 151 + 21 * Math.sin(t * 1.3);
    if (scenery) {
      backdrop(ctx, true);
      waterLines(ctx, t, 55, 3);
      waterLines(ctx, t * .7, 217, 3);
      ctx.save();
      for (let i = 0; i < 7; i++) {
        const age = (t * .72 + i * .19) % 1;
        const bx = x - 66 - i * 9 - age * 31;
        const by = y + i * 5 - age * 31;
        const radius = 2 + i % 4;
        ctx.globalAlpha = (1 - age) * .56;
        ctx.strokeStyle = '#d2ddba';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, by, radius, 0, turn);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(.12 * Math.cos(t * 1.3));
    ctx.save();
    ctx.translate(-60, 0);
    ctx.rotate(Math.sin(phase) * .43);
    shape(ctx, 'M5 0 Q-22 -20 -51 -35 Q-46 -10 -35 -1 Q-45 10 -50 31 Q-25 25 5 0 Z', '#bc996e', copper, 1.4);
    shape(ctx, 'M-5 -1 L-41 -26 M-9 0 L-34 -12 M-9 3 L-35 11 M-11 5 L-42 24', null, '#624f42', 1);
    ctx.restore();
    shape(ctx, 'M-30 -18 Q-18 -39 12 -43 L8 -28 L31 -28 Z', '#c3a681', copper, 1.15);
    shape(ctx, 'M-9 23 Q-13 32 -4 39 L19 25 Z', '#c3a681', copper, 1.15);
    shape(ctx, 'M-69 0 C-46 -27 -12 -35 21 -30 C45 -26 66 -13 75 0 Q67 17 45 23 C10 38 -40 20 -69 0 Z', bone, copper, 1.4);
    shape(ctx, 'M-56 -2 Q-23 -32 20 -24 Q43 -21 66 -5 C27 -12 -14 -6 -52 5 Z', '#d9bc8c');
    for (let col = 0; col < 6; col++) {
      for (let row = 0; row < 3; row++) {
        const sx = -43 + col * 13 + (row % 2 ? 5 : 0);
        const sy = -10 + row * 9;
        shape(ctx, `M${sx} ${sy - 4} q8 4 0 8`, null, '#977551ba');
      }
    }
    shape(ctx, 'M33 -22 Q19 -3 34 18 M67 2 L75 0', null, '#73583e', 1.5);
    ellipse(ctx, 53, -7, 5, 5, copper);
    ellipse(ctx, 54, -7, 2.6, 2.6, dark);
    ctx.save();
    ctx.translate(25, 5);
    ctx.rotate(Math.sin(phase + 1) * .25);
    shape(ctx, 'M0 -4 Q-21 -1 -35 14 Q-17 22 1 7 Z', '#bf9e76', '#977554', 1.2);
    ctx.restore();
    ctx.restore();
  }

  function drawBirdWing(ctx, angle, fold, side, fill) {
    const wrist = 57;
    const tipAngle = angle - fold * .38;
    const innerX = side * .24 * Math.cos(angle);
    const innerY = .86 * (-Math.sin(angle) + side * .31 * Math.cos(angle));
    const outerX = side * .24 * Math.cos(tipAngle) - fold * .34;
    const outerY = .86 * (-Math.sin(tipAngle) + side * .31 * Math.cos(tipAngle));

    // Keep the outer wing attached at the wrist as it flexes during the upstroke.
    function point(x, span, height) {
      const inner = Math.min(span, wrist);
      const outer = span - inner;
      return `${x + inner * innerX + outer * outerX} ${height + inner * innerY + outer * outerY}`;
    }

    ctx.save();
    ctx.translate(-5, -5);
    ellipse(ctx, 0, 0, 11, 7, fill);
    const outline = `M${point(11, 0, -7)}
      C${point(7, 19, -9)} ${point(4, 37, -8)} ${point(-4, 57, -6)}
      Q${point(-14, 87, -7)} ${point(-33, 110, -7)}
      Q${point(-49, 126, -6)} ${point(-61, 130, -5)}
      Q${point(-60, 122, -4)} ${point(-56, 107, -1)}
      Q${point(-67, 121, 1)} ${point(-75, 118, 2)}
      Q${point(-75, 109, 3)} ${point(-66, 94, 4)}
      Q${point(-77, 108, 5)} ${point(-83, 103, 6)}
      Q${point(-83, 94, 7)} ${point(-72, 81, 8)}
      Q${point(-82, 91, 9)} ${point(-86, 84, 10)}
      Q${point(-81, 75, 10)} ${point(-71, 66, 11)}
      C${point(-62, 62, 12)} ${point(-52, 49, 13)} ${point(-38, 39, 13)}
      Q${point(-25, 19, 12)} ${point(-11, 4, 10)}`;
    shape(ctx, `${outline} Q0 10 11 -7 Z`, fill);
    shape(ctx, outline, null, copper, 1.1);
    shape(ctx, `M${point(-6, 15, 1)} Q${point(-19, 41, 1)} ${point(-31, 61, 2)}
      M${point(-31, 61, 2)} Q${point(-46, 82, 0)} ${point(-58, 121, -4)}
      M${point(-36, 54, 5)} Q${point(-55, 76, 6)} ${point(-70, 109, 2)}
      M${point(-44, 53, 9)} Q${point(-63, 71, 8)} ${point(-78, 95, 6)}`, null, '#8a7059', 1.25);
    ctx.restore();
  }

  function flyingBird(ctx, t, scenery = true) {
    const phase = t * turn * 1.58;
    const settling = Math.max(0, Math.min(1, (t - 2.39) / .72));
    const effort = 1 - settling * settling * (3 - 2 * settling);
    const angle = .14 + .94 * effort * Math.sin(phase + .19 * Math.cos(phase));
    const fold = .14 + effort * (.25 + .23 * Math.cos(phase - .25));
    const x = 220 + t * 34;
    const y = 158 - 38 * Math.sin(Math.min(t, 5) * .53) - 3.6 * effort * Math.sin(phase - .82);
    if (scenery) {
      backdrop(ctx);
      shape(ctx, 'M70 225 Q155 206 258 226 T541 221 M82 239 Q175 225 277 244 T530 238 M104 76 q32 -6 69 0 m201 12 q40 6 105 0', null, '#b5b99854', 1);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(.88, .88);
    ctx.rotate(Math.cos(t * .6) * -.13 + .033 * effort * Math.sin(phase - .35));
    drawBirdWing(ctx, angle, fold, -1, '#af987c');
    shape(ctx, 'M-36 1 Q-66 -1 -94 23 L-67 13 L-82 25 L-54 13 L-63 24 L-39 12 C-25 25 2 24 21 10 L47 -7 Q63 -13 64 -25 Q64 -33 54 -34 C40 -35 34 -25 31 -19 C12 -12 -18 -14 -36 1 Z', bone, copper, 1.15);
    shape(ctx, 'M61 -26 L82 -19 L63 -18 Z', copper, '#805b3d');
    shape(ctx, 'M10 6 Q26 12 44 -5 M-37 10 L-65 14', null, '#a98a6e', 1.15);
    ellipse(ctx, 55, -27, 2.4, 2.4, dark);
    drawBirdWing(ctx, angle, fold, 1, '#e5d6b7');
    ctx.restore();
  }

  function rollingShell(ctx, t, scenery = true) {
    const x = 304 + 7 * Math.sin(t * 2.5);
    const y = 159 + 2 * Math.sin(t * 3.5);
    if (scenery) {
      backdrop(ctx, true);
      shape(ctx, 'M45 234 Q116 210 208 222 T395 221 Q484 204 555 228 L555 283 L45 283 Z', '#a8846736');
      for (let i = 0; i < 20; i++) {
        const sandX = 65 + i * 83 % 470;
        const sandY = 232 + i * 23 % 35;
        ellipse(ctx, sandX, sandY, 1.7 + i % 4 * .7, 1 + i % 3 * .46, '#c1a7837d');
      }
      waterLines(ctx, t * .85, 61, 3);
      shadow(ctx, x, 231, 65);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(.48 + Math.sin(t * 2.2) * .11);
    const light = ctx.createRadialGradient(-24, -32, 5, 0, 0, 103);
    light.addColorStop(0, '#f6e6c9');
    light.addColorStop(.72, '#d5b391');
    light.addColorStop(1, '#9e7452');
    shape(ctx, 'M-64 -28 Q-39 -67 14 -62 Q55 -61 70 -28 Q90 8 53 46 Q20 76 -31 58 Q-80 40 -82 12 Q-83 -12 -64 -28 Z', light, bone, 1.4);
    shape(ctx, 'M-62 -26 C-58 -53 -12 -61 28 -53 Q59 -49 68 -25 M-60 42 Q-22 69 19 52 M39 48 Q61 38 63 25', null, '#f2d8b5', 1.55);
    shape(ctx, 'M-55 -10 C-24 -21 13 -19 54 -11 C39 -2 29 0 3 1 C-20 2 -44 1 -55 -10 Z', '#6e4e3b', '#a77f60', 1.3);
    for (let i = 0; i < 12; i++) {
      const x = -42 + i * 7.45;
      const y = -12 - Math.sin(i * .24) * 4;
      shape(ctx, `M${x} ${y} l2.7 5 m-1.3 5 l2.4 -4.6`, null, '#f5dec2', 1.55);
    }
    ctx.restore();
    if (scenery) {
      const tide = 222 + Math.sin(t * 2.3) * 9;
      shape(ctx, `M65 ${tide + 8} Q135 ${tide - 17} 218 ${tide} T374 ${tide + 3} Q470 ${tide - 12} 542 ${tide + 2}`, null, '#bcd1b896', 1.65);
      waterLines(ctx, t + 1, tide + 18, 2);
    }
  }

  function heatedCauldron(ctx, t, scenery = true) {
    if (scenery) {
      backdrop(ctx);
      ground(ctx, 256);
      shadow(ctx, 299, 259, 110);
      for (let i = 0; i < 6; i++) {
        const h = 24 + Math.sin(t * 7 + i * 1.5) * 12;
        const x = 255 + i * 18;
        shape(ctx, `M${x - 10} 249 Q${x - 18} ${249 - h * .36} ${x + 5} ${247 - h} Q${x + 2} ${250 - h * .42} ${x + 12} 242 Q${x + 18} 251 ${x + 5} 254 Z`, i % 2 ? '#c77d4f' : '#ebae72');
      }
      for (let i = 0; i < 4; i++) {
        const age = (t * .41 + i * .246) % 1;
        const x = 269 + i * 20;
        const y = 108 - age * 89;
        ctx.save();
        ctx.globalAlpha = .55 * Math.sin(age * Math.PI);
        shape(ctx, `M${x} ${y + 22} q${13 + Math.sin(t * 3 + i) * 9} -9 1 -19 q-12 -8 3 -22`, null, '#d7d4b6', 1.6);
        ctx.restore();
      }
    }
    shape(ctx, 'M279 188 L315 184 L311 248 Q299 254 291 247 Z', '#6d775d', '#a9a27e', 1.3);
    shape(ctx, 'M222 170 Q239 173 251 180 L236 247 Q227 256 214 248 Z M351 174 L374 169 L385 248 Q371 256 362 248 Z', '#8c9377', copper, 1.4);
    const bronze = ctx.createLinearGradient(0, 104, 0, 211);
    bronze.addColorStop(0, '#c5c1a0');
    bronze.addColorStop(.23, '#859175');
    bronze.addColorStop(.82, '#646f56');
    bronze.addColorStop(1, '#9b9e7e');
    shape(ctx, 'M203 108 Q300 90 397 108 L391 159 Q371 202 300 211 Q228 202 209 159 Z', bronze, copper, 1.7);
    ellipse(ctx, 300, 109, 99, 15, '#565b46');
    ctx.strokeStyle = copper;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    shape(ctx, 'M219 107 L211 64 Q210 55 218 54 L245 54 Q253 54 252 62 L245 103 L234 104 L239 66 L224 66 L230 105 Z M355 104 L348 61 Q347 54 355 54 L382 54 Q391 55 389 64 L381 107 L370 105 L375 66 L361 66 L366 104 Z', '#929779', copper, 1.45);
    shape(ctx, 'M209 130 Q300 149 392 130 M216 153 Q300 172 384 153 M236 176 Q296 197 364 177', null, '#ddcbb0', 1.3);
    for (let i = 0; i < 12; i++) {
      const x = 224 + i * 13;
      const y = 140 + Math.sin(i / 11 * Math.PI) * 12;
      shape(ctx, `M${x} ${y} l5 3 -4 6 -4 -4 Z`, null, '#d9ae82a8', .8);
    }
  }

  function rowingBoat(ctx, t, scenery = true) {
    const x = 235 + 26 * t;
    const y = 198 + Math.sin(t * 3.3) * 3;
    if (scenery) {
      backdrop(ctx, true);
      shape(ctx, 'M43 179 Q91 153 150 163 Q199 154 248 172 Q371 146 432 163 Q510 146 554 174', null, '#b0b89c53', 1.1);
      waterLines(ctx, t * 1.1, 209, 4);
      shape(ctx, `M${x - 120} ${y + 16} q-44 5 -95 0 m${x > 300 ? -28 : -16} 10 q52 6 92 -2`, null, '#bcd3b5a4', 1.35);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(t * 3.3) * .026);
    shape(ctx, 'M-119 -11 Q-91 4 -49 -7 Q12 -13 71 -12 Q103 -13 122 -27 Q102 6 82 19 Q17 38 -66 25 Q-98 17 -119 -11 Z', copper, bone, 1.45);
    shape(ctx, 'M-116 -11 Q-92 3 -50 -6 Q19 -14 71 -11 Q103 -14 121 -27 Q101 -2 73 2 Q3 -3 -48 7 Q-89 12 -116 -11 Z', '#ebc59a');
    shape(ctx, 'M-101 2 Q-36 26 86 9 M-92 12 Q-23 32 78 18 M-69 19 l31 5 M44 18 l21 -4', null, '#886345', 1.3);
    if (scenery) drawRower(ctx, t);
    ctx.restore();
  }

  function drawRower(ctx, t) {
    const rowing = Math.cos(t * 4.5);
    ellipse(ctx, 8, -55, 9.2, 10, bone);
    shape(ctx, 'M-1 -58 Q2 -69 13 -65 L19 -60 L16 -57 Q10 -59 3 -58 Z', '#a88968');
    shape(ctx, 'M5 -46 Q-6 -43 -14 -22 L-20 -9 L19 -8 Q28 -16 14 -40 Z', '#ab9071', copper, 1);
    const oarEndX = 58 + rowing * 27;
    const oarEndY = 16 + Math.sin(t * 4.5) * 19;
    shape(ctx, `M10 -39 L${26 + rowing * 7} -26 L${40 + rowing * 7} -27`, null, bone, 6);
    shape(ctx, `M${29 + rowing * 7} -40 Q${38 + rowing * 7} -30 ${oarEndX} ${oarEndY}`, null, '#d3a881', 3.7);
    shape(ctx, `M${oarEndX - 2} ${oarEndY - 1} q10 5 11 13 q-6 1 -13 -10 Z`, bone, '#af835f');
    if (oarEndY > 14) {
      shape(ctx, `M${oarEndX - 15} 28 q18 4 41 -2 m-29 7 q15 3 35 -2`, null, '#cadac0a1', 1.2);
    }
  }

  // Clothes, bound bamboo slips and a household utensil: concrete object
  // studies with the original Canvas palette and the actual subject masks.
  function garment(ctx,t,scenery=true) {
    const phase=Math.sin(t*1.65), sx=phase*3, q=Math.max(0,Math.min(1,(t-.2)/2.7)), fold=q*q*(3-2*q);
    if(scenery){
      backdrop(ctx);
      ground(ctx,260);
      shape(ctx,'M136 252 L136 26 L463 26 L463 252',null,'#a39576',5);
      shape(ctx,'M130 34 L469 34 M130 250 H149 M451 250 H470',null,'#dfc5a25c',2);
      shadow(ctx,300,258,111,.48);
    }
    ctx.save();ctx.translate(300+sx,47);ctx.rotate(phase*.025);
    // The empty cross-collar robe hangs freely, both sleeves and overlapping
    // lapels visible. The cloth follows the sway rather than moving rigidly.
    const robe='M-36 7 Q-73 13 -114 43 L-169 112 L-120 147 L-77 98 Q-69 131 -73 182 Q-17 201 72 181 Q67 134 78 98 L120 147 L169 112 L114 43 Q70 13 36 7 Q14 30 0 32 Q-14 30 -36 7 Z';
    const dye=ctx.createLinearGradient(-170,0,160,186);
    dye.addColorStop(0,'#c4a47c');dye.addColorStop(.45,'#866f55');dye.addColorStop(.73,'#a9906d');dye.addColorStop(1,'#cfb28c');
    shape(ctx,robe,dye,bone,2);
    // Two lapels travel inward from separate flaps. The visible hands
    // meet their edges and leave the garment fully overlapping.
    const lx=-31+29*fold,rx=35-47*fold;
    shape(ctx,'M-35 12 Q-17 34 '+lx+' 65 L'+(lx+38*fold)+' 106 L'+(lx+74*fold)+' 180 L'+(lx+50*fold)+' 187 Q'+(lx+11)+' 138 '+(lx-12)+' 83 Q-37 52 -51 24 Z','#b3936f','#e9cfaa',1.4);
    shape(ctx,'M36 7 L52 23 Q38 62 '+rx+' 82 L'+(rx-40*fold)+' 182 L'+(rx-61*fold)+' 181 Q'+(rx-16)+' 103 '+(rx+13)+' 70 Q15 30 36 7 Z','#e3c8a0','#f1dcc0',1.5);
    if(scenery && q<.99){
      const handY=84, l=lx+6, r=rx+7;
      const fade=Math.min(1,(1-q)*6);
      ctx.save();ctx.globalAlpha=fade;
      shape(ctx,'M-294 193 Q-195 165 -134 128 Q-90 99 '+(l-13)+' '+(handY-3)+' L'+(l-9)+' '+(handY+11)+' Q-79 118 -129 148 Q-187 185 -288 219 Z','#8e9b88','#c1b69a',1.5);
      ellipse(ctx,l-7,handY+4,13,8,'#e7bc93');
      shape(ctx,'M'+(l-8)+' '+(handY+1)+' Q'+(l+7)+' '+(handY-8)+' '+(l+12)+' '+(handY+1)+' M'+(l-3)+' '+(handY+7)+' L'+(l+11)+' '+(handY+3),null,'#aa7855',1.2);
      shape(ctx,'M294 193 Q195 165 134 128 Q90 99 '+(r+13)+' '+(handY-3)+' L'+(r+9)+' '+(handY+11)+' Q79 118 129 148 Q187 185 288 219 Z','#8e9b88','#c1b69a',1.5);
      ellipse(ctx,r+5,handY+4,13,8,'#e7bc93');
      shape(ctx,'M'+(r+8)+' '+(handY+1)+' Q'+(r-7)+' '+(handY-8)+' '+(r-12)+' '+(handY+1)+' M'+(r+3)+' '+(handY+7)+' L'+(r-11)+' '+(handY+3),null,'#aa7855',1.2);
      ctx.restore();
    }
    shape(ctx,'M-168 112 L-155 98 L-107 135 L-120 147 Z M169 112 L155 98 L108 135 L120 147 Z','#ecd2aa','#f4ddbc',1);
    shape(ctx,'M-71 179 Q-15 195 72 179 L72 188 Q-18 204 -74 188 Z','#d3b994',bone,1);
    for(let i=0;i<6;i++){
      const x=-57+i*22;shape(ctx,'M'+x+' 111 Q'+(x+phase*3)+' 136 '+(x+Math.sin(t+i)*4)+' 174',null,'#e4c8a455',1.3);
    }
    shape(ctx,'M-137 49 Q-125 70 -89 84 M132 49 Q126 72 90 84',null,'#e9cf9a77',1.4);
    ctx.restore();
  }
  function slipBook(ctx,t,scenery=true) {
    const q=Math.min(1,t/2.6);const eased=q*q*(3-2*q);
    if(scenery){
      backdrop(ctx);
      shape(ctx,'M102 257 L154 72 L446 72 L496 257 Z','#655e4a','#a79577',2);
      for(let i=0;i<8;i++)shape(ctx,'M'+(157+i*41)+' 80 L'+(113+i*53)+' 246',null,'#9d896460',1.2);
      shadow(ctx,300,246,146,.45);
    }
    const spacing=10+18*eased,left=300-4.5*spacing;
    // Ten readable slats move out from a rolled scroll as the two
    // visibly continuous cords straighten across the entire assembly.
    ctx.save();ctx.translate(0,1);
    for(let i=0;i<10;i++){
      const x=left+i*spacing, y=64+3*Math.sin(i*1.7), h=164+6*Math.cos(i*1.4), w=22;
      const grad=ctx.createLinearGradient(x-w/2,0,x+w/2,0);
      grad.addColorStop(0,'#9c7148');grad.addColorStop(.32,'#dfbd87');grad.addColorStop(.75,'#eccd9a');grad.addColorStop(1,'#b08959');
      shape(ctx,'M'+(x-w/2)+' '+(y+4)+' Q'+x+' '+(y-3)+' '+(x+w/2)+' '+(y+4)+' L'+(x+w/2)+' '+(y+h-4)+' Q'+x+' '+(y+h+2)+' '+(x-w/2)+' '+(y+h-4)+' Z',grad,'#dfc49e',1.2);
      shape(ctx,'M'+(x-6)+' '+(y+8)+' L'+(x-7)+' '+(y+h-8),null,'#77553366',1);
      for(let j=0;j<5;j++){
        const yy=y+18+j*27;
        shape(ctx,'M'+(x-4)+' '+yy+' q6 -5 8 2 m-9 3 l7 1 m-5 4 l5 5',null,'#514436a0',1.25);
      }
    }
    for(const y of [108,192]){
      shape(ctx,'M'+(left-14)+' '+y+' H'+(left+9*spacing+15),null,'#59402c',6);
      shape(ctx,'M'+(left-14)+' '+(y-1)+' H'+(left+9*spacing+15),null,'#ccb17d',2.3);
      for(let i=0;i<10;i++)shape(ctx,'M'+(left+i*spacing-10)+' '+(y-3)+' Q'+(left+i*spacing)+' '+(y+5)+' '+(left+i*spacing+10)+' '+(y-3),null,'#694a31',1.4);
    }
    ctx.restore();
  }
  function utilityKnife(ctx,t,scenery=true) {
    const a=-.22-.12*Math.sin(t*1.4);
    if(scenery){
      backdrop(ctx);
      ctx.save();ctx.translate(300,164);
      shape(ctx,'M-197 -83 Q-218 -71 -212 -52 L-203 73 Q-194 85 -178 87 L178 87 Q194 83 203 73 L212 -52 Q218 -71 197 -83 Z','#716148','#c3a17a',2);
      shape(ctx,'M-191 -69 L190 -69 M-190 75 L190 75',null,'#dfbc8966',1.5);
      // Food beside the utensil makes the everyday context explicit.
      ellipse(ctx,109,15,49,21,'#1f2b2360');
      shape(ctx,'M91 -22 Q68 -12 74 21 Q89 52 111 36 Q140 50 154 22 Q161 -5 141 -17 Q126 -32 113 -15 Q101 -31 91 -22 Z','#bda469','#e7c88b',1.5);
      shape(ctx,'M112 -21 Q110 -34 119 -41 M118 -32 Q136 -48 145 -36 Q134 -22 118 -32',null,'#7f935f',2);
      const moved=Math.max(0,Math.min(1,(t-.65)/1.5));
      ctx.save();ctx.translate(33*moved,14*moved);ctx.globalAlpha=.45+.55*moved;
      ellipse(ctx,137,37,24,9,'#cfb28b');
      shape(ctx,'M110 32 Q129 16 156 26 Q162 38 144 45 Q121 48 110 32 Z','#f4d9a3','#bda269',1);
      ctx.restore();
      ctx.restore();
    }
    ctx.save();ctx.translate(230+13*Math.sin(t*1.15),155);ctx.rotate(a);
    if(scenery && t<2.75){
      const fade=Math.min(1,(2.75-t)*4);
      ctx.save();ctx.globalAlpha=fade;
      shape(ctx,'M100 9 Q150 30 212 58 L246 32 Q169 1 115 -13 Z','#8d9a83','#bdb49a',1.5);
      ellipse(ctx,76,2,27,16,'#d8ae85');
      for(let i=0;i<4;i++)shape(ctx,'M'+(63+i*9)+' 12 q-4 -12 2 -19',null,'#a87958',1.5);
      ctx.restore();
    }
    // A still-life silhouette of an ordinary food utensil, no handling,
    // manufacture or weapon detail. The object is isolated in the morph.
    const metal=ctx.createLinearGradient(-98,-30,16,23);
    metal.addColorStop(0,'#acb3a1');metal.addColorStop(.5,'#e2e3cc');metal.addColorStop(1,'#929887');
    shape(ctx,'M11 -23 L-45 -29 Q-93 -25 -129 -5 Q-106 13 -44 19 L11 15 Z',metal,'#ece6d1',1.5);
    shape(ctx,'M9 -22 Q46 -20 94 -16 Q108 -13 109 -2 Q107 12 95 15 L9 16 Z','#846547','#dbc297',1.7);
    shape(ctx,'M23 -14 Q61 -11 98 -9 M25 7 Q62 9 96 5',null,'#bd9768',1.5);
    ctx.restore();
  }
  function harvestYear(ctx,t,scenery=true) {
    const p=Math.sin(t*3), q=Math.cos(t*3), x=251+39*t;
    if(scenery){
      backdrop(ctx);ground(ctx,253);
      for(let i=0;i<18;i++){
        const X=38+i*29,Y=204+Math.sin(i)*7;
        shape(ctx,'M'+X+' 249 q-2 -21 4 -36 M'+X+' 231 l-6 -7 M'+X+' 236 l7 -6',null,'#ac97636b',1.3);
        ellipse(ctx,X+4,Y+10,3,8,'#93805b8c');
      }
      shadow(ctx,x,249,44,.42);
    }
    ctx.save();ctx.translate(x,160+2*q);
    function leg(k){
      const stride=k*21*p, kneeX=k*8*p, y=53-9*Math.max(0,k*q);
      shape(ctx,'M-15 12 Q-9 31 '+(kneeX-7)+' 34 L'+(stride-7)+' '+(y+15)+' Q'+(stride+2)+' '+(y+17)+' '+(stride+9)+' '+(y+12)+' L'+(kneeX+5)+' 31 L16 12 Z','#b99b75','#d0ad80',1);
      shape(ctx,'M'+(stride-8)+' '+(y+12)+' Q'+(stride+12)+' '+(y+13)+' '+(stride+16)+' '+(y+20)+' L'+(stride-10)+' '+(y+20)+' Z','#745941','#c2a07b',1);
    }
    leg(-1);
    // Bent torso supports a sheaf which is visibly resting on the back.
    shape(ctx,'M-32 -37 Q-4 -57 22 -42 Q35 -33 33 -16 L15 -6 L8 31 Q-12 37 -35 20 L-22 -10 L-42 -22 Z','#9a9e87','#cfbea1',1.6);
    shape(ctx,'M-32 -28 Q-9 -43 15 -34 L9 -16 L-10 19',null,'#dcc6ab66',2);
    ellipse(ctx,33,-45,16,18,'#dcb48b');
    shape(ctx,'M17 -48 Q17 -66 34 -65 Q51 -63 48 -48 L43 -51 Q31 -52 17 -48 Z','#564a3a','#a98b6a',1);
    shape(ctx,'M45 -43 L53 -40 L46 -36', '#dcb48b','#ae835f',1.2);
    ellipse(ctx,43,-46,1.7,1.7,'#293127');
    leg(1);
    // Stalk bundle rests across the hunched back, stems and golden ears
    // remain distinct. Both arms wrap around the bundle near its tie.
    ctx.save();ctx.translate(-32,-43);ctx.rotate(-.65+.035*p);
    for(let i=0;i<10;i++){
      const dx=(i-4.5)*10.4, top=-107+Math.abs(i-4.5)*3.7+12*Math.sin(i*2.14);
      shape(ctx,'M'+(dx*.2)+' 55 Q'+(dx*.52)+' -25 '+dx+' '+top,null,'#d3bd7d',1.8);
      shape(ctx,'M'+(dx*.55)+' -18 q-16 -17 -21 -31 q18 8 24 29 Z','#bba66f',null);
      for(let j=0;j<5;j++){
        const yy=top+j*5.7;
        ctx.save();ctx.translate(dx,yy);ctx.rotate(j%2?.58:-.58);
        ellipse(ctx,j%2?3:-3,0,3.3,5.3,j%2?'#d5a45f':'#eed297');
        ctx.restore();
      }
    }
    shape(ctx,'M-20 8 Q0 14 20 6 M-19 14 Q0 20 20 12',null,'#967349',4.2);
    ctx.restore();
    shape(ctx,'M17 -25 Q5 -12 -9 -28 L-24 -48',null,'#dcb48b',11);
    ellipse(ctx,-24,-47,7,5,'#dcb48b');
    shape(ctx,'M-22 -22 Q-31 -6 -42 -30 L-46 -44',null,'#c19e79',9);
    ellipse(ctx,-45,-43,7,5,'#dcb48b');
    ctx.restore();
  }
  function goForth(ctx,t,scenery=true){
    const q=Math.max(0,Math.min(1,t/2.6)), eased=q*q*(3-2*q);
    const x=200+183*eased, y=217-45*Math.sin(q*Math.PI), a=-.18*Math.sin(q*Math.PI);
    if(scenery){
      backdrop(ctx);
      shape(ctx,'M75 238 Q167 230 277 238 T523 236',null,'#c6ad85',2);
      for(let i=0;i<9;i++)ellipse(ctx,104+i*48,248,8+3*(i%2),2.3,'#ad96704d');
      ellipse(ctx,171,232,51,8,'#95ac8050');
      shape(ctx,'M136 231 Q147 221 170 224 Q190 222 214 227 L217 234 Q186 238 141 235 Z','#7f96716d');
      if(q>.4)shape(ctx,'M166 228 L180 228 M172 224 L187 225',null,'#e1c49b88',1.6);
    }
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    // A single foot visibly leaves one place and sets down ahead.
    shape(ctx,'M-21 -109 Q-7 -115 12 -111 L11 -44 Q9 -32 17 -23 Q28 -11 53 -6 Q73 -2 88 5 Q98 12 89 18 Q74 23 42 21 L-19 20 Q-34 16 -32 5 Q-20 -15 -21 -41 Z','#d9b28d','#e9c6a0',1.6);
    shape(ctx,'M-21 -110 Q-1 -115 12 -111 L13 -61 Q-2 -53 -22 -59 Z','#a1a78d','#d8c7a8',1.2);
    shape(ctx,'M-26 10 Q-7 14 45 15 Q69 14 86 12 M66 3 l9 5 m2 -4 l10 6',null,'#9d795c',1.5);
    ctx.restore();
    if(!scenery)shape(ctx,'M127 238 L473 238',null,'#cab08b',3);
  }
  function feather(ctx,t,scenery=true){
    if(scenery){
      backdrop(ctx,true);
      for(let i=0;i<7;i++)shape(ctx,'M'+(60+i*72)+' '+(55+i*25)+' q33 -9 57 1',null,'#d3c9a541',1.3);
      // A recognizable flying bird provides context for the two enlarged feathers.
      // The morph-ready subject remains the two feathers only.
      ctx.save();ctx.translate(405,2);ctx.scale(.37,.37);flyingBird(ctx,t,false);ctx.restore();
    }
    function quill(x,y,a,h,c){
      ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1,h);
      shape(ctx,'M0 -94 C-28 -73 -35 -29 -27 15 L-21 24 L-30 27 Q-25 50 -5 71 Q40 57 45 4 L38 -2 L48 -10 Q44 -68 0 -94 Z',c,'#eadcc2',1.4);
      for(let i=0;i<18;i++){const yy=-75+i*7.7, spread=38*Math.sin(Math.PI*(i+2)/22);shape(ctx,'M0 '+(yy+16)+' Q'+(-spread*.49)+' '+yy+' '+(-spread*.72)+' '+(yy-8)+' M0 '+(yy+16)+' Q'+(spread*.7)+' '+yy+' '+spread+' '+(yy-5),null,i%2?'#c6aa82':'#927e63',1.25);}
      shape(ctx,'M0 -93 Q-3 5 -5 91 L-5 109',null,'#f0dec0',3);ctx.restore();
    }
    const p=Math.sin(t*1.5),move=t*13;quill(240+p*10,113+move,-.39+.11*p,.9,'#dbcaac');quill(362-p*7,107+move,.27+.1*p,.89,'#beaa8a');
  }
  function well(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,259);shadow(ctx,300,260,139,.57);}
    // Timber well seen obliquely: rectangular crossed logs above a visible
    // water opening. Rope and bucket rise from its dark interior.
    shape(ctx,'M181 164 L210 256 L395 256 L419 164 Z','#595945','#b39a72',1.4);
    shape(ctx,'M181 164 L254 119 L420 164 L343 211 Z','#a58a67','#d7ba8e',1.5);
    shape(ctx,'M221 166 L260 142 L380 166 L340 192 Z','#183e43','#d7ba8e',2);
    for(let i=0;i<3;i++)shape(ctx,'M'+(184+i*9)+' '+(183+i*23)+' Q296 '+(202+i*23)+' '+(414-i*8)+' '+(183+i*23),null,'#b49e7f88',1.4);
    function beam(d){shape(ctx,d,'#b08a59','#e3c49a',1.6);}
    beam('M159 160 L244 108 L270 115 L184 172 Z');beam('M329 206 L417 152 L442 159 L354 215 Z');
    beam('M166 157 L172 142 L430 196 L425 211 Z');beam('M219 120 L226 104 L477 159 L471 175 Z');
    const q=Math.min(1,t/2.8);const by=174-100*q;shape(ctx,'M304 10 L304 '+(by-12),null,'#c9ad7d',2.8);
    ellipse(ctx,304,by-3,23,7,'#d5b88b');shape(ctx,'M281 '+(by-3)+' L287 '+(by+34)+' Q304 '+(by+42)+' 321 '+(by+34)+' L327 '+(by-3)+' Z','#aa8353','#d8bc92',1.4);
    ellipse(ctx,304,by-3,20,5,'#719c9d');shape(ctx,'M283 '+(by-3)+' Q302 '+(by-25)+' 325 '+(by-3),null,'#e8d2ab',1.8);
    for(let j=0;j<4;j++)shape(ctx,'M'+(288+j*8)+' '+by+' L'+(292+j*7)+' '+(by+31),null,'#72563f',1.1);
    if(q>.4)for(let i=0;i<4;i++){const yy=by+40+((i*13+t*25)%Math.max(4,153-by-40));if(yy<161)ellipse(ctx,290+i*8,yy,1.9,3.4,'#98c6c2');}
  }
  function cattlePen(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,265);shadow(ctx,300,254,170,.55);}
    function post(x,y,h){shape(ctx,'M'+(x-5)+' '+(y-h)+' L'+(x+5)+' '+(y-h)+' L'+(x+5)+' '+y+' L'+(x-5)+' '+y+' Z','#9b7750','#debf8b',1.2);}
    function rail(points){shape(ctx,'M'+points.map(q=>q.join(' ')).join(' L'),null,'#c19d67',6);}
    rail([[137,123],[195,62],[404,62],[461,123]]);rail([[137,147],[195,86],[404,86],[461,147]]);
    for(const [x,y] of [[137,171],[164,142],[195,110],[265,110],[335,110],[404,110],[432,142],[461,171]])post(x,y,57);
    ctx.save();ctx.translate(70,34);ctx.scale(.78,.78);grazingOx(ctx,t,false);ctx.restore();
    // Side and front rail drawn after the animal to visibly enclose it.
    rail([[137,127],[137,225],[201,244],[260,244]]);rail([[137,151],[137,248],[201,263],[260,263]]);
    rail([[461,127],[461,225],[397,244],[340,244]]);rail([[461,151],[461,248],[397,263],[340,263]]);
    for(const [x,y] of [[137,255],[201,268],[260,268],[461,255],[397,268],[340,268]])post(x,y,64);
    const q=Math.min(1,t/2.55),xx=260+80*q;
    rail([[260,212],[xx,212+30*(1-q)]]);rail([[260,236],[xx,236+23*(1-q)]]);
    if(xx>270)post(xx,257+15*(1-q),55);
  }
  function scene(draw) {
    return {
      draw,
      drawSubject(ctx, time) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        draw(ctx, time, false);
        ctx.restore();
      }
    };
  }

  window.ANCIENT_MEANING_SCENES ??= {};
  Object.assign(window.ANCIENT_MEANING_SCENES, {
    feather: scene(feather),
    well: scene(well),
    "cattle-pen": scene(cattlePen),
    "harvest-year": scene(harvestYear),
    "go-forth": scene(goForth),
    garment: scene(garment),
    "slip-book": scene(slipBook),
    "utility-knife": scene(utilityKnife),
    horse: { draw: gallop, drawSubject: drawGallopingHorse },
    ox: scene(grazingOx),
    sheep: scene(leapingSheep),
    fish: scene(swimmingFish),
    bird: scene(flyingBird),
    shell: scene(rollingShell),
    cauldron: scene(heatedCauldron),
    boat: scene(rowingBoat)
  });
})();
