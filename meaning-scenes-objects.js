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
  function animalHorn(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);for(let i=0;i<6;i++)shape(ctx,'M'+(60+i*95)+' 280 q8 -25 24 -24',null,'#9fbd8b65',1.4);}
    ctx.save();ctx.translate(300,178);ctx.rotate(Math.sin(t*1.6)*.09);
    // Full animal head establishes what the enlarged horn belongs to.
    if(scenery){
      shape(ctx,'M-70 -38 Q-125 -68 -147 -43 Q-127 -9 -83 0 L-56 8 M70 -38 Q125 -68 147 -43 Q127 -9 83 0 L56 8','#937b60','#d8bc96',2);
      shape(ctx,'M-77 -62 Q0 -83 77 -62 Q91 -27 65 30 L45 81 Q0 96 -45 81 L-65 30 Q-91 -27 -77 -62 Z','#b9a382','#e3c7a2',2);
      ellipse(ctx,-38,-1,5,4,dark);ellipse(ctx,38,-1,5,4,dark);
      ellipse(ctx,0,68,47,23,'#b38b75');ellipse(ctx,-19,66,7,4,dark);ellipse(ctx,19,66,7,4,dark);
    }
    function horn(facing){ctx.save();ctx.scale(facing,1);
      shape(ctx,'M38 -54 C83 -68 121 -100 133 -147 C146 -106 123 -50 64 -30 Q49 -32 38 -54 Z',bone,'#bca884',2);
      for(let i=0;i<4;i++){let x=72+i*13,y=-64-i*14;shape(ctx,'M'+x+' '+y+' q5 3 10 8',null,'#a28b6f',1.6);}
      ctx.restore();}
    if(scenery){
      ctx.save();ctx.globalAlpha=.55;horn(-1);ctx.restore();
    }
    horn(1);
    ctx.restore();
  }
  function herdCattle(ctx,t,scenery=true){
    const q=Math.min(1,t/3.4);const dx=50*q;
    if(scenery){backdrop(ctx);ground(ctx,244);for(let i=0;i<13;i++){const x=370+i*13;shape(ctx,'M'+x+' 240 q-9 -16 -13 -19 M'+x+' 240 q4 -20 12 -26',null,'#a3b7899c',1.6);}}
    ctx.save();ctx.translate(73+dx,47);ctx.scale(.83,.83);grazingOx(ctx,t,false);ctx.restore();
    // Person follows the cow holding a gently raised crook; no striking motion.
    ctx.save();ctx.translate(126+dx,127);
    ellipse(ctx,0,-26,17,20,'#e2c39e');
    shape(ctx,'M-18 -29 Q-13 -50 5 -47 Q20 -44 19 -23 Q6 -40 -16 -28 Z','#473e30');
    shape(ctx,'M-15 -5 Q0 -14 16 -5 L28 55 L-28 55 Z','#8da494','#e5cbae',1.5);
    const walk=Math.sin(t*4)*8;
    shape(ctx,'M-10 53 L-17 '+(86+walk)+' L-23 112 M12 53 L17 '+(85-walk)+' L23 112',null,bone,8);
    shape(ctx,'M-23 112 l-10 1 M23 112 l12 0',null,copper,5);
    const hx=54,hy=14+Math.sin(t*2)*6;
    shape(ctx,'M12 2 Q29 24 '+hx+' '+hy,null,bone,9);ellipse(ctx,hx,hy,6,6,bone);
    shape(ctx,'M-15 2 L-33 32',null,bone,7);
    shape(ctx,'M'+(hx-8)+' '+(hy+36)+' L'+(hx+24)+' '+(hy-54)+' Q'+(hx+29)+' '+(hy-64)+' '+(hx+42)+' '+(hy-60),null,'#d4b481',3.2);
    ctx.restore();
  }
  function cloudVapour(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);
      shape(ctx,'M0 248L80 156 126 196 210 105 288 243 364 165 423 200 518 105 600 220V300H0Z','#28483e','#788b72',1.4);
      shape(ctx,'M0 269L95 216 144 256 220 190 300 265 390 228 466 256 600 191V300H0Z','#44675c');
    }
    const k=14*Math.sin(t*1.1);
    for(let j=0;j<3;j++){
      const y=207-j*58,x=190+j*35+k*Math.cos(j+1),w=165+j*20;
      ctx.save();ctx.translate(x,y);
      shape(ctx,'M-100 8 Q-65 -10 -40 -8 Q-27 -42 7 -25 Q35 -37 52 -16 Q86 -26 91 -4 Q'+w+' -1 '+(w+12)+' 11 Q60 30 -100 8Z',['#91aaa1','#b0c3b9','#d4ded3'][j],'#c4d5cc',1);
      shape(ctx,'M-79 11Q-10 18 66 10Q112 6 '+(w-20)+' 12',null,'#f0ead14d',2);
      ctx.restore();
    }
  }
  function cinnabarMine(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,265);shadow(ctx,300,258,177,.6);}
    shape(ctx,'M120 246L133 62 205 44 284 58 350 34 472 77 488 248Z','#8e775b','#d7b58d',1.8);
    for(let j=0;j<5;j++)shape(ctx,'M136 '+(80+j*39)+'Q230 '+(68+j*30)+' 307 '+(92+j*31)+'T476 '+(87+j*38),null,'#4d4238',2);
    shape(ctx,'M173 240V160Q173 109 228 94Q288 93 305 145V240Z','#2d3430','#ddbb96',2);
    function ore(x,y,r){ctx.save();ctx.translate(x,y);ctx.scale(r,r);shape(ctx,'M-14 3L-8 -12 6 -16 17 -4 11 11 -3 16Z','#b84a3b','#eb9973',1.1);shape(ctx,'M-8 -12L1 0 17 -4M1 0L-3 16',null,'#e5785e',1.1);ctx.restore();}
    for(let i=0;i<7;i++)ore(183+(i%3)*22,159+Math.floor(i/3)*25,1.1);
    const q=Math.min(1,t/2.5),x=218+139*q,y=160+62*q;
    shape(ctx,'M327 222Q393 205 460 222L448 253Q394 271 341 253Z','#9d7950','#d9bb87',2);
    ellipse(ctx,394,223,67,10,'#442f2a');
    for(let i=0;i<5;i++)ore(356+i*15,220+3*Math.sin(i),.7);
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M120 -45L77 -38Q55 -39 36 -21L14 -14Q2 -10 5 -2Q9 3 17 -1L35 -8 15 12Q12 22 23 23L46 7Q61 11 84 0L120 -6Z','#bf9674','#ecd0ac',1.7);
    ore(0,3,1.45);ctx.restore();
  }
  function spindleTurn(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,268);shadow(ctx,300,260,125,.55);}
    // Suspended drop spindle; fingers guide the strand while the whorl rotates.
    const rot=t*4,sy=10*Math.sin(t*1.3);
    ctx.save();ctx.translate(0,sy);
    shape(ctx,'M290 85L305 85 305 237 298 250 290 237Z','#ae8059','#e0bf92',2);
    ellipse(ctx,298,183,61,13,'#b89362');ellipse(ctx,298,179,60,12,'#d0ad77');
    for(let i=0;i<10;i++){const a=rot+i*turn/10;ellipse(ctx,298+Math.cos(a)*47,179+Math.sin(a)*8,4,2,'#72503b');}
    shape(ctx,'M298 90Q286 111 297 127 Q310 140 293 150Q282 166 301 175',null,'#f0dec0',3);
    for(let j=0;j<15;j++)shape(ctx,'M283 '+(140+j*2)+'Q299 '+(136+j*2)+' 316 '+(140+j*2),null,'#dfc2a1',2);
    ctx.restore();
    shape(ctx,'M605 42L481 45Q442 35 416 48L373 64Q358 73 368 84L393 81 357 94Q346 104 357 113L414 91 394 113Q392 125 404 127L442 99Q470 94 492 77L605 79Z','#c39a76','#f0d1a9',1.7);
    shape(ctx,'M365 74Q335 69 324 78L298 '+(90+sy),null,'#eddec0',2.5);
    shape(ctx,'M364 76Q350 70 350 83Q350 91 361 90L376 84',null,'#edcda9',5);
    shape(ctx,'M63 38Q105 3 164 37Q195 72 172 110Q113 137 63 92Z','#b9a889','#e0c7a6',1.4);
    for(let i=0;i<11;i++)shape(ctx,'M'+(78+i*8)+' 40Q'+(98+i*7)+' 65 '+(70+i*10)+' 99',null,'#e6ccb2',2);
    shape(ctx,'M175 73 Q260 42 365 74',null,'#efdfc5',2.4);
  }
  function wideHall(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,265);shadow(ctx,299,247,215,.6);}
    const q=Math.min(1,t/2.9);
    shape(ctx,'M83 232L518 232 549 253 49 253Z','#897d68','#c5b49b',2);
    for(let i=0;i<5;i++){
      const x=101+i*98;
      shape(ctx,'M'+(x-8)+' 102L'+(x+8)+' 102L'+(x+8)+' 232L'+(x-8)+' 232Z','#b88b58','#dec49d',1.4);
      shape(ctx,'M'+(x-19)+' 226H'+(x+19)+'V239H'+(x-19)+'Z','#d1b392','#7a6850',1);
    }
    shape(ctx,'M47 106L112 42Q300 '+(15-4*q)+' 488 42L553 106Q300 93 47 106Z','#987752','#e0c19a',2);
    shape(ctx,'M36 111Q300 92 564 111L547 125H53Z','#a36c4c','#e3bc99',2);
    for(let i=0;i<17;i++){const x=82+i*27;shape(ctx,'M'+(x+10)+' 49Q'+x+' 81 '+(x-15)+' 105',null,'#d6b489',1.2);}
    shape(ctx,'M91 131H509 M91 141H509',null,'#dfb687',3);
    // Open columns expose wide interior; a person crossing gives scale.
    const x=133+270*q;ellipse(ctx,x,184,8,10,'#e9c49f');shape(ctx,'M'+(x-9)+' 195L'+(x-12)+' 218 '+(x+11)+' 218 '+(x+7)+' 195Z','#8eae98','#e1c5a3',1);
    shape(ctx,'M'+(x-4)+' 217L'+(x-10-4*Math.sin(t*6))+' 236M'+(x+4)+' 217L'+(x+10+4*Math.sin(t*6))+' 236',null,'#d3b99b',3.5);
  }
  function basinProfile(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,265);shadow(ctx,300,260,136,.62);}
    const tilt=Math.min(1,t/2.8)*1.38;
    ctx.save();ctx.translate(300,155);ctx.rotate(tilt);
    shape(ctx,'M-145 -16Q-130 57 -52 62L-46 77Q0 86 46 77L52 62Q130 57 145 -16Z','#a38b67','#eccea0',2.2);
    ellipse(ctx,0,-16,145,42,'#caad81');ellipse(ctx,0,-14,133,32,'#53665b');
    ellipse(ctx,0,-12,121,26,'#789483');
    ellipse(ctx,0,-12,103,19,'#90a18b');ellipse(ctx,0,-12,93,16,'#647c69');
    shape(ctx,'M-115 23Q0 58 115 23M-53 62Q0 75 53 62',null,'#e4caa3',2);
    ctx.restore();
  }
  function charcoalBrazier(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,264);shadow(ctx,300,260,155,.57);}
    shape(ctx,'M183 111Q183 211 220 231L380 231Q418 211 418 111Z','#947750','#e8c69a',2);
    for(let i=0;i<4;i++)shape(ctx,'M'+(213+i*55)+' 223L'+(204+i*62)+' 255H'+(226+i*62)+'L'+(235+i*55)+' 223Z','#a28760','#dbc49d',2);
    ellipse(ctx,300,113,118,36,'#c2a77d');ellipse(ctx,300,113,100,26,'#352e29');
    for(let i=0;i<11;i++){const x=225+(i%6)*29,y=100+Math.floor(i/6)*17;
      shape(ctx,'M'+(x-13)+' '+y+'L'+(x-5)+' '+(y-12)+' '+(x+13)+' '+(y-5)+' '+(x+10)+' '+(y+9)+'Z','#704638','#e0814f',2);
      ellipse(ctx,x,y,5+2*Math.sin(t*4+i),3,'#df7650');
    }
    for(let i=0;i<4;i++){const x=233+i*45;ellipse(ctx,x,165,14,19,'#392e29');ellipse(ctx,x,165,8,13,'#c26c42');}
    shape(ctx,'M192 143L129 144Q101 144 106 166Q115 184 195 181M409 143L466 144Q495 144 491 166Q483 184 405 181',null,'#c0a274',5);
    if(scenery)for(let i=0;i<4;i++){const x=247+i*32+8*Math.sin(t+i);shape(ctx,'M'+x+' 87Q'+(x-17)+' 63 '+(x+4)+' 47T'+(x-3)+' 18',null,'#ded7bd66',3);}
  }
  function linkedThreads(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,267);shadow(ctx,300,262,180,.5);}
    // Two silk loops pass through one another, then tighten under tension.
    const q=Math.min(1,t/2.6),L=192-q*45,R=408+q*45;
    shape(ctx,'M0 60L88 72Q126 74 '+L+' 130L'+(L+13)+' 147Q'+(L+19)+' 160 '+(L+4)+' 161L'+(L-16)+' 150Q'+(L-19)+' 177 '+(L-34)+' 165L'+(L-44)+' 137Q89 135 0 121Z','#c39b79','#edc9a2',1.8);
    shape(ctx,'M600 61L512 72Q473 74 '+R+' 130L'+(R-13)+' 147Q'+(R-19)+' 160 '+(R-4)+' 161L'+(R+16)+' 150Q'+(R+19)+' 177 '+(R+34)+' 165L'+(R+44)+' 137Q511 135 600 121Z','#c39b79','#edc9a2',1.8);
    shape(ctx,'M'+L+' 150C'+(L+70)+' 155 213 218 291 191C350 168 253 120 254 168C253 207 346 180 348 143L'+R+' 150',null,'#dfb37b',7);
    shape(ctx,'M'+L+' 152C'+(L+70)+' 157 213 220 291 193C350 170 253 122 254 170C253 209 346 182 348 145L'+R+' 152',null,'#f4dcb0',1.5);
    const k=55-q*18;
    shape(ctx,'M'+(L+2)+' 150 Q205 223 300 185 Q'+(300+k)+' 166 298 147 Q240 132 291 195 Q377 '+(251-37*q)+' '+(R-1)+' 151',null,'#93b6ae',5);
    shape(ctx,'M'+(L+2)+' 152 Q205 225 300 187 Q'+(300+k)+' 168 298 149 Q240 134 291 197 Q377 '+(253-37*q)+' '+(R-1)+' 153',null,'#c8dfcb',1);
  }
  function writtenLaw(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,265);shadow(ctx,300,257,180,.55);}
    shape(ctx,'M99 88H500L535 238H65Z','#856d4e','#d7b995',2);
    for(let i=0;i<9;i++){const x=131+i*30;
      shape(ctx,'M'+x+' 107H'+(x+24)+'L'+(x+29)+' 220H'+(x-2)+'Z','#d4b77f','#f1d5a9',1.2);
      if(i<Math.floor(t*1.2)+3)for(let j=0;j<6;j++){const y=119+j*15;shape(ctx,'M'+(x+5)+' '+y+' l8 1 M'+(x+9)+' '+(y+4)+' l2 5',null,'#34382e',1.4);}
    }
    for(const y of [121,208])shape(ctx,'M124 '+y+'H406',null,'#8c6849',2.8);
    const x=218+Math.min(3,Math.floor(t*1.2))*30,y=124+(t*35%80);
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M156 -210L126 -210L62 -100Q45 -97 33 -78L23 -54Q19 -43 31 -43L44 -58L41 -32Q42 -21 54 -28L68 -52Q91 -59 110 -71Z','#c39b79','#e8c89e',2);
    shape(ctx,'M8 -2L29 -74L35 -72L15 0L10 7Z','#b68a54','#e5c59c',1);
    shape(ctx,'M8 -2L15 0 10 7Z','#242d24');ctx.restore();
    shape(ctx,'M438 151Q470 130 489 151L489 211Q457 230 438 210Z','#b68f64','#e0c69d',1.4);
    for(let i=0;i<6;i++)shape(ctx,'M'+(442+i*8)+' 157v54',null,'#7f6449',1.4);
    shape(ctx,'M438 178H489M438 187H489',null,'#9c6545',2.2);
  }
  function earthenFoundation(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,271);shadow(ctx,300,267,189,.65);}
    shape(ctx,'M108 226L198 184H464L500 226L410 259H133Z','#5a4c3a','#a58d6b',1.4);
    shape(ctx,'M147 227L204 202H455L473 226L407 246H158Z','#b29a76','#e5c79c',1.6);
    const q=Math.min(1,t/2.6);
    for(let i=0;i<Math.min(6,2+Math.floor(q*5));i++){const x=166+i*43;
     shape(ctx,'M'+x+' 221L'+(x+21)+' 208H'+(x+63)+'L'+(x+43)+' 221V237H'+x+'Z','#ac8a64','#d7b08a',1);}
    ctx.save();ctx.translate(234,113);ctx.rotate(.2+q*.75);
    shape(ctx,'M-240 -100L-210 -111 -142 -57Q-119 -60 -110 -47L-106 -30 -120 -25Q-136 -30 -147 -38L-240 -74Z','#c39b79','#edc9a2',1.7);
    shape(ctx,'M-86 -42Q0 -58 87 -6L57 44Q-20 51 -80 15Z','#b28f62','#e9c994',2);
    for(let i=0;i<15;i++)shape(ctx,'M'+(-79+i*10)+' -29L'+(-70+i*8)+' 24',null,'#dec095',1.3);
    for(let i=0;i<5;i++)shape(ctx,'M-75 '+(-26+i*10)+'L72 '+(-4+i*8),null,'#75583f',1.2);
    shape(ctx,'M-71 -27Q-27 -48 38 -25L69 -4Q-2 8 -71 -27Z','#9a7651');
    shape(ctx,'M-76 -32L-113 -49  -121 -36 -83 -12Z','#d7b183','#f1cda4',2);
    ctx.restore();
    if(q>.12)for(let i=0;i<17;i++){let f=(t*2+i*.12)%1;ellipse(ctx,279+f*65+Math.sin(i)*11,143+f*79,2.4,2.1,'#c2aa7b');}
    for(let j=0;j<3;j++)for(let i=0;i<2;i++){const x=392+i*43-(j%2)*10,y=189-j*14;shape(ctx,'M'+x+' '+y+'H'+(x+40)+'V'+(y+14)+'H'+x+'Z','#ba9970','#e3c8a1',1.3);}
  }
  function weepingWillow(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);ground(ctx,254);waterLines(ctx,t,266,2);shadow(ctx,312,252,108,.3);}
    const w=Math.sin(t*1.5);
    shape(ctx,'M258 251 Q290 235 291 192 L289 119 Q299 108 308 120 Q313 171 319 208 Q326 236 347 251 L316 246 Q300 255 281 246 Z','#927b52','#c4a777',1.6);
    for(let i=0;i<5;i++)shape(ctx,'M'+(284+i*8)+' 245 Q'+(300+i*3)+' 181 '+(292+i*5)+' 114',null,'#675c40',1.4);
    for(let i=0;i<9;i++){
      const dir=i<4?-1:1,j=i<4?i:8-i, x=300+dir*(63+j*23), y=37+j*17+(dir===1?9:0), endx=x+dir*(12+j*9)+12*w, endy=218-j*12+(dir===1?13:0);
      shape(ctx,'M300 '+(134-j*4)+' Q'+(300+dir*28)+' '+(y-11)+' '+x+' '+y,null,'#b29465',5-j*.55);
      shape(ctx,'M'+x+' '+y+' Q'+(x+dir*42)+' '+(y+18)+' '+endx+' '+endy,null,'#91ad79',1.9);
      for(let k=1;k<12;k++){
        const q=k/12,xx=(1-q)*(1-q)*x+2*(1-q)*q*(x+dir*42)+q*q*endx, yy=(1-q)*(1-q)*y+2*(1-q)*q*(y+18)+q*q*endy,sgn=k%2?1:-1,sw=sgn*(10+w*2);
        shape(ctx,'M'+xx+' '+yy+' q'+sw+' 3 '+sw+' 16 q'+(-sw*.8)+' -6 '+(-sw)+' -17 Z',k%3?'#b1ca91':'#839f70',null);
      }
    }
    for(let i=0;i<4;i++){const xx=262+i*25,yy=62+((i*23)%36);shape(ctx,'M301 131 Q'+xx+' 82 '+xx+' '+yy,null,'#b29465',2);shape(ctx,'M'+xx+' '+yy+' Q'+(xx+Math.sin(t*1.3)*5)+' '+(yy+44)+' '+(xx+Math.sin(t*1.3+2)*5)+' '+(yy+100),null,'#91ad79',1.4);for(let j=0;j<6;j++){const y=yy+j*17,x=xx+Math.sin(t*1.3+j*.4)*5;shape(ctx,'M'+x+' '+y+' q-8 1 -11 15 q10 -5 11 -15 M'+x+' '+y+' q10 2 12 16 q-10 -5 -12 -16 Z','#a4bd86');}}
  }
  function opposedWings(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);for(let i=0;i<6;i++)shape(ctx,'M'+(20+i*90)+' '+(45+i*34)+'q37 -12 68 1',null,'#d4c9a64d',1.6);}
    const a=.5-.38*Math.min(1,t/2.5);
    function wing(side){ctx.save();ctx.translate(300,133);ctx.scale(side,1);ctx.rotate(-a);
      shape(ctx,'M0 14Q59 -64 124 -48Q181 -39 247 22L210 48 168 58 112 60 65 46 0 30Z','#ac8b69','#ead0ab',2);
      for(let i=0;i<8;i++){const x=43+i*24,y=26+Math.sin(i/8*Math.PI)*13;shape(ctx,'M'+(x-29)+' '+(y-29)+'Q'+(x+22)+' '+(y+11)+' '+(x+20)+' '+(y+48)+'Q'+(x+3)+' '+(y+65)+' '+(x-12)+' '+(y+36)+'Z',i%2?'#be9f7c':'#927d64','#e1c6a4',1.4);}
      for(let i=0;i<6;i++)shape(ctx,'M'+(32+i*30)+' -18Q'+(54+i*30)+' 0 '+(51+i*30)+' 24',null,'#e1c6a4',2.3);
      ctx.restore();
    }
    wing(-1);wing(1);
    shape(ctx,'M282 150Q268 197 282 239L300 224 318 239Q333 197 318 150Z','#856d59','#d6b998',1.5);
    ellipse(ctx,300,131,23,45,'#d4b48c');ellipse(ctx,300,85,17,19,'#c4a37f');shape(ctx,'M290 70L300 50 310 70Z','#e4b774');
  }
  function basinPolish(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,267);shadow(ctx,300,260,135,.58);}
    ctx.save();ctx.translate(245,155);ctx.rotate(1.17);
    shape(ctx,'M-126 -15Q-114 42 -42 49L-38 66Q0 78 38 66L42 49Q114 42 126 -15Z','#ae9369','#edcc99',2);
    ellipse(ctx,0,-15,125,39,'#c5a879');ellipse(ctx,0,-15,112,31,'#597564');ellipse(ctx,0,-15,99,22,'#779383');
    for(let i=0;i<7;i++)shape(ctx,'M'+(-80+i*25)+' '+(-3+i%2*4)+'q14 8 20 0',null,'#bed1bb',2);
    ctx.restore();
    const swing=.28*(1-Math.cos(t*7)),px=392+10*Math.sin(t*7),py=105-12*swing;
    ctx.save();ctx.translate(px,py);ctx.rotate(-.48+swing);
    shape(ctx,'M214 -57L111 -36Q76 -36 49 -15L14 3Q3 12 14 20L38 12Q34 31 48 34L72 14Q104 15 127 -2L214 -9Z','#c19c77','#efd1ab',1.7);
    shape(ctx,'M30 11L-65 48L-70 41L25 3Z','#916b45','#e4b988',2);
    shape(ctx,'M-65 28L-89 38 -78 64 -54 53Z','#b6946d','#d8bd95',2);
    ctx.restore();
  }
  function resonantDrum(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,267);shadow(ctx,250,259,125,.56);}
    shape(ctx,'M202 190L205 251 226 260 226 197M298 190L296 251 276 260 276 197','#947047','#dfbc81',2);
    shape(ctx,'M172 95Q250 70 329 95L329 201Q250 225 172 201Z','#956945','#e1b883',2);
    for(let i=0;i<7;i++)shape(ctx,'M'+(181+i*22)+' 111Q'+(192+i*22)+' 146 '+(181+i*22)+' 191',null,'#b79a6e',2);
    ellipse(ctx,251,98,80,26,'#c7a777');ellipse(ctx,251,98,68,19+3*Math.sin(t*14),'#ead3a5');
    for(let i=0;i<12;i++)ellipse(ctx,180+i*13,107+7*Math.sin(i*Math.PI/11),3,2,'#563f2f');
    const hit=(Math.cos(t*8)+1)/2,x=251+85*hit,y=91-52*hit;
    shape(ctx,'M535 11L467 28Q430 19 405 30L378 50Q367 59 379 69L404 58 394 74Q393 86 405 88L436 66Q463 57 487 53L559 47Z','#c19776','#f0d0ab',2);
    shape(ctx,'M415 59L'+x+' '+y,null,'#b68b5e',7);ellipse(ctx,x,y,11,8,'#d9b486');
    for(let i=0;i<3;i++){const q=(t*1.7+i/3)%1;ctx.save();ctx.globalAlpha=(1-q)*(.25+.75*(1-hit));const xx=350+155*q;shape(ctx,'M'+xx+' '+(93-36*q)+'q'+(28+13*q)+' 56 0 '+(99+30*q),null,'#e5c88e',3);ctx.restore();}
  }
  function harmoniousFamily(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,269);shadow(ctx,300,259,190,.6);
      shape(ctx,'M82 86L300 18 518 86M99 85V244M501 85V244',null,'#a88b65',4.2);
    }
    function diner(x,face,color){ctx.save();ctx.translate(x,0);ctx.scale(face,1);
      ellipse(ctx,0,117,25,29,'#cfaa84');shape(ctx,'M-25 113Q-33 76 2 79Q31 82 27 111L15 101 -22 102Z','#514638','#a68b69',1.3);
      ellipse(ctx,12,116,2.8,2.1,'#3d3a2e');shape(ctx,'M10 131q8 5 14 -2',null,'#79553e',1.6);
      shape(ctx,'M-24 146Q0 134 24 146L42 208L-28 226 -45 191Z',color,'#e6c4a0',1.7);
      shape(ctx,'M-28 202Q-71 218 -54 247L20 253Q50 245 27 229L-4 217Z',color,'#e4c4a0',2);
      shape(ctx,'M17 154Q36 155 45 183L65 177Q77 173 80 182Q81 191 64 195L39 200Q28 195 10 177Z','#c89f7c','#edcda7',1.8);
      ctx.restore();
    }
    diner(138,1,'#9ba58c');diner(462,-1,'#a78569');
    shape(ctx,'M201 209L218 252H382L399 209Z','#99764e','#dcbc91',2);
    ellipse(ctx,300,204,104,25,'#c6a573');ellipse(ctx,300,204,89,18,'#9c865e');
    for(let i=0;i<3;i++){const x=245+i*55;
      shape(ctx,'M'+(x-23)+' 196Q'+(x-18)+' 219 '+x+' 220Q'+(x+18)+' 219 '+(x+23)+' 196Z','#b89465','#f0d0a1',1.4);
      ellipse(ctx,x,196,23,7,'#584c38');for(let j=0;j<6;j++)ellipse(ctx,x-14+j*5,194+Math.sin(j)*2,3,1.8,'#f0dfaf');
    }
    const x=222+Math.min(1,t/2.6)*55;
    shape(ctx,'M220 177Q'+(x-12)+' 166 '+x+' 172L'+(x+12)+' 179Q'+(x+20)+' 188 '+(x+8)+' 190L'+(x-8)+' 183L220 191Z','#c89c77','#ecc8a0',1.5);
    ellipse(ctx,x+11,176,15,7,'#b89465');ellipse(ctx,x+11,174,13,4,'#e7cfa2');
  }
  function highPlatform(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,258);shadow(ctx,310,260,180,.45);shape(ctx,'M30 210 Q84 128 135 208 M465 211 Q515 144 576 220',null,'#93a48655',1.2);}
    shape(ctx,'M160 166 L340 166 L340 250 L160 250 Z','#907d5d','#d2b68a',2);
    shape(ctx,'M340 166 L438 140 L438 222 L340 250 Z','#675d48','#bcaa85',1.4);
    for(let i=0;i<4;i++)shape(ctx,'M'+(164+i*58)+' 170 v76',null,'#bea17c',6);
    for(let i=0;i<3;i++)shape(ctx,'M'+(352+i*37)+' '+(164-i*10)+' v77',null,'#a68c63',5);
    shape(ctx,'M153 166 L345 166 L442 138 L249 136 Z','#c6a276','#dec298',2);
    shape(ctx,'M178 143 L178 90 L326 90 L326 158 L178 158 Z','#7f7556','#d3b68b',1.5);
    shape(ctx,'M326 90 L402 71 L402 137 L326 158 Z','#6d634f','#d1bc91',1.3);
    shape(ctx,'M145 99 L253 41 L434 71 L334 105 L253 67 Z','#be9e73','#e1c8a1',2);
    shape(ctx,'M145 99 L253 41 L334 105 Z','#a98b62','#e1c8a1',2);
    for(let i=0;i<5;i++)shape(ctx,'M'+(181+i*29)+' 103 v50',null,'#bba17a',2);
    ellipse(ctx,252,129,21,27,'#34433b');
    shape(ctx,'M338 172 L445 249 M370 172 L476 249',null,'#8b7653',6);for(let i=0;i<6;i++){let x=342+i*18,y=172+i*13;shape(ctx,'M'+x+' '+y+' l-8 13 h36 l8 -13 Z','#c1a77d','#e2c89d',1);}shape(ctx,'M338 171 L338 252 M445 248 L445 257',null,'#b79a72',5);
    if(scenery){const q=Math.min(1,t/3.2),x=457-100*q,y=240-70*q;ellipse(ctx,x,y-30,7,8,bone);shape(ctx,'M'+x+' '+(y-21)+' l-9 20 h18 Z','#92aa8d',copper,1);shape(ctx,'M'+(x-4)+' '+(y-3)+' l-3 8 M'+(x+4)+' '+(y-3)+' l3 8',null,bone,2.8);}
  }
  function thickness(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,256);}
    // A rough overhanging rock shelters a storage alcove.
    shape(ctx,'M126 249 L136 197 L125 158 L138 115 L130 94 L155 61 L187 48 L208 31 L267 40 L309 28 L379 43 L429 39 L481 83 L452 91 L426 86 L403 98 L239 92 L217 118 L204 143 L208 174 L193 216 L199 250 Z','#88826b','#cbb798',2);
    shape(ctx,'M145 115 Q150 77 188 60 M160 201 L166 127 M221 51 l65 3 M346 69 l62 -3 M137 169 L167 155 L184 177 L170 201 M178 75 L203 89 L215 73 M237 57 l24 25 l33 -14 M365 48 l-22 24 l30 8 M148 223 L169 239',null,'#c2b998',1.6);
    const q=Math.min(1,t/2.8),x=365-45*q;
    shape(ctx,'M132 242 L198 244 L219 238 L461 238 L484 250 L199 255 L132 250 Z','#9a8a6f','#c2ae89',1.7);
    shadow(ctx,x,243,66,.55);
    shape(ctx,'M'+(x-32)+' 134 Q'+(x-11)+' 120 '+(x+32)+' 134 L'+(x+36)+' 155 Q'+(x+77)+' 175 '+(x+62)+' 229 Q'+x+' 259 '+(x-62)+' 229 Q'+(x-77)+' 176 '+(x-36)+' 155 Z','#997854','#dfbd86',2);
    ellipse(ctx,x,133,34,9,'#b69d70');ellipse(ctx,x,132,25,4.5,'#634d35');const lidY=118+Math.min(1,t/2)*13;shape(ctx,'M'+(x-39)+' '+lidY+' Q'+x+' '+(lidY-12)+' '+(x+39)+' '+lidY+' L'+(x+31)+' '+(lidY+5)+' Q'+x+' '+(lidY+10)+' '+(x-33)+' '+(lidY+5)+' Z','#bd9869','#e5c99a',1.2);
    shape(ctx,'M'+(x-60)+' 177 Q'+x+' 189 '+(x+60)+' 177 M'+(x-57)+' 190 Q'+x+' 202 '+(x+57)+' 190',null,'#dabd8d',1.8);
    for(let i=0;i<6;i++)shape(ctx,'M'+(x-48+i*18)+' 203 q3 14 5 19',null,'#b18b62',1.1);
  }
  function springGrowth(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);shape(ctx,'M30 222 Q100 173 185 219 M416 226 Q484 166 570 225',null,'#b0bf8f4d',1.6);shape(ctx,'M70 246 Q199 229 300 243 Q440 227 530 246 L548 279 L52 279 Z','#695943','#b5a17c',1.3);for(let i=0;i<32;i++)ellipse(ctx,77+i*14,251+i*11%23,2+i%3,1.5,'#a18e6b');}
    const p=Math.min(1,t/3.1),sy=89-26*p;
    ellipse(ctx,323,sy,35,35,'#e9c18a');for(let i=0;i<12;i++){const a=i*turn/12;shape(ctx,'M'+(323+Math.cos(a)*42)+' '+(sy+Math.sin(a)*42)+' L'+(323+Math.cos(a)*49)+' '+(sy+Math.sin(a)*49),null,'#e9c18a',1.5);}
    for(let i=0;i<5;i++){const x=145+i*77,h=25+p*(46+i%3*17),y=239-h;
      shape(ctx,'M'+x+' 239 Q'+(x-13)+' '+(y+32)+' '+x+' '+y,null,'#aac28a',3.6);
      for(let j=0;j<3;j++){const b=y+j*17,side=j%2?1:-1,d=(19+j*8)*(.4+.6*p)*side;shape(ctx,'M'+x+' '+b+' Q'+(x+d)+' '+(b-17)+' '+(x+d*1.5)+' '+(b-2)+' Q'+(x+d)+' '+(b+9)+' '+x+' '+b+' Z','#a6c18b','#c8d5a2',1);}
    }
  }
  function deepPool(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);
      shape(ctx,'M0 235L57 91 122 143 197 78 254 159 347 71 399 122 495 84 600 219V300H0Z','#4b5f54','#839482',1.5);
      shape(ctx,'M0 256L106 179 154 166 180 225 427 225 439 151 526 147 600 230V300H0Z','#849182');
    }
    ctx.save();ctx.translate(300,191);ctx.scale(1,.47);
    const pool=ctx.createRadialGradient(19,19,18,0,0,216);pool.addColorStop(0,'#103538');pool.addColorStop(.46,'#284f52');pool.addColorStop(.8,'#648f88');pool.addColorStop(1,'#9ab39c');
    shape(ctx,'M-212 -1Q-209 -112 -92 -177Q41 -244 161 -143Q240 -50 200 53Q162 191 43 210Q-92 221 -181 119Z',pool,'#b8c4a8',2);ctx.restore();
    for(let i=0;i<6;i++){const q=(t*.6+i/6)%1;ctx.save();ctx.globalAlpha=(1-q)*.73;shape(ctx,'M'+(300-140*q)+' '+(196-55*q)+'Q'+(300-20*q)+' '+(178-55*q)+' '+(300+112*q)+' '+(196-55*q),null,'#cfdbc3',2);ctx.restore();}
    // Layered visible rocks on the shallow rim give the water depth a scale.
    for(const [x,y,r] of [[115,147,23],[143,117,14],[455,132,22],[482,183,16],[140,244,19],[440,247,26]]){ctx.save();ctx.translate(x,y);ctx.scale(r/20,r/20);shape(ctx,'M-24 11L-19 -9 -4 -19 17 -12 25 7 10 17 -11 16Z','#7c8170','#c2c0a6',1.6);ctx.restore();}
    if(scenery)for(let i=0;i<5;i++){const x=80+i*10;shape(ctx,'M'+x+' 243Q'+(x+Math.sin(t+i)*7)+' 220 '+(x-3)+' 204',null,'#a1ae7c',2.7);}
  }
  function suburbanFarm(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,264);shape(ctx,'M0 166L80 111 161 145 235 80 338 142 435 104 600 167V300H0Z','#617964');
      for(let i=0;i<3;i++){const x=55+i*46;shape(ctx,'M'+x+' 135L'+(x+23)+' 117L'+(x+47)+' 135V166H'+x+'Z','#84795d','#c6bb93',1);}}
    shape(ctx,'M155 139H470L554 271H67Z','#85694e','#d6b48a',2);
    for(let i=0;i<6;i++){const lx=171+54*i,bx=91+88*i;shape(ctx,'M'+lx+' 146Q'+((lx+bx)/2-5)+' 204 '+bx+' 266',null,'#c3a07e',3);}
    for(let j=0;j<4;j++){const y=169+j*25;shape(ctx,'M'+(140-j*16)+' '+y+'H'+(486+j*15),null,'#9b815d',1.5);}
    const x=252+20*t, y=181;ellipse(ctx,x,y-69,13,17,'#d3ab82');shape(ctx,'M'+(x-15)+' '+(y-71)+'Q'+x+' '+(y-103)+' '+(x+13)+' '+(y-70)+'Z','#665448');
    shape(ctx,'M'+(x-14)+' '+(y-52)+'Q'+(x+11)+' '+(y-61)+' '+(x+18)+' '+(y-30)+'L'+(x+29)+' '+(y+5)+'H'+(x-15)+'Z','#a7a48c','#dec59d',1.8);
    shape(ctx,'M'+(x-8)+' '+(y+6)+'L'+(x-18-5*Math.sin(t*4))+' '+(y+38)+' h14 M'+(x+13)+' '+(y+5)+'L'+(x+24+5*Math.sin(t*4))+' '+(y+38)+' h14',null,'#e0bd92',5);
    const h=x+40+12*Math.sin(t*3);
    shape(ctx,'M'+(x+13)+' '+(y-47)+'Q'+(x+24)+' '+(y-31)+' '+h+' '+(y-33),null,'#d4ab82',7);
    shape(ctx,'M'+(x-4)+' '+(y-37)+'L'+(x+28)+' '+(y-19),null,'#e0b88e',6);
    ellipse(ctx,x+30,y-15,25,9,'#c8ac77');shape(ctx,'M'+(x+5)+' '+(y-15)+'L'+(x+14)+' '+y+'H'+(x+46)+'L'+(x+55)+' '+(y-15)+'Z','#b49a6c','#e0c58d',1.2);
    for(let i=0;i<10;i++){const q=(t*2+i*.12)%1;ellipse(ctx,h+q*29,y-31+q*46,2,1.8,'#d7c493');}
    for(let i=0;i<10;i++)ellipse(ctx,155+i*30,244+(i%2)*9,3,2,'#d2bd8a');
  }
  function fullGrainHead(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,271);for(let i=0;i<8;i++){const x=35+i*77;shape(ctx,'M'+x+' 271Q'+(x+15)+' 183 '+(x+4)+' 144',null,'#667e54',2.6);}}
    function panicle(x,y,bend,scale){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.rotate(bend);
      shape(ctx,'M0 168Q-26 72 0 -4Q30 -35 92 20',null,'#b5ab67',5.5);
      shape(ctx,'M-8 87Q-94 40 -120 -2Q-88 52 -8 104Z','#8e9a5a','#d0bf87',1.5);
      shape(ctx,'M-13 122Q56 60 99 62Q53 106 -13 135Z','#788c52','#d0bf87',1.2);
      for(let i=0;i<11;i++){const gx=20+i*8,gy=-17+Math.pow(i/10,2)*45;
        shape(ctx,'M'+gx+' '+gy+'Q'+(gx-20)+' '+(gy-17)+' '+(gx-10)+' '+(gy-30)+'Q'+(gx+8)+' '+(gy-23)+' '+gx+' '+gy+'Z','#d7b474','#f2d398',1.2);
        shape(ctx,'M'+gx+' '+gy+'Q'+(gx-12)+' '+(gy+15)+' '+(gx+1)+' '+(gy+31)+'Q'+(gx+19)+' '+(gy+15)+' '+gx+' '+gy+'Z','#cfa566','#efd198',1.2);
      }
      ctx.restore();
    }
    panicle(231,95,.12+.08*Math.sin(t*1.7),1.05);panicle(373,118,-.13+.07*Math.cos(t*1.7),.86);
  }
  function huaiRiverWalk(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);shape(ctx,'M0 115L99 63 176 103 280 49 367 107 463 70 600 129V300H0Z','#617e68','#779382',1.3);}
    shape(ctx,'M0 173Q150 111 295 139Q451 150 600 87V202Q449 293 296 232Q138 181 0 269Z','#689b98','#bed0b7',2);
    for(let i=0;i<4;i++){const dy=i*19,k=19*Math.sin(t+i);shape(ctx,'M0 '+(182+dy)+'Q'+(150+k)+' '+(136+dy)+' 298 '+(148+dy)+'Q450 '+(190+dy)+' 600 '+(111+dy),null,'#d3ded0',1.6);}
    shape(ctx,'M0 161Q154 95 291 128Q451 146 600 77',null,'#b0a683',6);
    const x=108+76*t,y=110+18*Math.sin(x/145),a=8*Math.sin(t*5),b=-a;
    ctx.save();ctx.translate(x,y);ellipse(ctx,0,-58,12,14,'#d1ab89');shape(ctx,'M-12 -58Q-17 -79 1 -77Q14 -75 12 -58Z','#685547');
    shape(ctx,'M-12 -44Q4 -49 13 -40L18 -9 -18 -9Z','#b29973','#e3c7a0',1.5);
    shape(ctx,'M-7 -10L'+(-13+a)+' 15h11 M6 -10L'+(12+b)+' 15h11',null,'#e1c9a2',4);
    shape(ctx,'M-8 -41L'+(-16-a*.4)+' -19M8 -41L'+(19-b*.4)+' -20',null,'#d1ab89',4);
    ctx.restore();
    if(scenery){for(let i=0;i<5;i++){const tx=54+i*117,ty=90+12*Math.sin(i);shape(ctx,'M'+tx+' '+ty+'v39 M'+tx+' '+(ty+8)+'l-13 10 M'+tx+' '+(ty+19)+'l15 -12',null,'#967b5b',3);ellipse(ctx,tx-9,ty+1,16,12,'#82976d');ellipse(ctx,tx+10,ty-4,18,14,'#99af86');}
    for(let i=0;i<7;i++){const x=48+i*77,y=265+8*Math.sin(i);shape(ctx,'M'+x+' '+y+'Q'+(x+3)+' '+(y-18)+' '+(x-7)+' '+(y-28)+'M'+x+' '+y+'Q'+(x+12)+' '+(y-18)+' '+(x+18)+' '+(y-20),null,'#aec08a',2);}}
  }
  function headFirst(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,268);shadow(ctx,290,258,90,.54);}
    // Side-on person and a distinct, bright profile rather than the frontal
    // outstretched shape in 天. The face is the focus of this early form.
    shape(ctx,'M267 139L313 139 330 207 280 220 251 193Z','#a9a189','#dcc9a6',2);
    shape(ctx,'M280 216L270 254H299L307 219M314 215L323 254H351L336 239 330 207',null,'#dec5a0',8);
    shape(ctx,'M278 149Q282 181 318 191L341 173',null,'#c6a380',9);ellipse(ctx,341,173,5,7,'#e5c09d');
    ctx.save();ctx.translate(288,93);ctx.scale(.82,.82);ctx.rotate(-.12*Math.min(1,t/2.3));
    shape(ctx,'M-25 46L-28 27Q-46 9 -42 -18Q-40 -49 -9 -61Q25 -72 46 -40Q53 -24 51 -7L64 4 52 12 52 24Q47 42 22 44L18 58 -24 58Z','#d3aa85','#f1d2aa',2);
    shape(ctx,'M-39 12Q-57 -24 -31 -54Q-12 -71 17 -62Q43 -57 48 -35Q27 -45 6 -32Q-9 -28 -16 -9Z','#6a5745','#a98e6e',1.8);
    ellipse(ctx,-5,0,10,12,'#bc936f');shape(ctx,'M-7 -4q13 2 0 11',null,'#8c624a',1.6);
    shape(ctx,'M28 -13Q37 -17 45 -10',null,'#443c31',2.5);ellipse(ctx,40,-9,3,2.6,'#302b24');
    shape(ctx,'M38 24L50 23',null,'#976a4c',1.8);
    if(scenery){const a=Math.min(1,t/2.8);ctx.globalAlpha=.5+.4*a;shape(ctx,'M-48 4Q-74 -58 -11 -74Q52 -88 76 -21',null,'#e4c18a',3);ctx.globalAlpha=1;}
    ctx.restore();
  }
  function merchantCowries(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,268);shadow(ctx,300,256,176,.6);}
    shape(ctx,'M138 163L217 113 469 143 390 190Z','#ac8b58','#e2c294',2.2);
    shape(ctx,'M138 163L390 190V253L138 226Z','#977748','#d8b989',2.2);shape(ctx,'M390 190L469 143V208L390 253Z','#766044','#cba976',2);
    shape(ctx,'M162 162L222 129 442 147 381 176Z','#3e3328','#d3b17e',2);
    const q=Math.min(1,t/2.4);
    ctx.save();ctx.translate(217,113);ctx.rotate(-.5-q*.38);
    shape(ctx,'M-79 49L-56 -33 198 -33 252 34 173 82Z','#a68558','#e5c594',2);
    for(let i=0;i<7;i++)shape(ctx,'M'+(-37+i*34)+' -28L'+(-60+i*34)+' 42',null,'#c0a376',1.4);ctx.restore();
    function cowrie(x,y,r){ctx.save();ctx.translate(x,y);ctx.scale(r,r);ellipse(ctx,0,0,10,6,'#dfc69c');shape(ctx,'M-8 0Q0 -4 8 0M-5 -2v4M-1 -3v6M3 -3v6',null,'#8b7558',.85);ctx.restore();}
    for(let i=0;i<12;i++)cowrie(216+(i%6)*28,143+Math.floor(i/6)*14,1);
    const x=402-137*q,y=43+108*q;
    ctx.save();ctx.translate(x,y);shape(ctx,'M190 -60L113 -44Q67 -46 30 -25L9 -12Q-4 -6 6 4L28 0 14 15Q15 26 27 22L55 4Q84 8 106 -4L190 -19Z','#c69e7d','#eecba4',1.8);cowrie(4,6,1.5);ctx.restore();
  }
  function companionCups(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,270);shadow(ctx,300,263,192,.57);}
    shape(ctx,'M192 213Q300 186 408 213L392 256H208Z','#9b7a52','#d2b48b',2);ellipse(ctx,300,211,108,22,'#bc9f6e');
    function diner(x,side,color){ctx.save();ctx.translate(x,0);ctx.scale(side,1);ellipse(ctx,0,120,23,28,'#d6ae86');shape(ctx,'M-24 116Q-26 85 -1 87Q25 86 24 111L4 101Z','#615142','#b19774',1.3);ellipse(ctx,12,119,2.7,2,'#483b30');
      shape(ctx,'M-21 146Q6 138 26 156L42 204Q30 215 -22 217L-40 184Z',color,'#e3c9a6',1.8);
      shape(ctx,'M-20 206Q-64 226 -44 253H32Q56 242 24 224L0 213Z',color,'#e2c3a0',2);
      shape(ctx,'M14 158Q29 165 43 188L61 181Q71 181 76 190L49 205Q34 205 22 190Z','#d0a780','#e6c8a2',1.5);ctx.restore();}
    diner(139,1,'#9ba788');diner(461,-1,'#b38d71');
    const q=Math.min(1,t/2.7),cy=191-q*22;
    function cup(x,y){shape(ctx,'M'+(x-21)+' '+(y-7)+'Q'+(x-12)+' '+(y+21)+' '+x+' '+(y+23)+'Q'+(x+12)+' '+(y+21)+' '+(x+21)+' '+(y-7)+'Z','#c1a172','#e6c99b',1.6);ellipse(ctx,x,y-7,21,7,'#6b5240');ellipse(ctx,x,y-7,15,4,'#996d4a');}
    cup(225,cy);cup(375,cy);shape(ctx,'M202 191L212 '+(cy+5)+' M398 191L388 '+(cy+5),null,'#dab38f',7);
    shape(ctx,'M269 186Q246 163 266 133L283 117H317L334 133Q354 163 331 186Z','#a38b5f','#e5c59a',2);
    ellipse(ctx,300,115,24,8,'#6e5946');shape(ctx,'M278 137Q300 146 322 137M267 174Q300 183 333 174',null,'#dfc49d',2);
  }
  function thousandCounters(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,277);shadow(ctx,300,270,235,.64);}
    // Each rectangular tray really contains 10 × 10 small counters. Ten
    // trays enter in two rows, so this scene actually depicts 1,000 items.
    const total=Math.min(10,Math.floor(t*4)+1);
    for(let i=0;i<10;i++){
      const x=57+(i%5)*98,y=47+Math.floor(i/5)*103,dy=i<total?0:9;
      ctx.save();ctx.translate(x,y+dy);ctx.globalAlpha=i<total?1:.28;
      shape(ctx,'M-4 -4H85V85H-4Z','#a58c64','#e2c89b',1.8);shape(ctx,'M0 0H81V81H0Z','#504a3b','#bba47c',1);
      if(i<total)for(let j=0;j<100;j++){const xx=5+(j%10)*7.7,yy=5+Math.floor(j/10)*7.7;ellipse(ctx,xx,yy,2.8,2.4,'#dfcfa8');shape(ctx,'M'+(xx-1.5)+' '+yy+'h3',null,'#806f53',.6);}
      ctx.restore();
    }
  }
  function airyCorridor(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,258);}
    // Section through a semi-subterranean dwelling, showing an open through-corridor.
    shape(ctx,'M80 232 Q98 154 153 126 L153 101 L300 52 L462 100 L462 130 Q518 157 535 232 L492 245 L108 245 Z','#89785a','#b69e7c',2);
    shape(ctx,'M145 103 L302 37 L465 103 L441 116 L300 67 L169 116 Z','#bb986a','#ddc095',2);
    shape(ctx,'M174 132 L426 132 L426 230 L174 230 Z','#d9ba82','#e7d3af',1.5);
    shape(ctx,'M176 230 L176 145 Q197 120 218 145 L218 227 Z','#3a493a','#d2b486',2);
    shape(ctx,'M382 230 L382 145 Q402 120 426 145 L426 227 Z','#3a493a','#d2b486',2);
    shape(ctx,'M218 166 L382 166 L382 230 L218 230 Z','#596657','#d1b587',1.4);
    shape(ctx,'M218 168 L382 168 L382 182 L218 182 Z','#ac936b','#d6bb91',1.4);
    shape(ctx,'M231 171 v59 M368 171 v59',null,'#c4aa82',4);
    if(scenery){const px=215+145*Math.min(1,t/3.3);roadPerson(ctx,px,217,t,'#b0b6a0',.42);}
    for(let i=0;i<7;i++)shape(ctx,'M'+(221+i*25)+' 229 L'+(215+i*27)+' 171',null,'#b7976c',1.35);
    for(let i=0;i<4;i++){const x=166+(i*69+t*58)%264,y=182+i*9;shape(ctx,'M'+x+' '+y+' q20 -5 36 1',null,'#cbe4ca',2);}
    if(scenery){shape(ctx,'M82 233 Q94 225 104 234 M494 236 Q512 222 527 235',null,'#9cbd85',2);}
  }
  function floodMemory(ctx,t,scenery=true){
    if(scenery){backdrop(ctx,true);shape(ctx,'M20 162 Q99 88 180 154 M417 151 Q480 86 580 161',null,'#afbfa089',2);}
    const q=Math.min(1,t/3.15),sy=105+65*q;
    ellipse(ctx,305,sy,43,43,'#edc18b');
    for(let i=0;i<3;i++){const y=180-q*34+i*30;shape(ctx,'M74 '+y+' Q122 '+(y-22)+' 171 '+y+' T268 '+y+' T365 '+y+' T462 '+y+' T535 '+y+' L535 261 L74 261 Z',i===0?'#557e79':i===1?'#709c91':'#83aea1',i===0?'#b4cbb3':'#a3cabb',2.2);}
    for(let i=0;i<9;i++){const x=105+(i*49+t*28)%400,y=172-q*30+i%3*22;shape(ctx,'M'+x+' '+y+' q15 -8 35 1',null,'#c1d8c3',1.4);}
  }
  function roadPerson(ctx,x,y,t,color='#a1b297',scale=1){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    ellipse(ctx,0,-75,13,16,bone);shape(ctx,'M-13 -76 Q-14 -92 0 -94 Q12 -92 13 -75 Q0 -85 -13 -76 Z','#4b4335');
    shape(ctx,'M-11 -57 L11 -57 L20 -13 L-20 -13 Z',color,'#dec49b',1.3);
    const d=Math.sin(t*5)*14;
    shape(ctx,'M-9 -13 L-10 '+(-5-d*.15)+' L'+(-9-d)+' 24 M9 -13 L10 '+(-5+d*.15)+' L'+(9+d)+' 24',null,bone,6);
    shape(ctx,'M'+(-9-d)+' 24 h8 M'+(9+d)+' 24 h8',null,copper,3.5);
    shape(ctx,'M-8 -53 L-22 '+(-32+d*.3)+' M8 -53 L22 '+(-34-d*.3),null,bone,5);ctx.restore();
  }
  function walkToward(ctx,t,scenery=true){
    const pathY=u=>251+13*Math.sin(u*Math.PI)-62*u*u;
    if(scenery){backdrop(ctx);const road=Array.from({length:25},(_,i)=>{const u=i/24;return [137+341*u,pathY(u)];});shape(ctx,'M'+road.map(([x,y])=>x+' '+(y-10)).join(' L')+' L'+road.reverse().map(([x,y])=>x+' '+(y+10)).join(' L')+' Z','#716b51','#b5a77c',1.3);}
    shape(ctx,'M439 189 L439 114 L514 114 L514 189 Z','#a58861','#d1b78c',2);
    shape(ctx,'M425 119 L476 88 L531 119 Z','#cbb18b','#e4cba5',2);
    shape(ctx,'M465 189 v-36 Q477 138 490 153 v36 Z','#314239',bone,1.5);
    const q=Math.min(1,t/3.4),x=137+331*q,scale=1-.5*q,y=pathY(q)-24*scale;
    if(scenery)for(let i=0;i<8;i++){let u=i/8;if(u>q-.06)continue;ellipse(ctx,137+341*u,pathY(u)+(i%2?3:-3),5-u*2,2.4-u,'#d5ba8566');}
    roadPerson(ctx,x,y,t,'#a1b297',scale);
  }
  function settledHome(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,258);}
    shape(ctx,'M156 250 L156 102 L441 102 L441 250 Z','#998367','#dcc29a',2);
    shape(ctx,'M130 110 L298 40 L467 110 Z','#b99d76','#e2c9a5',2);
    shape(ctx,'M185 250 L185 140 L278 140 L278 250 Z','#405043','#c9a77b',3);
    shape(ctx,'M333 139 L411 139 L411 213 L333 213 Z','#293c34','#d2b586',2);
    shape(ctx,'M371 139 v74 M333 175 h78',null,'#cbb088',2);
    const q=Math.min(1,t/3.4),x=105+119*q,y=229;
    if(q<.77)roadPerson(ctx,x,y,t,'#8ba08e',.9);
    else{const f=Math.min(1,(q-.77)/.2);ellipse(ctx,x,151+f*28,11,13,bone);shape(ctx,'M'+(x-9)+' '+(166+f*25)+' l18 0 l13 27 h-43 Z','#8ba08e',copper,1);shape(ctx,'M'+(x-12)+' '+(192+f*25)+' l-17 17 h18 M'+(x+12)+' '+(192+f*25)+' l15 17 h-18',null,bone,5);}
    if(scenery)shape(ctx,'M195 247 h72',null,'#b99767',4);
  }
  function officialHall(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,255);}
    shape(ctx,'M108 107 L300 39 L492 107 Z','#bb9b70','#ecd2a9',2);
    shape(ctx,'M132 111 v126 M468 111 v126 M125 236 h350',null,'#c6ac82',8);
    function clerk(x,y,flip){ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ellipse(ctx,0,-38,15,18,bone);shape(ctx,'M-15 -40 Q-17 -58 0 -59 Q15 -55 15 -40 Z','#695a40');shape(ctx,'M-15 -18 L15 -18 L25 29 L-25 29 Z','#8caa97','#dccaab',1.3);shape(ctx,'M-14 28 l-17 17 h22 M14 28 l17 17 h-22',null,bone,5);shape(ctx,'M7 -13 Q30 -3 45 12',null,bone,6);ctx.restore();}
    clerk(184,187,1);clerk(419,187,-1);clerk(300,150,1);
    shape(ctx,'M218 181 L373 181 L401 203 L194 203 Z','#b79b73','#e7cda5',2);
    shape(ctx,'M194 203 v39 M401 203 v39',null,'#b59a73',6);
    const q=Math.min(1,t/3.2),x=232+84*q;
    shape(ctx,'M'+x+' 182 l56 -4 l8 16 l-56 5 z','#cab37f','#ead4a9',1.2);
    shape(ctx,'M192 174 Q214 173 '+(x+5)+' 188 M409 172 Q388 179 '+(x+59)+' 188',null,bone,5);ellipse(ctx,x+5,188,4,3,bone);ellipse(ctx,x+59,188,4,3,bone);
    for(let i=0;i<5;i++)shape(ctx,'M'+(x+3+i*8)+' 183 l5 12',null,'#796444',1);
  }
  function servePlate(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,258);}
    // A person carries a food tray as service, one interpretation of the character.
    const q=Math.min(1,t/3.3),x=151+144*q,y=228;
    shape(ctx,'M373 148 L474 148 L474 241 L373 241 Z','#917351','#d8b88a',1.6);
    shape(ctx,'M360 140 L482 140 L482 154 L360 154 Z','#ba9e71','#e2c79a',1.5);
    ellipse(ctx,445,105,18,22,bone);shape(ctx,'M428 95 Q444 72 461 95 L461 107 Q442 91 428 111 Z','#443d30');shape(ctx,'M429 127 L462 127 L480 181 L414 181 Z','#a4ad90','#e1c79a',1.3);
    const reach=Math.max(0,(q-.65)/.35);shape(ctx,'M430 133 Q415 159 '+(413-26*reach)+' '+(163+11*reach)+' M461 134 Q448 162 '+(430-12*reach)+' '+(161+10*reach),null,bone,7);
    ctx.save();ctx.translate(x,y);ellipse(ctx,0,-88,16,19,bone);shape(ctx,'M-16 -88 Q-14 -109 1 -108 Q18 -104 17 -85 Z','#4f4334');shape(ctx,'M-18 -66 L16 -66 L26 -11 L-27 -11 Z','#8da494','#d4bba0',1.5);
    const walk=Math.sin(t*4.5)*11;shape(ctx,'M-10 -12 L'+(-13-walk)+' 24 M10 -12 L'+(13+walk)+' 24',null,bone,8);shape(ctx,'M'+(-13-walk)+' 24 h11 M'+(13+walk)+' 24 h11',null,copper,4);
    shape(ctx,'M-10 -54 Q17 -27 41 -48 M13 -57 Q37 -25 85 -48',null,bone,8);
    shape(ctx,'M31 -51 Q62 -45 93 -51 L89 -44 Q62 -31 36 -44 Z','#b99259','#eaca9b',1.7);ellipse(ctx,57,-54,17,8,'#7e9f79');ellipse(ctx,74,-51,9,6,'#d3b17a');ctx.restore();
  }
  function greatBell(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,268);shadow(ctx,300,262,160,.62);}
    for(const x of [146,438]){shape(ctx,'M'+(x-12)+' 47H'+(x+12)+'V250H'+(x-12)+'Z','#9c825a','#e2c498',2);shape(ctx,'M'+(x-32)+' 245H'+(x+32)+'V260H'+(x-32)+'Z','#b09973','#e2c49e',1.7);}
    shape(ctx,'M117 27H468V51H117Z','#b29159','#e3c697',2);
    const ring=.025*Math.sin(t*8);
    ctx.save();ctx.translate(292,69);ctx.rotate(ring);
    shape(ctx,'M-10 -20H10V14H-10Z','#ad9368','#e0c6a0',2);
    shape(ctx,'M-19 12Q-29 30 -59 34Q-79 74 -87 150L-61 178Q0 154 61 178L87 150Q79 74 59 34Q29 30 19 12Z','#9aa184','#d3c6a0',2.5);
    shape(ctx,'M-62 54H62M-77 119H77 M-86 148Q0 134 86 148',null,'#d2c59d',2.6);
    for(let i=0;i<3;i++)for(let j=0;j<5;j++)ellipse(ctx,-44+j*22,66+i*18,4.6,4.6,'#b7ae8e');
    shape(ctx,'M-42 130Q0 115 42 130L49 148Q0 135 -49 148Z','#798675','#beb999',1.4);
    ctx.restore();
    const q=(1+Math.cos(t*7))/2,x=367+34*q,y=190-23*q;
    shape(ctx,'M600 92L523 103Q489 96 463 113L436 130Q428 137 438 146L458 140 447 157Q449 169 462 162L497 142Q517 140 540 127L600 123Z','#bb936f','#e9caa4',1.7);
    shape(ctx,'M463 138L'+x+' '+y,null,'#b48c58',8);ellipse(ctx,x,y,12,10,'#d6b680');
    if(scenery)for(let i=0;i<3;i++){const k=(t*1.4+i/3)%1;ctx.save();ctx.globalAlpha=(1-k)*.75;shape(ctx,'M'+(381+80*k)+' '+(117-25*k)+'q'+(36+7*k)+' 50 0 '+(94+32*k),null,'#e2ca93',2.7);ctx.restore();}
  }
  function savoryFish(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,262);shadow(ctx,300,252,175,.63);}
    shape(ctx,'M122 181Q300 147 478 181L448 243Q300 276 152 243Z','#aa8c68','#e0c5a1',2);ellipse(ctx,300,182,178,39,'#c7af85');ellipse(ctx,300,184,161,31,'#716b50');
    const q=Math.min(1,t/2.1),y=99+q*72;
    ctx.save();ctx.translate(290,y);
    shape(ctx,'M-114 -10Q-94 -46 -37 -43Q28 -53 88 -14L128 -42 113 -4 130 32 88 14Q32 46 -35 40Q-87 37 -114 -10Z','#a6a895','#ead3ac',1.8);
    shape(ctx,'M-70 -37Q-91 -11 -70 25',null,'#6d7464',3);ellipse(ctx,-91,-14,5.8,4.8,'#453d2d');
    shape(ctx,'M-113 -7L-102 -1',null,'#716551',2);shape(ctx,'M-8 -38L21 -60 47 -35', '#b3ae92','#e0c8a0',1.3);
    for(let j=0;j<3;j++)for(let i=0;i<8;i++)shape(ctx,'M'+(-55+i*17)+' '+(-28+j*21)+'q16 8 0 16',null,'#d0c8a9',1.2);
    shape(ctx,'M0 -2Q33 16 1 23Z','#78867c','#d5c7a3',1.2);ctx.restore();
    // Long spatula supports the fish to the plate before withdrawing.
    const shift=q>.9?Math.min(350,(t-1.89)*245):0;
    shape(ctx,'M'+(291+shift)+' '+(y+23)+'H'+(427+shift)+'Q'+(444+shift)+' '+(y+35)+' '+(427+shift)+' '+(y+44)+'H'+(291+shift)+'Z','#bc9b69','#e5c59b',1.4);
    shape(ctx,'M'+(410+shift)+' '+(y+30)+'L600 '+(y+4),null,'#b2936c',6);
    if(q>.7&&scenery)for(let i=0;i<4;i++){const xx=219+i*45;shape(ctx,'M'+xx+' '+(y-32)+'q-13 -20 0 -39 t0 -32',null,'#ddd3b77a',2.2);}
  }
  function spreadingWater(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,272);
      for(let i=0;i<13;i++){const x=(i*137+37)%585,y=42+(i*41)%240;ellipse(ctx,x,y,3+(i%3),1.8,'#c0ac7b66');}
    }
    shape(ctx,'M258 8H344L354 118H568V187H358L374 285H225L240 187H27V118H246Z','#aa9b7c','#e1c6a0',1.8);
    for(const [x,y] of [[58,40],[434,39],[65,209],[432,210]]){shape(ctx,'M'+x+' '+(y+31)+'l43 -33 43 33v44h-86Z','#7e775d','#b0a17d',1.2);shape(ctx,'M'+(x-6)+' '+(y+32)+'l49 -40 49 40Z','#a08760','#c3ad87',1.2);shape(ctx,'M'+(x+34)+' '+(y+46)+'h18v29h-18Z','#50493d','#aa9675',1);for(let j=0;j<5;j++)shape(ctx,'M'+(x+14+j*15)+' '+(y+16)+'l-6 15',null,'#cbb38c',1.1);}
    const q=Math.min(1,t/2.9),xx=78+q*187,yy=107+q*106;
    shape(ctx,'M278 10Q267 72 267 132Q'+(300-xx/2)+' '+(141-q*16)+' '+(300-xx)+' 142L'+(300-xx)+' 168Q'+(300-xx/2)+' 174 270 164L260 '+yy+'Q300 '+(yy+20)+' 341 '+yy+'L330 165Q'+(300+xx/2)+' 174 '+(300+xx)+' 166V141Q'+(300+xx/2)+' 130 330 133L324 10Z','#7ca9a1','#c3ddd0',1.8);
    for(let i=0;i<3;i++){const off=i*12;shape(ctx,'M'+(283+off)+' 18Q'+(276+off)+' 95 '+(283+off)+' '+yy,null,'#d7e5d4',1.8);}
    for(let i=0;i<3;i++)shape(ctx,'M'+(300-xx+13)+' '+(147+i*6)+'Q300 '+(140+i*8)+' '+(300+xx-13)+' '+(147+i*6),null,'#d6e7d8',1.4);
  }
  function shadingEyes(ctx,t,scenery=true){
    if(scenery){backdrop(ctx);ground(ctx,269);
      const light=ctx.createRadialGradient(492,48,5,492,48,90);light.addColorStop(0,'#ebcd89');light.addColorStop(1,'#e8bc7400');ctx.fillStyle=light;ctx.fillRect(390,0,210,130);}
    shape(ctx,'M212 207Q300 178 388 207L453 270H147Z','#a19c84','#e2c5a1',2);
    shape(ctx,'M274 188L274 211Q300 228 326 211L326 188Z','#c7a17a','#edcdaa',2);
    ellipse(ctx,300,119,68,91,'#d5ad85');shape(ctx,'M236 98Q214 40 258 19Q301 -1 348 24Q382 54 364 100L342 60Q310 40 286 55L259 98Z','#625344','#b09b78',2);
    ellipse(ctx,233,124,9,15,'#bd9672');ellipse(ctx,367,124,9,15,'#bd9672');
    for(const x of [275,325]){shape(ctx,'M'+(x-17)+' 110Q'+x+' 99 '+(x+17)+' 110Q'+x+' 121 '+(x-17)+' 110Z','#efe1c6','#9d8063',1.4);ellipse(ctx,x+6,110,4.5,5,'#454338');shape(ctx,'M'+(x-18)+' 94Q'+x+' 86 '+(x+17)+' 94',null,'#79604c',3);}
    shape(ctx,'M301 110L294 141 307 144M280 161Q300 169 320 160',null,'#9c7354',2);
    const q=Math.min(1,t/2.3);
    function hand(sign){ctx.save();ctx.translate(300,0);ctx.scale(sign,1);const y=174-103*q;
      shape(ctx,'M-240 269L-174 269Q-143 '+(y+65)+' -120 '+(y+20)+'L-66 '+(y-3)+'Q-47 '+(y-9)+' -35 '+(y-3)+'Q-29 '+(y+4)+' -41 '+(y+11)+'L-79 '+(y+24)+'Q-93 '+(y+38)+' -106 '+(y+42)+'L-136 269Z','#c69f7d','#efd2ac',2);
      for(let i=0;i<3;i++)shape(ctx,'M'+(-68+i*10)+' '+(y+3)+'L'+(-47+i*5)+' '+(y+7),null,'#a47556',1.1);ctx.restore();}
    hand(1);hand(-1);
  }
  // 29 December: five independently composed educational scenes.
  const obj29Ease=(t,start,dur)=>{let a=Math.max(0,Math.min(1,(t-start)/dur));return a*a*(3-2*a)};
  function obj29Sleeve(ctx,x0,y0,x,y,side,color){
    const h=x+side*22;
    shape(ctx,`M${x0} ${y0-24} Q${(x0+h)/2} ${y0-15} ${h} ${y-9} L${h} ${y+18} Q${(x0+h)/2} ${y0+31} ${x0} ${y0+34} Z`,color,'#d2c4a2',2);
    shape(ctx,`M${h} ${y-8} Q${x+side*6} ${y-13} ${x} ${y-5} L${x-side*9} ${y+1} Q${x-side*14} ${y+8} ${x-side*4} ${y+12} L${h} ${y+17} Z`,'#d4ad86','#f1d4a6',1.4);
    shape(ctx,`M${x+side*10} ${y+6} q${-side*8} 2 ${-side*14} -1`,null,'#92765c',1.5);
  }
  function obj29Person(ctx,x,y,side,older,coat) {
    ctx.save();ctx.translate(x,y);ctx.scale(side,1);
    shape(ctx,'M-36 30 Q-5 5 30 30 Q44 83 46 133 L-48 133 Q-45 71 -36 30 Z',coat,'#d2b58e',2);
    shape(ctx,'M-28 25 L7 69 24 24 M5 69 L5 133',null,'#b9ae93',3);
    shape(ctx,'M-42 99 Q0 110 41 96 L42 107 Q0 119 -42 111 Z','#816d54','#c9ac75',1.5);
    shape(ctx,'M-10 13 L-10 32 10 36 19 10 Z','#dab18c','#f0d1a9',1.5);
    shape(ctx,'M-22 -36 Q4 -54 22 -29 L25 -10 36 -3 24 5 Q23 29 5 28 Q-24 26 -25 0 Z','#d9b28e','#eed7af',1.5);
    shape(ctx,'M-26 3 Q-38 -15 -26 -37 Q-7 -58 13 -44 Q30 -39 24 -25 L9 -32 -6 -19 -16 -3 Z',older?'#b8b5a1':'#51483d');
    ellipse(ctx,18,-8,2.7,1.8,'#4c4031');
    shape(ctx,'M24 13 l-9 0',null,'#a77a5d',1.5);
    if(older)shape(ctx,'M9 22 Q17 30 25 16 Q25 35 15 42 Q3 35 3 25 Z','#c7c6b4','#e0d8be',1);
    ctx.restore();
  }
  function variantChange(ctx,t,scenery=true){
    const p=obj29Ease(t,.35,1.35),r=obj29Ease(t,1.8,1.15),x=250+p*70;
    if(scenery){backdrop(ctx);ground(ctx,252);shape(ctx,'M111 53H489 M125 54V225 M480 54V225',null,'#bca78626',5);ellipse(ctx,300,258,230,12,'#101a1688');}
    obj29Person(ctx,126,117,1,true,'#899783');obj29Person(ctx,474,117,-1,false,'#b69b77');
    shape(ctx,'M205 220 H395 L375 243 H224 Z','#896f50','#e1c394',2);
    shape(ctx,'M226 241 L221 262 M372 241 L377 262',null,'#8f795b',9);
    obj29Sleeve(ctx,147,173,x-12-r*70,178-r*18,-1,'#899783');
    obj29Sleeve(ctx,452,176,x+31+(1-p)*93,182,1,'#b69b77');
    // The single tablet visibly transfers to the younger official's palm.
    ctx.save();ctx.translate(x,173);ctx.rotate(-.10+.18*p);
    shape(ctx,'M-49 -11 Q-50 -17 -42 -17 L48 -17 Q53 -12 49 12 L-48 12 Z','#c29a69','#eed5a0',2);
    shape(ctx,'M-28 -7 L-28 7 M-16 -7 L-16 7 M-4 -7 L-4 7 M8 -7 L8 7 M20 -7 L20 7',null,'#6c5439',1.8);
    ctx.restore();
  }
  function obj29Grain(ctx,x,y,scale,fill='#c4a371'){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    shape(ctx,'M-37 40 Q-49 8 -26 -27 L-17 -40 -28 -51 H27 L15 -37 Q45 5 38 41 Q0 59 -37 40 Z',fill,'#e7c795',2);
    shape(ctx,'M-23 -39 Q0 -30 23 -39 M-23 -33 Q0 -24 23 -33',null,'#725936',3);
    shape(ctx,'M-18 -29 Q-31 11 -23 34 M22 -28 Q30 11 23 36',null,'#8f704b',2);
    ctx.restore();
  }
  function variantLevy(ctx,t,scenery=true){
    const p=obj29Ease(t,.3,1.6),r=obj29Ease(t,1.9,1.0),x=170+102*p,y=177+23*p;
    if(scenery){backdrop(ctx);ground(ctx,257);ellipse(ctx,300,258,234,10,'#101a1688');}
    obj29Person(ctx,94,112,1,false,'#a5a98a');
    obj29Person(ctx,496,112,-1,true,'#a28d72');
    shape(ctx,'M189 212 H421 L401 236 H209 Z','#846b4e','#d4b486',2);
    shape(ctx,'M214 236 L208 263 M399 236 L404 263',null,'#927654',9);
    obj29Grain(ctx,335,173,.72);
    obj29Grain(ctx,381,182,.56,'#a68b65');
    obj29Grain(ctx,x,y-32,.84);
    obj29Sleeve(ctx,113,164,x-30-r*66,y-7-r*14,-1,'#a5a98a');
    // Register on the desk, and the collector reaches across to acknowledge arrival.
    shape(ctx,'M376 202 L429 193 446 213 386 220 Z','#b19467','#e2c696',1.5);
    for(let i=0;i<5;i++)shape(ctx,`M${385+i*8} ${202-i*1.3} l9 10`,null,'#604d35',1.3);
    obj29Sleeve(ctx,472,167,420-55*r,191,1,'#a28d72');
  }
  function variantDrawPattern(ctx,t,scenery=true){
    const f=obj29Ease(t,.15,2.65),theta=Math.PI*2*f-Math.PI*.6;
    if(scenery){backdrop(ctx);ellipse(ctx,300,240,232,21,'#0d181399');}
    // Angled silk painting surface and naturally continuous ink path beneath the brush.
    shape(ctx,'M90 76 L427 59 519 226 151 252 Z','#a38a64','#d3b58a',3);
    shape(ctx,'M112 85 L417 70 490 214 163 235 Z','#e5d6af','#f0dfbc',2);
    shape(ctx,'M160 107 L403 96 452 198 193 215 Z',null,'#bd987052',1.4);
    const px=a=>300+(95+14*Math.cos(a*5))*Math.cos(a),py=a=>151+(50+7*Math.cos(a*5))*Math.sin(a);
    ctx.beginPath();
    for(let i=0;i<=Math.max(1,Math.floor(100*f));i++){
      const a=-Math.PI*.6+Math.PI*2*i/100,x=px(a),y=py(a);
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.lineWidth=5;ctx.strokeStyle='#3f5e50';ctx.stroke();
    const x=px(theta),y=py(theta);
    obj29Sleeve(ctx,530,36,x+40,y-73,1,'#899783');
    shape(ctx,`M${x+48} ${y-103} L${x+52} ${y-100} L${x+5} ${y-9} L${x} ${y-12} Z`,'#95734e','#e6c38c',1.5);
    shape(ctx,`M${x+5} ${y-9} Q${x-1} ${y-12} ${x} ${y} Q${x+8} ${y-3} ${x+5} ${y-9} Z`,'#34493c');
    ellipse(ctx,x+24,y-61,11,6,'#d7ae88');
  }
  function variantEquipped(ctx,t,scenery=true){
    const p=obj29Ease(t,.25,1.55),r=obj29Ease(t,1.75,1.25);
    if(scenery){backdrop(ctx);ground(ctx,254);ellipse(ctx,300,252,210,14,'#101a1688');}
    // Everyday readiness: a prepared pack, folded cloth, gourd and secured travel bundle.
    shape(ctx,'M167 178 L383 159 468 235 224 249 Z','#a18b67','#d9bf8a',2);
    for(let i=0;i<8;i++)shape(ctx,`M${180+i*18} ${179-i*1.5} L${232+i*22} ${242-i*1.3}`,null,'#68563d',1.1);
    obj29Grain(ctx,350,146,.77,'#a1ab8e');
    shape(ctx,'M342 109 Q353 91 365 107 M330 138 Q309 148 314 178 M370 135 Q390 147 382 178',null,'#6b6045',6);
    let gx=185+82*p,gy=87+103*p;
    shape(ctx,`M${gx-8} ${gy-35} Q${gx-29} ${gy-25} ${gx-14} ${gy-10} Q${gx-42} ${gy+2} ${gx-21} ${gy+30} Q${gx} ${gy+44} ${gx+21} ${gy+30} Q${gx+42} ${gy+2} ${gx+14} ${gy-10} Q${gx+29} ${gy-25} ${gx+8} ${gy-35} Z`,'#bd9359','#ecc390',2);
    shape(ctx,`M${gx-12} ${gy-29} Q${gx} ${gy-23} ${gx+13} ${gy-29} M${gx-12} ${gy-33} v-8 h24 v8`,null,'#66533a',3);
    shape(ctx,'M375 191 L425 182 449 210 399 221 Z','#cfb68b','#ebd4a8',2);
    shape(ctx,'M382 196 L433 187 M389 204 L441 195',null,'#685941',1.7);
    obj29Sleeve(ctx,63,87,gx-5-r*65,gy-38-r*48,-1,'#8e9d83');
    obj29Sleeve(ctx,533,101,383-23*r,132+3*r,1,'#b19c78');
  }
  function variantCasket(ctx,t,scenery=true){
    const p=obj29Ease(t,.25,1.7),r=obj29Ease(t,2.0,1.2);
    if(scenery){backdrop(ctx);ellipse(ctx,300,241,191,14,'#101a1688');}
    // Representative mirror casket, a later well attested sense of 函: a containing case.
    shape(ctx,'M171 153 L403 137 458 203 208 225 Z','#614b37','#d7bb8e',3);
    shape(ctx,'M184 162 L394 150 438 196 215 213 Z','#302d27','#a98e61',2);
    shape(ctx,'M171 154 L208 225 458 203 456 227 207 251 170 180 Z','#95764d','#d3b58a',2.4);
    shape(ctx,'M208 225 L458 203 456 227 207 251 Z','#9a754b','#ebc999',1.6);
    for(let i=0;i<8;i++)shape(ctx,`M${219+i*28} ${231-i*2.2} l12 -7 10 5 -11 9 Z`, '#c2a06c');
    let mx=245+61*p,my=50+133*p;
    // The panel rotates toward the box front; its visible free edge travels downward.
    const lx=183+25*r,rx=426+32*r,ly=41+184*r,ry=26+177*r;
    function lid(){
      shape(ctx,`M171 153 L403 137 ${rx} ${ry} ${lx} ${ly} Z`,'#a18055','#e7c99c',3);
      shape(ctx,`M187 150 L387 136 ${rx-18} ${ry+9} ${lx+12} ${ly+8} Z`,null,'#d4b085',1.5);
    }
    if(r===0)lid();
    ctx.save();ctx.translate(mx,my);ctx.scale(1,.38+.24*(1-p));
    ellipse(ctx,0,0,75,75,'#9da996');
    ellipse(ctx,0,0,69,69,'#718d80');ellipse(ctx,-9,-11,57,53,'#9cafa0');
    shape(ctx,'M-53 20 Q-4 -43 50 -30 M-40 43 Q17 -19 61 -18',null,'#d1decb',3.5);
    ctx.restore();
    obj29Sleeve(ctx,92,72,mx-73-r*45,my-2-r*55,-1,'#849782');
    if(r>0)lid();
    obj29Sleeve(ctx,541,63,rx,ry+4,1,'#b1a080');
  }

  function variantOrchid(ctx,t,scenery=true){
    const p=obj29Ease(t,.2,1.6),r=obj29Ease(t,1.8,1.2);
    if(scenery){backdrop(ctx);ground(ctx,252);ellipse(ctx,300,253,188,11,'#101a1688');}
    obj29Person(ctx,365,115,-1,false,'#b69f82');
    const x=180+100*p,y=194-52*p;
    // A flowering orchid held by its stem, praised and worn for its scent in the cited passage.
    shape(ctx,`M${x} ${y+41} Q${x-14} ${y-15} ${x-3} ${y-74}`,null,'#c0b783',4);
    for(let i=0;i<4;i++){
      const h=17+i*14,side=i%2?1:-1,len=35+i*10;
      shape(ctx,`M${x-6} ${y+28-i*8} Q${x+side*len} ${y+h-53} ${x+side*(len+31)} ${y+4-h} Q${x+side*len} ${y+22-i*6} ${x-6} ${y+28-i*8} Z`,i%2?'#72947d':'#96ac8b','#b9c29a',1);
    }
    for(let j=0;j<3;j++){
      let fx=x-4+(j===1?29:-23),fy=y-75+j*15;
      shape(ctx,`M${x-3} ${y-71+j*14} Q${fx} ${fy+10} ${fx} ${fy}`,null,'#7c9a80',2.2);
      for(let k=0;k<5;k++){
        let a=k*Math.PI*2/5;
        ctx.save();ctx.translate(fx,fy);ctx.rotate(a);
        shape(ctx,'M0 0 Q-11 -9 -4 -21 Q0 -26 6 -21 Q12 -9 0 0 Z','#ead9ab','#c29f75',1.1);ctx.restore();
      }
      ellipse(ctx,fx,fy,5.5,4,'#c08b61');
    }
    obj29Sleeve(ctx,340,171,x+1,y+35,1,'#b69f82');
    if(r>.15){
      for(let i=0;i<2;i++)shape(ctx,`M${x+30} ${y-70+i*9} Q${x+39+9*r} ${y-84+i*9} ${x+48+14*r} ${y-71+i*9}`,null,'#cfc7a188',1.3);
    }
  }
  function variantAdmonish(ctx,t,scenery=true){
    const p=obj29Ease(t,.25,1.45),r=obj29Ease(t,1.75,1.25);
    if(scenery){backdrop(ctx);ground(ctx,252);ellipse(ctx,300,256,216,10,'#101a1677');}
    obj29Person(ctx,113,114,1,true,'#8b9980');
    obj29Person(ctx,490,114,-1,false,'#b19d82');
    // Open bamboo book on the lectern, warning transmitted through writing.
    shape(ctx,'M200 194 L402 194 434 226 167 226 Z','#9c805b','#e4c89a',2);
    shape(ctx,'M184 225 L177 257 M415 225 L422 257',null,'#927657',9);
    const w=60+140*p;
    for(let i=0;i<12;i++){
      if(i*17>w)continue;let xx=202+i*17;
      shape(ctx,`M${xx} 132 L${xx+13} 132 L${xx+22} 214 L${xx+7} 214 Z`,'#c6ac79','#ead7a7',1.6);
      for(let j=0;j<4;j++)shape(ctx,`M${xx+4+j*1.8} ${145+j*15} l7 5 -4 3`,null,'#584f3d',1.1);
    }
    shape(ctx,`M205 145 L${205+w} 145 M210 202 L${210+w} 202`,null,'#736040',2);
    obj29Sleeve(ctx,142,158,212+p*93,151-15*r,-1,'#8b9980');
    // Listener extends one palm, the older speaker gestures to the admonition.
    obj29Sleeve(ctx,470,175,437-36*r,202,1,'#b19d82');
    if(r>.45)shape(ctx,`M${159+8*r} 103 q17 -13 27 1 M${166+8*r} 115 q13 -8 23 1`,null,'#c4b999',1.6);
  }
  function variantEarCord(ctx,t,scenery=true){
    const p=obj29Ease(t,.25,1.55),r=obj29Ease(t,1.9,1.05),x=405-119*p,y=104+58*p;
    if(scenery){backdrop(ctx);ellipse(ctx,290,258,126,10,'#101a1677');}
    // Close profile, linked ear ornament in view. Thread and pendant travel together.
    shape(ctx,'M164 276 Q138 222 171 184 Q146 128 181 72 Q224 30 287 39 Q352 48 368 103 L368 124 397 144 371 154 Q373 185 347 205 Q333 223 306 225 L320 276 Z','#cfa782','#ead2ac',2.2);
    shape(ctx,'M174 190 Q123 120 159 62 Q184 24 249 18 Q329 15 351 75 Q333 64 313 58 Q276 55 268 104 L231 135 Q198 177 191 206 Z','#625745','#a08a6b',2);
    shape(ctx,'M280 112 Q246 84 223 112 Q204 146 222 176 Q236 192 252 166 Q248 137 272 143 Q283 133 280 112 Z','#d6ae8c','#f0d8b4',2.5);
    shape(ctx,'M249 119 Q228 113 227 140 Q226 152 238 157 M247 141 Q239 144 241 155',null,'#997355',3);
    ellipse(ctx,349,121,4,2.5,'#564635');shape(ctx,'M370 174 L354 172',null,'#9d6d50',2);
    shape(ctx,'M169 260 Q221 239 269 257 L309 277 H164 Z','#9fa98b','#d4c8a4',2);
    let cy=150+20*p,px=x-48;
    // A thread loops through the pendant and is brought to the ear.
    shape(ctx,`M${x} ${y} Q${px-6} ${cy-32} ${px} ${cy} Q${px-12} ${cy+20} ${px} ${cy+26} Q${px+11} ${cy+16} ${px} ${cy} Q${px+16} ${cy-17} ${x} ${y}`,null,'#e4bc85',3.3);
    const ringY=cy+39;
    ellipse(ctx,px,ringY,13,15,'#b1c6a1');ellipse(ctx,px,ringY,8,9,'#475b4c');
    obj29Sleeve(ctx,549,65,x+113*r,y-82*r,1,'#b49e7c');
  }

  function exactMoonScribe(ctx,t,scenery=true){
    const p=obj29Ease(t,.12,2.6);
    if(scenery){backdrop(ctx,true);shape(ctx,'M0 173 L62 122 111 171 Q156 102 206 155 L274 125 340 171 408 113 476 171 531 144 600 188 V300H0 Z','#20372f');ground(ctx,260);ellipse(ctx,401,257,126,10,'#101a1666');}
    // Waxing illuminated rim changes continuously. An ancient calendrical record is written beneath.
    const R=59,mx=205,my=91;
    ellipse(ctx,mx,my,R,R,'#35463d');
    ctx.save();ctx.beginPath();ctx.arc(mx,my,R,-Math.PI/2,Math.PI/2);
    for(let i=0;i<=50;i++){let a=Math.PI/2-i*Math.PI/50;ctx.lineTo(mx+(1-1.75*p)*R*Math.cos(a),my+R*Math.sin(a));}
    ctx.closePath();ctx.fillStyle='#e9d9b3';ctx.fill();ctx.restore();
    shape(ctx,'M272 188 L473 153 544 230 320 266 Z','#6f5b43','#c6ae83',3);
    shape(ctx,'M288 186 L466 157 520 225 329 253 Z','#8e7551','#cfb083',2);
    for(let i=0;i<9;i++){
      const x=299+i*18,y=188-i*2.5;
      shape(ctx,`M${x} ${y} l13 -2 40 59 -15 3 Z`,'#cfb17b','#e5c997',1.3);
      if(i<Math.round(8*p))shape(ctx,`M${x+9} ${y+12} l8 9 -6 2 m11 9 l7 8 -5 2`,null,'#604d35',1.3);
    }
    let hx=328+132*p,hy=235-15*p;
    obj29Sleeve(ctx,551,100,hx+26,hy-56,1,'#a6a68c');
    shape(ctx,`M${hx+36} ${hy-89} L${hx+40} ${hy-87} L${hx+3} ${hy-5} L${hx} ${hy-8} Z`,'#9a7b51','#d4bc90',1.4);
    shape(ctx,`M${hx} ${hy-8} Q${hx-1} ${hy-1} ${hx} ${hy} Q${hx+6} ${hy-3} ${hx+3} ${hy-5} Z`,'#26332b');
  }
  function exactBedside(ctx,t,scenery=true){
    const p=obj29Ease(t,.3,1.7),r=obj29Ease(t,1.9,1.0);
    if(scenery){backdrop(ctx);ground(ctx,264);ellipse(ctx,300,264,218,9,'#101a1677');}
    shape(ctx,'M87 211 H486 L473 237 H79 Z','#876e4d','#e2c194',2);
    shape(ctx,'M102 237 L94 263 M464 237 L470 263',null,'#896d4c',12);
    shape(ctx,'M105 194 L439 192 486 212 H87 Z','#c4b08a','#e4c9a0',2);
    // A patient reclines on the raised bed and holds the painful belly.
    shape(ctx,'M144 181 Q181 159 224 152 Q282 128 324 160 L398 183 435 217 H142 Z','#9eab91','#d7cba8',2);
    shape(ctx,'M141 175 L116 163 Q92 159 90 138 Q85 121 110 110 Q145 102 160 132 L169 142 160 154 Q162 172 145 174 Z','#d5ad86','#e9cea6',2);
    shape(ctx,'M90 135 Q77 111 108 101 Q138 97 152 121 Q123 111 113 124 L101 143 Z','#625344');
    shape(ctx,'M133 139 Q141 144 146 138',null,'#85624b',2);
    shape(ctx,'M116 178 Q141 168 172 180 L185 205 H100 Z','#a38b66','#d8bb8f',2);
    shape(ctx,`M182 167 Q209 168 ${235+12*p} ${176-7*p} l24 -5 q12 4 0 12 l-27 6 Q202 197 176 182 Z`,'#b4c0a3','#dfd2b0',1.5);
    ellipse(ctx,264+12*p,174-7*p,12,7,'#d6ab87');
    shape(ctx,`M338 170 Q310 158 ${286-12*p} ${165+2*p} q-15 3 -8 12 Q313 184 332 183 Z`,'#b3c0a4','#e3d3ad',2);
    ellipse(ctx,277-12*p,172+2*p,9,6,'#d6ad89');
    // A concerned attendant comes close to ask about the pain, no treatment demonstration.
    obj29Person(ctx,474,102,-1,true,'#ad987a');
    obj29Sleeve(ctx,452,155,413-22*r,177,1,'#ad987a');
  }
  function exactFinishedRobe(ctx,t,scenery=true){
    const p=obj29Ease(t,.25,1.5),r=obj29Ease(t,1.85,1.2);
    if(scenery){backdrop(ctx);ellipse(ctx,300,254,205,13,'#101a1677');}
    shape(ctx,'M105 86 L476 86 522 240 78 240 Z','#8f7855','#d2b689',2);
    shape(ctx,'M117 101 L462 101 495 224 H96 Z','#bdab82','#ddc8a2',1.5);
    const foldL=145+106*p,foldR=455-106*p,top=110+43*r;
    shape(ctx,`M258 108 Q278 98 288 109 L312 109 Q325 98 343 108 L${foldR} 135 ${foldR-6} 185 348 171 356 221 H244 L252 171 ${foldL+6} 185 ${foldL} 135 Z`,'#a7b59a','#e2d2af',2.3);
    shape(ctx,`M258 111 L298 147 342 111 M298 147 L298 ${221-r*61}`,null,'#728b77',3);
    shape(ctx,`M253 172 Q300 166 347 172 M245 211 H355`,null,'#d6c59d',2);
    // Crossed seam mark remains visible while sleeves fold in and body folds upward.
    shape(ctx,`M282 161 l34 32 M316 161 l-34 32`,null,'#76624b',3);
    if(r>0){
      shape(ctx,`M244 221 L356 221 L${350-5*r} ${221-74*r} L${250+5*r} ${221-74*r} Z`,'#b6c1a6','#e7d6b2',2);
      shape(ctx,`M259 ${221-72*r} L340 ${221-72*r}`,null,'#78907d',2.5);
    }
    obj29Sleeve(ctx,45,42,foldL+15+5*r,146+51*r,-1,'#a68d70');
    obj29Sleeve(ctx,555,42,foldR-15-5*r,145+51*r,1,'#899b85');
  }
  function exactEndMusic(ctx,t,scenery=true){
    const p=obj29Ease(t,.2,2.3),r=obj29Ease(t,2.5,.65),x=190+180*p;
    if(scenery){backdrop(ctx);ground(ctx,263);ellipse(ctx,300,262,215,8,'#101a1677');}
    // Seated musician plays a guqin, then hands lift away and the last notes subside.
    obj29Person(ctx,292,86,1,false,'#a2ac93');
    shape(ctx,'M100 180 Q128 160 181 163 L454 163 Q481 169 491 181 L474 211 H110 Z','#926d4c','#e3c197',2);
    shape(ctx,'M115 182 Q144 168 173 172 H445 Q467 166 481 181 L468 199 H126 Z','#b68e60','#e4c28e',2);
    shape(ctx,'M133 211 L130 254 M461 211 L464 254',null,'#806748',10);
    for(let i=0;i<7;i++){shape(ctx,`M133 ${175+i*3.5} L463 ${175+i*3.5}`,null,'#f5dba4',1.5);ellipse(ctx,126,175+i*3.5,2.3,2,'#4e4737');}
    for(let i=0;i<13;i++)ellipse(ctx,147+i*24,170,2.1,2.1,'#e9d39c');
    obj29Sleeve(ctx,263,124,210+16*Math.sin(p*7),183-27*r,-1,'#a2ac93');
    obj29Sleeve(ctx,328,124,x,193-42*r,1,'#a2ac93');
    if(r<.95)for(let i=0;i<3;i++){let z=(p*3+i*.33)%1;ctx.globalAlpha=(1-r)*(1-z)*.8;shape(ctx,`M${x+8+z*30} ${167-z*44} q9 -7 15 1`,null,'#e1c58d',2.1);}
    ctx.globalAlpha=1;
  }

  function exactKitchenEdge(ctx,t,scenery=true){
    const p=obj29Ease(t,.25,1.6),r=obj29Ease(t,1.95,.85);
    if(scenery){backdrop(ctx);ellipse(ctx,299,252,197,14,'#101a1688');}
    shape(ctx,'M104 148 L438 132 505 225 149 246 Z','#a78a62','#dfc397',3);
    for(let i=0;i<7;i++)shape(ctx,`M${122+i*44} ${145-i*2} L${172+i*45} ${238-i*2}`,null,'#80684d',1.1);
    // An everyday food-preparation knife and radish. The highlighted cutting edge gives the character its meaning.
    shape(ctx,'M174 185 Q161 171 172 152 Q206 140 279 151 Q303 162 296 180 Q250 199 174 185 Z','#d6d0a5','#eadcbb',2);
    shape(ctx,'M173 166 Q151 163 142 135 Q158 140 178 150 M176 162 Q155 148 173 131 Q191 143 182 157',null,'#87a781',6);
    if(p>.68){let z=(p-.68)/.32;ellipse(ctx,296+18*z,173,10,20,'#d2cb9e');ellipse(ctx,305+33*z,184+5*z,10,22,'#ede0b2');}
    let x=304,y=73+78*p-26*r;
    shape(ctx,`M${x+47} ${y-26} L${x+154} ${y-29} Q${x+164} ${y-18} ${x+153} ${y-4} H${x+44} Z`,'#927550','#dfbd8c',2);
    shape(ctx,`M${x-97} ${y-23} L${x+46} ${y-23} V${y+40} H${x-82} Q${x-100} ${y+30} ${x-97} ${y-23} Z`,'#a7b6ac','#e0dec5',2);
    shape(ctx,`M${x-79} ${y+39} H${x+44}`,null,'#f7e5a6',4);
    obj29Sleeve(ctx,561,44,x+103,y-17,1,'#a8aa8e');
  }
  function exactPairedBones(ctx,t,scenery=true){
    const p=obj29Ease(t,.2,1.6),r=obj29Ease(t,1.9,1.1);
    if(scenery){backdrop(ctx);ellipse(ctx,301,260,208,9,'#101a1688');}
    shape(ctx,'M107 89 L487 87 518 248 84 248 Z','#a38a60','#e1bf90',2.5);
    shape(ctx,'M126 102 L472 100 487 235 112 236 Z','#bead81','#decca0',2);
    // Clean historical prepared scapulae are arranged as pairs.
    function shoulder(x,y,a,side){
      ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(side*.56,.56);
      shape(ctx,'M-7 37 Q-16 23 -17 8 L-39 -31 Q-45 -50 -28 -53 Q-11 -50 10 -39 L38 -19 Q44 -9 29 7 L10 24 Q12 38 3 42 Z','#e6d8b5','#f1e1c0',2.1);
      shape(ctx,'M-2 29 Q-5 0 -31 -36 M8 15 Q14 -5 31 -14',null,'#b7a580',2);
      ctx.restore();
    }
    shape(ctx,'M298 102 V235 M112 171 H486',null,'#8e784f',2);
    for(const [x,y] of [[175,140],[350,140],[175,207]]){
      shoulder(x,y,-.1,1);shoulder(x+52,y,.1,-1);
    }
    // The fourth pair arrives together, then rests in the vacant bottom-right cell.
    const x=430-54*p,y=48+158*p;
    shoulder(x-25,y,0,1);shoulder(x+27,y,0,-1);
    obj29Sleeve(ctx,556,32,x+38+43*r,y-8-35*r,1,'#99a98c');
  }
  function exactOrderScroll(ctx,t,scenery=true){
    const p=obj29Ease(t,.2,2.5),q=Math.min(2.999,p*3);
    if(scenery){backdrop(ctx);ground(ctx,256);ellipse(ctx,300,258,224,10,'#101a1688');}
    // An actual messenger document advances through three hands in order.
    obj29Person(ctx,82,114,1,false,'#8b9d85');obj29Person(ctx,304,108,1,false,'#ad9b7e');obj29Person(ctx,519,114,-1,true,'#b5a080');
    shape(ctx,'M108 196 H493 L476 226 H125 Z','#8c724f','#d9ba8a',2);
    shape(ctx,'M132 226 L126 257 M470 226 L476 257',null,'#9d7f5c',10);
    const x=154+285*p,y=171-5*Math.sin(Math.PI*q);
    obj29Sleeve(ctx,106,165,Math.min(x-17,206)-45*obj29Ease(t,1.05,.7),173,-1,'#8b9d85');
    obj29Sleeve(ctx,281,162,Math.min(346,Math.max(190,x-17))-34*obj29Ease(t,2.05,.65),175,-1,'#ad9b7e');
    obj29Sleeve(ctx,498,164,Math.max(349,x+17),179,1,'#b5a080');
    shape(ctx,`M${x-34} ${y-12} Q${x-39} ${y-20} ${x-28} ${y-21} H${x+28} Q${x+37} ${y-21} ${x+35} ${y-12} L${x+30} ${y+16} H${x-31} Z`,'#cdb489','#eed8af',2);
    for(let j=0;j<5;j++)shape(ctx,`M${x-25+j*11} ${y-14} v21`,null,'#8b704d',1.2);
    shape(ctx,`M${x-10} ${y-20} v36 M${x+10} ${y-20} v36`,null,'#a26c4f',3);
  }
  function exactHearing(ctx,t,scenery=true){
    const p=obj29Ease(t,.2,1.5),r=obj29Ease(t,1.9,1.1);
    if(scenery){backdrop(ctx);ground(ctx,255);ellipse(ctx,300,258,205,11,'#101a1688');}
    // A listener does not turn toward the ringing bell but turns when seeing a friendly gesture.
    shape(ctx,'M93 55 H232 M106 56 V230 M219 56 V230',null,'#9c835d',8);
    ctx.save();ctx.translate(164,82);ctx.rotate(Math.sin(t*9)*.15*(1-r));
    shape(ctx,'M-13 0 Q-5 -9 7 0 L10 10 H-12 Z','#b49d70','#e2c998',2);
    shape(ctx,'M-17 9 H17 Q31 35 41 74 Q0 88 -41 74 Q-31 33 -17 9 Z','#a48c5d','#e5cb96',2);
    shape(ctx,'M-30 57 Q0 64 30 57 M-37 70 Q0 80 37 70',null,'#d2b67d',2.2);
    ellipse(ctx,0,81,6,8,'#c8a878');ctx.restore();
    if(r<.6)for(let i=0;i<3;i++){const d=24+i*14,alpha=(1-r)*(.6-i*.1);ctx.globalAlpha=alpha;shape(ctx,`M${216+d} ${115-i*10} Q${233+d} 145 ${216+d} ${173+i*10}`,null,'#e4c999',2.2);}ctx.globalAlpha=1;
    obj29Person(ctx,340,108,1,false,'#a1ad91');
    obj29Person(ctx,512,109,-1,true,'#af9a79');
    // Visual communication is effective: the person on the right raises their hand into view.
    const hx=474-63*r,hy=182-46*r;
    obj29Sleeve(ctx,486,168,hx,hy,1,'#af9a79');
    shape(ctx,`M${hx} ${hy+2} q-6 -6 -11 -12 l1 -12 q4 -7 7 2 l2 10 5 -11 q4 -6 7 1 l-2 12 q7 4 5 11 Z`,'#dcb28e','#f0d0a2',1.2);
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
    "airy-corridor": scene(airyCorridor),
    "flood-memory": scene(floodMemory),
    "walk-toward": scene(walkToward),
    "settled-home": scene(settledHome),
    "official-hall": scene(officialHall),
    "serve-plate": scene(servePlate),
    "high-platform": scene(highPlatform),
    thickness: scene(thickness),
    "spring-growth": scene(springGrowth),
    "weeping-willow": scene(weepingWillow),
    "animal-horn": scene(animalHorn),
    "herd-cattle": scene(herdCattle),
    "cloud-vapour": scene(cloudVapour),
    "cinnabar-mine": scene(cinnabarMine),
    "spindle-turn": scene(spindleTurn),
    "wide-hall": scene(wideHall),
    "basin-profile": scene(basinProfile),
    "charcoal-brazier": scene(charcoalBrazier),
    "linked-threads": scene(linkedThreads),
    "written-law": scene(writtenLaw),
    "earthen-foundation": scene(earthenFoundation),
    "opposed-wings": scene(opposedWings),
    "basin-polish": scene(basinPolish),
    "resonant-drum": scene(resonantDrum),
    "harmonious-family": scene(harmoniousFamily),
    "deep-pool": scene(deepPool),
    "suburban-farm": scene(suburbanFarm),
    "full-grain-head": scene(fullGrainHead),
    "huai-river-walk": scene(huaiRiverWalk),
    "head-first": scene(headFirst),
    "merchant-cowries": scene(merchantCowries),
    "companion-cups": scene(companionCups),
    "thousand-counters": scene(thousandCounters),
    "great-bell": scene(greatBell),
    "savory-fish": scene(savoryFish),
    "spreading-water": scene(spreadingWater),
    "shading-eyes": scene(shadingEyes),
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
    boat: scene(rowingBoat),
    "variant-change": scene(variantChange),
    "variant-levy": scene(variantLevy),
    "variant-drawpattern": scene(variantDrawPattern),
    "variant-equipped": scene(variantEquipped),
    "variant-casket": scene(variantCasket),
    "variant-orchid": scene(variantOrchid),
    "variant-admonish": scene(variantAdmonish),
    "variant-ear-cord": scene(variantEarCord),
    "exact-moonscribe": scene(exactMoonScribe),
    "exact-bedside": scene(exactBedside),
    "exact-finishedrobe": scene(exactFinishedRobe),
    "exact-endmusic": scene(exactEndMusic),
    "exact-kitchenedge": scene(exactKitchenEdge),
    "exact-paired-bones": scene(exactPairedBones),
    "exact-order-scroll": scene(exactOrderScroll),
    "exact-hearing": scene(exactHearing)
  });
})();
