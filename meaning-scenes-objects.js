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
