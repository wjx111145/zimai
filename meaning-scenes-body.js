'use strict';

(() => {
  const bone = '#f3ead7';
  const copper = '#e9b98c';
  const ink = '#17231e';
  const shadow = '#334538';
  const skin = '#d8ae89';

  function shape(ctx, geometry, fill, stroke, width = 1.5) {
    const path = new Path2D(geometry);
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

  const grain = Array.from({ length: 105 }, (_, i) => [
    (i * 139 + 67) % 600,
    (i * 89 + 19) % 300,
    1 + i % 3
  ]);

  function backdrop(ctx, ground = false) {
    const wash = ctx.createRadialGradient(294, 139, 18, 302, 151, 305);
    wash.addColorStop(0, '#26382f');
    wash.addColorStop(1, ink);
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 600, 300);
    ctx.fillStyle = '#e9b98c18';
    grain.forEach(([x, y, size]) => ctx.fillRect(x, y, size, 1));
    if (ground) {
      shape(ctx, 'M104 249 Q217 246 307 248 T489 249', null, '#e9b98c39');
      shape(ctx, 'M133 254 L214 254 M229 257 L282 257 M326 255 L390 254 M403 258 L450 256', null, '#e9b98c23', 1);
    }
  }

  function ellipse(ctx, x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function settle(t, end) {
    const progress = Math.min(1, Math.max(0, t / end));
    return 1 - (1 - progress) ** 3;
  }

  function scene(render) {
    function paint(ctx, t, showContext) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      render(ctx, t, showContext);
      ctx.restore();
    }

    return {
      draw: (ctx, t) => paint(ctx, t, true),
      drawSubject: (ctx, t) => paint(ctx, t, false)
    };
  }

  function walkingLeg(ctx, swing, bend, color) {
    ctx.save();
    ctx.rotate(swing);
    shape(ctx, 'M-15 0 Q-4 8 12 1 L10 33 Q9 43 0 45 L-9 40 Z', color, ink);
    ctx.translate(0, 41);
    ctx.rotate(bend);
    shape(ctx, 'M-9 -4 Q-2 1 9 -5 L6 25 Q6 30 10 32 L22 35 Q27 39 21 41 L-9 41 Q-12 37 -7 28 Z', color, ink);
    shape(ctx, 'M-8 33 Q4 34 12 35 L22 37 Q25 39 21 41 L-8 41 Z', shadow, ink);
    shape(ctx, 'M-3 1 Q-2 18 -6 32', null, '#8a765c', .9);
    ctx.restore();
  }

  function walkingArm(ctx, swing, color, shoulder = -12) {
    ctx.save();
    ctx.translate(shoulder, -53);
    ctx.rotate(swing);
    shape(ctx, 'M-9 -8 Q0 -12 8 -4 L8 24 Q8 31 10 39 L4 46 L-4 43 L-7 28 L-11 17 Z', color, ink);
    shape(ctx, 'M-4 35 L9 34 L11 42 Q8 53 1 53 Q-7 48 -4 35 Z', skin, ink);
    shape(ctx, 'M-6 5 Q-3 14 -3 25', null, '#8b745e', 1.05);
    ctx.restore();
  }

  function person(ctx, t, showContext) {
    const step = t * 5.7 + .44;
    const braking = Math.min(1, Math.max(0, (t - 2.12) / 1.08));
    const stopping = braking * braking * (3 - 2 * braking);
    const stride = 1 - stopping;
    const x = 404 - (Math.min(t, 2.12) + 1.08 * (braking - braking * braking / 2)) * 38;
    const bob = Math.abs(Math.sin(step)) * 4 * stride;
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, x - 2, 250, 45, 5, '#0f191566');
    }
    ctx.save();
    ctx.translate(x, 164 - bob);
    ctx.scale(-1, 1);
    walkingLeg(ctx, -.39 * Math.sin(step) * stride + .045 * stopping, .55 * Math.max(0, Math.cos(step)) * stride, '#a99270');
    walkingArm(ctx, .40 * Math.sin(step) * stride, '#9d886b');
    walkingLeg(ctx, .39 * Math.sin(step) * stride - .045 * stopping, .55 * Math.max(0, -Math.cos(step)) * stride, '#d5c4a4');
    shape(ctx, 'M-9 -68 L7 -67 L11 -56 L-15 -55 Z', skin, ink);
    shape(ctx, 'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z', bone, ink);
    shape(ctx, 'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z', copper, ink, 1);
    shape(ctx, 'M7 -56 Q0 -44 9 -24 M-13 -15 Q-14 1 -18 6 M-3 -13 L-1 12 M10 -14 Q14 -3 15 11', null, '#99886d', 1.3);
    walkingArm(ctx, -.47 * Math.sin(step) * stride - .53 * stopping, bone, -12 + 17 * stopping);
    shape(ctx, 'M-17 -92 Q-18 -111 -5 -115 Q13 -119 18 -103 L18 -94 L24 -86 L19 -84 L18 -75 Q13 -68 3 -72 L-4 -67 L-12 -73 Q-17 -80 -17 -92 Z', skin, ink);
    shape(ctx, 'M-16 -86 Q-22 -90 -20 -101 Q-22 -114 -9 -117 Q8 -123 18 -105 Q12 -106 7 -106 Q0 -102 0 -92 Q-10 -96 -13 -86 Z', shadow, ink);
    shape(ctx, 'M10 -94 L15 -94 M12 -81 L17 -80 M-7 -95 Q-11 -89 -6 -86', null, ink, 1.15);
    ctx.restore();
  }

  function frontArm(ctx, sign, spread, color) {
    ctx.save();
    ctx.translate(sign * 26, -64);
    ctx.rotate(-sign * spread);
    shape(ctx, 'M-10 -6 Q-1 -12 10 -4 L9 24 L7 48 Q0 52 -8 48 L-10 25 Z', color, ink);
    shape(ctx, 'M-7 46 L7 46 L8 56 L3 63 L-4 61 Q-8 58 -8 53 Z', skin, ink, 1.2);
    shape(ctx, 'M-5 3 L-3 24 L-4 45 M3 25 L4 43', null, '#99886d', 1);
    ctx.restore();
  }

  function frontFigure(ctx, x, y, scale, spread, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    shape(ctx, 'M-21 1 L20 1 L21 39 L25 74 L33 78 L33 84 L8 84 L3 65 L1 32 L-1 32 L-5 63 L-10 84 L-34 84 L-33 78 L-25 74 L-24 43 Z', '#b29a78', ink);
    shape(ctx, 'M-17 23 Q-15 47 -18 67 M16 23 Q14 44 18 67', null, '#8a7358', 1.1);
    frontArm(ctx, -1, Array.isArray(spread) ? spread[0] : spread, color);
    frontArm(ctx, 1, Array.isArray(spread) ? spread[1] : spread, color);
    shape(ctx, 'M-9 -82 L9 -82 L12 -69 L-12 -69 Z', skin, ink);
    shape(ctx, 'M-13 -72 Q-25 -71 -34 -61 L-26 -9 L-29 13 Q0 18 29 13 L26 -9 L34 -61 Q25 -71 13 -72 L0 -57 Z', color, ink);
    shape(ctx, 'M-27 -16 Q0 -11 27 -16 L28 -9 Q0 -3 -28 -9 Z', copper, ink, 1);
    shape(ctx, 'M-13 -71 Q-6 -53 5 -37 M-18 -7 L-19 11 M11 -6 L16 11', null, '#99886d', 1.1);
    shape(ctx, 'M-17 -100 Q-16 -120 0 -122 Q16 -122 18 -102 L17 -91 Q14 -78 1 -76 Q-13 -78 -17 -91 Z', skin, ink);
    shape(ctx, 'M-17 -98 Q-21 -108 -15 -118 Q-7 -125 4 -124 Q16 -124 18 -113 L18 -99 Q15 -113 10 -113 Q4 -109 -9 -110 Z', shadow, ink);
    shape(ctx, 'M-10 -100 L-5 -100 M5 -100 L10 -100 M-3 -85 Q1 -83 4 -85', null, ink, 1.15);
    ctx.restore();
  }

  function large(ctx, t, showContext) {
    const open = .20 + 1.01 * settle(t, 1.15);
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, 242, 250, 43, 4.5, '#0f191566');
      ellipse(ctx, 411, 250, 26, 3.4, '#0f191566');
      frontFigure(ctx, 411, 198, .58, .30, '#c3b99f');
    }
    frontFigure(ctx, 242, 164, .98, open, bone);
  }

  function finger(ctx, x, y, length, angle, width) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const r = width / 2;
    shape(ctx, `M${-r} 8 L${-r} ${-length + r} Q${-r} ${-length} 0 ${-length} Q${r} ${-length} ${r} ${-length + r} L${r} 8 Z`, bone, '#775b46', 1.5);
    shape(ctx, `M${-r + 4} ${-length + 17} Q0 ${-length + 12} ${r - 4} ${-length + 17} M${-r + 4} ${-length * .46} L${r - 4} ${-length * .46 - 1}`, null, '#a8896e', .95);
    ctx.restore();
  }

  function hand(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const spread = .38 * settle(t, .9) + .04 * Math.sin(t * 3);
    ctx.save();
    ctx.translate(301, 181);
    ctx.rotate(-.13 + .04 * Math.sin(t * 2));
    finger(ctx, -37, -50, 51, -spread * .82, 20);
    finger(ctx, -13, -61, 72, -spread * .23, 22);
    finger(ctx, 12, -62, 81, spread * .25, 23);
    finger(ctx, 33, -56, 66, spread, 20);
    finger(ctx, -47, -14, 47, -.88 - spread * .65, 26);
    shape(ctx, 'M-32 78 L-33 38 Q-39 24 -52 6 Q-65 -9 -58 -25 Q-53 -33 -44 -25 L-34 -11 L-43 -52 Q-43 -61 -31 -60 L-13 -64 Q0 -69 12 -65 L31 -60 Q42 -62 45 -47 Q51 -19 45 4 Q40 22 27 37 L26 78 Z', bone, '#775b46', 1.5);
    shape(ctx, 'M-33 -7 Q-22 2 -22 24 M-23 -27 Q-4 -38 19 -27 M-17 -11 Q0 -17 21 -9 M-8 16 Q12 10 32 -5 M-22 40 Q0 44 23 37 M-21 46 Q1 49 22 43', null, '#a8896e', 1.35);
    shape(ctx, 'M-26 66 L-25 57 M-19 68 L-19 59 M18 67 L18 57 M23 64 L23 55', null, '#a8896e', .9);
    ctx.restore();
  }

  function mouth(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const change = .54 + .43 * Math.sin(t * 3.2 - .6);
    const height = 12 + change * 22;
    ctx.save();
    ctx.translate(300, 150);
    if (showContext) {
      shape(ctx, 'M-93 -54 Q-94 -119 0 -124 Q94 -119 93 -54 L90 8 Q78 75 37 104 L33 121 L-33 121 L-37 104 Q-78 75 -90 8 Z', '#947e65', '#ceb596', 1.7);
      shape(ctx, 'M-91 -44 Q-110 -54 -111 -30 Q-113 -13 -91 1 M91 -44 Q110 -54 111 -30 Q113 -13 91 1', null, '#b9a084', 2);
      shape(ctx, 'M-77 -68 Q-57 -78 -27 -67 M27 -67 Q57 -78 77 -68 M-67 -49 Q-51 -59 -30 -47 M30 -47 Q51 -59 67 -49 M-8 -53 Q-11 -27 -18 -12 Q0 2 17 -12', null, '#e6caab', 2.2);
      ellipse(ctx, -48, -49, 3.4, 4.1, ink);
      ellipse(ctx, 48, -49, 3.4, 4.1, ink);
    }
    shape(ctx, `M-61 30 Q-31 9 -6 17 Q0 22 6 17 Q31 9 61 30 Q36 ${40 + height} 0 ${43 + height} Q-36 ${40 + height} -61 30 Z`, copper, '#3c2d23', 2.2);
    shape(ctx, `M-49 31 Q-29 23 -9 23 Q0 26 9 23 Q29 23 49 31 Q31 ${37 + height * .72} 0 ${37 + height * .83} Q-31 ${37 + height * .72} -49 31 Z`, '#30251f');
    shape(ctx, 'M-36 29 Q-18 24 0 26 Q18 24 36 29 Q26 34 0 35 Q-26 34 -36 29 Z', bone);
    shape(ctx, `M-23 ${37 + height * .66} Q0 ${32 + height * .71} 23 ${37 + height * .66} Q7 ${37 + height * .83} -7 ${37 + height * .83} Z`, '#b77562');
    if (showContext) shape(ctx, `M-31 ${53 + height} Q0 ${62 + height} 31 ${53 + height}`, null, '#d0ae8a', 1.7);
    ctx.restore();
  }

  function tongue(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const extension = 27 + 22 * Math.sin(t * 1.5);
    ctx.save();
    ctx.translate(300, 132);
    if (showContext) shape(ctx, 'M-127 -9 Q-65 -70 0 -47 Q65 -70 127 -9 Q78 79 0 88 Q-78 79 -127 -9 Z', '#c19478', bone, 2);
    shape(ctx, 'M-113 -7 Q-62 -53 0 -31 Q62 -53 113 -7 Q70 65 0 71 Q-70 65 -113 -7 Z', '#30251f', copper, 2);
    shape(ctx, 'M-84 -8 Q0 -35 84 -8 Q66 10 0 13 Q-66 10 -84 -8 Z', bone);
    shape(ctx, `M-55 18 Q0 0 55 18 Q58 ${62+extension} 30 ${77+extension} Q0 ${94+extension} -30 ${77+extension} Q-58 ${62+extension} -55 18 Z`, '#c17a6b', '#f1c1a6', 2.5);
    shape(ctx, `M0 14 Q-5 49 0 ${79+extension}`, null, '#91554c', 2.2);
    ctx.restore();
  }

  function eye(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const blink = Math.exp(-((t - 2.72) ** 2) / .017);
    const open = Math.max(.08, 1 - blink);
    const width = 127;
    const upper = 82 * open;
    const lower = 63 * open;
    const gaze = 29 * Math.sin(t * 1.52 - .45);
    ctx.save();
    ctx.translate(300, 147);
    if (showContext) shape(ctx, 'M-145 -81 Q-94 -127 -31 -111 Q40 -96 117 -70 Q42 -83 -32 -92 Q-100 -104 -145 -81 Z', '#baa282');
    const lid = new Path2D(`M${-width} 8 Q-66 ${-upper} 0 ${-upper * .86} Q70 ${-upper * .70} ${width} 9 Q65 ${lower} 0 ${lower * .82} Q-67 ${lower * .62} ${-width} 8 Z`);
    ctx.fillStyle = bone;
    ctx.fill(lid);
    ctx.save();
    ctx.clip(lid);
    ellipse(ctx, gaze, 2, 50, 50, '#a47452');
    ellipse(ctx, gaze, 2, 44, 44, '#d0a06e');
    for (let i = 0; i < 25; i++) {
      const angle = i * Math.PI * 2 / 25;
      const r = 25 + (i % 4) * 2;
      shape(ctx, `M${gaze + Math.cos(angle) * r} ${2 + Math.sin(angle) * r} L${gaze + 42 * Math.cos(angle)} ${2 + 42 * Math.sin(angle)}`, null, '#846449', 1);
    }
    ellipse(ctx, gaze, 2, 22, 22, ink);
    ellipse(ctx, gaze - 13, -16, 7, 7, '#fff5e2');
    ellipse(ctx, gaze - 1, -8, 3, 3, '#fff5e2');
    ctx.restore();
    ctx.strokeStyle = copper;
    ctx.lineWidth = 4;
    ctx.stroke(lid);
    shape(ctx, `M-116 -6 Q-51 ${-upper - 18} 5 ${-upper - 11} Q72 ${-upper * .64 - 15} 119 -5`, null, '#b99f7f', 2);
    shape(ctx, `M-110 31 Q-49 ${lower + 10} 5 ${lower + 8} Q73 ${lower * .82 + 8} 109 40`, null, '#9d8366', 1.7);
    ctx.restore();
  }

  function ear(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    ctx.save();
    ctx.translate(337, 141);
    shape(ctx, 'M-55 -61 Q-48 -105 -12 -109 Q35 -113 61 -74 Q75 -42 65 -2 Q57 22 38 47 Q27 62 22 88 Q15 112 -7 114 Q-31 113 -30 91 Q-30 76 -16 60 Q-4 40 -14 22 Q-21 10 -34 21 Q-46 26 -49 11 Q-49 1 -39 -12 Q-30 -25 -43 -37 Q-54 -43 -55 -61 Z', '#d3b08c', '#f3ead7', 2.4);
    shape(ctx, 'M-37 -60 Q-27 -90 3 -88 Q45 -86 49 -48 Q52 -12 34 11 Q20 28 15 56 Q12 77 0 87 M-17 -39 Q0 -56 17 -41 Q27 -33 23 -12 Q15 8 5 18 Q-4 33 2 48 M-32 -17 Q-22 -10 -23 4 Q-20 11 -8 10 M7 19 Q14 32 9 56', null, '#755741', 4.4);
    shape(ctx, 'M-30 -66 Q-13 -90 19 -77 M31 -67 Q43 -60 43 -42 M22 72 L14 89 M2 100 Q-4 104 -14 100', null, '#f6d8b3', 1.65);
    ctx.restore();
    if (!showContext) return;
    for (let i = 0; i < 3; i++) {
      const phase = (t * .63 + i / 3) % 1;
      const x = 159 + 120 * phase;
      const span = 25 + 16 * phase;
      ctx.globalAlpha = Math.sin(Math.PI * phase) * .83;
      shape(ctx, `M${x} ${140 - span} Q${x + 20} 139 ${x} ${140 + span}`, null, copper, 2.7);
    }
    ctx.globalAlpha = 1;
  }

  function heart(ctx, t, showContext) {
    if (showContext) backdrop(ctx);
    const phase = (t * 1.07 + .2) % 1;
    const pulse = .075 * Math.exp(-((phase - .20) ** 2) / .006) + .031 * Math.exp(-((phase - .41) ** 2) / .0038);
    ctx.save();
    ctx.translate(298, 153);
    ctx.scale(1 + pulse, 1 + pulse);
    shape(ctx, 'M-54 -49 Q-78 -59 -73 -90 L-67 -108 L-45 -106 L-47 -78 Q-36 -70 -21 -72 L-15 -98 Q-13 -112 6 -116 Q28 -121 41 -103 L53 -98 L48 -79 L31 -83 Q17 -99 6 -96 L2 -69 L26 -56 Z', '#936d58', bone, 2);
    shape(ctx, 'M-58 -54 Q-48 -76 -17 -71 Q14 -69 48 -45 Q75 -25 75 8 Q74 43 53 68 Q38 89 23 110 Q14 119 5 107 L-14 86 Q-45 67 -61 44 Q-86 9 -77 -24 Q-73 -42 -58 -54 Z', '#b77e6f', bone, 2.6);
    shape(ctx, 'M-61 -38 Q-39 -47 -18 -34 Q1 -24 10 -3 Q-2 22 -3 41 Q-4 66 15 97 Q-25 70 -52 51 Q-75 27 -74 0 Q-72 -24 -61 -38 Z', '#d09581');
    shape(ctx, 'M-32 -65 Q-1 -61 13 -37 Q24 -21 18 6 Q10 26 9 48 Q8 75 25 104 M-2 -4 Q-15 7 -31 8 Q-50 9 -62 28 M13 18 Q35 14 44 2 L56 -21 M9 48 Q38 50 45 70', null, '#f1c093', 3.2);
    shape(ctx, 'M-60 -18 L-49 -25 M-66 -8 L-55 -13 M-56 44 L-44 42 M38 83 L43 76 M56 45 L61 32 M58 13 L63 2', null, '#e9b98c', 1.2);
    ctx.restore();
  }

  function foot(ctx, t, showContext) {
    const phase = (t * .65) % 1;
    const lift = Math.sin(phase * Math.PI);
    const x = 249 + 53 * settle(t, 3.8) + lift * 21;
    const y = 235 - 28 * lift;
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, x + 24, 250, 91 - 19 * lift, 4, '#0f191566');
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-.28 * lift + .23 * Math.sin(Math.PI * 2 * phase));
    shape(ctx, 'M-39 -127 Q-24 -136 6 -125 Q20 -105 16 -76 Q12 -54 26 -40 Q46 -23 76 -19 Q97 -17 105 -9 Q112 0 100 6 Q74 12 41 7 L19 2 Q8 1 -11 8 Q-26 13 -41 9 Q-55 4 -50 -12 Q-42 -39 -45 -65 Q-49 -99 -39 -127 Z', '#d4b291', bone, 2.5);
    shape(ctx, 'M-42 -107 Q-15 -114 16 -103 M-45 -95 Q-17 -102 17 -91 M-33 -61 Q-22 -38 -26 -23 Q-32 -9 -44 -6 M3 -37 Q29 -13 61 -10 M40 -22 L65 -12 M77 -17 L81 -7 M88 -15 L93 -6 M98 -12 L102 -5', null, '#8f6b52', 1.6);
    ctx.restore();
  }

  const trayBowl = 'M-128 -7 Q-126 -42 -66 -56 Q-22 -63 34 -49 L126 -25 Q145 -20 132 -8 L82 43 Q71 52 45 52 L-67 46 Q-116 37 -128 -7 Z';

  function winnow(ctx, t, showContext) {
    const rock = Math.sin(t * 4.7 - .34);
    if (showContext) {
      backdrop(ctx, true);
      ellipse(ctx, 291, 250, 139, 8, '#0f191566');
    }
    ctx.save();
    ctx.translate(292, 177 + 8 * rock);
    ctx.rotate(.11 * rock - .08);
    shape(ctx, 'M-129 -8 Q-133 44 -70 58 L44 62 Q75 62 90 47 L132 -8 L88 16 L-96 14 Z', '#ab764d', '#f0c799', 1.7);
    shape(ctx, trayBowl, '#d0a371');
    ctx.save();
    ctx.clip(new Path2D(trayBowl));
    for (let i = -14; i <= 14; i++) {
      const x = i * 13;
      shape(ctx, `M${x-75} 75 Q${x-14} 12 ${x+71} -68`, null, '#885f40', 1.55);
      shape(ctx, `M${x-79} 70 Q${x-18} 9 ${x+67} -71`, null, '#ebc593', 1.4);
      shape(ctx, `M${x-86} -73 Q${x-10} -4 ${x+91} 68`, null, '#9f714b', 1.5);
      shape(ctx, `M${x-81} -77 Q${x-5} -9 ${x+96} 63`, null, '#f3d3a2', 1.5);
    }
    ctx.restore();
    shape(ctx, trayBowl, null, '#f3ddb3', 3.3);
    shape(ctx, 'M-125 -10 Q-128 -45 -67 -57 Q-24 -66 35 -51 L123 -28 M-120 -28 Q-109 -51 -67 -60 Q-29 -68 23 -57', null, '#8d6042', 4.6);
    shape(ctx, 'M-117 28 Q-96 49 -69 53 L46 58 Q73 56 85 45', null, '#f1cc9c', 1.5);
    if (showContext) {
      for (let i = 0; i < 34; i++) {
        const phase = (t * .75 + .55 + (i % 7) * .035) % 1;
        const fall = Math.sin(phase * Math.PI);
        const chaff = i > 24;
        const x = -81 + (i * 37) % 133 + phase * (chaff ? 143 : 18);
        const y = -8 + (i * 29) % 27 - fall * (39 + (i * 13) % 42) - (chaff ? phase * 35 : 0);
        ctx.globalAlpha = chaff ? Math.min(.82, (1 - phase) * 2.2) : 1;
        ellipse(ctx, x, y, chaff ? 2.2 : 3.2, chaff ? 1.15 : 2, chaff ? bone : '#edc88b');
      }
    }
    ctx.restore();
  }

  function mound(ctx, t) {
    const growth = settle(t, 1.6);
    backdrop(ctx, true);
    ctx.save();
    ctx.translate(300, 244);
    ctx.scale(1, .52 + .48 * growth);
    shape(ctx, 'M-131 1 Q-110 -7 -78 -34 Q-59 -49 -36 -48 Q-19 -74 4 -88 Q21 -98 43 -78 L68 -47 Q98 -35 127 -1 Q58 8 -6 9 Q-78 7 -131 1 Z', '#ac7654', '#e9b98c', 2.3);
    shape(ctx, 'M-131 1 Q-99 -16 -78 -34 Q-58 -48 -36 -48 Q-19 -74 4 -88 Q21 -98 43 -78 Q16 -76 1 -47 Q-5 -16 -39 4 Z', '#d6a06e');
    shape(ctx, 'M-102 -7 Q-72 -13 -55 -28 M-31 -33 Q-25 -48 -10 -60 M-15 -7 Q0 -14 7 -32 M38 -53 Q53 -45 58 -35 M74 -24 Q94 -17 108 -8', null, '#f2c493', 1.4);
    shape(ctx, 'M-45 0 L-32 -7 M6 -2 L13 -10 M28 -36 L36 -24 M71 -15 L81 -10 M-73 -16 L-64 -22', null, '#855b46', 1.6);
    for (let i = 0; i < 25; i++) {
      const x = -79 + (i * 41) % 154;
      const y = -4 - (i * 13) % Math.max(7, 48 - Math.abs(x) * .44);
      ellipse(ctx, x, y, 1.2 + (i % 4) * .35, .9, i % 2 ? '#885940' : '#eeb683');
    }
    ctx.restore();
  }

  // These openers retain the established palette and subject-only particle source;
  // the painted subject isolates a recognizable pictorial clue before glyph assembly.
  function brow(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    eye(ctx,t,false);
    const lift=6*Math.sin(t*2);
    ctx.save();ctx.translate(0,-lift);
    shape(ctx,'M177 61 Q231 24 284 31 Q341 36 407 72 Q350 51 306 52 Q239 47 184 73 Z', '#725c44',copper,1.4);
    for(let i=0;i<23;i++){const x=185+i*9.4;const y=42+Math.abs(x-279)*.20;
      shape(ctx,`M${x} ${y+16} q5 -6 8 -8`,null,'#ba9872',1.1);}
    ctx.restore();
  }

  function profileHead(ctx,x,y,scale,oldHair=false) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    shape(ctx,'M-13 17 L-13 30 L9 30 L10 15 Z',skin,ink);
    shape(ctx,'M-20 -10 Q-21 -31 1 -34 Q20 -34 22 -12 L21 -4 L28 4 L22 7 Q22 17 13 22 Q1 26 -8 20 L-17 13 Z',skin,ink);
    shape(ctx,'M-20 -6 Q-29 -20 -17 -34 Q-4 -46 13 -36 Q23 -32 24 -16 Q15 -18 7 -25 Q0 -14 -14 -8 L-16 5 Z',oldHair?'#d8d2ba':shadow,ink);
    shape(ctx,'M12 -8 L18 -8 M15 13 L21 13 M-12 -5 Q-17 -6 -14 4 Q-10 10 -7 4',null,ink,1.4);
    if(oldHair) {
      shape(ctx,'M18 9 Q26 23 13 38 Q8 25 6 19 M-18 -27 Q-7 -35 11 -30', '#d8d2ba',ink,1);
      shape(ctx,'M10 -17 L18 -14 M13 -4 L18 -2',null,'#88745b',1);
    }
    ctx.restore();
  }

  function body(ctx,t,showContext) {
    const breathe=1.8*Math.sin(t*2.7), touch=settle(t,1.25);
    if(showContext){backdrop(ctx,true);ellipse(ctx,301,250,48,4,'#0f191566');}
    ctx.save();ctx.translate(300,164);
    walkingLeg(ctx,.04,0,'#ad9576');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.10,0,'#d5c4a4');ctx.restore();
    shape(ctx,`M-18 -63 Q-4 -70 12 -58 Q30 -45 ${33+breathe} -15 Q${37+breathe} 4 26 15 Q0 21 -27 9 L-27 -35 Z`,bone,ink,1.6);
    shape(ctx,'M-24 -17 Q-1 -11 28 -18 L29 -10 Q4 -4 -25 -10 Z',copper,ink);
    shape(ctx,'M-16 -60 L9 -29 M-16 -9 L-19 10 M8 -7 L10 12',null,'#99886d',1.25);
    profileHead(ctx,-4,-89,.83);
    // Bent elbow and wrist physically meet the abdomen, not a detached mark.
    const hx=14+16*touch,hy=-23+9*touch;
    shape(ctx,`M-22 -50 Q-34 -40 -25 -23 L-6 -6 L${hx} ${hy+1} L${hx-4} ${hy-9} L-9 -22 L-11 -47 Z`, '#d4c5a6',ink);
    ellipse(ctx,hx,hy-4,7,5,skin);
    shape(ctx,`M${hx-2} ${hy-1} l5 -2`,null,'#97755e',1);
    if(showContext){ctx.strokeStyle='#f1bf85aa';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(26,-15,20+3*Math.sin(t*2),27,0,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
  }

  function footprint(ctx,x,y,ang,color='#bba383') {
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);
    shape(ctx,'M-12 30 Q-24 20 -17 5 Q-13 -7 -18 -20 Q-20 -38 -4 -44 Q14 -47 20 -31 Q23 -20 12 -4 Q4 10 8 21 Q14 37 -1 39 Q-9 39 -12 30 Z',color);
    for(let i=0;i<5;i++){const r=7-i*.85;ellipse(ctx,-13+i*7,-51+i*1.5,r,r*.95,color);}
    ctx.restore();
  }
  function step(ctx,t,showContext) {
    // Both footprints remain present in the subject-only phase, in staggered order.
    if(showContext){
      backdrop(ctx,true);person(ctx,t,false);
      const progress=settle(t,2.3);
      ctx.save();ctx.globalAlpha=.82;ctx.translate(520,228);ctx.scale(.62,.36);
      footprint(ctx,-80,-10,-.9,'#bfa985');
      ctx.globalAlpha=.32+.50*progress;footprint(ctx,-176,21,-.9,'#bfa985');ctx.restore();
    }else{
      footprint(ctx,265,101,-.14,bone);footprint(ctx,335,201,.14,copper);
    }
  }

  function kneelingFigure(ctx,t,withInfant=false) {
    const lower=settle(t,1.15), lift=3*Math.sin(t*2)* (withInfant?1:0);
    ctx.save();ctx.translate(285,204+10*lower);
    // Bent lower leg, foot, and knee remain legible under the overlapping robe.
    shape(ctx,'M-14 5 Q5 16 37 7 Q63 5 74 22 L72 32 L18 34 Q-10 30 -18 19 Z','#b9ab8c',ink);
    shape(ctx,'M-9 20 Q-20 21 -29 29 Q-33 35 -22 38 L15 37 L24 32 L13 24 Z','#8f795d',ink);
    shape(ctx,'M-15 -65 Q2 -72 21 -47 L35 -3 Q58 7 62 18 Q40 32 7 25 Q-12 23 -22 11 Q-11 -4 -24 -27 Z',bone,ink,1.7);
    shape(ctx,'M-17 -60 Q-8 -42 11 -24 M-18 0 Q11 12 26 10 M4 -5 Q15 9 17 17',null,'#a29376',1.2);
    shape(ctx,'M-20 -10 Q3 -1 28 -9 L31 -2 Q7 10 -17 -2 Z',copper,ink);
    profileHead(ctx,-11,-91,.86);
    ellipse(ctx,-31,-119,13,13,shadow);
    if(withInfant) {
      // The swaddle overlaps the mother's arms, with head and facial features visible.
      ctx.save();ctx.translate(27,-43+lift);ctx.rotate(-.18);
      shape(ctx,'M-2 -6 Q20 -15 39 2 Q53 17 39 27 Q15 38 0 24 Z','#d4b59b',ink,1.4);
      shape(ctx,'M3 0 L37 25 M0 12 L26 31',null,'#a18468',1.1);
      ellipse(ctx,-14,3,17,18,skin);
      shape(ctx,'M-30 0 Q-26 -17 -10 -15 Q1 -11 2 0 Q-7 -8 -12 -2 Q-24 -4 -30 0 Z',shadow,ink);
      shape(ctx,'M-9 3 L-5 3 M-6 11 L-2 11',null,ink,1);
      ctx.restore();
      shape(ctx,`M-12 -57 Q-24 -51 -14 -30 L16 -15 L43 ${-24+lift} L41 ${-32+lift} L17 -26 L1 -41 L-1 -53 Z`,'#d4c5a6',ink);
      ellipse(ctx,43,-28+lift,7,4.8,skin);
      shape(ctx,`M22 -48 L31 -37 L17 ${-35+lift} L10 ${-40+lift}`,null,skin,6);
    }else{
      const reach=6*lower;
      shape(ctx,`M-16 -58 Q-26 -53 -16 -29 L5 -18 L${24+reach} -17 L${28+reach} -24 L11 -29 L1 -47 L-1 -59 Z`,'#d4c5a6',ink,1.3);
      shape(ctx,`M19 -51 Q29 -44 31 -31 L19 -24 L${9+reach} -29 L16 -39 Z`,bone,ink);
      ellipse(ctx,27+reach,-21,7,4.8,skin);ellipse(ctx,12+reach,-28,7,4.2,skin);
      shape(ctx,`M${27+reach} -19 l5 -1`,null,'#967358',1);
    }
    ctx.restore();
  }
  function woman(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,312,250,71,5,'#0f191566');}
    kneelingFigure(ctx,t);
  }
  function child(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,249,48,4,'#0f191566');}
    const raise=.19+.32*settle(t,1.1)+.14*Math.sin(t*3);
    ctx.save();ctx.translate(300,162);
    shape(ctx,'M-31 26 Q-37 41 -25 69 L-37 78 Q-39 86 -23 87 L-9 82 L-5 55 L4 55 L9 81 L22 87 Q38 88 37 79 L25 69 Q37 39 31 26 Z','#d0ae90',ink);
    for(const sign of [-1,1]){
      ctx.save();ctx.translate(sign*30,-17);ctx.rotate(-sign*raise);
      shape(ctx,`M${sign*-4} -9 Q${sign*17} -12 ${sign*26} -3 L${sign*46} -17 Q${sign*54} -19 ${sign*55} -10 Q${sign*52} -2 ${sign*47} 0 L${sign*18} 14 L0 11 Z`,skin,ink);
      shape(ctx,`M${sign*38} -10 l${sign*6} 4`,null,'#a18062',1);ctx.restore();
    }
    shape(ctx,'M-14 -36 Q0 -28 14 -36 L29 -20 Q40 7 32 28 Q0 38 -33 28 Q-40 8 -28 -20 Z',bone,ink);
    shape(ctx,'M-14 -32 Q-1 -18 13 -32 M-7 -13 Q0 0 8 9 M-23 24 Q0 29 23 24',null,'#ac987a',1.4);
    ellipse(ctx,0,-67,37,42,skin);
    shape(ctx,'M-35 -62 Q-44 -96 -15 -107 Q0 -113 17 -105 Q39 -100 37 -76 Q29 -85 17 -87 L7 -94 Q-11 -82 -32 -78 Z',shadow,ink);
    ellipse(ctx,-14,-64,3,4,ink);ellipse(ctx,14,-64,3,4,ink);
    shape(ctx,'M-9 -48 Q0 -42 9 -48 M0 -62 L-2 -53 L3 -52',null,'#76543f',1.5);
    ctx.restore();
  }
  function mother(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,312,250,71,5,'#0f191566');}
    kneelingFigure(ctx,t,true);
  }

  function father(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    const tilt=.17-.34*settle(t,1.6);
    ctx.save();ctx.translate(300,151);ctx.rotate(tilt);
    shape(ctx,'M-13 -124 Q-1 -130 12 -123 L12 123 Q0 130 -13 123 Z','#87603b',copper,2);
    shape(ctx,'M-5 -118 Q3 -75 -3 -35 M5 50 L6 118',null,'#bc986b',1.5);
    // Knuckles overlap the shaft: fingers are curled around it, with thumb opposing.
    shape(ctx,'M-125 10 L-69 -21 Q-58 -29 -44 -19 L-24 -38 Q-13 -48 7 -44 L14 -21 L14 49 Q-20 56 -50 32 L-76 31 L-124 51 Z',skin,ink,1.8);
    for(let i=0;i<4;i++){
      let y=-38+i*22;
      shape(ctx,`M-32 ${y} Q-8 ${y-15} 22 ${y-6} Q36 ${y-1} 28 ${y+12} Q18 ${y+21} -3 ${y+13} L-26 ${y+10} Z`,bone,'#775b46',1.25);
      shape(ctx,`M11 ${y-5} Q17 ${y+2} 15 ${y+10}`,null,'#aa8d6d',1.2);
    }
    shape(ctx,'M-56 -17 Q-35 -41 -7 -15 L15 7 Q25 24 9 29 Q1 31 -9 21 L-23 9 Q-44 16 -57 4 Z',skin,'#775b46',1.8);
    shape(ctx,'M-8 -10 Q-4 2 5 12 M-45 8 Q-36 21 -19 27',null,'#aa8d6d',1.2);
    ctx.restore();
  }

  function friendHands(ctx,t) {
    const near=settle(Math.max(0,t-1.7),1.2);
    // The two same-oriented hands remain distinct and touch at their sides.
    ctx.save();ctx.translate(-77+41*near,13);ctx.scale(.84,.84);hand(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(110-41*near,13);ctx.scale(.84,.84);hand(ctx,t,false);ctx.restore();
  }
  function friend(ctx,t,showContext) {
    if(!showContext){friendHands(ctx,t);return;}
    backdrop(ctx,true);
    // First show two companions moving together and clasping hands. Then the
    // close-up singles out the two same-oriented hand forms of the old character.
    const outRaw=Math.max(0,Math.min(1,(t-1.85)/.55));
    const inRaw=Math.max(0,Math.min(1,(t-2.15)/.70));
    const contextAlpha=1-outRaw*outRaw*(3-2*outRaw);
    const focus=inRaw*inRaw*(3-2*inRaw);
    if(contextAlpha>0) {
      const meet=settle(t,1.4);
      const left=211+11*meet, right=389-11*meet;
      const reach=.24+.92*meet;
      ctx.save();ctx.globalAlpha=contextAlpha;
      ellipse(ctx,left,250,40,4,'#0f191566');ellipse(ctx,right,250,40,4,'#0f191566');
      frontFigure(ctx,left,168,.96,[.08,reach],bone);
      frontFigure(ctx,right,170,.94,[reach,.08],'#aeb997');
      // Distinct clothes and hair ties establish two people, not mirrored hands.
      shape(ctx,`M${right-12} 61 Q${right} 53 ${right+12} 61 L${right+10} 66 Q${right} 62 ${right-10} 67 Z`,'#be9d69',ink,1);
      if(meet>.76) {
        ctx.save();ctx.globalAlpha*=Math.min(1,(meet-.76)/.20);
        shape(ctx,'M293 123 Q299 120 305 124 L309 129 Q310 133 305 135 L298 133 L291 129 Q289 126 293 123 Z',skin,ink,1.1);
        shape(ctx,'M296 126 L303 129 M295 129 L301 132',null,'#987759',.9);ctx.restore();
      }
      ctx.restore();
    }
    if(focus>0){
      ctx.save();ctx.globalAlpha=focus;friendHands(ctx,t);ctx.restore();
    }
  }
  function rest(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,345,251,94,5,'#0f191566');}
    // Forked trunk and clustered leaf masses; shoulder visibly reaches the trunk.
    shape(ctx,'M319 251 Q330 216 331 153 L322 89 L338 76 L350 135 L377 104 L384 116 L354 156 Q354 214 368 249 L351 253 L340 246 Z','#81664c',copper,1.5);
    shape(ctx,'M341 236 Q339 190 343 163 M343 142 L332 104 M352 144 L376 115',null,'#bc9469',1.5);
    const sway=Math.sin(t*1.6)*3;
    for(const [x,y,rx,ry,c] of [[281,91,61,32,'#4d674e'],[319,60,59,37,'#627c58'],[368,56,63,40,'#536d50'],[405,91,51,35,'#6f865e'],[347,102,65,30,'#627c58']]) {
      ellipse(ctx,x+sway,y,rx,ry,c);
    }
    shape(ctx,'M288 99 Q311 80 334 88 M373 80 Q390 68 416 90 M307 66 Q321 49 345 57',null,'#a3af7a',1.4);
    const lean=.06+.18*settle(t,1.6);
    ctx.save();ctx.translate(307,178);ctx.rotate(lean);
    frontFigure(ctx,0,0,.84,.11,bone);ctx.restore();
  }

  function elderBrother(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,280,250,100,4,'#0f191566');}
    if(showContext)frontFigure(ctx,363,200,.62,.08,'#c3b99f');
    frontFigure(ctx,267,166,1,.17+.08*Math.sin(t*3),bone);
    ellipse(ctx,267,81,4.8,1.7+1.7*Math.sin(t*3.4)**2,ink);
  }
  function youngerBrother(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    ctx.save();ctx.translate(300,150);ctx.rotate(.10);
    shape(ctx,'M-18 -123 Q0 -130 18 -123 L18 123 Q0 128 -18 123 Z','#947047',copper,2);
    const amount=1+6*settle(t,1.45);
    for(let i=0;i<7;i++){
      const a=Math.max(0,Math.min(1,amount-i));if(!a)continue;
      ctx.save();ctx.globalAlpha=a;
      const y=-96+i*28;
      // Far arc is visible beyond the edges; front diagonal joins the next loop.
      shape(ctx,`M26 ${y+5} C43 ${y-11} -37 ${y-21} -26 ${y-7}`,null,'#90775b',6);
      shape(ctx,`M-26 ${y-7} Q-15 ${y+3} 26 ${y+5}`,null,'#e2c39a',9);
      shape(ctx,`M-18 ${y-4} Q2 ${y+4} 20 ${y+4}`,null,bone,2);
      ctx.restore();
    }
    ctx.restore();
  }
  function old(ctx,t,showContext) {
    const bob=1.4*Math.sin(t*2.8);
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,68,4,'#0f191566');}
    ctx.save();ctx.translate(291,166+bob);
    walkingLeg(ctx,-.13,.15,'#a99578');ctx.save();ctx.translate(-9,0);walkingLeg(ctx,.12,.08,'#c9b89b');ctx.restore();
    shape(ctx,'M-20 -55 Q-27 -77 -4 -76 Q14 -73 25 -49 Q38 -16 23 10 L-25 8 Q-25 -15 -20 -39 Z','#c6b498',ink,1.8);
    shape(ctx,'M-17 -62 Q-5 -46 16 -36 M-20 -10 Q4 -3 25 -8 M-7 1 L-8 8',null,'#928169',1.4);
    profileHead(ctx,20,-87,.78,true);
    // Staff base remains planted at the floor throughout the body sway.
    shape(ctx,`M60 ${84-bob} L64 -28 Q64 -43 54 -44 Q45 -45 44 -36`,null,'#9c744c',8);
    shape(ctx,'M-7 -53 Q-19 -43 -8 -28 L36 -23 L56 -30 L53 -39 L31 -35 L5 -45 L4 -53 Z',bone,ink,1.5);
    ellipse(ctx,55,-35,8,6.4,skin);shape(ctx,'M53 -31 L60 -33 M52 -35 L61 -36',null,'#8b6d53',1);
    ctx.restore();
  }
  function seeing(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,312,250,70,5,'#0f191566');}
    kneelingFigure(ctx,t);
    // A modest, prominent eye inset uses a single callout line rather than becoming
    // an extra head. In full context a bird-like target gives the gaze a direction.
    ctx.save();ctx.translate(0,-2);
    if(showContext)ellipse(ctx,392,85,53,37,'#334538');
    shape(ctx,'M351 86 Q390 49 435 86 Q394 118 351 86 Z',bone,copper,1.8);
    ellipse(ctx,400,85,17,17,'#b48a5e');ellipse(ctx,402,85,8.5,9,ink);ellipse(ctx,398,81,3,3,bone);
    if(showContext)shape(ctx,'M350 103 L303 115',null,'#d5b28a',1.6);ctx.restore();
    if(showContext){
      shape(ctx,'M470 129 Q495 123 530 128',null,'#a58c66',4);
      shape(ctx,'M489 120 Q470 105 474 100 L493 109 Q499 95 514 104 Q519 108 518 118 Q511 128 498 125 Z','#b1a583',copper,1.3);
      ellipse(ctx,514,104,9,9,'#c6b18a');
      shape(ctx,'M522 103 L533 107 L522 110 Z',copper,ink,1);ellipse(ctx,516,102,1.8,1.8,ink);
      shape(ctx,'M496 113 Q504 105 511 115 Q503 119 497 122 M503 124 L501 129 M509 124 L508 129',null,'#6d624b',1.4);
    }
  }
  function speech(ctx,t,showContext) {
    mouth(ctx,t,showContext);
    for(let i=0;i<3;i++) {
      const x=418+i*25+8*Math.sin(t*4+i);
      shape(ctx,`M${x} ${124-i*16} Q${x+12} 150 ${x} ${176+i*16}`,null,copper,3.2);
    }
  }

  function transferBook(ctx,x,y,tilt) {
    ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
    const pages=ctx.createLinearGradient(-54,-28,53,28);pages.addColorStop(0,'#d5bc86');pages.addColorStop(.5,'#efdbab');pages.addColorStop(1,'#b58a59');
    shape(ctx,'M-53 -28 L48 -28 L56 -21 L56 29 L-47 32 L-54 23 Z',pages,'#715a3f',1.6);
    for(let i=0;i<8;i++)shape(ctx,`M${-43+i*12} -26 l2 55`,null,'#9a744f',1.1);
    shape(ctx,'M-54 -12 Q0 -10 55 -12 M-54 13 Q0 15 55 12',null,'#7d684d',3);
    shape(ctx,'M-38 -18 l0 -4 M-15 -20 l0 4 M9 -18 l1 -5 M33 -20 l0 4',null,'#7e6345',1.2);
    ctx.restore();
  }
  function lowerTransferHand(ctx,x,y,closed=true) {
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-132 24 L-79 -1 L-59 19 L-66 35 L-128 55 Z','#c8b18a',ink,1.6);
    shape(ctx,'M-74 4 L-64 -3 L-52 17 L-62 29 Z',copper,ink,1.1);
    shape(ctx,'M-62 0 Q-54 -6 -40 -4 L-8 -9 Q4 -10 10 0 Q12 12 2 18 L-32 24 Q-46 25 -59 14 Z',skin,'#775b46',1.5);
    // Two front fingertips support the lower edge, the other fingers stay behind the document.
    if(closed){shape(ctx,'M-2 -2 Q10 -8 13 0 Q14 6 7 8 L-3 10 M-12 7 Q1 3 6 10 Q7 15 -4 17',null,'#98745d',1.3);}
    else{shape(ctx,'M-31 -4 Q-9 -13 12 -8 Q19 -4 12 0 L-8 3 Q15 1 17 6 Q19 10 12 12 L-3 14 Q8 14 9 19 Q5 23 -9 24 L-31 23 Z',skin,'#98745d',1.1);}
    shape(ctx,'M-56 4 Q-39 0 -30 9 M-39 17 L-28 20',null,'#98745d',1.1);
    ctx.restore();
  }
  function upperTransferHand(ctx,x,y,closed=true) {
    ctx.save();ctx.translate(x,y);ctx.scale(-1,-1);
    shape(ctx,'M-132 24 L-79 -1 L-59 19 L-66 35 L-128 55 Z','#99a787',ink,1.6);
    shape(ctx,'M-74 4 L-64 -3 L-52 17 L-62 29 Z','#c1a579',ink,1.1);
    shape(ctx,'M-62 0 Q-54 -6 -40 -4 L-8 -9 Q4 -10 10 0 Q12 12 2 18 L-32 24 Q-46 25 -59 14 Z','#d2a481','#775b46',1.5);
    if(closed){shape(ctx,'M-2 -2 Q10 -8 13 0 Q14 6 7 8 L-3 10 M-12 7 Q1 3 6 10 Q7 15 -4 17',null,'#98745d',1.3);}
    else{shape(ctx,'M-31 -4 Q-9 -13 12 -8 Q19 -4 12 0 L-8 3 Q15 1 17 6 Q19 10 12 12 L-3 14 Q8 14 9 19 Q5 23 -9 24 L-31 23 Z',skin,'#98745d',1.1);}
    shape(ctx,'M-56 4 Q-39 0 -30 9 M-39 17 L-28 20',null,'#98745d',1.1);
    ctx.restore();
  }
  function receive(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    const q=Math.max(0,Math.min(1,(t-.3)/2.1));
    const pass=q*q*(3-2*q), release=settle(Math.max(0,t-1.55),1.1);
    const x=242+106*pass,y=155-10*Math.sin(Math.PI*pass);
    const lowerX=x-32-59*release,upperX=x+33+108*(1-settle(Math.max(0,t-.30),1.22));
    lowerTransferHand(ctx,lowerX,y+28,release<.55);
    upperTransferHand(ctx,upperX,y-26,t>1.20);
    transferBook(ctx,x,y,.07-.12*pass);
    // Front contact points are separate from the palm contours so ownership of
    // a single carried object reads during the hand-over, not as a handshake.
    if(release<.66){ctx.save();ctx.globalAlpha=Math.min(1,(.66-release)*8);shape(ctx,`M${lowerX-1} ${y+28} q12 -14 23 -13 q8 2 4 8 l-16 10 Z`,skin,'#775b46',1.1);ctx.restore();}
    if(t>1.10){ctx.save();ctx.globalAlpha=Math.min(1,(t-1.10)*6);shape(ctx,`M${upperX+2} ${y-27} q-19 4 -23 13 q1 7 9 4 l19 -9 Z`,'#d2a481','#775b46',1.1);ctx.restore();}
  }

  function sideBySide(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);shape(ctx,'M112 202 Q288 198 507 205 M106 217 Q287 214 521 221 M124 251 Q290 246 520 252 M122 270 Q292 265 535 272',null,'#a58d6255',1.2);}
    // The same right-facing orientation and two distinct parallel paths remain
    // present without decorative context, matching the two person shapes.
    ctx.save();ctx.translate(510,18);ctx.scale(-.72,.72);person(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(590,63);ctx.scale(-.72,.72);person(ctx,t+.12,false);ctx.restore();
  }

  function tiptoe(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,251,52,4,'#101c1680');shape(ctx,'M415 218 L456 181 L477 202 L510 164 L551 217',null,'#83947360',1.8);}
    const rise=settle(t,1.55), lift=14*rise, sway=1.5*Math.sin(t*2);
    // The toes are the fixed pivot, while heels rise. The lower-leg contour
    // follows each lifted ankle instead of sliding through the floor.
    for(const [dx,dy,color] of [[-12,-2,'#a99675'],[4,0,'#d7c3a1']]){
      const toeX=306+dx,toeY=250+dy,theta=.05+.48*rise;
      const ax=toeX-31*Math.cos(theta), ay=toeY-31*Math.sin(theta);
      shape(ctx,`M${284+dx} ${165-lift} l22 -2 Q${ax+13} ${ay-22} ${ax+8} ${ay-7} L${ax-8} ${ay-7} Q${ax-12} ${ay-29} ${284+dx} ${165-lift} Z`,color,ink,1.5);
      ctx.save();ctx.translate(toeX,toeY);ctx.rotate(theta);
      shape(ctx,'M-8 -4 Q-20 -9 -29 -15 Q-39 -16 -39 -6 L-41 1 Q-36 7 -13 6 L3 4 Q8 0 2 -3 Z','#655849',ink);
      shape(ctx,'M-38 1 L1 3',null,'#d7c39f',1.1);ctx.restore();
    }
    ctx.save();ctx.translate(287+sway,165-lift);
    shape(ctx,'M-19 -60 Q-8 -72 14 -61 L22 7 Q1 16 -25 7 L-29 -35 Z',bone,ink,1.6);
    shape(ctx,'M-25 -20 Q0 -12 19 -21 L20 -13 Q1 -5 -24 -12 Z',copper,ink);
    shape(ctx,'M-15 -57 L13 -28 M-15 -9 L-17 4 M7 -8 L10 8',null,'#9c8868',1.3);
    profileHead(ctx,-3,-89,.83);
    // One arm bends toward the brow to look into the distance.
    const handY=-48-34*rise;
    shape(ctx,`M5 -56 Q17 -58 24 -47 L34 ${handY+14} L48 ${handY+2} L42 ${handY-7} L26 ${handY+1} L15 -42 Z`,'#c7b897',ink,1.5);
    ellipse(ctx,47,handY-1,7,5,skin);
    ctx.restore();
  }

  function commandSubject(ctx,t) {
    ctx.save();ctx.translate(163,-34);ctx.scale(.46,.46);mouth(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(30,0);kneelingFigure(ctx,t);ctx.restore();
  }
  function command(ctx,t,showContext) {
    if(!showContext){commandSubject(ctx,t);return;}
    backdrop(ctx,true);
    const rise=settle(t,1.2), talk=.6+.35*Math.sin(t*5);
    const out=Math.max(0,Math.min(1,(t-1.95)/.55)),inValue=Math.max(0,Math.min(1,(t-2.26)/.65));
    const contextAlpha=1-out*out*(3-2*out),focus=inValue*inValue*(3-2*inValue);
    if(contextAlpha>0) {
      ctx.save();ctx.globalAlpha=contextAlpha;ellipse(ctx,169,249,56,4,'#0f191577');ellipse(ctx,419,250,72,4,'#0f191577');
      // Same figure anatomy as the original person scene, with a distinct
      // official garment, open speaking mouth and a raised arm.
      ctx.save();ctx.translate(174,164);
      walkingLeg(ctx,.08,0,'#a49271');ctx.save();ctx.translate(-13,1);walkingLeg(ctx,-.10,0,'#c6b597');ctx.restore();
      shape(ctx,'M-20 -62 Q-4 -69 15 -59 L25 11 Q0 21 -27 11 L-28 -35 Z','#b8b99a',ink,1.5);
      shape(ctx,'M-27 -24 Q1 -17 20 -24 L23 -16 Q0 -9 -26 -16 Z',copper,ink,1.3);
      shape(ctx,'M-16 -57 Q-4 -37 20 -18 M-20 -11 L-18 8 M5 -10 L9 13',null,'#8e9277',1.4);
      profileHead(ctx,-4,-92,.9);
      const dx=25+17*rise;
      shape(ctx,`M-12 -50 Q-23 -44 -12 -26 L14 -20 L${dx} -37 L${dx-5} -46 L10 -34 L0 -50 Z`,bone,ink,1.3);
      ellipse(ctx,dx,-41,7,5,skin);
      ellipse(ctx,14,-81,2.8,1.3+talk*1.7,ink);
      ctx.restore();
      ctx.save();ctx.translate(711,0);ctx.scale(-1,1);kneelingFigure(ctx,t);ctx.restore();
      // Sound arcs emanate from the speaker's real mouth and terminate before the listener.
      ctx.save();ctx.globalAlpha=.56+.34*talk;
      for(let i=0;i<3;i++){let x=217+i*17;shape(ctx,`M${x} ${79-i*7} Q${x+11} 94 ${x} ${110+i*7}`,null,copper,1.8);}
      ctx.restore();ctx.restore();
    }
    if(focus>0){ctx.save();ctx.globalAlpha=focus;commandSubject(ctx,t);ctx.restore();}
  }

  function protect(ctx,t,showContext) {
    const phase=t*3.5, bob=2*Math.sin(phase), step=.16*Math.sin(phase);
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,94,5,'#0f191566');}
    ctx.save();ctx.translate(312,164-bob);
    walkingLeg(ctx,step,.06,'#a89476');ctx.save();ctx.translate(-11,0);walkingLeg(ctx,-step,.12,'#d2bda1');ctx.restore();
    // Child appears behind the adult's shoulder, in a cloth carrier.
    shape(ctx,'M-76 -53 Q-73 -72 -54 -72 Q-35 -65 -25 -46 L-33 -15 Q-49 1 -68 -12 L-76 -31 Z','#b6bfa0',ink,1.7);
    shape(ctx,'M-75 -32 Q-58 -11 -35 -18 M-66 -57 L-50 -32 M-54 -18 L-47 -6',null,'#79856c',1.5);
    profileHead(ctx,-61,-78,.60);
    // Adult body naturally occludes the child carrier's front edge.
    shape(ctx,'M-20 -63 Q-8 -72 12 -61 Q21 -44 27 9 Q0 18 -27 9 L-29 -34 Z',bone,ink,1.6);
    shape(ctx,'M-27 -23 Q0 -18 23 -25 L24 -15 Q0 -7 -27 -15 Z',copper,ink,1.4);
    shape(ctx,'M-16 -59 Q-5 -43 13 -26 M-14 -7 L-17 9 M9 -9 L11 13',null,'#9c8a6c',1.3);
    // Carrier ties visibly follow the shoulder and chest, not a detached infant.
    shape(ctx,'M-39 -49 Q-13 -64 14 -48 L24 -31 L18 -23 L6 -38 Q-16 -56 -39 -42 Z','#879773',ink,1.2);
    shape(ctx,'M-53 -19 L-27 -16 L-13 -40',null,'#9cab82',7);
    profileHead(ctx,-4,-91,.85);
    const up=2.5*Math.sin(t*3.2);
    // Caregiver's arm reaches behind and supports the carrier from below.
    shape(ctx,`M-13 -52 Q-26 -58 -28 -43 L-32 -22 L-52 ${-10+up} L-59 ${-15+up} L-53 ${-23+up} L-41 -27 L-40 -46 Z`,'#c6b99b',ink,1.4);
    ellipse(ctx,-56,-18+up,8,5,skin);
    shape(ctx,`M-58 ${-16+up} l7 -2`,null,'#97755e',1);
    ctx.restore();
  }

  function reverse(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M81 267 L123 252 L141 257 L180 246 L216 269',null,'#97a17b57',2);}
    const rock=ctx.createLinearGradient(110,55,310,255);rock.addColorStop(0,'#9d967d');rock.addColorStop(.6,'#756d58');rock.addColorStop(1,'#514f43');
    // A physical cliff/ledge, not a drawn historical glyph.
    shape(ctx,'M119 256 L108 135 L151 89 L161 43 L233 33 L286 57 L310 90 L292 112 L328 123 L311 147 L283 150 L274 196 L239 216 L232 255 Z',rock,'#c7b899',1.8);
    shape(ctx,'M161 43 L186 81 L151 89 M186 81 L232 68 L286 57 M232 68 L253 101 L292 112 M151 89 L184 135 L145 167 L169 212 L119 256 M184 135 L231 119 L253 101 M231 119 L252 162 L283 150 M231 119 L207 183 L239 216 M169 212 L207 183',null,'#575748',1.7);
    shape(ctx,'M233 34 L286 57 L310 90 L292 112 L328 123',null,'#e7d9b3',2.2);
    const grip=settle(t,1.25), dx=53*(1-grip),dy=40*(1-grip);
    ctx.save();ctx.translate(306+dx,133+dy);
    // Sleeve and hand come diagonally up from below. Fingers bend over the
    // protruding edge as the wrist reaches it.
    shape(ctx,'M28 36 L109 82 L130 62 L56 10 L42 10 Z','#b8aa8b',ink,1.5);
    shape(ctx,'M33 34 L46 8 L58 14 L45 39 Z',copper,ink);
    shape(ctx,'M43 9 Q34 0 20 -1 L5 -7 Q-10 -15 -18 -8 Q-25 -3 -19 4 L-4 12 Q-16 18 -13 27 Q-11 34 2 31 L28 27 Z',skin,'#775b46',1.6);
    if(grip>.72){
      // Fingers curl down over the edge, forming actual contact at the ledge.
      for(let i=0;i<3;i++)shape(ctx,`M${-19+i*9} -7 q-2 -12 4 -16 q6 -3 8 4 l-1 10 Z`, '#d7af8b','#775b46',1.1);
    }else{
      shape(ctx,'M-14 -9 L-28 -16 Q-34 -14 -31 -8 L-20 2 M-8 -9 L-18 -21 Q-24 -22 -25 -17 L-16 -5',skin,'#775b46',1.1);
    }
    shape(ctx,'M4 12 Q13 8 23 20 M-6 18 Q1 27 12 24',null,'#a78269',1.1);
    ctx.restore();
  }

  function copperPiece(ctx,x,y,angle=0) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    const metal=ctx.createLinearGradient(-24,-13,27,15);metal.addColorStop(0,'#aa8e5b');metal.addColorStop(.45,'#e2c89b');metal.addColorStop(1,'#9a754b');
    shape(ctx,'M-29 -13 L17 -16 L30 -6 L20 10 L-24 12 L-32 1 Z',metal,'#6d563a',1.5);
    shape(ctx,'M-32 1 L-24 12 L20 10 L30 -6 L26 4 L20 17 L-24 19 L-32 10 Z','#917247','#6d563a',1.1);
    shape(ctx,'M-22 -6 L16 -10 M-17 1 L11 -4 M-20 15 L15 13',null,'#f1d4a074',1.4);
    ctx.restore();
  }
  function take(ctx,t,showContext) {
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M135 216 L458 216 L483 238 L458 250 L135 250 L112 238 Z','#7b6246',copper,1.4);
      ellipse(ctx,296,192,139,33,'#9a7f54');
      ellipse(ctx,296,189,127,25,'#494b36');
      copperPiece(ctx,216,184,-.18);copperPiece(ctx,276,191,.15);copperPiece(ctx,371,185,-.1);
    }
    const approach=settle(t,1.15),lift=settle(Math.max(0,t-1.17),1.55);
    const itemX=320+82*lift,itemY=181-90*lift;
    const hx=320+72*(1-approach)+82*lift,hy=164-60*(1-approach)-90*lift;
    // Arm and palm approach from above/right. Only this single piece moves;
    // the fingers are painted in front of its edge at the instant of contact.
    ctx.save();ctx.translate(hx,hy);
    shape(ctx,'M42 -32 L131 -57 L146 -34 L56 -9 L46 7 Z','#a5ad87',ink,1.5);
    shape(ctx,'M42 -32 L55 -35 L62 -10 L48 -6 Z',copper,ink);
    shape(ctx,'M45 -31 Q25 -32 11 -30 L-5 -29 Q-15 -34 -21 -28 Q-26 -20 -13 -16 L3 -12 L23 4 Q39 14 50 -10 Z',skin,'#765842',1.5);
    shape(ctx,'M-6 -17 L11 -13 M18 -24 Q28 -17 36 -17 M30 -4 L41 -12',null,'#a88163',1.2);
    ctx.restore();
    if(showContext || lift>.05)copperPiece(ctx,itemX,itemY,.08-.15*lift);
    if(!showContext && lift<=.05)copperPiece(ctx,itemX,itemY,.08);
    ctx.save();ctx.translate(hx,hy);
    if(approach>.72){
      shape(ctx,'M7 -17 Q-7 -8 -4 2 Q-2 15 6 16 Q13 15 13 6 L10 -3 L19 -6 Q28 -3 29 4 Q34 16 41 9 L39 -8 L28 -19 Z',skin,'#765842',1.4);
      shape(ctx,'M4 9 Q8 11 11 8 M35 5 L39 4',null,'#a88163',1.1);
    }else{
      shape(ctx,'M9 -20 L-13 -13 Q-21 -10 -17 -3 Q-13 1 -5 -6 L15 -9 M19 -16 L-2 -5 Q-9 1 -3 5 Q2 7 12 -1 L29 -5',skin,'#765842',1.3);
    }
    ctx.restore();
  }

  function poseLimb(ctx,a,b,c,width,color) {
    const p=`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;
    shape(ctx,p,null,ink,width+2.3);shape(ctx,p,null,color,width);
  }
  function prostrateDog(ctx,t) {
    const lower=settle(t,1.45), y=202+16*lower, breath=1.5*Math.sin(t*2.8);
    // Tail, far paws and body overlap rather than float independently.
    shape(ctx,`M477 ${y-6} Q502 ${y-19} 514 ${y-5} Q518 ${y+5} 508 ${y+8}`,null,'#a68b66',8);
    shape(ctx,`M402 ${y+8} Q390 237 370 241 L394 245 L430 240 L452 244 L482 244 Q491 240 478 234 Z`,'#907b59',ink,1.5);
    shape(ctx,`M397 ${y-5} Q420 ${y-28-breath} 452 ${y-19} Q481 ${y-17} 486 ${y+1} Q493 ${y+19} 469 239 L414 240 Q392 233 388 ${y+8} Z`,'#b89b73',ink,1.6);
    shape(ctx,`M463 ${y-11} Q446 ${y-1} 457 226 L476 237 Q460 245 446 236 L439 222`, '#c7ad83','#6c5c45',1.2);
    shape(ctx,`M405 ${y+5} Q387 217 386 234 L365 240 Q359 246 383 246 L409 238 L422 218 Z`,'#cbb38e',ink,1.3);
    const hy=y+2;
    shape(ctx,`M398 ${hy-15} Q386 ${hy-28} 374 ${hy-18} L361 ${hy-3} L341 ${hy+2} L344 ${hy+12} Q366 ${hy+19} 389 ${hy+13} Z`,'#cbad86',ink,1.5);
    shape(ctx,`M381 ${hy-18} L392 ${hy-34} Q405 ${hy-19} 399 ${hy-4} Z`,'#9b795a',ink,1.3);
    ellipse(ctx,345,hy+4,6,4,ink);ellipse(ctx,370,hy-5,3,3.3,ink);
    shape(ctx,`M349 ${hy+11} Q361 ${hy+14} 369 ${hy+10} M384 ${hy+8} L392 ${hy+9}`,null,'#80664b',1.1);
  }
  function prostrate(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,206,251,118,5,'#0f191566');ellipse(ctx,429,250,91,4,'#0f191566');}
    const b=settle(t,1.55),hx=180-48*b,hy=116+85*b, sx=207-41*b,sy=145+76*b, px=233+31*b,py=190+33*b;
    // Interpolate landmarks of an actually connected torso, knees and arms.
    poseLimb(ctx,[px+4,py],[px+17,235],[294,243],19,'#ad9878');
    poseLimb(ctx,[px-5,py+4],[247+7*b,238],[281,244],21,'#d0be9c');
    shape(ctx,'M276 241 Q291 236 299 242 L302 248 L277 250 Z','#71604b',ink);
    shape(ctx,`M${hx+4} ${hy+12} L${sx-8} ${sy-11} L${sx-11} ${sy+2} L${hx+2} ${hy+23} Z`,skin,ink,1.4);
    shape(ctx,`M${sx-10} ${sy-17} Q${sx+11} ${sy-23} ${px+21} ${py-11} L${px+19} ${py+13} Q${sx+2} ${sy+20} ${sx-19} ${sy+8} Z`,bone,ink,1.8);
    shape(ctx,`M${px-6} ${py-15} L${px-14} ${py+13} L${px-6} ${py+16} L${px+1} ${py-12} Z`,copper,ink,1);
    shape(ctx,`M${sx-7} ${sy-12} Q${sx+17} ${sy-6} ${px-14} ${py-5}`,null,'#a08b69',1.2);
    poseLimb(ctx,[sx-3,sy+3],[sx-8,231],[110-7*b,242],15,'#c3b496');
    ellipse(ctx,104-7*b,243,12,5,skin);
    shape(ctx,`M${99-7*b} 241 l-8 1 M${99-7*b} 244 l-7 1`,null,'#92735a',1);
    poseLimb(ctx,[sx-4,sy+7],[sx-27,235],[130-9*b,246],16,bone);
    ellipse(ctx,126-9*b,246,13,5,skin);
    shape(ctx,`M${122-9*b} 244 l-8 1 M${122-9*b} 247 l-7 1`,null,'#92735a',1);
    ctx.save();ctx.translate(hx,hy);ctx.scale(-1,1);ctx.rotate(-.14*b);profileHead(ctx,0,0,.73);ctx.restore();
    prostrateDog(ctx,t);
  }

  function crossedLeg(ctx,hip,knee,foot,color,shade) {
    const [hx,hy]=hip,[kx,ky]=knee,[fx,fy]=foot;
    shape(ctx,`M${hx-10} ${hy} Q${kx-9} ${ky-7} ${kx-8} ${ky+9} L${fx-8} ${fy-9} L${fx+8} ${fy-10} Q${kx+9} ${ky+8} ${kx+12} ${ky} L${hx+13} ${hy} Z`,color,ink,1.6);
    shape(ctx,`M${fx-8} ${fy-12} Q${fx-1} ${fy-14} ${fx+8} ${fy-11} L${fx+20} ${fy-4} Q${fx+22} ${fy+2} ${fx+12} ${fy+3} L${fx-10} ${fy+1} Z`,shade,ink,1.2);
    shape(ctx,`M${hx-5} ${hy+7} Q${kx} ${ky} ${fx-3} ${fy-15}`,null,'#aa926e',1.15);
  }
  function crossLegs(ctx,t,showContext) {
    const f=settle(t,1.75), sway=1.4*Math.sin(t*2);
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,250,65,5,'#0d1a144d');}
    const hipY=164;
    const l=260+70*f,r=331-57*f;
    crossedLeg(ctx,[285,hipY],[278+40*f,211],[l,247],'#aa9578','#71644e');
    crossedLeg(ctx,[315,hipY],[322-45*f,210],[r,247],'#d3c1a1','#8a765a');
    ctx.save();ctx.beginPath();ctx.rect(0,0,600,180);ctx.clip();frontFigure(ctx,300+sway,166,1,.4+.72*f,bone);ctx.restore();
  }
  function flank(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,143,4,'#101c1680');}
    const meet=settle(t,1.4), sway=Math.sin(t*2)*1.1;
    const left=192+12*meet,right=408-12*meet;
    // The left and right companions approach and support the central figure.
    // Each inner hand has its own continuous shoulder-to-hand contour.
    frontFigure(ctx,left,183,.80,[.10,.35+1.08*meet],'#aeb997');
    frontFigure(ctx,right,183,.80,[.35+1.08*meet,.10],'#d0b59a');
    frontFigure(ctx,300+sway,166,1.03,[.11,.11],bone);
    if(meet>.76){
      // The central robe occludes the inner arms; repaint only their grasp points.
      const a=Math.min(1,(meet-.76)*4.2);
      ctx.save();ctx.globalAlpha=a;
      shape(ctx,'M258 131 Q266 125 271 128 L277 137 Q273 142 268 140 L258 138 Z',skin,ink,1.15);
      shape(ctx,'M342 131 Q334 125 329 128 L323 137 Q327 142 332 140 L342 138 Z',skin,ink,1.15);
      shape(ctx,'M264 132 L270 136 M336 132 L330 136',null,'#99755c',1);
      ctx.restore();
    }
  }
  function sprintFootprint(ctx,x,y,opacity) {
    ctx.save();ctx.globalAlpha*=opacity;
    // A horizontal impression has a distinct heel, sole, ball and five toes.
    ctx.translate(x,y);
    const print='#c6ad87';
    ellipse(ctx,-11,0,5.2,3.6,print);
    shape(ctx,'M-9 -3 Q-2 -2 2 -4 Q8 -7 11 -3 Q13 1 8 4 Q3 6 -1 2 Q-6 1 -9 3 Z',print);
    for(let i=0;i<5;i++)ellipse(ctx,11+(i===0?4:3-i*.4),-4+i*2,1.85-i*.13,1.35-i*.09,print);
    ctx.restore();
  }
  function sprintLeg(ctx,hipX,hipY,bodyX,t,offset,color,far) {
    const cycle=.8, pace=74, stride=pace*cycle, stance=.58;
    const phase=((t/cycle+offset)%1+1)%1;
    let relativeX, rise=0;
    if(phase<stance){
      // Foot location is fixed in world space during contact:
      // d(bodyX)/dt equals stride/cycle while d(relativeX)/dt is its negative.
      relativeX=stride*(.31-phase);
    }else{
      const swing=(phase-stance)/(1-stance);
      relativeX=stride*(.31-stance)+stride*stance*(swing*swing*(3-2*swing));
      rise=29*Math.sin(Math.PI*swing);
    }
    const floor=251+(far?-2:0), toeX=bodyX+relativeX+11, soleY=floor-rise;
    const ax=toeX-15,ay=soleY-11;
    const dx=ax-hipX,dy=ay-hipY,dist=Math.max(1,Math.hypot(dx,dy));
    const bend=Math.sqrt(Math.max(0,42*42-Math.min(84,dist)**2*.25));
    const kx=(hipX+ax)*.5+dy/dist*bend,ky=(hipY+ay)*.5-dx/dist*bend;
    // Real knee/ankle linkage, with distinct thigh and calf garments.
    shape(ctx,`M${hipX-9} ${hipY-3} Q${kx-10} ${ky-9} ${kx-9} ${ky+9} L${kx+9} ${ky+12} Q${kx+15} ${ky+2} ${hipX+10} ${hipY-2} Z`,color,ink,1.5);
    shape(ctx,`M${kx-9} ${ky+6} Q${ax-8} ${ay-15} ${ax-8} ${ay+2} L${ax+7} ${ay+3} Q${ax+13} ${ay-17} ${kx+9} ${ky+8} Z`,far?'#a79270':'#d9c7a6',ink,1.4);
    shape(ctx,`M${kx-4} ${ky+9} L${ax-3} ${ay-4}`,null,'#9b8766',1.1);
    // The complete sole lies horizontally on the contact plane.
    shape(ctx,`M${ax-8} ${ay-7} Q${ax+1} ${ay-11} ${ax+8} ${ay-2} L${toeX+4} ${soleY-6} Q${toeX+8} ${soleY-2} ${toeX+3} ${soleY} L${ax-10} ${soleY} Z`,'#655849',ink,1.3);
    shape(ctx,`M${ax-8} ${soleY-2} L${toeX+3} ${soleY-2}`,null,'#c8ae84',1);
  }
  function sprint(ctx,t,showContext) {
    const cycle=.8,pace=74,stride=pace*cycle,phase=t/cycle*Math.PI*2;
    const x=166+pace*t,bob=2+3*Math.sin(phase*2)**2,hipY=170-bob;
    if(showContext){backdrop(ctx,true);ellipse(ctx,x,251,50,5,'#101c1680');}
    // Landing times determine absolute imprint locations; the older footprints
    // never move with the runner. Keep the latest three completed footfalls.
    let tracks=[];
    for(let k=0;k<12;k++)for(const offset of [0,.5]){
      const land=(k-offset)*cycle;
      if(land<=t-.18 && land>=-.8){
        const toe=166+pace*land+stride*.31+11;
        if(toe<x-13&&toe>37)tracks.push({toe,land,offset});
      }
    }
    tracks.sort((a,b)=>a.land-b.land);
    for(const p of tracks.slice(-3))sprintFootprint(ctx,p.toe-12,251+(p.offset?6:-5),.64);
    sprintLeg(ctx,x-7,hipY,x,t,.5,'#a99270',true);
    sprintLeg(ctx,x+1,hipY,x,t,0,'#d5c4a4',false);
    ctx.save();ctx.translate(x,hipY);ctx.rotate(.18);
    walkingArm(ctx,.85*Math.sin(phase),'#9d886b',-12);
    shape(ctx,'M-9 -68 L7 -67 L11 -56 L-15 -55 Z',skin,ink);
    shape(ctx,'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z',bone,ink);
    shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1);
    shape(ctx,'M7 -56 Q0 -44 9 -24 M-13 -15 Q-14 1 -18 6 M10 -14 Q14 -3 15 11',null,'#99886d',1.3);
    ctx.save();ctx.translate(7,-51);ctx.rotate(-.9*Math.sin(phase));
    shape(ctx,'M-8 -8 Q0 -14 9 -8 L12 23 L35 9 L41 17 L19 34 Q8 39 0 30 L-7 15 Z',bone,ink,1.4);
    ellipse(ctx,39,14,7,6,skin);shape(ctx,'M35 13 L41 16',null,'#96745d',1);ctx.restore();
    profileHead(ctx,-3,-92,.82);
    ctx.restore();
  }

  function extend(ctx,t,showContext) {
    if(showContext){
      backdrop(ctx);shape(ctx,'M30 200 Q117 108 190 140 Q270 62 349 125 Q434 40 554 122 L600 190 L600 300 L0 300 Z','#485c49');
      shape(ctx,'M59 209 Q138 119 190 147 Q263 88 338 143 Q411 78 528 142',null,'#7c8e6b60',1.8);
    }
    // Curving, continuous road in the hills narrows towards the far end.
    const road=ctx.createLinearGradient(0,280,450,115);road.addColorStop(0,'#ad9873');road.addColorStop(1,'#847557');
    shape(ctx,'M95 286 Q81 243 166 221 Q270 195 235 170 Q212 150 278 139 Q344 128 402 96 L427 100 Q364 150 292 156 Q264 163 298 187 Q353 226 245 242 Q180 252 203 286 Q150 299 95 286 Z',road,'#c8b38a',1.5);
    shape(ctx,'M141 286 Q138 251 202 237 Q309 215 269 179 Q245 157 283 148 Q354 137 414 98',null,'#eed5a76c',1.1);
    const r=Math.min(1,t/3.35),q=settle(t,3.35);
    let x,y,sc;
    if(q<.45){const u=q/.45;x=146+98*u;y=276-45*u;sc=.68-.12*u;}
    else if(q<.76){const u=(q-.45)/.31;x=244+20*Math.sin(Math.PI*u);y=231-52*u;sc=.56-.17*u;}
    else{const u=(q-.76)/.24;x=244+111*u;y=179-48*u;sc=.46-.06*u;}
    // Maintain the same walking cycle, with decreasing scale as the road recedes.
    const tt=t%2.12;
    const internal=404-tt*38;
    ctx.save();ctx.translate(x+internal*sc,y-246*sc);ctx.scale(-sc,sc);person(ctx,tt,false);ctx.restore();
  }
  function peril(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M354 221 L414 161 L454 202 L512 147 L581 221 L600 239 L600 300 L354 300 Z','#475747');shape(ctx,'M365 229 L430 186 L457 215 L514 170 L580 231',null,'#80917670',2);}
    const rock=ctx.createLinearGradient(75,115,350,295);rock.addColorStop(0,'#a79b7f');rock.addColorStop(1,'#545044');
    shape(ctx,'M39 169 L104 143 L161 147 L222 131 L315 142 L354 151 L342 188 L312 197 L292 237 L277 252 L261 300 L39 300 Z',rock,'#c8b79a',1.6);
    shape(ctx,'M104 143 L134 194 L108 212 L132 246 L99 299 M161 147 L180 182 L222 169 L222 131 M180 182 L194 231 L229 238 L261 299 M222 169 L284 176 L315 142 M284 176 L262 207 L292 237 M312 197 L287 191',null,'#665d4f',1.65);
    shape(ctx,'M42 169 L104 143 L161 147 L222 131 L315 142 L354 151',null,'#ded0a8',2);
    const approach=settle(t,1.1), recoil=settle(Math.max(0,t-1.6),.8);
    const x=268+44*approach-12*recoil, floor=145+(x-268)*.12;
    if(showContext)ellipse(ctx,x,floor+4,25,3,'#26322c66');
    ctx.save();ctx.translate(x,floor-48);ctx.rotate(.12*approach-.18*recoil);
    ctx.scale(.62,.62);
    walkingLeg(ctx,.06+.08*Math.sin(t*4)*(1-approach),.04,'#ac9875');ctx.save();ctx.translate(-9,0);walkingLeg(ctx,-.12,.04,'#d3c2a1');ctx.restore();
    shape(ctx,'M-18 -62 Q-4 -69 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z',bone,ink,1.5);
    shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1);
    ctx.save();ctx.translate(-2,-88);ctx.rotate(.18*approach-.08*recoil);profileHead(ctx,0,0,.84);ctx.restore();
    const ay=-56-13*approach+20*recoil;
    shape(ctx,`M-6 -55 Q-15 -47 -8 -26 L17 -14 L29 ${ay+11} L23 ${ay+3} L12 -28 L1 -44 Z`,'#c6b593',ink,1.5);
    ellipse(ctx,27,ay+8,7,5,skin);
    ctx.restore();
    // A very clear visible drop, without an invented fall.
    if(showContext)shape(ctx,'M339 190 L326 219 L302 255',null,'#191f1b80',1.6);
  }
  function groupBow(ctx,x,y,bow,color,detail=0) {
    ctx.save();ctx.translate(x,y);ctx.scale(.79,.79);
    walkingLeg(ctx,.04,0,'#ad9576');ctx.save();ctx.translate(-11,0);walkingLeg(ctx,-.08,0,'#cdb89a');ctx.restore();
    ctx.save();ctx.rotate(.46*bow);
    shape(ctx,'M-21 -64 Q-6 -71 13 -57 L25 10 Q0 19 -28 10 L-28 -34 Z',color,ink,1.6);
    shape(ctx,'M-25 -23 Q0 -16 22 -23 L23 -15 Q0 -8 -26 -15 Z',copper,ink,1.2);
    shape(ctx,'M-17 -58 Q-2 -42 16 -28 M-12 -8 L-16 7',null,'#948869',1.2);
    profileHead(ctx,-3,-92,.85);
    if(detail)shape(ctx,'M-22 -111 Q-5 -123 13 -110 L16 -104 Q-3 -110 -22 -103 Z',detail,ink,1.1);
    // Both hands remain joined as the torso bends in the greeting.
    shape(ctx,'M-13 -51 Q-27 -46 -13 -31 L17 -23 L40 -33 L34 -42 L16 -37 L2 -45 Z',bone,ink,1.5);
    ellipse(ctx,39,-37,7.8,5.8,skin);ellipse(ctx,32,-40,6.4,4.7,skin);
    shape(ctx,'M34 -38 L42 -35',null,'#8f7053',1);
    ctx.restore();ctx.restore();
  }
  function allTogether(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,268,249,172,5,'#101c164d');}
    const rise=settle(t,.85),bow=rise*(.72+.22*Math.sin(t*2.4));
    // Three distinct guests bow together in response to the host; the group
    // action, not a speculative original character form, illustrates "all".
    groupBow(ctx,133,183,bow,'#b8b99d','#987b50');
    groupBow(ctx,247,183,bow,'#dfceb0');
    groupBow(ctx,361,183,bow,'#bda58d','#b4a078');
    if(showContext){
      ctx.save();ctx.translate(950,0);ctx.scale(-1,1);groupBow(ctx,463,183,.12,'#9aab8a');ctx.restore();
    }
  }

  function woodFigure(ctx,x,y,rotation) {
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);
    const wood=ctx.createLinearGradient(-18,-80,28,82);wood.addColorStop(0,'#b99365');wood.addColorStop(.5,'#debb8d');wood.addColorStop(1,'#966f4b');
    shape(ctx,'M-13 8 L-17 38 L-28 76 L-9 80 L7 47 L13 16 L19 41 L23 79 L40 80 L36 42 L27 7 Z',wood,'#7c563b',1.5);
    shape(ctx,'M-13 -53 Q0 -65 13 -56 L25 -23 L42 -5 Q46 2 40 7 L34 7 L14 -11 L9 13 Q-8 17 -23 8 L-19 -29 Z',wood,'#7c563b',1.6);
    shape(ctx,'M-7 -78 Q-9 -96 6 -99 Q22 -100 26 -84 L26 -77 L34 -69 L25 -66 Q24 -53 12 -53 L1 -59 L-6 -68 Z',wood,'#7c563b',1.6);
    shape(ctx,'M14 -83 L23 -83 M16 -61 L23 -63 M-2 -72 Q-7 -79 -3 -83 M-10 -47 Q4 -34 13 -13 M-11 -5 L13 -2 M-14 26 L-16 52 M26 24 L29 57',null,'#876445',1.5);
    shape(ctx,'M-1 -92 Q12 -96 22 -89 M-2 -43 Q9 -36 12 -22 M-18 62 L-24 75 M24 68 L35 76',null,'#f0d3a38c',1.8);
    ctx.restore();
  }
  function transformFigure(ctx,t,showContext) {
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M149 247 L450 247 L474 257 L450 269 L149 269 L127 257 Z','#937451',copper,1.5);
      shape(ctx,'M149 254 L450 254 M172 261 L426 261',null,'#bda17b80',1.2);
    }
    const turn=Math.PI*settle(Math.max(0,t-.25),1.8);
    const y=165-18*Math.sin(turn*.5);
    woodFigure(ctx,238,167,0);
    // The small model—not a real ancient scene—is turned in the hand.
    woodFigure(ctx,365,y,turn);
    if(showContext){
      ctx.save();ctx.translate(365,y);
      shape(ctx,'M37 -28 L132 -57 L148 -34 L50 -5 L41 12 Z','#b4a788',ink,1.5);
      shape(ctx,'M39 -27 L52 -32 L62 -7 L48 -4 Z',copper,ink);
      shape(ctx,'M44 -22 Q30 -29 17 -16 L2 -9 Q-7 -3 2 5 L16 4 Q20 23 32 26 L45 17 Z',skin,'#775b46',1.5);
      shape(ctx,'M6 -8 L18 -7 M20 6 Q24 14 32 16',null,'#9e795b',1.2);
      ctx.restore();
    }
  }

  function toddler(ctx,x,y,t) {
    const stride=.24*Math.sin(t*5.2),lift=Math.max(0,Math.sin(t*5.2))*5;
    ctx.save();ctx.translate(x,y-lift);
    // First small steps: feet remain broad and anatomically linked to the legs.
    for(let k of [-1,1]){
      ctx.save();ctx.translate(k*13,17);ctx.rotate(stride*k);
      shape(ctx,'M-9 -4 Q0 -8 9 -4 L9 29 Q13 35 17 35 Q20 42 11 43 L-9 41 Q-14 37 -9 31 Z',skin,ink,1.2);
      ctx.restore();
    }
    shape(ctx,'M-12 -28 Q1 -35 13 -28 L24 -11 Q29 4 22 24 Q0 31 -23 24 Q-29 6 -24 -11 Z',bone,ink,1.6);
    shape(ctx,'M-10 -28 Q0 -17 13 -28 M-16 15 Q0 22 18 14',null,'#a39173',1.2);
    // Child's left hand connects to caregiver's hand at the same location.
    shape(ctx,'M-17 -17 Q-27 -26 -39 -21 L-50 -32 Q-54 -36 -58 -31 Q-61 -26 -54 -19 L-39 -8 L-23 -7 Z',skin,ink,1.4);
    shape(ctx,'M19 -17 Q36 -22 46 -34 Q53 -41 58 -36 Q62 -31 53 -24 L33 -11 L23 -6 Z',skin,ink,1.4);
    ellipse(ctx,-4,-52,27,31,skin);
    shape(ctx,'M-29 -49 Q-36 -74 -13 -81 Q11 -87 23 -69 L23 -57 Q12 -68 2 -67 Q-10 -57 -28 -58 Z',shadow,ink,1.2);
    ellipse(ctx,-15,-51,2.6,3.2,ink);ellipse(ctx,5,-51,2.6,3.2,ink);
    shape(ctx,'M-9 -39 Q-1 -35 6 -39 M-6 -49 L-8 -43 L-4 -43',null,'#8d6951',1.2);
    ctx.restore();
  }
  function nurture(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,296,250,116,5,'#0f191566');}
    const pace=settle(t,2.1), childX=357+17*pace, childY=190;
    // Caregiver kneels on the floor and extends both hands to steady a toddler.
    ctx.save();ctx.translate(233,210);
    shape(ctx,'M-12 7 Q4 17 36 8 Q58 10 73 23 L71 33 L17 35 Q-8 33 -20 19 Z','#b5a286',ink,1.5);
    shape(ctx,'M-13 23 Q-27 22 -32 29 Q-37 37 -21 40 L14 39 L21 33 Z','#8a7659',ink,1.2);
    shape(ctx,'M-16 -65 Q0 -75 21 -48 L36 -2 Q58 6 59 20 Q35 35 7 27 Q-14 24 -24 12 L-22 -34 Z',bone,ink,1.6);
    shape(ctx,'M-21 -10 Q5 -1 26 -10 L30 -3 Q7 10 -19 -3 Z',copper,ink,1.2);
    profileHead(ctx,-9,-92,.88);
    const handX=childX-233-54, handY=childY-210-30-5*Math.max(0,Math.sin(t*5.2));
    shape(ctx,`M-13 -53 Q-26 -47 -13 -30 L24 -25 L${handX} ${handY+3} L${handX-4} ${handY-7} L28 -38 L3 -49 Z`,'#d5c6a7',ink,1.5);
    ellipse(ctx,handX,handY-2,7.5,5.3,skin);
    shape(ctx,`M${handX-6} ${handY-5} l7 3`,null,'#96715a',1);
    ctx.restore();
    toddler(ctx,childX,childY,t);
  }

  function catchWalker(ctx,x,phase,color,reach=0) {
    const stride=.46*(1-reach),bob=4*Math.abs(Math.sin(phase))*(1-reach);
    ctx.save();ctx.translate(x,164-bob);
    walkingLeg(ctx,-stride*Math.sin(phase),.65*Math.max(0,Math.cos(phase))*(1-reach),'#a99270');
    walkingArm(ctx,.45*Math.sin(phase)*(1-reach),'#a19172');
    walkingLeg(ctx,stride*Math.sin(phase),.65*Math.max(0,-Math.cos(phase))*(1-reach),'#d5c4a4');
    shape(ctx,'M-18 -62 Q-4 -68 12 -57 Q20 -35 23 10 Q-2 18 -25 8 Q-23 -23 -25 -41 Z',color,ink,1.6);
    shape(ctx,'M-22 -24 Q-1 -18 19 -25 L20 -18 Q3 -11 -23 -17 Z',copper,ink,1.2);
    shape(ctx,'M7 -56 Q0 -44 9 -24 M-13 -15 L-18 6 M8 -13 L12 10',null,'#99886d',1.3);
    profileHead(ctx,-2,-90,.85);
    if(reach>.04){
      const hx=11+38*reach,hy=-18-33*reach;
      shape(ctx,`M-12 -58 Q-23 -51 -10 -38 L12 -26 L${hx} ${hy+3} L${hx-3} ${hy-7} L17 -39 L1 -56 Z`,bone,ink,1.5);
      ellipse(ctx,hx,hy-2,7.5,5.6,skin);shape(ctx,`M${hx-3} ${hy} l6 -2`,null,'#98745b',1);
    }else walkingArm(ctx,-.47*Math.sin(phase),color,-3);
    ctx.restore();
  }
  function catchUp(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);shape(ctx,'M105 258 Q313 251 506 257',null,'#c5a67d33',1.2);}
    const pursuit=settle(t,3.1), touch=settle(Math.max(0,t-1.75),1.3);
    const aheadX=294+88*pursuit, behindX=129+189*pursuit;
    if(showContext){ellipse(ctx,aheadX,251,45,4,'#0f191555');ellipse(ctx,behindX,251,45,4,'#0f191555');}
    catchWalker(ctx,aheadX,t*5.1,'#adbb9a',0);
    catchWalker(ctx,behindX,t*8.4,bone,touch);
  }

  function supportLift(ctx,t,showContext) {
    const lift=settle(Math.max(0,t-.30),1.55),adultY=178-14*lift,childY=198-44*lift;
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,79,4,'#0f191566');}
    // Adult's knees extend as the small person is lifted.  Draw the body first.
    crossedLeg(ctx,[281,adultY],[271,218],[273,247],'#a99375','#71644e');
    crossedLeg(ctx,[320,adultY],[328,218],[330,247],'#d4c1a1','#807058');
    ctx.save();ctx.translate(300,adultY);
    shape(ctx,'M-9 -82 L9 -82 L13 -69 L-13 -69 Z',skin,ink);
    shape(ctx,'M-15 -73 Q-29 -71 -35 -61 L-27 2 L-29 15 Q0 21 29 15 L27 2 L35 -61 Q26 -71 15 -73 L0 -57 Z',bone,ink,1.8);
    shape(ctx,'M-29 -14 Q0 -6 28 -14 L29 -5 Q0 3 -28 -5 Z',copper,ink);
    shape(ctx,'M-13 -69 L13 -35 M-20 -4 L-16 11 M15 -4 L19 12',null,'#aa9677',1.4);
    shape(ctx,'M-17 -100 Q-16 -120 0 -122 Q16 -122 18 -102 L17 -91 Q14 -78 1 -76 Q-13 -78 -17 -91 Z',skin,ink);
    shape(ctx,'M-17 -98 Q-21 -108 -15 -118 Q-7 -125 4 -124 Q16 -124 18 -113 L18 -99 Q15 -113 10 -113 Q4 -109 -9 -110 Z',shadow,ink);
    shape(ctx,'M-10 -100 L-5 -100 M5 -100 L10 -100 M-3 -85 Q1 -83 4 -85',null,ink,1.15);
    ctx.restore();
    // Child is moved independently of the caregiver, its upper body supported.
    ctx.save();ctx.translate(300-300*.63,childY-162*.63);ctx.scale(.63,.63);child(ctx,t,false);ctx.restore();
    for(const side of [-1,1]){
      const sy=adultY-62,hy=childY-12,hx=300+side*26,ex=300+side*(47+10*(1-lift)),ey=(sy+hy)/2+19;
      shape(ctx,`M${300+side*25} ${sy-8} Q${ex} ${ey-20} ${ex} ${ey} Q${ex} ${ey+13} ${hx} ${hy+6} L${hx-side*4} ${hy-5} Q${ex-side*14} ${ey} ${ex-side*13} ${ey-5} L${300+side*16} ${sy+5} Z`,'#c6b89a',ink,1.5);
      ellipse(ctx,hx,hy,8,6,skin);
      shape(ctx,`M${hx-side*2} ${hy-3} l${side*6} 3 M${hx-side*2} ${hy} l${side*5} 3`,null,'#a27e61',1);
    }
  }

  function airFeather(ctx,x,y,angle) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    shape(ctx,'M-3 34 Q-13 22 -14 13 L-10 13 L-16 -1 L-11 0 L-15 -14 L-11 -15 L-12 -28 Q-9 -44 5 -63 Q14 -48 15 -36 L12 -26 L17 -27 L18 -13 L14 -10 L18 -11 Q17 5 11 15 L15 14 Q6 28 -3 34 Z','#e6d4b1','#bba382',1.2);
    shape(ctx,'M-6 49 Q-1 4 5 -60',null,'#9d8362',1.8);
    for(let i=0;i<13;i++){const py=-45+i*5.3,xx=4-i*.47;shape(ctx,`M${xx} ${py+9} L${xx-12} ${py-1} M${xx} ${py+8} L${xx+12} ${py-1}`,null,'#af967390',.8);}
    ctx.restore();
  }
  function blowAir(ctx,t,showContext) {
    const air=settle(Math.max(0,t-.42),1.8), puff=.55+.4*Math.sin(t*7);
    if(showContext)backdrop(ctx);
    // Full profile with a clear pursed mouth, not a separate face icon.
    ctx.save();ctx.translate(179,132);ctx.scale(1.7,1.7);
    shape(ctx,'M-24 19 Q-7 24 12 22 L26 78 L-27 78 Z','#bdab8a',ink,1.6);
    profileHead(ctx,0,-3,1.4);
    shape(ctx,`M28 9 Q32 ${6-puff} 35 8 Q36 11 32 12 L28 11 Z`,skin,'#8c6953',1.1);
    ctx.restore();
    if(showContext){
      // The feather starts in an open palm.
      lowerTransferHand(ctx,317,219,false);
    }
    const fx=324+127*air,fy=174-71*air;
    airFeather(ctx,fx,fy,-.25-.88*air+.18*Math.sin(t*3));
    if(showContext&&air>.04){
      ctx.save();ctx.globalAlpha=.40+.32*puff;
      for(let i=0;i<3;i++){
        const x=243+i*26+8*Math.sin(t*5+i), y=146-i*12;
        shape(ctx,`M${x} ${y} Q${x+18} ${y-11} ${x+42} ${y-3}`,null,copper,1.6);
      }
      ctx.restore();
    }
  }

  function crossroads(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M17 196 L583 196 L600 300 L0 300 Z','#41543f');}
    // Four actual roadway arms and the central meeting place, not a generic cross icon.
    const road=ctx.createLinearGradient(80,267,520,91);road.addColorStop(0,'#b29b76');road.addColorStop(1,'#8b785b');
    shape(ctx,'M59 238 L112 274 L337 176 L533 113 L505 91 L285 146 Z',road,'#c5b28d',1.7);
    shape(ctx,'M76 109 L116 91 L344 151 L546 238 L492 272 L270 182 Z',road,'#c5b28d',1.7);
    // Joined junction interior uses the same color to keep the roads continuous.
    shape(ctx,'M243 147 L297 133 L359 151 L341 177 L289 196 L247 179 Z','#a28d6c');
    shape(ctx,'M90 255 L255 181 M346 147 L518 103 M99 102 L251 148 M346 179 L520 253',null,'#e1cd9f83',1.2);
    if(showContext){
      shape(ctx,'M47 130 l9 -12 M129 130 l11 -14 M480 210 l8 -13 M553 220 l6 -12 M199 245 l9 -10 M414 116 l10 -10',null,'#81966c',1.5);
    }
    const meet=settle(t,2.45), ax=164+100*meet,ay=218-43*meet,bx=447-105*meet,by=211-37*meet;
    const tt=Math.min(t,3.35), internal=404-(Math.min(tt,2.12)+1.08*(Math.min(1,Math.max(0,(tt-2.12)/1.08))-Math.min(1,Math.max(0,(tt-2.12)/1.08))**2/2))*38;
    ctx.save();ctx.translate(ax+internal*.60,ay-246*.60);ctx.scale(-.60,.60);person(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(bx-internal*.60,by-246*.60);ctx.scale(.60,.60);person(ctx,t,false);ctx.restore();
  }

  // Hand back faces the viewer; all four fingers curl toward the same object.
  function palmDown(ctx,t,showContext) {
    if(showContext){backdrop(ctx);shape(ctx,'M146 238 H455 M181 245 H420',null,'#e9b98c38',1.2);}
    const close=Math.min(1,Math.max(0,(t-.64)/.8)), grasp=close*close*(3-2*close);
    const approach=Math.min(1,t/.85),rise=settle(Math.max(0,t-1.62),1.08);
    const fy=227-25*rise,hy=fy-111-23*(1-approach);
    if(showContext)ellipse(ctx,300,235,51,8,'#0f19155a');
    // Rounded fruit, skin sheen, stem, cup-shaped calyx.
    const fruit=ctx.createRadialGradient(288,fy-12,4,300,fy,30);fruit.addColorStop(0,'#d6aa6c');fruit.addColorStop(.6,'#bb8b4e');fruit.addColorStop(1,'#825b3e');
    ellipse(ctx,300,fy,30,26,fruit);
    shape(ctx,`M300 ${fy-23} q-3 -13 7 -15 M302 ${fy-31} q17 -14 22 2 q-15 6 -22 1`, '#789365','#645838',1.6);
    shape(ctx,`M280 ${fy-5} q-4 -11 9 -16`,null,'#e7c68c99',2.4);
    ctx.save();ctx.translate(300,hy);ctx.scale(.9,.9);
    shape(ctx,'M-31 -55 L31 -55 L28 3 L-29 3 Z','#a69a7c',ink,1.8);
    shape(ctx,'M-33 -8 L32 -8 L30 5 L-32 5 Z','#bfae8b','#806e56',1.2);
    const fingers=[[-35,50,35],[-11,60,46],[14,58,44],[37,49,29]];
    for(const [x,len,tip] of fingers){
      const shift=(x<0?1:-1)*grasp*5;
      const yy=63+len-20*grasp;
      const p=`M${x-10} 52 Q${x-11} 80 ${x-8+shift} ${yy} Q${x+shift} ${yy+13} ${x+10+shift} ${yy} L${x+11} 52 Z`;
      shape(ctx,p,skin,'#83664d',1.5);
      shape(ctx,`M${x-6} ${yy-13} Q${x+shift} ${yy-18} ${x+7} ${yy-13} M${x-5} ${yy-6} Q${x+shift} ${yy-10} ${x+6} ${yy-5}`,null,'#956f55',1);
      shape(ctx,`M${x-5+shift} ${yy-1} Q${x+shift} ${yy-6} ${x+6+shift} ${yy-1} L${x+6+shift} ${yy+5} Q${x+shift} ${yy+10} ${x-5+shift} ${yy+4} Z`,'#ecceae','#a17e60',.9);
    }
    shape(ctx,'M-28 3 Q-35 14 -40 28 L-44 58 Q-22 70 0 62 Q25 71 43 57 L36 28 Q34 13 27 3 Z',skin,'#775b46',1.8);
    const tx=-68+27*grasp,ty=100+11*grasp;
    shape(ctx,`M-36 34 Q-57 35 -68 61 L${tx-9} ${ty} Q${tx-10} ${ty+12} ${tx+1} ${ty+13} Q${tx+12} ${ty+7} ${tx+10} ${ty-2} L-37 56 Z`,skin,'#775b46',1.7);
    shape(ctx,`M-25 10 Q-30 34 -34 49 M-7 9 L-11 53 M12 8 L13 54 M22 12 L31 51 M${tx-6} ${ty-5} l10 -4`,null,'#a67e60',1.3);
    ctx.restore();
  }

  function cutFruitHalf(ctx,x,y,side,angle,open) {
    ctx.save();ctx.translate(x,y);ctx.scale(side,1);ctx.rotate(angle);
    shape(ctx,'M0 -39 C-38 -49 -66 -13 -60 19 Q-42 51 0 38 Z','#84956a','#445630',2);
    shape(ctx,'M0 -35 C-33 -40 -57 -14 -53 17 Q-38 43 0 33 Z','#f0c99b','#bda16e',1.3);
    shape(ctx,'M0 -33 C-32 -38 -52 -12 -49 15 Q-35 36 0 29 Z','#c78a72','#b37a61',1.1);
    if(open)for(const [a,b] of [[-12,-23],[-29,-15],[-39,1],[-25,13],[-12,21],[-10,2]]){shape(ctx,`M${a} ${b} q-3 3 -1 8 q6 -3 1 -8 Z`,'#5d4d3d');}
    shape(ctx,'M-56 5 Q-49 25 -29 34',null,'#d5c182',1.2);
    ctx.restore();
  }
  function cutDivide(ctx,t,showContext) {
    if(showContext){backdrop(ctx);}
    if(showContext){
      shape(ctx,'M135 193 L466 193 L492 241 L107 241 Z','#a8875f','#cebc94',2);
      shape(ctx,'M107 241 L492 241 L490 253 L108 253 Z','#735e44','#af956c',1.3);
      for(let i=0;i<6;i++)shape(ctx,`M${128+i*8} ${201+i*6} Q300 ${197+i*6} ${472+i*2} ${204+i*6}`,null,'#dec49768',1.1);
    }
    const cut=settle(Math.max(0,t-.48),1.05),separate=settle(Math.max(0,t-1.48),1.2),lift=settle(Math.max(0,t-1.7),1.08);
    const dx=33*separate;
    if(cut<.92){
      const g=ctx.createRadialGradient(281,166,10,300,178,71);g.addColorStop(0,'#a5ad77');g.addColorStop(.53,'#768c58');g.addColorStop(1,'#485b3b');
      ellipse(ctx,300,178,65,43,g);
      for(let j=-2;j<=2;j++)shape(ctx,`M${300+j*21} 137 Q${295+j*29} 174 ${300+j*23} 219`,null,'#425b3b99',4.5);
      shape(ctx,'M298 135 q4 -16 17 -8 q-2 12 -17 8',null,'#9e9561',3);
    }else{
      cutFruitHalf(ctx,300-dx,179,1,-.07*separate,true);cutFruitHalf(ctx,300+dx,179,-1,.07*separate,true);
      // Separate exposed cut surfaces face out, with the central cut gap clear.
      shape(ctx,`M${300-dx} 144 L${300-dx} 212 M${300+dx} 144 L${300+dx} 212`,null,'#eecda6',1.8);
    }
    const ky=74+93*cut-78*lift;
    ctx.save();ctx.translate(300,ky);ctx.rotate(.12-.12*cut+.30*lift);
    // Broad single-edged fruit-cutting blade and a wooden grip.
    shape(ctx,'M-8 -44 L10 -44 L12 4 L0 8 L-10 2 Z','#977555','#564634',1.6);
    shape(ctx,'M-13 4 Q9 2 17 9 L8 70 Q-8 58 -16 44 L-18 9 Z','#c6cec0','#6b817a',1.8);
    shape(ctx,'M-13 8 L-11 42 Q-1 55 8 67',null,'#edf1df',1.8);
    if(showContext){
      shape(ctx,'M30 -62 L68 -69 L100 -47 L62 -40 L35 -31 Z','#b4a487',ink,1.5);
      shape(ctx,'M12 -60 Q38 -63 46 -42 Q45 -29 24 -24 L8 -20 L-3 -28 L-5 -43 Z',skin,'#83664d',1.8);
      for(let i=0;i<3;i++)shape(ctx,`M18 ${-49+i*7} q-10 3 -18 3`,null,'#987055',1.1);
    }
    ctx.restore();
    // Hands from either side gently slide the halves apart.
    if(showContext&&separate>.05){
      for(const sign of [-1,1]){
        ctx.save();ctx.translate(300+sign*(53+dx),177);ctx.scale(sign,1);
        shape(ctx,'M104 12 L48 1 L18 -4 Q1 -3 0 8 Q5 17 19 19 L45 24 L98 39 Z',skin,'#83664d',1.6);
        shape(ctx,'M68 11 L105 15 L103 40 L66 31 Z','#b7a58a',ink,1.3);shape(ctx,'M15 2 L38 6 M12 8 L32 12 M13 14 L28 17',null,'#96735b',1.1);ctx.restore();
      }
    }
  }

  function farmMan(ctx,t,showContext) {
    if(showContext)backdrop(ctx);
    // Rectangular tilled plot, partitions and alternating furrows.
    shape(ctx,'M86 208 L245 151 L502 202 L387 273 Z','#8f7451','#c4a57b',2);
    shape(ctx,'M86 208 L387 273 L502 202 M164 225 L320 167 M241 241 L398 181 M310 257 L467 195 M165 180 L455 233',null,'#ddbb885e',2);
    for(let i=0;i<10;i++){
      const x=145+i*26,y=211+i*5;
      shape(ctx,`M${x} ${y} l8 -4 l6 6 q-6 1 -12 1 Z`,'#705940','#a38a65',.7);
    }
    const cycle=Math.min(1,t/2.4),press=.5-.5*Math.cos(Math.PI*Math.min(1,cycle*2.1)),tilt=-.22+press*.28;
    const footY=203-21*(1-press),footX=342-4*press;
    // Single farmer, torso leans with the effort. Raised right knee and bare ground foot.
    ctx.save();ctx.translate(275,143+5*press);
    shape(ctx,'M-31 -1 L-9 1 L-10 36 L-20 74 L-43 78 L-49 72 L-35 65 L-30 31 Z','#9f896a',ink,1.8);
    shape(ctx,`M0 0 L24 -3 L47 34 L${footX-275} ${footY-143-5*press} L${footX-263} ${footY-136-5*press} L${footX-289} ${footY-136-5*press} L24 46 L7 24 Z`, '#c6b69a',ink,1.8);
    shape(ctx,'M-17 -55 Q-3 -64 13 -48 L25 -10 L22 7 L-30 4 Q-33 -26 -29 -43 Z','#dbccad',ink,2);
    shape(ctx,'M-29 -7 L23 -9 L24 -1 L-30 2 Z',copper,'#8f6f52',1.1);
    profileHead(ctx,1,-82,.81);
    // Traditional digging stick with broad wooden foot and step shoulder.
    ctx.restore();
    const hx=344+7*press,hy=70+6*press,baseX=338,baseY=229+4*press;
    shape(ctx,`M${hx-7} ${hy} Q${hx+5} ${hy+75} ${baseX+5} ${baseY-11} L${baseX-3} ${baseY-10} Q${hx-7} ${hy+72} ${hx-14} ${hy} Z`,'#ac8558','#5e4b37',1.6);
    shape(ctx,`M${baseX-12} ${baseY-19} L${baseX+18} ${baseY-18} L${baseX+18} ${baseY-12} L${baseX-10} ${baseY-12} Z`,'#b99462','#6e593e',1.4);
    shape(ctx,`M${baseX-3} ${baseY-15} L${baseX+12} ${baseY-12} L${baseX+17} ${baseY+8} Q${baseX+3} ${baseY+21} ${baseX-7} ${baseY+7} Z`,'#b3905e','#66503a',1.7);
    // Arms meet the handle at two distinctly different heights.
    for(const [a,b,ex,ey] of [[280,99+7*press,hx-4,hy+20],[258,105+6*press,hx-2,hy+43]]){
      shape(ctx,`M${a-8} ${b} Q${a+10} ${b-7} ${a+24} ${b+9} L${ex-5} ${ey-7} L${ex+3} ${ey+1} Q${a+24} ${b+22} ${a+15} ${b+16} L${a-11} ${b+14} Z`,'#d8c8aa',ink,1.3);
      ellipse(ctx,ex,ey,8,6,skin);shape(ctx,`M${ex-3} ${ey+2} l6 -3`,null,'#97755e',1);
    }
    // The tool is pressed down into a visible mound of broken earth.
    if(press>.15){
      const p=settle(Math.max(0,t-.5),1.8);
      shape(ctx,`M${baseX-17} 237 q12 ${-13*p} 19 -3 q17 ${-17*p} 25 4 q-17 10 -44 2 Z`,'#755938','#b3976b',1.3);
      for(let k=0;k<6;k++)ellipse(ctx,baseX-22+k*9,240-(k%2)*4,2.8,1.8,'#c0a07a');
    }
  }

  // 聲音, questioning, and hearing are separate visual actions. Each geometry
  // carries a recognizable person and the key mouth or ear in its subject.
  function dialogueHead(ctx,x,y,s,flip,talk,earFocus) {
    ctx.save();ctx.translate(x,y);ctx.scale(s*flip,s);
    shape(ctx,'M-11 17 L-13 33 L13 32 L11 16 Z',skin,ink);
    const face=ctx.createLinearGradient(-22,-30,22,24);face.addColorStop(0,'#b68967');face.addColorStop(.6,skin);face.addColorStop(1,'#e8c39d');
    shape(ctx,'M-24 -10 Q-25 -34 -2 -38 Q17 -39 25 -16 L24 -6 L31 4 L24 7 L25 12 Q25 21 16 27 Q1 30 -13 21 L-22 12 Z',face,ink,1.4);
    shape(ctx,'M-24 -5 Q-34 -20 -20 -36 Q-7 -49 12 -41 Q27 -37 28 -20 Q18 -23 9 -30 Q1 -19 -17 -13 L-18 3 Z',shadow,ink,1.3);
    shape(ctx,'M10 -11 Q16 -14 22 -10 M13 -6 L20 -6',null,ink,1.2);
    ellipse(ctx,18,-6,2,2,ink);
    shape(ctx,'M24 9 Q20 7 16 10',null,'#93674f',.8);
    ellipse(ctx,21.4,13,4.8,1.2+2.8*talk,ink);
    if(talk>.35)shape(ctx,'M18 13 L24 13',null,'#e6c2a2',.8);
    const f=earFocus?1.33:1;
    ctx.save();ctx.translate(-13,-2);ctx.scale(f,f);
    ellipse(ctx,0,0,7,10,'#d69f78');
    shape(ctx,'M-5 -6 Q1 -11 5 -4 Q8 1 2 5 Q0 10 -4 6 M-2 -4 Q4 -5 3 0 Q-1 1 0 4',null,'#895c45',1.2);
    if(earFocus){ctx.strokeStyle='#ecca96';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,0,7.8,10.8,0,0,Math.PI*2);ctx.stroke();}
    ctx.restore();
    ctx.restore();
  }
  function discussionPerson(ctx,x,y,s,flip,t,opts={}) {
    ctx.save();ctx.translate(x,y);ctx.scale(s*flip,s);
    const r=opts.listen? -3*Math.sin(t*1.45):0;
    const hand=opts.gesture? settlesSpeech(t):0;
    // Bent knees and heels bear weight on the floor; connected arm rests at knee.
    shape(ctx,'M-23 31 Q-8 24 4 30 Q25 33 47 27 Q65 28 70 41 Q55 53 25 49 L-11 45 Z', '#a29173',ink,1.5);
    shape(ctx,'M-21 39 Q-38 38 -44 49 Q-38 55 -17 55 L8 48 L3 39 Z','#786650',ink);
    shape(ctx,'M-21 -40 Q-4 -51 14 -36 Q21 -18 29 15 L52 33 Q30 47 4 38 Q-19 36 -25 22 Q-19 5 -30 -9 Z',opts.color||bone,ink,1.6);
    shape(ctx,'M-17 -38 L12 -14 M-23 13 Q3 27 26 21 M3 30 L27 30',null,'#99866b',1.25);
    shape(ctx,'M-24 7 Q1 17 29 9 L31 15 Q4 26 -22 15 Z','#b6a475',ink,1);
    dialogueHead(ctx,-4,-77+r,.94,1,opts.talk||0,opts.listen);
    if(opts.behind){
      shape(ctx,'M-21 -26 Q-35 -13 -35 3 L-28 20 L-19 17 L-23 0 L-12 -14 Z','#c4bda4',ink);
      ellipse(ctx,-26,20,6.5,5.3,skin);
      shape(ctx,'M17 -28 Q24 -15 25 8 L36 21 L32 27 L19 17 L12 -6 Z',bone,ink,1.3);
      ellipse(ctx,34,25,5.5,4.5,skin);
    } else {
      const gx=22+30*hand,gy=12-21*hand;
      shape(ctx,`M-19 -27 Q-30 -11 -12 6 L5 15 L${gx} ${gy} L${gx-2} ${gy-10} L3 1 L-8 -19 Z`,opts.color||'#d4c5a6',ink,1.5);
      ellipse(ctx,gx+2,gy-4,7,4.7,skin);shape(ctx,`M${gx} ${gy-6} l7 -1 m-5 3 l6 -1`,null,'#a77657',.9);
    }
    ctx.restore();
  }
  function settlesSpeech(t){const x=Math.max(0,Math.min(1,(t-.15)/1.05));return x*x*(3-2*x);}
  function speechWaves(ctx,x,y,t,d=1,extent=90,alpha=1){
    ctx.save();ctx.translate(x,y);ctx.scale(d,1);ctx.globalAlpha=alpha;ctx.strokeStyle='#e6bc86';ctx.lineWidth=1.4;
    for(let j=0;j<3;j++){const u=(t*.9+j/3)%1;const a=.22+.65*Math.sin(Math.PI*u);ctx.globalAlpha=a*alpha;const q=12+u*extent,h=9+u*17;shape(ctx,`M${q} ${-h} Q${q+9} 0 ${q} ${h}`,null,'#f0cc96',1.8);}
    ctx.restore();
  }
  function inquire(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,174,250,111,8,'#101b155c');ellipse(ctx,442,251,103,8,'#101b155c');}
    // The seated answerer retains a natural kneeling posture, without a restraint.
    const asks=t<1.65||t>2.95,beat=.5+.45*Math.sin(t*10);
    discussionPerson(ctx,160,174,1.37,1,t,{color:'#b0b7a0',talk:asks?beat:0,gesture:asks});
    discussionPerson(ctx,449,174,1.37,-1,t,{color:bone,talk:asks?0:beat,behind:true});
    if(asks)speechWaves(ctx,200,88,t,1,142,.8);
    else speechWaves(ctx,409,88,t,-1,142,.8);
  }
  function sageListen(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,160,242,125,7,'#14201a70');ellipse(ctx,422,244,98,7,'#14201a70');}
    // Face-to-face speaker, then listener turns his ear toward the speaker.
    const turn=settlesSpeech(t),s=2.12;
    ctx.save();ctx.translate(180,159);
    shape(ctx,'M-61 75 Q-69 14 -31 -19 L-16 -26 L25 -22 Q64 -4 60 75 Z','#b3bd9e',ink,1.6);
    shape(ctx,'M-28 -16 L17 25 L33 -14 M-40 61 L42 61',null,'#8e977d',1.4);
    dialogueHead(ctx,0,-52,s,1,.65+.3*Math.sin(t*8),false);ctx.restore();
    ctx.save();ctx.translate(419,161);
    shape(ctx,'M-61 75 Q-67 19 -31 -18 L-19 -24 L20 -25 Q62 -7 61 75 Z',bone,ink,1.6);
    shape(ctx,'M-25 -16 L23 30 L38 -12 M-31 61 L44 61',null,'#9c876c',1.4);
    ctx.save();ctx.rotate(-.07*turn);dialogueHead(ctx,0,-50,s,-1,0,true);ctx.restore();
    // Hand cups ear, elbow connects to the shoulder.
    const ux=31,uy=-43-19*turn;
    shape(ctx,`M43 13 Q66 -9 54 -27 L${ux+12} ${uy+8} L${ux} ${uy+11} L39 -16 L23 -5 Z`,'#d4c5a6',ink,1.5);
    shape(ctx,`M${ux+8} ${uy+14} q-8 -14 -5 -23 q4 -8 7 -8 q4 0 2 7 l0 12 q4 -16 8 -16 q5 1 2 8 l-2 17 Z`,skin,'#8b6247',1.1);
    ctx.restore();
    speechWaves(ctx,250,131,t,1,78,.9);
  }
  function softstepForBell(t){const p=(t+.10)%1.5;return Math.max(0,1-Math.abs(p-.65)/.65);}
  function hearSound(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,201,257,122,7,'#15251b66');}
    const u=settlesSpeech(t);
    // Suspended bronze bell, a clearly visible clapper swings and the bell rings.
    ctx.save();ctx.translate(453,122);
    if(showContext){shape(ctx,'M-70 117 L-64 -88 L65 -88 L71 117 M-79 -87 L81 -87',null,'#947b52',7);}
    shape(ctx,'M0 -88 L0 -66',null,'#c7af79',4);
    ctx.rotate(.025*Math.sin(t*10)*Math.exp(-Math.max(0,t-.65)*.7));
    const brass=ctx.createLinearGradient(-40,-60,45,55);brass.addColorStop(0,'#557b70');brass.addColorStop(.55,'#95ad86');brass.addColorStop(1,'#49695c');
    shape(ctx,'M-8 -70 L8 -70 L11 -53 Q36 -42 31 -9 L42 47 Q0 66 -42 47 L-31 -9 Q-36 -42 -11 -53 Z',brass,'#cfb68a',1.8);
    ellipse(ctx,0,47,42,10,'#435a49');ellipse(ctx,0,46,33,6,'#23382f');
    for(let j=0;j<4;j++)for(let k=0;k<2;k++)ellipse(ctx,-18+36*k,-28+j*15,3.8,3.8,'#c9bd8b');ctx.restore();
    if(showContext){
      // A player strikes the exterior of the bronze bell with a wooden mallet.
      const reach=softstepForBell(t),mx=527-32*reach,my=157;
      shape(ctx,`M585 197 L${mx+35} ${my+10} L${mx+30} ${my+25} L580 218 Z`,'#afae91',ink,1.4);
      ellipse(ctx,mx+34,my+16,8,6,skin);
      shape(ctx,`M${mx+34} ${my+15} L${mx} ${my}`,null,'#bb9561',5);
      ctx.save();ctx.translate(mx,my);ctx.rotate(-.18);shape(ctx,'M-12 -7 Q-15 0 -12 7 L12 7 Q15 0 12 -7 Z','#b49262','#e0c394',1.2);ctx.restore();
    }
    // A side-facing figure lifts a hand to the lips and listens quietly.
    ctx.save();ctx.translate(218,173);ctx.scale(-1.58,1.58);
    shape(ctx,'M-32 52 Q-44 2 -30 -21 L-18 -33 L17 -33 Q45 -3 42 52 Z','#cdbfa0',ink,1.4);
    shape(ctx,'M-24 -24 L22 7 M-29 32 L32 32',null,'#97876c',1.3);
    dialogueHead(ctx,-3,-50,1.22,1,0,true);
    const hx=27,hy=-6-28*u;
    shape(ctx,`M-22 -18 Q-29 -1 -8 20 L7 23 L${hx} ${hy+11} L${hx-8} ${hy+3} L2 4 L-10 -12 Z`,'#c5b697',ink,1.4);
    shape(ctx,`M${hx-7} ${hy+9} q-3 -7 3 -12 l7 -9 q4 -3 6 1 l-3 10 q8 -5 10 -1 l-7 10 q-2 5 -11 8 Z`,skin,'#986a4c',1.1);
    ctx.restore();
    speechWaves(ctx,403,120,t,-1,113,.86);
  }

  function dorsalHand(ctx,x,y,mirror,angle,bright){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(mirror,1);
    const shade=bright?'#d8ae89':'#a08c72',edge=bright?'#805e45':'#716452',nail=bright?'#ead0b2':'#b8a88e';
    // Fingers towards top of the image; thumb of left dorsal hand on right.
    for(const [a,l,rot] of [[-39,54,-.14],[-15,84,-.05],[12,92,.035],[38,66,.13]]){
      ctx.save();ctx.translate(a,-34);ctx.rotate(rot);
      shape(ctx,`M-10 7 L-11 ${-l+10} Q-10 ${-l-5} 0 ${-l-5} Q11 ${-l-2} 10 ${-l+10} L11 7 Z`,shade,edge,1.5);
      shape(ctx,`M-7 ${-l+3} Q0 ${-l-4} 7 ${-l+3} L7 ${-l+17} Q0 ${-l+22} -7 ${-l+17} Z`,nail,edge,.8);
      shape(ctx,`M-7 ${-l*.58} Q0 ${-l*.60} 8 ${-l*.58} M-6 ${-l*.24} L6 ${-l*.24}`,null,edge,1);
      ctx.restore();
    }
    shape(ctx,'M-27 75 L-29 29 Q-43 15 -47 -13 L-46 -39 Q-20 -49 0 -43 Q26 -49 48 -37 L47 -12 Q41 11 25 28 L26 75 Z',shade,edge,1.9);
    shape(ctx,'M40 -8 Q42 -21 58 -32 L74 -63 Q80 -72 88 -66 Q96 -59 91 -49 L74 -13 Q63 11 43 19 Z',shade,edge,1.6);
    shape(ctx,'M77 -58 L84 -62 Q89 -59 87 -48 L78 -47 Z',nail,edge,.9);
    shape(ctx,'M-39 -24 L-32 15 M-15 -34 L-11 24 M12 -34 L9 26 M37 -28 L22 19 M48 9 Q55 -1 61 -18',null,edge,1.1);
    shape(ctx,'M-30 51 L27 51 L30 88 L-32 88 Z','#b6a586',edge,1.5);
    shape(ctx,'M-30 50 L27 50 L28 59 L-31 59 Z','#e2caa1',edge,1.1);
    ctx.restore();
  }
  function leftHand(ctx,t,showContext){
    const raise=settle(t,1.6);
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M71 30 H529 L559 276 H41 Z','#75684c','#ab9773',1.8);
      for(let i=0;i<10;i++)shape(ctx,`M${82+i*46} 34 L${63+i*49} 272`,null,'#b59e7063',.9);
      // Both wrists extend toward the observer's body (bottom of shot).
      ctx.save();ctx.translate(408,175);ctx.scale(.82,.82);dorsalHand(ctx,0,0,-1,.07,false);ctx.restore();
      ellipse(ctx,198,210,52,8+8*raise,'#17231e55');
      ctx.save();ctx.translate(197-10*raise,185-34*raise);ctx.scale(.83,.83);dorsalHand(ctx,0,0,1,-.08-.24*raise,true);ctx.restore();
    }else{
      ctx.save();ctx.translate(300,167);ctx.scale(.96,.96);dorsalHand(ctx,0,0,1,-.08-.24*raise,true);ctx.restore();
    }
  }
  function caveOutline(ctx){
    // Layered rock with a plainly open entrance, floor continuous to outdoors.
    // Side cutaway: rock is behind, above, and left of the walker, never
    // across the right-hand mouth. The same floor leads into open air.
    const inside=ctx.createLinearGradient(165,165,322,165);inside.addColorStop(0,'#202923');inside.addColorStop(.62,'#202923');inside.addColorStop(1,'#20292300');
    shape(ctx,'M83 244 L85 143 L106 111 L135 84 L161 82 L199 96 L231 114 L265 137 L317 151 L318 244 Z',inside);
    shape(ctx,'M70 245 L68 134 Q77 88 104 64 L143 35 L194 29 L245 47 L279 70 L303 111 L327 142 L317 155 L289 149 L263 137 L230 117 L199 97 L161 84 L135 88 L106 113 L88 146 L88 245 Z','#85795f','#b4a27f',2);
    shape(ctx,'M72 142 L93 96 L130 74 L147 39 M197 32 L218 64 L257 78 L291 114 M250 111 L276 121 L303 141 M79 211 L86 174',null,'#c0aa7e8f',1.9);
  }
  function leaveCave(ctx,t,showContext){
    const p=Math.min(1,Math.max(0,t/2.85)),travel=p*p*(3-2*p),x=157+249*travel;
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M318 182 L406 134 L478 164 L548 108 L600 144 V245 H309 Z','#476554','#90a483',1.3);
      ellipse(ctx,520,70,24,24,'#dfca93');
      shape(ctx,'M72 245 L297 217 L540 252 L600 270 L600 300 L0 300 L0 248 Z','#917f5c','#c3ae83',1.8);
      for(let i=0;i<14;i++){const g=330+i*16,yy=217+(i%4)*11;shape(ctx,`M${g} ${yy} l-3 -8 m3 8 l5 -11`,null,'#87966c',1.5);}
    }
    caveOutline(ctx);
    for(let n=0;n<5;n++){
      const xp=181+n*44;
      if(x>xp+8){
        ctx.save();ctx.translate(xp,249+n*.25);ctx.scale(.16,.085);footprint(ctx,0,0,Math.PI*.5, '#d9be91');ctx.restore();
      }
    }
    // Existing walk cycle, mirrored to move out toward sunlight; local translation
    // cancels its internal x motion so the companion path above stays correct.
    const tt=Math.min(t,3.35),bb=Math.min(1,Math.max(0,(tt-2.12)/1.08));
    const internal=404-(Math.min(tt,2.12)+1.08*(bb-bb**2/2))*38;
    ctx.save();ctx.translate(x-internal*.63,249-246*.63);ctx.scale(.63,.63);person(ctx,t,false);ctx.restore();
    if(showContext)shape(ctx,'M92 245 L317 245 L320 255 L78 255 Z','#75664a');
  }
  function sweepingWoman(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M131 248 H474',null,'#d0b18b55',1.5);}
    const move=settle(Math.max(0,t-.2),2.5),osc=Math.sin(t*2.3)*.14,tipx=418-89*move+13*Math.sin(t*4)*(1-move),tipy=239;
    const hx=316+6*Math.sin(t*2.3),hy=102+5*Math.sin(t*2.3);
    const angle=Math.atan2(tipx-hx,tipy-hy);
    // Knees softly flex as she leans into the sweeping stroke.
    ctx.save();ctx.translate(253,160+2*Math.sin(t*2.3));ctx.rotate(-.08+.07*move);
    shape(ctx,'M-23 6 L19 6 L22 59 L33 83 L9 87 L-1 70 L-8 87 L-30 84 L-24 56 Z','#a99475',ink,1.5);
    shape(ctx,'M-16 -65 Q0 -72 22 -50 L32 -7 L42 59 Q10 77 -38 62 L-29 -10 L-33 -38 Z','#aab09a',ink,1.8);
    shape(ctx,'M-28 -9 Q0 -4 31 -11 L35 -1 Q0 9 -28 1 Z','#e1bd8e','#876f51',1.2);
    shape(ctx,'M-19 -54 L11 -27 M-13 9 Q-17 29 -22 53 M0 9 L4 60 M14 9 L22 55',null,'#78866f',1.3);
    profileHead(ctx,0,-90,.84);
    ellipse(ctx,-20,-110,13,12,shadow);
    ctx.restore();
    // Vector shaft and flared bundled rushes, the binding stays physically connected.
    ctx.save();ctx.translate(hx,hy);ctx.rotate(-angle);
    const len=Math.hypot(tipx-hx,tipy-hy)-22;
    shape(ctx,`M-4 -17 L5 -17 L6 ${len} L-5 ${len} Z`,'#ae8b60','#66533e',1.4);
    shape(ctx,`M-10 ${len-7} L11 ${len-7} L31 ${len+22} Q0 ${len+31} -31 ${len+22} Z`,'#c0a576','#7d6447',1.4);
    shape(ctx,`M-10 ${len-3} L12 ${len-3} M-13 ${len+3} L16 ${len+3}`,null,'#8b6346',3);
    for(let i=-4;i<=4;i++)shape(ctx,`M${i*2.3} ${len+4} L${i*6.6} ${len+24}`,null,'#e3c595',1.2);
    ctx.restore();
    for(const [ax,ay,k] of [[259,111,0],[268,123,.29]]){
      const ex=hx+(tipx-hx)*k,ey=hy+(tipy-hy)*k;
      shape(ctx,`M${ax-7} ${ay-4} Q${ax+7} ${ay-10} ${ax+22} ${ay+10} L${ex-4} ${ey-7} L${ex+5} ${ey+4} L${ax+17} ${ay+27} Q${ax-8} ${ay+21} ${ax-15} ${ay+5} Z`,'#c9cbb5',ink,1.4);
      ellipse(ctx,ex,ey,8,6,skin);
      shape(ctx,`M${ex-4} ${ey+1} l6 -3`,null,'#a07855',1.1);
    }
    if(showContext){
      // Distinct small fallen leaves, converge in the swept strip.
      for(let i=0;i<10;i++){
        const xx=420+(i%4)*19-(102+i%4*11)*move,yy=241+(i%3)*5-3*move;
        shape(ctx,`M${xx-5} ${yy} Q${xx-1} ${yy-7} ${xx+5} ${yy-3} Q${xx+3} ${yy+4} ${xx-5} ${yy} Z`,'#c4a36a','#96855e',.8);
      }
    }
  }

  function softstepSpeech(t,a,b){const q=Math.max(0,Math.min(1,(t-a)/(b-a)));return q*q*(3-2*q);}
  function tallyRod(ctx,x,y,a,len=79){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    const mat=ctx.createLinearGradient(0,-5,0,5);mat.addColorStop(0,'#9b7950');mat.addColorStop(.4,'#dcc18e');mat.addColorStop(1,'#b78d5d');
    shape(ctx,`M${-len/2} -4 Q${-len/2-2} 0 ${-len/2} 4 L${len/2} 4 Q${len/2+2} 0 ${len/2} -4 Z`,mat,'#815c39',1.15);
    shape(ctx,`M${-len/2+6} -1 L${len/2-6} -1`,null,'#eedbb4',.8);ctx.restore();
  }
  function rodGrip(ctx,x,y,mirror,ang,color){
    ctx.save();ctx.translate(x,y);ctx.scale(mirror,1);ctx.rotate(ang);
    shape(ctx,'M-142 -25 L-52 -18 L-42 14 L-140 31 Z',color,ink,1.6);
    shape(ctx,'M-57 -19 L-40 -16 L-35 11 L-49 17 Z','#bca374',ink,1.1);
    shape(ctx,'M-42 -16 Q-22 -20 -12 -14 L9 -11 Q15 -7 10 -3 L-8 -3 Q1 0 5 4 L8 13 Q3 18 -2 13 L-13 9 Q-14 17 -26 13 L-41 6 Z',skin,'#865b42',1.35);
    shape(ctx,'M-29 -12 Q-19 -8 -16 0 M-9 3 L-14 9 M-4 7 L-7 11',null,'#9f7457',.9);
    ctx.restore();
  }
  function learnRods(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      const wood=ctx.createLinearGradient(0,43,0,271);wood.addColorStop(0,'#5e543c');wood.addColorStop(.5,'#776748');wood.addColorStop(1,'#534838');
      shape(ctx,'M94 38 Q299 29 505 38 L531 254 Q305 275 69 254 Z',wood,'#9b8157',1.5);
      for(let i=0;i<8;i++){const y=55+i*25;shape(ctx,`M${89-i*2} ${y} Q292 ${y+5} ${508+i*2} ${y-2}`,null,'#aa8e5c55',1.2);}
      shape(ctx,'M71 254 Q305 275 531 254 L527 265 Q302 283 74 265 Z','#514432','#9f855d',1);
      // Two separated study spaces: a model arrangement, then a learner's working area.
      shape(ctx,'M237 45 L363 45 L373 121 L227 121 Z','#aa946260','#c4ae7c',1.25);
      shape(ctx,'M125 130 L475 130',null,'#c7b58a80',1.5);
      shape(ctx,'M235 145 L365 145 L379 244 L221 244 Z','#aa946252','#c4ae7c',1.25);
    }
    // The existing model is clearly visible and unchanged. The two hands
    // arrange the loose lower pair to match the same slant and angle.
    tallyRod(ctx,300,83,.70,80);tallyRod(ctx,300,83,-.70,80);
    const q=softstepSpeech(t,.35,1.65),r=softstepSpeech(t,1.45,2.85);
    const lx=216+84*q,ly=170+26*q,rx=382-82*r,ry=221-25*r;
    const a=-.04+.74*q,b=.08-.78*r;
    tallyRod(ctx,lx,ly,a,80);tallyRod(ctx,rx,ry,b,80);
    const gripA={x:lx-Math.cos(a)*27,y:ly-Math.sin(a)*27},gripB={x:rx+Math.cos(b)*27,y:ry+Math.sin(b)*27};
    const slip=softstepSpeech(t,2.9,3.35);
    // Both smaller hands release the copied pair so the finished model and
    // finished practice arrangement can be compared at a glance.
    ctx.save();ctx.translate(gripA.x-26*slip,gripA.y+4*slip);ctx.scale(.79,.79);rodGrip(ctx,0,0,1,.19,'#a3aa8d');ctx.restore();
    ctx.save();ctx.translate(gripB.x+26*slip,gripB.y+3*slip);ctx.scale(.79,.79);rodGrip(ctx,0,0,-1,-.14,'#cdbd9b');ctx.restore();
    if(slip<.15){ellipse(ctx,gripA.x+3,gripA.y,4.8,3.8,skin);ellipse(ctx,gripB.x-3,gripB.y,4.8,3.8,skin);}
  }
  function teachRods(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M83 238 L516 238',null,'#c8ae7844',1.2);
      shape(ctx,'M105 239 L105 75 L128 57 L472 57 L495 75 L495 239',null,'#b9a47c39',4);
      shape(ctx,'M127 57 L300 32 L472 57',null,'#b9a47c39',3);
      ellipse(ctx,154,248,84,7,'#13221b77');ellipse(ctx,447,248,69,6,'#13221b77');
    }
    discussionPerson(ctx,145,166,1.29,1,t,{color:'#a8b49a',talk:.3+.4*Math.sin(t*7),gesture:false});
    discussionPerson(ctx,457,196,.90,-1,t,{color:'#d7c4a3',listen:false,talk:0,gesture:false});
    const table=ctx.createLinearGradient(0,149,0,232);table.addColorStop(0,'#917b57');table.addColorStop(1,'#544631');
    shape(ctx,'M200 164 L400 164 L433 194 L167 194 Z',table,'#d5b789',1.6);
    shape(ctx,'M172 195 L428 195 L422 207 L178 207 Z','#63533d', '#aa8b60');
    shape(ctx,'M187 207 L193 240 L205 240 L205 207 M396 207 L396 240 L408 240 L414 207', '#746144','#c2a77a',1.3);
    // Teacher points to two crossed rods, not to the child; student arranges the equivalent pair.
    tallyRod(ctx,249,179,-.24,51);tallyRod(ctx,249,179,.24,51);
    const v=softstepSpeech(t,.7,2.35);tallyRod(ctx,358,179,.30,51);tallyRod(ctx,372-14*v,184-5*v,-.69+.40*v,51);
    // Both arms join real shoulders, elbows and hands visibly touch teaching stick and rod.
    const tipY=174-5*Math.sin(t*3),px=220+8*Math.sin(t*2);
    shape(ctx,`M153 125 Q173 120 181 138 L${px} ${tipY-29} L${px-4} ${tipY-17} L172 154 L144 142 Z`,'#a8b49a',ink,1.4);
    ellipse(ctx,px,tipY-24,8,5,skin);
    shape(ctx,`M${px} ${tipY-24} L248 ${tipY}`,null,'#c5a772',4);
    const hx=374-14*v,hy=176-5*v;
    shape(ctx,`M449 160 Q430 154 420 165 L${hx+4} ${hy-7} L${hx} ${hy+2} L417 177 L454 171 Z`,'#d7c4a3',ink,1.3);
    ellipse(ctx,hx+1,hy-2,6,4,skin);
  }
  function visitorStanding(ctx,x,y,fl,t,variant){
    ctx.save();ctx.translate(x,y);ctx.scale(fl,1);
    const motion=softstepSpeech(t,.3,1.6);
    walkingLeg(ctx,.08,0,'#ac9877');ctx.save();ctx.translate(-15,0);walkingLeg(ctx,-.10,0,'#c5b28f');ctx.restore();
    shape(ctx,'M-20 -64 Q-5 -73 17 -60 L30 12 Q5 22 -32 10 L-31 -32 Z',variant?'#b7bda0':bone,ink,1.6);
    shape(ctx,'M-30 -20 Q0 -13 24 -21 L26 -12 Q0 -5 -28 -13 Z',copper,ink,1.2);
    shape(ctx,'M-19 -58 L14 -20 M-18 -9 L-18 11 M11 -8 L15 12',null,'#a39172',1.25);
    dialogueHead(ctx,-1,-92,.98,1,variant?.6+.35*Math.sin(t*10):0,false);
    const hx=variant?17-14*motion:30,hy=variant?-17-34*motion:-24;
    shape(ctx,`M-20 -51 Q-34 -37 -19 -17 L-3 -11 L${hx} ${hy+4} L${hx-3} ${hy-5} L-5 -24 L-9 -45 Z`,variant?'#aab499':'#d2c3a4',ink,1.5);
    ellipse(ctx,hx+1,hy,8,5,skin);
    ctx.restore();
  }
  function selfName(ctx,t,showContext){
    if(showContext){
      const sky=ctx.createLinearGradient(0,0,0,300);sky.addColorStop(0,'#132626');sky.addColorStop(1,'#22342f');ctx.fillStyle=sky;ctx.fillRect(0,0,600,300);
      for(let i=0;i<30;i++)ellipse(ctx,(i*113+28)%600,(i*47+16)%124, .8+(i%3)*.25,.8+(i%3)*.25,'#c0bf9b80');
      shape(ctx,'M0 230 Q121 195 300 232 T600 218 L600 300 L0 300Z','#182620');
      shape(ctx,'M100 252 Q304 242 506 252',null,'#b29b6660',2);
    }
    // Crescent is the evening component, retained in the isolated subject.
    ctx.save();ctx.translate(300,40);ctx.scale(.77,.77);ctx.rotate(-.37);
    shape(ctx,'M18 -32 A34 34 0 1 0 16 32 Q-7 7 18 -32Z','#e7d7a4','#f4dfac',1.2);ctx.restore();
    const x=190+17*softstepSpeech(t,0,1.05),y=410-17*softstepSpeech(t,0,1.05);
    if(showContext){ellipse(ctx,x,251,47,6,'#101b166f');ellipse(ctx,y,251,44,6,'#101b166f');}
    visitorStanding(ctx,x,165,1,t,true);visitorStanding(ctx,y,165,-1,t,false);
    speechWaves(ctx,x+38,89,t,1,81,.8);
  }
  function reportDeer(ctx,x,y,s,t) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    ellipse(ctx,0,-17,31,15,'#af936a');
    shape(ctx,'M18 -17 Q24 -38 27 -43 L38 -40 L43 -32 L37 -28 Q32 -26 27 -28 L24 -11 Z','#c4a375','#77694d',1.25);
    shape(ctx,'M26 -43 L22 -54 L23 -61 M30 -52 L17 -58 M34 -43 L39 -56 L39 -63 M39 -54 L47 -59',null,'#d5c39c',2.2);
    shape(ctx,'M26 -42 L17 -48 L23 -37 M36 -40 L43 -46 L41 -37', '#c4a375','#77694d',1);
    ellipse(ctx,38,-36,2,2,ink);
    for(const [dx,dy] of [[-20,0],[-9,3],[15,2],[24,0]])shape(ctx,`M${dx} -7 L${dx+2} ${24+dy} L${dx+6} ${25+dy}`,null,'#ab926b',4.3);
    shape(ctx,'M-28 -22 Q-42 -31 -40 -19 Q-35 -14 -28 -15 Z','#d5bd94','#9b7c58',1);
    for(let i=0;i<5;i++)ellipse(ctx,-20+i*9,-21+Math.sin(i)*3,2.2,1.5,'#e3d0a7');ctx.restore();
  }
  function reportNews(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M0 206 Q87 133 182 192 Q273 144 347 188 L600 205 L600 300 L0 300 Z','#2e463b');
      shape(ctx,'M395 142 Q455 119 600 130 L600 194 Q487 159 395 185 Z','#435548');
      shape(ctx,'M470 136 L470 59 M470 71 L451 53 M470 86 L485 65 M568 137 L568 53 M568 72 L549 53 M568 89 L585 70',null,'#79906a',4);
      ellipse(ctx,457,53,18,10,'#617d60');ellipse(ctx,483,65,17,10,'#617d60');ellipse(ctx,554,53,18,11,'#617d60');ellipse(ctx,582,70,16,9,'#617d60');
      ellipse(ctx,205,248,94,7,'#12211b77');ellipse(ctx,418,247,96,7,'#12211b77');
      shape(ctx,'M474 144 Q527 138 600 145',null,'#abb08166',1.2);
    }
    const arrive=softstepSpeech(t,0,.7);
    // Scout arrives, kneels, and gestures toward the animal; king listens.
    discussionPerson(ctx,175+23*arrive,168,1.28,1,t,{color:'#a3b091',talk:.6+.33*Math.sin(t*8),gesture:false});
    discussionPerson(ctx,394,174,1.25,-1,t,{color:'#d6c4a3',listen:false,talk:0,gesture:false});
    if(showContext)ellipse(ctx,535,144,35,4,'#26382e');reportDeer(ctx,535,122,.84,t);
    // The scout's forearm points upward toward the deer, connected to the visible shoulder.
    const lift=softstepSpeech(t,.8,1.8),ex=270+31*lift,ey=135-30*lift;
    shape(ctx,`M195 128 Q188 146 204 154 L239 151 L${ex} ${ey+4} L${ex-5} ${ey-4} L234 133 L220 121 Z`,'#a3b091',ink,1.5);
    shape(ctx,`M${ex-3} ${ey+3} l4 -10 q1 -4 4 -4 l9 -3 q4 0 2 4 l-8 5 l-2 8 z`,skin,'#986c4d',1.2);
    speechWaves(ctx,245,77,t,1,100,.72);
  }

  function filialSupport(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    const step=settle(Math.max(0,t-.3),2.6),ax=235+49*step,ox=ax+96;
    if(showContext){ellipse(ctx,ax+10,250,70,5,'#101a1566');ellipse(ctx,ox,250,59,5,'#101a1566');}
    const walking=.23*Math.sin(t*4.8)*(1-step);
    // Adult son at elder's side, both stand on the same floor.
    ctx.save();ctx.translate(ax,166);
    walkingLeg(ctx,-.22+walking,.20,'#b6a283');ctx.save();ctx.translate(-13,0);walkingLeg(ctx,.22-walking,.08,'#cbbd9f');ctx.restore();
    shape(ctx,'M-19 -62 Q-6 -70 18 -56 L25 12 Q0 19 -30 8 L-24 -36 Z','#ded0b3',ink,1.6);
    shape(ctx,'M-25 -12 H23 L25 -3 H-25 Z','#cdaa7d','#8d7556',1.2);
    profileHead(ctx,2,-87,.85);
    ctx.restore();
    // Elder with bent spine, carefully planted feet, grey hair/beard, no staff:
    // the younger figure supplies support, matching the component contrast.
    ctx.save();ctx.translate(ox,175);
    walkingLeg(ctx,.14+walking,.12,'#8c826c');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.16-walking,.21,'#ac9e84');ctx.restore();
    shape(ctx,'M-22 -55 Q-26 -72 -7 -74 Q14 -69 25 -48 Q38 -14 23 7 L-24 6 Q-22 -15 -21 -36 Z','#aab19b',ink,1.8);
    shape(ctx,'M-20 -60 Q-6 -43 14 -26 M-17 -11 Q4 -5 24 -11',null,'#79836e',1.2);
    profileHead(ctx,19,-79,.76,true);
    // Elder's visible bent forearm, resting on younger person's offered wrist.
    shape(ctx,'M-19 -46 Q-32 -37 -31 -22 L-53 -13 L-60 -21 L-44 -30 L-38 -44 Z','#b9bea9',ink,1.5);
    ellipse(ctx,-55,-17,7,5.7,skin);
    ctx.restore();
    // First supporting hand placed behind the shoulder; second at the forearm.
    shape(ctx,`M${ax+13} 107 Q${ax+29} 99 ${ax+45} 113 L${ox-17} 119 L${ox-16} 129 L${ax+35} 127 L${ax+15} 121 Z`, '#d3c6a9',ink,1.5);
    ellipse(ctx,ox-16,124,8,5.5,skin);
    shape(ctx,`M${ax-17} 115 Q${ax+1} 105 ${ax+9} 131 L${ox-50} 154 L${ox-49} 164 L${ax+3} 153 L${ax-20} 135 Z`,'#e1d2b4',ink,1.5);
    ellipse(ctx,ox-50,159,8.2,5.5,skin);
    shape(ctx,`M${ox-55} 161 l8 -3 M${ox-19} 125 l6 -3`,null,'#9a775b',1.1);
  }

  function digStake(ctx,t,showContext){
    if(showContext){backdrop(ctx);}
    const push=settle(Math.max(0,t-.5),1.2),lever=settle(Math.max(0,t-1.82),1.10);
    const alpha=-.08-.37*lever,sy=109+push*18-4*lever,sx=307-12*lever;
    // Close view of a patch of ground and loosening soil, not a farming tableau.
    shape(ctx,'M112 221 Q171 214 227 223 Q300 216 365 224 Q442 214 488 223 L505 266 H94 Z','#8f7653','#b3a07a',1.7);
    shape(ctx,'M94 266 H505 L482 280 H109 Z','#655136','#9e835f',1.3);
    const hole=22*push+18*lever;
    ellipse(ctx,302,235,12+hole*.70,5+hole*.23,'#504331');
    for(let j=0;j<10;j++){
      const x=144+j*32,y=249+(j%3)*4;
      shape(ctx,`M${x} ${y} q8 -5 13 1 q-8 5 -13 -1 Z`,'#b2976e','#80674c',.8);
    }
    ctx.save();ctx.translate(sx,sy);ctx.rotate(alpha);
    shape(ctx,'M-10 -78 Q0 -84 12 -78 L11 87 L0 116 L-9 88 Z','#a17c4c','#604b34',2.1);
    shape(ctx,'M-5 -74 Q0 -30 -4 25 M3 -68 L6 86 L0 107',null,'#c4a77b',1.4);
    ctx.restore();
    // Hands always follow the exact shaft transform.
    function point(y){return [sx-Math.sin(alpha)*y,sy+Math.cos(alpha)*y];}
    const [ux,uy]=point(-42),[lx,ly]=point(5);
    function grasp(x,y,right){
      ctx.save();ctx.translate(x,y);ctx.scale(right?-1:1,1);
      shape(ctx,'M-141 -35 L-58 -10 L-25 -13 Q-10 -23 9 -17 Q24 -16 22 -5 L19 19 Q4 28 -20 20 L-45 11 L-141 0 Z',skin,'#83654e',1.7);
      shape(ctx,'M-143 -39 L-73 -23 L-82 13 L-145 -3 Z','#c4b79a',ink,1.5);
      for(let i=0;i<3;i++)shape(ctx,`M-4 ${-13+i*9} Q10 ${-15+i*9} 18 ${-7+i*9}`,null,'#96745a',1.1);
      shape(ctx,'M-25 -14 Q-12 -32 2 -23 L11 -12 Q17 -4 9 0 Q0 3 -5 -8 L-15 -13 Q-20 -5 -25 -14 Z',skin,'#83654e',1);
      ctx.restore();
    }
    grasp(ux,uy,false);grasp(lx,ly,true);
    // Spade breaks a few clods. Finite motion settles after levering.
    if(push>.1)for(let k=0;k<8;k++){
      const dx=(k%2?1:-1)*(12+(10+k*3)*lever),dy=-12*Math.sin(lever*Math.PI)*(1+k%3*.3);
      const x=304+dx,y=232+(k%3)*6+dy;
      shape(ctx,`M${x-5} ${y} q2 -7 8 -3 q4 5 -3 7 Z`,'#aa8c62','#6f593e',.9);
    }
  }

  function mealBowl(ctx,x,y,scale){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    ellipse(ctx,0,-5,30,10,'#9d8a58');ellipse(ctx,0,-7,24,7,'#e2c894');
    for(let i=0;i<9;i++){ellipse(ctx,-17+i*4,(i%3-1)*3-7,2,1.1,'#f1d9ae');}
    shape(ctx,'M-29 -4 Q-25 20 -13 23 H13 Q25 20 29 -4 Q0 9 -29 -4 Z','#a9784c','#604a35',1.7);
    shape(ctx,'M-24 3 Q0 12 24 3 M-14 22 H14',null,'#ddc496',1.1);
    ctx.restore();
  }
  function youngChild(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,277,251,163,6,'#11201966');}
    // Three distinct ages: old man, server, and much smaller child.
    const pass=settle(Math.max(0,t-.52),1.57);
    ctx.save();ctx.translate(136,171);
    walkingLeg(ctx,.12,.1,'#a99a7c');ctx.save();ctx.translate(-12,0);walkingLeg(ctx,-.12,.12,'#c0b39a');ctx.restore();
    shape(ctx,'M-23 -54 Q-22 -75 -1 -71 Q27 -60 32 -17 L25 13 L-24 7 Z','#c1b39a',ink,1.7);
    profileHead(ctx,16,-79,.77,true);
    shape(ctx,'M-15 -43 Q-8 -47 4 -31 L31 -27 L32 -16 L7 -17 Q-11 -24 -16 -38 Z',bone,ink,1.3);ellipse(ctx,30,-21,8,5.7,skin);
    ctx.restore();
    mealBowl(ctx,176,151,.66);
    ctx.save();ctx.translate(290,169);
    walkingLeg(ctx,-.10,.1,'#90846b');ctx.save();ctx.translate(-13,0);walkingLeg(ctx,.1,.1,'#b3a58c');ctx.restore();
    shape(ctx,'M-22 -65 Q-7 -73 14 -56 L31 -13 L22 11 L-27 7 L-31 -31 Z','#aeb89e',ink,1.7);
    shape(ctx,'M-24 -8 H25 V1 H-25 Z','#c6a77e','#8b765a',1.1);
    profileHead(ctx,0,-91,.86);ctx.restore();
    if(showContext){
      shape(ctx,'M208 201 L259 201 L269 216 L198 216 Z','#a48863','#c4ab81',1.2);shape(ctx,'M208 216 L206 239 M260 216 L262 239',null,'#a1855d',5);
      mealBowl(ctx,235,194,.65);
    }
    // Child's own hands already wait to receive; torso stays visibly smaller.
    const cx=422,cy=201;
    ctx.save();ctx.translate(cx,cy);
    shape(ctx,'M-21 5 L20 5 L24 27 L21 45 H5 L1 21 L-3 45 H-22 L-24 28 Z','#b4a083',ink,1.4);
    shape(ctx,'M-17 -43 Q0 -51 17 -42 L28 -26 L23 10 Q0 13 -24 9 L-29 -27 Z','#ead7bc',ink,1.6);
    ctx.save();ctx.scale(-1,1);profileHead(ctx,0,-63,.78);ctx.restore();
    const reach=8*pass;
    shape(ctx,`M-17 -38 Q-32 -32 -34 -23 L${-38-reach} -13 L${-26-reach} -8 L-14 -20 L-7 -32 Z`,'#ded0b5',ink,1.4);
    ellipse(ctx,-35-reach,-11,7,5,skin);
    shape(ctx,`M15 -32 Q8 -18 -9 -10 L${-28-reach} -6 L${-30-reach} 3 L-6 3 L21 -16 Z`,'#ead7bc',ink,1.4);
    ellipse(ctx,-29-reach,-1,7,5,skin);
    ctx.restore();
    const bx=333+53*pass,by=140+48*pass;
    const retract=settle(Math.max(0,t-2.33),.65);
    const hx=bx-18-26*retract,hy=by+11-31*retract;
    shape(ctx,`M289 105 Q307 102 319 122 L${hx-5} ${hy-6} L${hx+2} ${hy+5} L307 143 L283 125 Z`,'#c5cfb4',ink,1.4);
    ellipse(ctx,hx,hy,8,6.2,skin);
    mealBowl(ctx,bx,by,.65);
  }

  function doorQuestion(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M47 251 L47 76 L300 22 L553 76 L553 251 Z','#415345','#899775',1.3);
      shape(ctx,'M38 83 L300 14 L562 83 L550 94 L300 35 L50 94 Z','#877956','#c1ad7c',1.4);
      for(let i=0;i<7;i++)shape(ctx,`M58 ${110+i*18} L235 ${110+i*18} M365 ${110+i*18} L545 ${110+i*18}`,null,'#74836966',1);
      shape(ctx,'M248 252 Q300 245 357 252 L370 263 L232 263 Z','#776b51','#aa9871',1.2);
      ellipse(ctx,163,252,82,6,'#12211b66');ellipse(ctx,443,252,78,6,'#12211b66');
    }
    const open=softstepSpeech(t,.65,1.55);
    shape(ctx,'M241 251 L241 80 L359 80 L359 251 Z','#27392f','#c4af7e',3);
    shape(ctx,'M233 254 L233 73 L367 73 L367 254 M233 73 L367 73',null,'#b39360',8);
    shape(ctx,'M245 80 L355 80 M246 249 L354 249',null,'#d0b885',2);
    const edge=242+111*open;
    const leaf=ctx.createLinearGradient(edge,0,359,0);leaf.addColorStop(0,'#9b8057');leaf.addColorStop(1,'#735c3c');
    shape(ctx,`M359 84 L${edge} ${86+25*open} L${edge} ${246-8*open} L359 248 Z`,leaf,'#ba9c67',1.5);
    for(let i=1;i<5;i++){const x=edge+(359-edge)*i/5;shape(ctx,`M${x} ${86+(1-i/5)*25*open} L${x} ${246-(1-i/5)*8*open}`,null,'#d5b98288',1);}
    for(const y of [126,204])shape(ctx,`M${edge} ${y+6*open} L359 ${y}`,null,'#6d5a3f',4);
    ellipse(ctx,edge+11*(1-open),163,3.7,3.7,'#c3b46e');
    visitorStanding(ctx,163,168,1,t,open>.90);
    if(open<.98){
      // Bent arm extends to tap the closed wooden leaf, knuckles touch it.
      const knock=.5+.5*Math.sin(t*14),hx=232-4*knock;
      shape(ctx,`M170 129 Q181 123 190 141 L${hx} 146 L${hx} 158 L193 154 L166 140 Z`,'#d2c3a4',ink,1.4);
      ellipse(ctx,hx+4,153,6.7,6.0,skin);
      if(t<.6&&knock>.8)shape(ctx,'M243 143 L249 136 M243 155 L252 154',null,'#e6c896',1.2);
    }
    if(open>.1){ctx.save();ctx.globalAlpha=Math.min(1,open*1.45);
      ctx.translate(313+9*(1-open),181);ctx.scale(.78,.78);visitorStanding(ctx,0,0,-1,t,false);
      ctx.restore();
    }
    if(open>.9){speechWaves(ctx,204,91,t,1,64,.84);
      // Speaking hand shown at chest height while open doorway remains visible.
      const tilt=.5+.5*Math.sin(t*5);
      shape(ctx,`M176 130 Q188 126 197 139 L225 ${126+5*tilt} L227 ${136+5*tilt} L194 150 L167 141 Z`,'#d2c3a4',ink,1.4);
      ellipse(ctx,228,132+5*tilt,7,4,skin);
    }
  }
  function nodAssent(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,163,249,105,6,'#14211b60');ellipse(ctx,425,249,108,6,'#14211b60');}
    // A requester lifts an open palm, then the listener visibly nods twice.
    ctx.save();ctx.translate(171,164);
    shape(ctx,'M-57 74 Q-61 20 -31 -14 L-16 -28 L23 -27 Q62 -3 58 74 Z','#a8b39a',ink,1.5);
    shape(ctx,'M-28 -15 L22 23 M-37 61 L38 61',null,'#88947e',1.3);
    dialogueHead(ctx,0,-54,1.95,1,t<1.15?.55+.4*Math.sin(t*10):0,false);
    const palm=softstepSpeech(t,.1,.8),hx=55+21*palm,hy=15-26*palm;
    shape(ctx,`M-23 -10 Q-35 9 -17 30 L15 38 L${hx} ${hy+7} L${hx-4} ${hy-7} L12 19 L-9 0 Z`,'#b4bd9e',ink,1.5);
    shape(ctx,`M${hx-4} ${hy+5} q3 -13 9 -14 l13 -1 q8 1 4 6 l-11 4 q5 4 2 7 l-10 3 z`,skin,'#946346',1.15);
    ctx.restore();
    const p=Math.max(0,t-1.0),q=Math.max(0,Math.min(1,p/2.15));
    const nodAngle=-.38*Math.sin(Math.PI*q*2)**2-.11*softstepSpeech(t,2.9,3.35);
    ctx.save();ctx.translate(428,163);
    shape(ctx,'M-60 75 Q-65 22 -30 -17 L-17 -27 L20 -26 Q63 -2 61 75 Z',bone,ink,1.5);
    shape(ctx,'M-30 -14 L23 25 L34 -13 M-25 61 L45 61',null,'#9d8970',1.35);
    // Neck pivot remains in contact with torso during the nod. The head tilts
    // downward twice in the same direction without moving the body.
    ctx.save();ctx.translate(0,-22);ctx.rotate(nodAngle);dialogueHead(ctx,0,-36,1.95,-1,0,false);ctx.restore();
    const accept=softstepSpeech(t,2.15,2.9);
    const ax=-18+9*accept,ay=36-34*accept;
    shape(ctx,`M34 -4 Q46 17 28 32 L9 40 L${ax} ${ay+6} L${ax-5} ${ay-5} L10 23 L17 7 Z`,'#d3c3a4',ink,1.45);
    ellipse(ctx,ax-3,ay,8,5,skin);
    ctx.restore();
    if(t<1.2)speechWaves(ctx,237,135,t,1,64,.8);
  }
  function rulingLord(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M90 244 L90 23 L509 23 L509 244 M86 23 L513 23',null,'#a2926b',5);
      shape(ctx,'M57 16 L300 6 L543 16 L533 27 L67 27 Z','#857351','#baa872',1.6);
      shape(ctx,'M117 69 Q188 56 206 67 L206 223 L117 223 Z','#61746255');
      shape(ctx,'M394 67 Q430 59 483 69 L483 223 L394 223 Z','#61746255');
      ellipse(ctx,160,251,67,6,'#101c1766');ellipse(ctx,442,251,68,6,'#101c1766');
    }
    // Raised mat and low platform distinguish the lord's role from visitors.
    shape(ctx,'M220 189 L382 189 L410 225 L194 225 Z','#a99568','#c9b482',1.5);
    shape(ctx,'M194 225 L410 225 L409 237 L195 237 Z','#76654a','#b79565',1.2);
    for(let x=210;x<=390;x+=12)shape(ctx,`M${x} 226 l0 9`,null,'#9f8b5d',.7);
    discussionPerson(ctx,289,149,1.10,1,t,{color:'#98a889',talk:.52+.40*Math.sin(t*9),gesture:false});
    // An upright staff is visibly held by a closed fist at mid-height;
    // the staff is an emblem of authority, not an instrument of violence.
    const raise=softstepSpeech(t,.25,1.15),sx=259,top=91-12*raise;
    shape(ctx,`M${sx} ${top} L${sx} 212`,null,'#dabb83',5);
    shape(ctx,`M${sx} ${top} q-14 -2 -12 -10 q8 -11 15 -3 q5 4 -3 13 Z`,'#b59c68','#ead1a1',1.1);
    shape(ctx,`M282 129 Q263 145 271 164 L${sx+3} ${172-7*raise} L${sx-6} ${166-7*raise} L257 154 L272 130 Z`,'#a7b79c',ink,1.4);
    ellipse(ctx,sx,167-7*raise,7.5,5.5,skin);
    shape(ctx,`M${sx-3} ${164-7*raise} l7 2 m-7 1 l7 1`,null,'#946348',.95);
    discussionPerson(ctx,137,207,.83,1,t,{color:'#d4c6a8',talk:0,gesture:false});
    discussionPerson(ctx,461,207,.83,-1,t,{color:'#c6b997',talk:0,gesture:false});
    speechWaves(ctx,330,64,t,1,62,.76);
  }

  function followWalk(ctx,t,showContext){
    const p=Math.min(1,t/3.1),travel=p*p*(3-2*p),ax=415-123*travel,bx=ax+111;
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M0 191 L96 147 L183 184 L293 137 L396 173 L510 136 L600 174 V263 H0 Z','#465e4d','#81967b',1.4);
      shape(ctx,'M0 244 L600 244 L600 298 L0 283 Z','#a48d68','#c4b18c',1.4);
      for(let i=0;i<18;i++){
        const xx=24+i*32,yy=225+(i%3)*5;
        shape(ctx,`M${xx} ${yy} l-4 -8 m4 8 l5 -9`,null,'#92a480',1.45);
      }
      // Trail of footprints remains fixed in the landscape.
      for(let i=0;i<5;i++)if(ax<441-i*23){
        ctx.save();ctx.translate(441-i*23,251+(i%2)*6);ctx.scale(.15,.078);footprint(ctx,0,0,-Math.PI/2,'#75674e');ctx.restore();
      }
    }
    const tt=Math.min(t,3.35),br=Math.min(1,Math.max(0,(tt-2.12)/1.08));
    const internal=404-(Math.min(tt,2.12)+1.08*(br-br**2/2))*38;
    ctx.save();ctx.translate(ax-internal*.82,245-246*.82);ctx.scale(.82,.82);person(ctx,t,false);ctx.restore();
    // Follower's slightly lower scale and path offset distinguish front/back.
    ctx.save();ctx.translate(bx-internal*.74,251-246*.74);ctx.scale(.74,.74);person(ctx,t,false);ctx.restore();
  }
  function playTogether(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,302,251,143,5,'#11201966');}
    // Two distinct sitting figures facing one another; mother and child play.
    ctx.save();ctx.translate(-83,0);kneelingFigure(ctx,t,false);ctx.restore();
    ctx.save();ctx.translate(378,202);ctx.scale(-1,1);
    shape(ctx,'M-20 7 Q4 6 24 17 Q33 35 4 38 H-28 L-31 27 Z','#bba68b',ink,1.6);
    shape(ctx,'M-17 -37 Q-3 -51 17 -39 L27 -13 L23 14 Q0 23 -22 13 L-28 -20 Z','#e1d1b4',ink,1.5);
    profileHead(ctx,-2,-64,.8);
    // Both hands turn toward the ball.
    shape(ctx,'M-17 -30 Q-28 -22 -14 -11 L23 -3 L27 -11 L5 -18 L-2 -32 Z','#d7c6a8',ink,1.4);
    ellipse(ctx,27,-7,7,4.8,skin);
    shape(ctx,'M10 -31 Q23 -25 25 -15 L14 -9 L2 -14 Z','#e5d4b9',ink,1.3);ellipse(ctx,15,-13,6.4,4.8,skin);
    ctx.restore();
    const pass=Math.min(1,Math.max(0,(t-.52)/1.78)),r=pass*pass*(3-2*pass),bx=229+117*r,by=227;
    const ball=ctx.createRadialGradient(bx-4,by-5,2,bx,by,18);ball.addColorStop(0,'#dfbc89');ball.addColorStop(1,'#a77f50');
    ellipse(ctx,bx,by,17,16,ball);
    ctx.save();ctx.translate(bx,by);ctx.rotate(3.8*r);shape(ctx,'M-13 0 Q0 -17 13 0 M-13 0 Q0 17 13 0 M0 -15 Q-7 0 0 15',null,'#f2d6ae',1.2);ctx.restore();
    if(showContext)ellipse(ctx,bx,244,16,3,'#0f19153f');
    // The mother initiates the roll with the right hand, then withdraws it.
    const pull=settle(Math.max(0,t-1.0),.65);
    if(pull<.985){
      const hx=bx-13-38*pull,hy=by-10-39*pull;
      shape(ctx,`M192 159 Q207 152 212 171 L${hx-9} ${hy-6} L${hx+1} ${hy+3} L199 186 L188 169 Z`,'#d4c5a6',ink,1.3);
      ellipse(ctx,hx,hy,7,5,skin);
    }
    // Reach down toward the ball at the end rather than leaving it floating.
    const reach=settle(Math.max(0,t-2.1),.8);
    if(reach>.1){
      shape(ctx,`M367 178 Q355 185 359 198 L${354-8*reach} ${202+17*reach} L${363-9*reach} ${203+15*reach} Q372 189 376 182 Z`,'#d8c8ae',ink,1.3);
      ellipse(ctx,355-6*reach,202+17*reach,6.7,4.8,skin);
    }
  }
  function rememberFather(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);}
    const reverence=settle(t,1.6),memory=settle(Math.max(0,t-.48),1.25);
    // Hanging bronze bell, symbolic subject of the quoted inscription.
    shape(ctx,'M338 44 L468 44 L468 56 L337 56 Z','#9f7850','#d4b88c',2);
    shape(ctx,'M343 55 V247 H333 V55 Z M467 55 H477 V247 H467 Z','#96784f','#c3a57b',1.4);
    shape(ctx,'M386 56 L386 89 M420 56 L420 89',null,'#d4b587',3);
    shape(ctx,'M389 84 Q402 72 415 84 L416 96 L389 96 Z','#b5a17b','#4b6652',1.7);
    const patina=ctx.createLinearGradient(375,99,436,203);patina.addColorStop(0,'#b4aa78');patina.addColorStop(.45,'#718d72');patina.addColorStop(1,'#3b6356');
    shape(ctx,'M382 92 Q400 86 421 92 Q437 149 441 193 Q405 217 362 193 Q369 147 382 92 Z',patina,'#c5b782',2.2);
    shape(ctx,'M373 119 Q403 112 431 119 M366 174 Q401 182 437 173 M367 190 Q403 201 437 191',null,'#dcc694',2);
    for(let i=0;i<3;i++)for(let j=0;j<4;j++)ellipse(ctx,383+j*13,133+i*13,2.8,3.1,'#d0bd8b');
    shape(ctx,'M383 198 Q401 205 420 198',null,'#677969',1.6);
    // Seated worshipper bows and respectfully joins hands; not a ritual reconstruction.
    ctx.save();ctx.translate(249,211);
    shape(ctx,'M-24 -2 Q-2 -4 25 7 Q40 15 54 29 H-27 Z','#b59d7e',ink,1.5);
    shape(ctx,`M-19 -59 Q-2 -63 18 -43 L33 7 L-23 12 Q-12 -17 -26 -36 Z`,'#d5c6a8',ink,1.8);
    shape(ctx,'M-12 -4 L26 0 L28 7 L-16 4 Z',copper,'#9c7950',1.1);
    ctx.save();ctx.translate(20+19*reverence,-72+12*reverence);ctx.rotate(.35*reverence);profileHead(ctx,0,0,.81);ctx.restore();
    shape(ctx,`M-10 -55 Q-20 -45 -4 -28 L27 -20 L${44+5*reverence} -37 L${52+5*reverence} -29 L30 -8 L-12 -18 Z`,'#e5d6b8',ink,1.5);
    ellipse(ctx,49+5*reverence,-32,7,5.2,skin);ellipse(ctx,43+5*reverence,-35,7,5,skin);
    ctx.restore();
    // Soft remembered father-and-child scene as an obviously symbolic vignette.
    {
      ctx.save();ctx.globalAlpha=.18+.73*memory;
      ellipse(ctx,139,88,82,66,'#a8997346');ctx.strokeStyle='#d5bd8c77';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(142,90,81,65,0,0,Math.PI*2);ctx.stroke();
      ctx.save();ctx.translate(119,91);ctx.scale(.52,.52);
      shape(ctx,'M-18 -22 Q-4 -40 24 -29 L36 62 L-27 62 Z','#b5a891',ink,2);profileHead(ctx,6,-57,1.05,true);
      shape(ctx,'M6 -20 Q26 -22 34 2 L53 30 L47 41 L24 21 L-3 -8 Z','#b6ab92',ink,1.7);ellipse(ctx,48,36,9,7,skin);
      ctx.restore();
      ctx.save();ctx.translate(172,110);ctx.scale(.43,.43);shape(ctx,'M-17 -18 L21 -20 L27 38 L-24 38 Z','#ddd0b1',ink,2);ctx.save();ctx.scale(-1,1);profileHead(ctx,0,-42,.8);ctx.restore();ctx.restore();
      ctx.restore();
    }
  }

  function queueFigure28(ctx,x,y,s,flip,t,move,col,older=false) {
    ctx.save();ctx.translate(x,y);ctx.scale(flip*s,s);
    const phase=move?Math.sin(t*5.4):0;
    if(move){
      // Deliberate alternating foot placements, including the raised foot in mid-stride.
      const a=phase*34,b=-phase*34;
      for(const [fx,depth,c] of [[b,Math.max(0,phase)*12,'#ad987a'],[a,Math.max(0,-phase)*12,'#d6c4a5']]){
        const knee=fx*.54,footY=77-depth;
        shape(ctx,`M-10 0 L12 0 L${knee+10} 35 L${fx+7} ${footY-5} L${fx-8} ${footY-5} L${knee-9} 39 Z`,c,ink,1.5);
        shape(ctx,`M${fx-9} ${footY-6} Q${fx+3} ${footY-4} ${fx+12} ${footY-2} L${fx+20} ${footY+2} Q${fx+22} ${footY+7} ${fx+16} ${footY+8} H${fx-10} Z`,shadow,ink,1.2);
      }
    }else{
      walkingLeg(ctx,0,0,'#ad987a');
      ctx.save();ctx.translate(-9,0);walkingLeg(ctx,-.04,0,'#d6c4a5');ctx.restore();
    }
    shape(ctx,'M-19 -61 Q-3 -69 14 -59 Q28 -44 24 -12 L25 9 Q2 15 -27 9 L-27 -34 Z',col,ink,1.8);
    shape(ctx,'M-25 -13 Q0 -10 24 -13 L25 -6 Q0 -2 -26 -6 Z',copper,'#8f7150',1.1);
    shape(ctx,'M-16 -58 L10 -31 M-16 -2 L-19 9 M5 -2 L9 10',null,'#8c7c61',1.2);
    walkingArm(ctx,-.27*phase,col);
    profileHead(ctx,-3,-84,.77,older);
    ctx.restore();
  }
  function leadFirst(ctx,t,showContext) {
    const go=softstepSpeech(t,.10,2.60),x=258-99*go;
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M58 239 Q300 233 543 246 L598 300 H0 Z','#766a4c','#bba779',1.6);
      shape(ctx,'M23 225 Q76 216 106 226 M488 229 l63 -7',null,'#b4a47d',1.4);
      for(let i=0;i<5;i++){const xx=262-i*20;if(x<xx-20){ctx.save();ctx.translate(xx,254+(i%2)*6);ctx.scale(.18,.12);footprint(ctx,0,0,-Math.PI/2,'#4a4635');ctx.restore();}}
    }
    queueFigure28(ctx,464,181,.82,-1,t,false,'#9eab88');
    queueFigure28(ctx,367,181,.88,-1,t,false,'#c1b28e');
    queueFigure28(ctx,x,166,1.02,-1,t+.3,t<2.62,'#e1c49a');
    // The foremost step stays in a warm pool of light and is visibly ahead of the others.
    if(showContext){ctx.save();ctx.globalAlpha=.72;ctx.strokeStyle='#e8bd7c';ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(x-11,249,33+3*Math.sin(t*5),13,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
  }
  function roomEcho(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,248,202,8,'#0e1a1466');}
    // Cutaway timber room, with three solid walls visible and a clear sound path.
    const roof=ctx.createLinearGradient(0,29,0,240);roof.addColorStop(0,'#9e996c');roof.addColorStop(1,'#484f3b');
    shape(ctx,'M103 105 L298 23 L497 105 L471 120 L298 51 L128 120 Z',roof,'#d4bc85',2.2);
    shape(ctx,'M134 113 L298 56 L466 113 L466 231 L134 231 Z','#75694b','#c6b081',1.8);
    shape(ctx,'M148 117 L302 76 L449 117 L449 220 L148 220 Z','#344738','#847c5a',1.9);
    shape(ctx,'M148 220 L449 220 L476 242 L119 242 Z','#908366','#c4aa7c',1.5);
    shape(ctx,'M130 108 V238 H145 V108 Z M450 108 V238 H466 V108 Z','#b49868','#dac18a',1.4);
    for(let i=0;i<5;i++){shape(ctx,`M${158+62*i} 223 L${138+74*i} 239`,null,'#817454',1.1);}
    shape(ctx,'M298 58 V220',null,'#847b58',1.3);
    // Speaker is safely inside the empty room and faces a blank wall.
    queueFigure28(ctx,222,172,.79,1,t,false,'#e5c7a0');
    const mouthX=234,mouthY=113;
    ellipse(ctx,231.5,113.7,2.3,1.3+1.4*Math.abs(Math.sin(t*8)),ink);
    if(showContext){
      const a=(t*0.8)%1;
      for(let i=0;i<4;i++){
        const q=(a+i*.25)%1,dx=25+175*q;
        ctx.save();ctx.strokeStyle=`rgba(242,202,141,${.72*(1-q)+.12})`;ctx.lineWidth=2.3;
        ctx.beginPath();ctx.ellipse(mouthX+dx,mouthY,10+18*q,13+21*q,0,-1.06,1.04);ctx.stroke();ctx.restore();
      }
      if(t>.75){
        for(let i=0;i<3;i++){
          const q=((t-.7)*.65+i*.27)%1,px=434-143*q;
          ctx.save();ctx.strokeStyle=`rgba(164,218,193,${.80*(1-q)+.12})`;ctx.lineWidth=2.1;
          ctx.beginPath();ctx.ellipse(px,153,9+18*q,13+19*q,0,2.06,4.24);ctx.stroke();ctx.restore();
        }
      }
    }else{shape(ctx,'M275 101 Q291 112 275 126 M290 92 Q317 112 290 137',null,'#e9b98c',2.2);}
  }
  function grandchildLine(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,247,214,7,'#13221b66');}
    // Three distinct generations: grandfather, father and young child hold an unbroken thread.
    const stretch=softstepSpeech(t,.30,2.6),xs=[176,303,428],ys=[177,169,206],sc=[.9,1,.60],colors=['#9da98c','#d9c3a1','#b7c0a2'];
    for(let i=0;i<3;i++)queueFigure28(ctx,xs[i],ys[i],sc[i],1,t,false,colors[i],i===0);
    const a=[202,161],b=[327,153],c=[448,190],mid=40*(1-stretch);
    shape(ctx,`M${a[0]-16} ${a[1]} Q255 ${a[1]+12+mid} ${b[0]} ${b[1]} Q387 ${b[1]+44+mid} ${c[0]} ${c[1]} L${c[0]+11} ${c[1]+7}`,null,'#b98347',5.2);
    shape(ctx,`M${a[0]-16} ${a[1]-1} Q255 ${a[1]+11+mid} ${b[0]} ${b[1]-1} Q387 ${b[1]+43+mid} ${c[0]} ${c[1]-1} L${c[0]+11} ${c[1]+6}`,null,'#edc890',2.3);
    for(let i=0;i<3;i++){const [hx,hy]=[a,b,c][i],sx=xs[i]-8,sy=ys[i]-38*sc[i];
      shape(ctx,`M${sx-6} ${sy-7} Q${sx+8} ${sy-12} ${sx+16} ${sy+7} L${hx+2} ${hy-5} L${hx-3} ${hy+8} L${sx+2} ${sy+13} Z`,colors[i],ink,1.25);ellipse(ctx,hx,hy,7*sc[i],5.7*sc[i],skin);}
  }
  function guardHouse(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,308,249,205,5,'#16231a77');}
    // Closed wooden doorway and watchful guardian with hand physically on crossbar.
    const wood=ctx.createLinearGradient(186,76,439,238);wood.addColorStop(0,'#bea478');wood.addColorStop(.6,'#8b754f');wood.addColorStop(1,'#65583e');
    shape(ctx,'M147 94 L306 29 L467 94 L451 108 L306 49 L163 108 Z','#978b62','#d9ba83',2);
    shape(ctx,'M184 100 H428 V243 H184 Z',wood,'#cbbb8b',2.1);
    shape(ctx,'M210 113 H401 V241 H210 Z','#4d4c37','#a88e66',2);
    for(let i=0;i<6;i++){const x=215+i*31;shape(ctx,`M${x} 118 H${x+26} V238 H${x} Z`,i%2?'#8b7350':'#9c855f','#65543a',1.1);shape(ctx,`M${x+7} 126 L${x+7} 228`,null,'#d5b58555',.9);}
    shape(ctx,'M213 154 H401 V167 H213 Z','#c1a16b','#e0c18a',1.4);ellipse(ctx,229,160,3.6,3.6,'#4c4630');ellipse(ctx,385,160,3.6,3.6,'#4c4630');
    queueFigure28(ctx,146,167,1.02,1,t,false,'#b6bd9c');
    const move=softstepSpeech(t,.22,1.7),hx=171+48*move,hy=140+18*move;
    shape(ctx,`M136 115 Q151 108 158 122 L174 140 L${hx} ${hy-7} L${hx+3} ${hy+7} L167 157 L135 141 Z`,'#bcc3a3',ink,1.5);ellipse(ctx,hx,hy,7.6,5.5,skin);shape(ctx,`M${hx-3} ${hy-3} l7 2 m-7 2 l7 1`,null,'#8a6046',1);
  }
  function tenDayCycle(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M75 128 L180 96 L261 134 L356 91 L518 132 V167 H75 Z','#50644e','#7d8b66',1.3);shape(ctx,'M77 162 Q306 151 519 161 L519 176 H77 Z','#8a8561','#b2a172',1.2);}
    // A sun rises and sets ten times while stone counters accumulate in a real tray.
    const days=Math.floor(Math.min(9.999,t/3.35*10)),phase=Math.min(9.999,t/3.35*10)%1;
    const sx=110+380*phase,sy=138-91*Math.sin(phase*Math.PI);
    const glow=ctx.createRadialGradient(sx,sy,8,sx,sy,32);glow.addColorStop(0,'#ffe4ae88');glow.addColorStop(1,'#ffc87800');ellipse(ctx,sx,sy,32,32,glow);ellipse(ctx,sx,sy,15,15,'#efbe7a');
    const tray=ctx.createLinearGradient(0,181,0,268);tray.addColorStop(0,'#ad9569');tray.addColorStop(1,'#71603f');
    shape(ctx,'M139 190 Q300 170 460 190 L479 259 Q300 282 121 259 Z',tray,'#ceb582',2);
    shape(ctx,'M155 198 Q300 184 444 198 L457 248 Q300 263 143 248 Z','#5f513a','#d4b77b',1.6);
    for(let i=0;i<10;i++){const x=179+(i%5)*60,y=212+Math.floor(i/5)*30;
      ellipse(ctx,x,y,18,10,'#3a352977');if(i<days){ellipse(ctx,x,y-3,15,10,i%2?'#e3c89b':'#c1ccb0');shape(ctx,`M${x-9} ${y-7} Q${x} ${y-12} ${x+8} ${y-6}`,null,'#f0dfbb99',1.1);}
    }
    const ix=days,x=179+(ix%5)*60,y=212+Math.floor(ix/5)*30,drop=softstepSpeech(phase,.12,.7),hx=x+29*(1-drop),hy=y-53*(1-drop)-10;
    ellipse(ctx,hx,hy+6,14,9,'#dfc49b');
    if(drop<.95){shape(ctx,`M${hx+5} ${hy-48} L${hx+39} ${hy-50} L${hx+24} ${hy-17} Q${hx+19} ${hy-5} ${hx+3} ${hy+6} L${hx-7} ${hy-3} L${hx+5} ${hy-22} Z`,'#d3bf9b',ink,1.5);ellipse(ctx,hx+1,hy,8,6,skin);}
  }

  // Paired food scenes: same vessel and kneeling body, opposite face directions.
  function mealVessel28(ctx,x,y,full) {
    ctx.save();ctx.translate(x,y);
    const bronze=ctx.createLinearGradient(-42,0,43,55);
    bronze.addColorStop(0,'#b8aa7b');bronze.addColorStop(.45,'#6d8b71');bronze.addColorStop(1,'#3e6155');
    shape(ctx,'M-40 -16 Q-35 18 -15 25 L-11 43 L-24 48 Q0 54 24 48 L11 43 L15 25 Q35 18 40 -16 Z',bronze,ink,1.9);
    ellipse(ctx,0,-16,40,11,'#c9b88d');ellipse(ctx,0,-15,34,7,'#383c2c');
    if(full)for(let i=0;i<18;i++){const x=-27+(i%9)*6.6,y=-16+Math.sin(i*.91)*3-(i>=9?3:0);ellipse(ctx,x,y,3.2,2.5,'#e5c78b');}
    shape(ctx,'M-37 -13 Q0 5 37 -13 M-32 1 Q0 16 32 1 M-19 43 Q0 47 18 43',null,'#d0b789',1.3);
    for(let i=0;i<5;i++)shape(ctx,`M${-25+i*11} 5 l4 6 -4 5 -4 -5 z`,null,'#c4b283',1);
    ctx.restore();
  }
  function seatedMeal28(ctx,t,showContext,done) {
    if(showContext){backdrop(ctx,true);ellipse(ctx,307,255,151,9,'#10191477');shape(ctx,'M162 250 L436 250 L455 261 L145 261 Z','#726448','#bba57c',1.2);}
    mealVessel28(ctx,233,199,!done);
    const swing=settle(Math.max(0,t-.65),1.65), reach=done?1-swing:Math.min(1,Math.max(0,(t-.2)/2.1));
    ctx.save();ctx.translate(350,211);
    // Feet fold back under the hip; knee is forward, heel under the robe.
    shape(ctx,'M-29 6 Q-58 16 -46 33 Q-40 43 31 36 L50 30 Q56 25 44 23 L19 21 L10 0 Z','#bb9c77',ink,1.8);
    shape(ctx,'M-10 13 Q5 21 29 24 L48 23 Q58 25 55 32 L41 36 L17 33 Z',skin,ink,1.5);
    shape(ctx,'M-29 1 Q-26 27 2 30 L30 24 L23 11 L10 -14 Z','#d8c6a5',ink,1.6);
    const lean=done?8*swing:-15*reach;
    shape(ctx,`M${-21+lean} -67 Q${-4+lean} -72 ${18+lean} -55 Q22 -31 27 10 Q1 24 -32 7 L-28 -31 Z`,'#d8c8a8',ink,2);
    shape(ctx,`M${-20+lean} -63 L-3 -30 L17 -55 M-29 -5 Q-4 4 24 -3 L24 4 Q-4 11 -29 3 Z`,null,'#a48058',2.3);
    shape(ctx,'M-15 10 Q-11 25 0 28 M-1 8 Q2 25 14 26',null,'#9c8766',1.3);
    // The head turns away only after the meal; its nose points clearly toward/away from the bowl.
    ctx.save();ctx.translate(-2+lean,-79-6*reach);
    if(done && swing>.36){ctx.rotate(.18*swing);profileHead(ctx,0,0,1.08);}
    else {ctx.scale(-1,1);ctx.rotate(.16*reach);profileHead(ctx,0,0,1.08);}
    ctx.restore();
    const hx=done?-26-55*reach:-83+65*reach,hy=done?4-20*reach:-18-61*reach;
    shape(ctx,`M${-21+lean} -58 Q${-40+lean} -48 -39 -27 L${hx+7} ${hy+5} L${hx-1} ${hy-7} L-23 -40 L${2+lean} -48 Z`,'#e3d3b6',ink,1.7);
    ellipse(ctx,hx,hy,8,6,skin);
    shape(ctx,`M${hx-4} ${hy+1} l6 -3 M${hx-3} ${hy+4} l7 -3`,null,'#9d7656',1);
    if(!done) {
      // Spoon moves with the actual gripping hand from food to mouth.
      ctx.save();ctx.translate(hx,hy);ctx.rotate(.22*reach);
      shape(ctx,'M4 0 L-26 0',null,'#bd9769',3.1);ellipse(ctx,-32,0,8,4,'#a88b65');ellipse(ctx,-32,-1,4,2,'#e9c88e');ctx.restore();
    }
    // Resting arm stays on the thigh, and is distinct from the feeding arm.
    shape(ctx,'M16 -52 Q33 -40 29 -21 L16 8 L6 6 L12 -19 L4 -39 Z','#bda889',ink,1.4);
    ellipse(ctx,10,8,7,5,skin);ctx.restore();
  }
  function toMeal(ctx,t,showContext){seatedMeal28(ctx,t,showContext,false);}
  function finishedMeal(ctx,t,showContext){seatedMeal28(ctx,t,showContext,true);}
  function grainHarvest(ctx,t,showContext) {
    if(showContext){backdrop(ctx,true);shape(ctx,'M160 252 Q273 236 449 251 L449 264 L160 264 Z','#736550',null);for(let i=0;i<14;i++)shape(ctx,`M${170+i*20} 257 l8 -5`,null,'#be996b',1);}
    const cut=settle(Math.max(0,t-.35),1.15),lift=settle(Math.max(0,t-1.6),1.1);
    // The lower stubble remains anchored at the original cutting point.
    const stalks=[-31,-19,-6,7,20,33];
    for(let i=0;i<6;i++){
      const x=291+stalks[i],y=240;
      shape(ctx,`M${x} ${y} Q${x+2} 218 ${x+3} 194`,null,'#c0aa69',4.2);
      const xx=x+3-26*lift,yy=194-26*lift, crown=78-26*lift+5*Math.sin(i*1.7);
      shape(ctx,`M${xx} ${yy} Q${xx-5} ${142-26*lift} ${xx+i*.7} ${crown}`,null,'#d9bf7d',3.3);
      shape(ctx,`M${xx-1} ${143-26*lift} Q${xx-28} ${130-26*lift} ${xx-33} ${106-26*lift} Q${xx-9} ${116-26*lift} ${xx-1} ${143-26*lift}Z`,'#a7a46f',ink,1);
      if(i%2===0)shape(ctx,`M${xx} ${117-26*lift} q20 -15 29 -37 q-23 11 -29 37Z`,'#8d9466',ink,1);
      for(let j=0;j<6;j++){
        ctx.save();ctx.translate(xx+i*.7,crown+j*7);ctx.rotate((i-2.5)*.06);
        ellipse(ctx,-3.6,-2,3.6,6.2,'#d6b371');ellipse(ctx,3.6,-3,3.6,6.2,'#edce8d');ctx.restore();
      }
    }
    // Hand closes around all six stalks before the harvest; remains on them during lifting.
    const hx=306-26*lift,hy=128-26*lift;
    shape(ctx,`M410 78 Q376 92 347 107 L${hx+13} ${hy-4} L${hx+10} ${hy+11} Q365 143 430 103Z`,'#c8b38d',ink,1.8);
    shape(ctx,`M${hx+15} ${hy-4} Q${hx-16} ${hy-17} ${hx-20} ${hy-3} L${hx-11} ${hy+7} Q${hx+2} ${hy+16} ${hx+15} ${hy+11} Z`,skin,ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${hx-10+i*8} ${hy-5} q-3 7 2 12`,null,'#ad805d',1.2);
    // An agricultural cutting implement contacts the grain near the roots; not an ornamental floating symbol.
    const bx=391-63*cut+33*lift,by=201+12*lift;
    shape(ctx,`M464 178 Q438 178 ${bx+24} ${by-2} L${bx+28} ${by+12} Q444 205 477 197 Z`,'#b8a081',ink,1.6);
    ellipse(ctx,bx+16,by+6,11,8,skin);shape(ctx,`M${bx+13} ${by+5} L${bx-3} ${by+7}`,null,'#9e7757',7);
    shape(ctx,`M${bx-3} ${by+8} Q${bx-56} ${by+13} ${bx-70} ${by-7} Q${bx-28} ${by+1} ${bx-6} ${by-4} Z`,'#b7c9c4',ink,1.6);
    if(showContext&&cut>.7&&lift<.6)for(let i=0;i<4;i++)ellipse(ctx,275+i*7,205+Math.sin(t*7+i)*6,2,2,'#e7be7e');
  }
  function enterInside(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M136 42 H464 V201 H136 Z','#53614b','#b8ac86',1.6);shape(ctx,'M147 49 H453 V180 H147 Z','#756b51','#a99875',1.2);
      for(let i=0;i<6;i++)shape(ctx,`M149 ${58+i*20} H451`,null,'#887957',1);shape(ctx,'M136 179 H254 V200 H136 Z M346 179 H464 V200 H346 Z','#a39373',ink,2);
      for(let i=0;i<4;i++)shape(ctx,`M${137+i*32} 182 v16 M${349+i*32} 182 v16`,null,'#6c624b',1.4);
      // Roofed buildings at the far side of the enclosed courtyard.
      shape(ctx,'M161 64 H224 V96 H161 Z M376 64 H439 V96 H376 Z','#b89a6a',ink,1.4);
      shape(ctx,'M158 62 L228 62 L228 78 L158 78 Z M372 62 L442 62 L442 78 L372 78 Z','#9d754d',ink,1.6);
      for(let i=0;i<5;i++)shape(ctx,`M${162+i*13} 63 v14 M${376+i*13} 63 v14`,null,'#d3b487',1);
    }
    // Keep the tapered approach and the sides of the entry in the morph subject.
    shape(ctx,'M242 198 L254 174 M358 198 L346 174',null,'#c5af87',6);
    shape(ctx,'M253 181 V201 M347 181 V201',null,'#ecce89',2.6);
    shape(ctx,'M254 202 L346 202 L363 295 L237 295 Z','#69775b','#cdb68b',1.8);
    if(showContext)for(let i=0;i<5;i++)shape(ctx,`M${252-i*3} ${211+i*17} H${348+i*3}`,null,'#95916d',1);
    const p=settle(t,2.8),y=252-132*p,step=Math.sin(t*9);
    // Viewed from above: a top-down walker moves from the path, through the gate, onto the inner paving.
    ctx.save();ctx.translate(300,y);
    ellipse(ctx,0,17,21,27,'#10201b66');
    shape(ctx,`M-14 8 L-13 ${26+8*step} L-3 ${31+8*step} L1 9Z M7 9 L3 ${26-8*step} L14 ${27-8*step} L16 11Z`,'#ad9373',ink,1.5);
    shape(ctx,'M-19 -11 Q0 -22 19 -11 L23 18 Q0 25 -23 18 Z','#dbc7a1',ink,1.8);
    shape(ctx,'M-20 1 Q0 8 21 1 M-17 8 L-16 18 M14 6 L14 18',null,'#a28a64',1.5);
    ellipse(ctx,0,-19,13,14,skin);ellipse(ctx,0,-21,12,11,'#415144');
    shape(ctx,`M-18 -9 L-26 ${6+step*9} M18 -9 L26 ${6-step*9}`,null,'#d6b995',8);
    ellipse(ctx,-26,6+step*9,4,5,skin);ellipse(ctx,26,6-step*9,4,5,skin);
    ctx.restore();
  }
  function ritualHandwash(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,308,262,118,7,'#10201b99');}
    const pour=settle(t,1.0);
    // Lower basin receives the falling rinse water.
    const bronze=ctx.createLinearGradient(220,214,377,252);bronze.addColorStop(0,'#95a284');bronze.addColorStop(.5,'#536f62');bronze.addColorStop(1,'#a69870');
    shape(ctx,'M220 218 Q233 248 276 252 L276 260 H328 V252 Q369 248 380 218 Z',bronze,ink,2);
    ellipse(ctx,300,219,80,16,'#b1af88');ellipse(ctx,300,219,70,11,'#557c80');
    for(let i=0;i<3;i++){ctx.strokeStyle='#b8d2cb';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(298,220,7+i*12+2*Math.sin(t*3+i),2+i*2.2,0,0,Math.PI*2);ctx.stroke();}
    // A separate hand grips a tilting pouring vessel.
    ctx.save();ctx.translate(200,87);ctx.rotate(.28+.36*pour);
    shape(ctx,'M-70 6 L-32 6 L-36 23 L-73 24 Z','#c4a783',ink,1.8);ellipse(ctx,-31,14,12,9,skin);
    shape(ctx,'M-31 -4 Q-60 -17 -55 4 Q-55 23 -30 21',null,'#bdab79',6);
    shape(ctx,'M-29 -13 Q-8 -25 13 -11 L31 -8 L57 -17 L60 -7 L33 8 Q26 30 4 34 L-8 47 L-17 45 L-14 31 Q-27 24 -29 -13 Z',bronze,ink,1.9);
    ellipse(ctx,-3,-12,24,7,'#c2b88e');ellipse(ctx,-4,-11,19,4,'#526b63');
    shape(ctx,'M-23 0 Q-1 7 20 1 M-24 12 Q-1 19 18 12',null,'#c8b382',1.3);ctx.restore();
    // Two actual palms entering from the side; water strikes them before falling into the pan.
    ctx.save();ctx.translate(0,2*Math.sin(t*4)*pour);
    shape(ctx,'M435 131 L390 123 L350 133 L340 145 L353 158 L388 153 L443 147 Z','#c9b28e',ink,1.8);
    shape(ctx,'M352 133 Q326 131 308 142 Q294 142 279 136 Q270 136 272 143 L300 157 Q319 164 341 156 L354 150 Z',skin,ink,1.6);
    for(let i=0;i<3;i++)shape(ctx,`M${281+i*7} ${140+i*3} q10 3 18 9`,null,'#aa7e5b',1);
    shape(ctx,'M440 184 L391 180 L352 167 L338 155 L324 157 L338 179 L382 198 L436 201 Z','#bda580',ink,1.8);
    shape(ctx,'M352 167 Q331 150 306 151 L285 151 Q277 153 282 160 L304 166 Q321 181 338 179 L352 176 Z','#e0b68e',ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${286+i*7} ${155+i*2} l12 4`,null,'#a97855',1);ctx.restore();
    if(pour>.12){
      // Land on the palms; a second broken stream falls only from the lower hand.
      for(let j=0;j<3;j++){
       ctx.save();ctx.globalAlpha=.38+.5*pour;
       shape(ctx,`M${244+j*2} ${111+j*2} Q${248+j*2} 132 ${286+j*3} 147`,null,'#a7d2d0',2.4-j*.35);ctx.restore();
      }
      for(let i=0;i<10;i++){
        const q=((t*.9+i*.119)%1),x=287+17*q+Math.sin(i*3)*5,y=164+54*q;ellipse(ctx,x,y,1.9,3.1,'#b6d5d0');
      }
      ellipse(ctx,292,219,7,1.4,'#e0dfc6');
    }
  }

  // 28 December — specific, recognisable actions and objects for these lessons.
  function betweenPeople(ctx, t, showContext) {
    if(showContext) { backdrop(ctx,true); ellipse(ctx,300,251,180,6,'#101a155e');}
    const x=220+80*settle(t,2.5);
    frontFigure(ctx,135,167,.83,.24,'#8d9a80');
    frontFigure(ctx,465,167,.83,.24,'#b18767');
    frontFigure(ctx,x,161,1.02,.18+Math.sin(t*2)*.04,bone);
    if(showContext) shape(ctx,'M176 239 L176 257 M424 239 L424 257',null,'#e3be846d',2);
  }
  function clayUrn(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,118,8,'#101a1577');}
    ctx.save();ctx.translate(300,160);
    const g=ctx.createLinearGradient(-90,0,90,0);g.addColorStop(0,'#936a4d');g.addColorStop(.4,'#d4a478');g.addColorStop(.7,'#c28d65');g.addColorStop(1,'#825d49');
    shape(ctx,'M-51 -71 Q-94 -24 -85 29 Q-68 82 0 83 Q69 82 85 29 Q94 -24 51 -71 Q0 -91 -51 -71 Z',g,'#f1c393',2);
    shape(ctx,'M-53 -64 Q-105 -120 -100 -134 Q-86 -140 -65 -109 L-40 -80 Z M53 -64 Q105 -120 100 -134 Q86 -140 65 -109 L40 -80 Z','#af7756',copper,2);
    ellipse(ctx,0,-73,61,17,'#73553d');ctx.strokeStyle='#e5b387';ctx.lineWidth=3;ctx.stroke();
    ellipse(ctx,0,-73,50,11,'#3b3b2a');shape(ctx,'M-81 -1 Q0 18 81 -1 M-85 19 Q0 40 85 19 M-63 57 Q0 71 63 57',null,'#724d3d',2.3);
    for(let i=0;i<10;i++)shape(ctx,`M${-63+i*14} 9 q7 -6 14 1`,null,'#e4b58b',1.3);
    ctx.restore();
    if(showContext){
      const a=settle(t,1.5);shape(ctx,'M96 17 Q147 18 195 35 L201 48 Q145 46 96 39 Z','#d5c4a7',ink,1.3);ellipse(ctx,201,42,11,7,skin);ctx.save();ctx.translate(220,35+6*a);ctx.rotate(.55*a);
      shape(ctx,'M-35 -5 Q0 -17 35 -5 Q30 18 0 21 Q-30 18 -35 -5 Z','#c5a17a',copper,1.7);ellipse(ctx,0,-5,30,7,'#6f6047');
      for(let i=0;i<10;i++)ellipse(ctx,-22+i*4.6,-5+Math.sin(i)*2.2,3.4,2.5,'#f2d6a0');
      ctx.restore();for(let i=0;i<12;i++){let age=(t*1.9+i*.1)%1;let y=46+age*43;ellipse(ctx,248+age*48+i%3*4+Math.sin(i)*4,y,2.4,3.7,'#e7c88e');}
    }
  }
  function prohibitVisit(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,242,120,9,'#101b1666');}
    // A hand advances toward a filled basket; the other palm intercepts it.
    shape(ctx,'M334 174 Q395 157 455 174 L440 237 Q397 254 349 237 Z','#a67e55',copper,2);
    ellipse(ctx,395,174,62,13,'#675840');
    for(let i=0;i<7;i++){let x=357+i*13;ellipse(ctx,x,168+(i%2)*4,10,9,i%2?'#c38b5a':'#e4ba78');}
    for(let i=0;i<9;i++)shape(ctx,`M${343+i*13} 183 l${(4-i)*2} 51`,null,'#e2b888',1.2);
    for(let i=0;i<4;i++)shape(ctx,`M345 ${191+i*12} Q397 ${200+i*12} 442 ${191+i*12}`,null,'#825b42',1.3);
    const a=settle(t,1.15),x=485-60*a;
    shape(ctx,`M590 112 Q540 116 ${x+25} 125 L${x+19} 145 Q535 152 590 151 Z`,'#b4a88a',ink,2);
    ctx.save();ctx.translate(x,135);ctx.rotate(-.1);shape(ctx,'M20 -12 Q3 -16 -8 -13 L-30 -3 Q-35 3 -28 7 L-12 4 L-30 14 Q-33 19 -26 20 L-6 13 L-21 24 Q-22 29 -15 28 L4 17 L17 15 Q25 10 25 -2 Z',skin,ink,1.3);ctx.restore();
    const y=169-35*settle(t,.8);
    shape(ctx,`M22 204 Q116 201 189 ${y+21} L222 ${y+20} L224 ${y-1} L190 ${y-4} Q110 171 22 173 Z`, '#e0ccb0',ink,2);
    ctx.save();ctx.translate(237,y);ctx.rotate(.18);ctx.scale(.86,.86);
    shape(ctx,'M-15 25 Q-26 7 -26 -10 Q-24 -19 -16 -10 L-9 1 L-9 -42 Q-7 -50 1 -45 L6 -13 L10 -53 Q16 -60 23 -52 L22 -14 L27 -43 Q34 -49 40 -40 L35 -6 L42 -27 Q50 -32 53 -25 L48 12 Q44 30 25 37 L-2 38 Z',skin,ink,1.6);
    shape(ctx,'M-4 16 Q15 6 32 14 M9 -8 L15 7 M26 -5 L24 5',null,'#9b7158',1.35);ctx.restore();
  }
  function squareVessel(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,138,8,'#111c1677');}
    const a=.85+.15*settle(t,1.2);
    ctx.save();ctx.translate(300,165);ctx.scale(a,a);
    const g=ctx.createLinearGradient(-110,0,95,0);g.addColorStop(0,'#687b66');g.addColorStop(.55,'#bbc4a8');g.addColorStop(1,'#807861');
    shape(ctx,'M-92 20 L-67 20 L-69 79 L-88 86 Z M62 20 L88 20 L85 86 L66 82 Z M-19 -2 L3 -6 L5 64 L-17 73 Z M99 -3 L121 -5 L111 64 L94 73 Z', '#657460',copper,1.2);
    shape(ctx,'M-111 -83 L72 -83 L126 -49 L126 12 L71 51 L-111 35 Z',g,copper,2);
    shape(ctx,'M-111 -83 L72 -83 L126 -49 L-58 -49 Z','#58654c',copper,2);
    shape(ctx,'M-95 -77 L65 -77 L108 -54 L-55 -54 Z','#373c31');
    shape(ctx,'M-101 -81 L-107 -132 L-83 -137 L-76 -86 L-87 -85 L-91 -124 L-98 -123 L-93 -80 Z M67 -84 L72 -132 L98 -121 L94 -69 L83 -77 L86 -115 L80 -119 L79 -80 Z','#95a084',copper,1.8);
    shape(ctx,'M-111 -49 L71 -49 L126 -49 M-111 -28 L71 -28 L126 -9 M-110 11 L71 24 L125 3 M71 -49 L71 51 M-58 -49 L-59 9',null,'#d4b78f',1.9);
    for(let i=0;i<7;i++){let x=-97+i*27;shape(ctx,`M${x} -12 l11 -8 11 9 -11 9 Z`,null,'#e0cfaa',1.2);}
    ctx.restore();
    if(showContext){
      let v=Math.min(1,t/2.7),pour=Math.sin(Math.PI*v);
      ctx.save();ctx.translate(167+40*v,42+16*v);ctx.rotate(.7*pour);
      shape(ctx,'M-95 -6 Q-57 -16 -27 -5 L-21 14 Q-60 4 -95 15 Z','#d0bba0',ink,1.3);
      ellipse(ctx,-22,8,11,8,skin);
      shape(ctx,'M-27 3 Q6 -7 35 3 Q28 24 4 27 Q-19 25 -27 3 Z','#bc9a71',copper,1.5);
      ellipse(ctx,4,3,29,8,'#6d6046');for(let i=0;i<9;i++)ellipse(ctx,-18+i*5,2+i%2*3,3.5,2.3,'#edd4a0');ctx.restore();
      if(pour>.12)for(let i=0;i<10;i++){let age=(t*2.1+i*.13)%1;ellipse(ctx,200+40*v+age*44+Math.sin(i)*5,53+16*v+age*43,2.5,3.1,'#f0d0a0');}
    }
  }
  function oldSolid(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,295,252,118,7,'#10191366');}
    const ang=-.08+.18*settle(t,1.7);
    if(showContext)frontFigure(ctx,209,162,.98,.42,'#b29d7c');
    ctx.save();ctx.translate(335,154);ctx.rotate(ang);
    shape(ctx,'M0 -91 Q-71 -75 -81 -48 L-70 29 Q-53 76 0 88 Q54 76 70 29 L81 -48 Q71 -75 0 -91 Z','#9d7450','#eac1a0',3);
    shape(ctx,'M0 -80 Q-66 -64 -69 -43 L-60 26 Q-43 65 0 75 Q43 65 60 26 L69 -43 Q66 -64 0 -80 Z','#bd9b6b','#6e583d',2);
    shape(ctx,'M0 -76 L0 67 M-61 -20 Q0 -10 61 -20 M-52 21 Q0 36 52 21',null,'#76593e',3);
    ellipse(ctx,0,-5,17,12,'#dac299');ctx.strokeStyle='#795c3b';ctx.lineWidth=2;ctx.stroke();
    for(let a of [-1,1])for(let i=0;i<6;i++)ellipse(ctx,a*(64-Math.max(0,i-2)*6),-40+i*17,3.2,3.2,copper);
    ctx.restore();
    if(showContext){shape(ctx,'M218 100 Q246 102 258 137',null,bone,14);ellipse(ctx,258,137,8,6,skin);}
  }
  function headArmor(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,95,6,'#111d16aa');}
    if(showContext)frontFigure(ctx,300,166,1.1,[.22,.22],'#c5ac83');
    else {ctx.save();ctx.translate(300,72);ctx.scale(1.2,1.2);ellipse(ctx,0,6,24,30,skin);shape(ctx,'M-15 7 L-9 7 M9 7 L15 7 M-4 22 Q0 23 4 22',null,ink,1.5);ctx.restore();}
    const a=Math.min(1,t/2.8),lift=a*a*(3-2*a),y=106-74*lift;
    if(showContext&&a<.96){const wristsY=y+25;for(let sign of [-1,1]){shape(ctx,`M${300+sign*31} 95 Q${300+sign*(64+8*(1-a))} ${wristsY+35} ${300+sign*42} ${wristsY}`,null,'#c5ac83',13);ellipse(ctx,300+sign*42,wristsY,8,5,skin);}}
    ctx.save();ctx.translate(300,y);ctx.scale(.8,.8);
    const g=ctx.createLinearGradient(-45,0,45,10);g.addColorStop(0,'#5c756b');g.addColorStop(.48,'#a8b2a0');g.addColorStop(1,'#657660');
    shape(ctx,'M-47 40 L-42 12 Q-36 -25 0 -28 Q37 -25 43 12 L47 40 Q29 24 0 24 Q-29 24 -47 40 Z',g,'#e0c49a',2);
    shape(ctx,'M-40 18 Q0 4 40 18 M0 -26 L0 14',null,'#c5c6a4',2.5);
    shape(ctx,'M-43 21 L-42 55 Q-32 56 -25 41 L-23 30 M43 21 L42 55 Q32 56 25 41 L23 30',g,copper,1.4);
    ctx.restore();
  }
  function whiteHorse(ctx,t,showContext){
    const x=300+24*Math.sin(t*.8);
    if(showContext){backdrop(ctx,true);ellipse(ctx,x,248,132,8,'#101a1566');shape(ctx,'M57 193 Q108 163 160 190 M425 183 Q504 160 558 194',null,'#78998c65',1.5);}
    ctx.save();ctx.translate(x,177);let step=t*3.1;
    shape(ctx,`M-92 -12 Q-120 -50 -138 -14 Q-143 11 -121 31 Q-130 4 -108 2 Z`,'#bdbd9d','#e4dfc6',1.5);
    for(let [x0,phase] of [[-74,0],[-40,Math.PI],[53,Math.PI],[81,0]]){let dx=13*Math.sin(step+phase);
      shape(ctx,`M${x0-9} 13 Q${x0+8} 25 ${x0} 39 L${x0+dx} 64 L${x0+dx+11} 69 L${x0+dx-10} 69 L${x0-13} 41 Z`,'#d8d8c2','#b1ad92',1.1);}
    shape(ctx,'M-98 -21 Q-70 -56 -14 -51 Q32 -55 75 -28 Q90 -12 75 23 Q45 45 -11 36 Q-64 40 -94 18 Z','#f7f3e4','#8f9584',1.7);
    shape(ctx,'M44 -30 Q52 -71 87 -99 L96 -124 L105 -101 L118 -117 L122 -96 Q136 -76 141 -63 Q135 -45 112 -46 L91 -65 Q79 -40 79 -13 Z','#f7f3e4','#9c9b86',1.7);
    shape(ctx,'M65 -41 Q67 -88 90 -98 L98 -110 Q107 -107 112 -101 Q82 -81 84 -46', '#cbc9b1','#b2b39e',1);ellipse(ctx,121,-78,3,2.7,'#252f27');shape(ctx,'M132 -61 L139 -58',null,'#767b6c',1.4);
    shape(ctx,'M-81 -11 Q-70 -28 -41 -30 M-16 24 Q22 19 47 10',null,'#d4d6c4',1.8);ctx.restore();
  }
  function governOffice(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,154,8,'#111d1666');}
    // Opposite profiles make the transfer readable, with a real utensil and bowl.
    ctx.save();ctx.translate(202,148);walkingLeg(ctx,.16,0,'#ac9476');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.12,0,'#cbb89a');ctx.restore();
    shape(ctx,'M-18 -58 Q-4 -67 13 -57 L25 14 L-27 14 Z',bone,ink,1.5);shape(ctx,'M-24 -12 L22 -12 L22 -5 L-24 -5 Z',copper,ink);profileHead(ctx,-3,-83,.85);ctx.restore();
    ctx.save();ctx.translate(398,150);ctx.scale(-1,1);walkingLeg(ctx,.13,0,'#8f785f');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.12,0,'#b99f7f');ctx.restore();shape(ctx,'M-18 -58 Q-4 -67 13 -57 L25 14 L-27 14 Z','#a99376',ink,1.5);profileHead(ctx,-3,-83,.85);ctx.restore();
    shape(ctx,'M249 195 L351 195 L366 214 L234 214 Z','#ad8159',copper,2);shape(ctx,'M247 214 L255 214 L253 249 L244 249 Z M347 214 L356 214 L358 249 L349 249 Z','#a17b55',copper,1.2);
    ellipse(ctx,272,190,27,8,'#625d43');shape(ctx,'M245 190 Q251 209 272 210 Q293 209 299 190 Z','#9f9273',copper,1.5);
    for(let i=0;i<12;i++)ellipse(ctx,252+i%6*8,185+Math.floor(i/6)*4,3.5,3,'#edcf96');
    const p=settle(t,1.3),x=244+50*p,y=155-17*Math.sin(Math.PI*p);
    shape(ctx,`M209 104 Q229 116 231 130 L${x} ${y}`,null,bone,14);ellipse(ctx,x,y,8,6,skin);
    shape(ctx,`M${x-5} ${y+1} L${x+28} ${y+13}`,null,'#c6ab7e',4);
    ellipse(ctx,x+28,y+15,11,6,'#c6ab7e');for(let i=0;i<5;i++)ellipse(ctx,x+22+i*3,y+14,2.9,2.2,'#f4d8a3');
    shape(ctx,'M392 106 Q374 129 361 157 L350 166',null,'#a99376',12);ellipse(ctx,350,166,7,5,skin);
    shape(ctx,'M324 163 Q333 181 346 181 Q359 179 367 163 Z','#d0b58a',copper,2);ellipse(ctx,346,163,21,5,'#625e42');
  }
  function villageFolk(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M43 155 L97 101 L152 155 L152 191 L43 191 Z','#54644f','#b3a483',1.6);shape(ctx,'M35 153 L97 91 L160 153 M60 155 L60 139 L77 139 M88 191 L88 163 L109 163 L109 191',null,'#bea47c',2);shape(ctx,'M445 158 L496 112 L547 158 L547 192 L445 192 Z','#5b6954','#b3a483',1.2);}
    frontFigure(ctx,158,174,.75,.24,'#b49b79');
    frontFigure(ctx,300,157,.93,.3,'#a9ac87');
    frontFigure(ctx,452,174,.75,.36,'#c39671');
    let y=154-12*settle(t,1.3);
    shape(ctx,`M147 ${y} Q122 ${y-8} 122 ${y+14} L136 ${y+44} Q157 ${y+47} 169 ${y+37} L177 ${y+6} Q164 ${y-10} 147 ${y} Z`,'#b98a62',copper,1.3);
    for(let i=0;i<5;i++)shape(ctx,`M${130+i*9} ${y+10} l5 29`,null,'#775a41',1.3);
    shape(ctx,'M322 105 Q339 125 346 145',null,'#a9ac87',11);ellipse(ctx,347,145,6,6,skin);shape(ctx,'M347 145 L377 230',null,'#a67d58',4);shape(ctx,'M358 229 Q373 226 391 231 L389 241 L356 237 Z','#adb9a0',copper,1.3);
    shape(ctx,'M393 143 Q438 173 474 142',null,'#c8b38a',5);ellipse(ctx,435,147,30,8,'#d5b38a');shape(ctx,'M405 147 L416 188 Q435 200 454 188 L466 147 Z','#af825b',copper,1.4);
  }
  function callPerson(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,160,6,'#111d1677');}
    const a=settle(t,2.5),x=477-105*a;
    ctx.save();ctx.translate(190,160);walkingLeg(ctx,.12,0,'#b19c7a');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.1,0,'#c0ae8b');ctx.restore();
    shape(ctx,'M-19 -62 Q-4 -68 15 -57 L25 10 L-28 10 Z',bone,ink,1.5);shape(ctx,'M-25 -11 L23 -11 L24 -5 L-25 -5 Z',copper,ink);profileHead(ctx,-3,-91,.95);
    const angle=Math.sin(t*5),hy=-64-10*angle;
    shape(ctx,`M9 -48 Q31 -25 42 -24 L67 ${hy}`,null,bone,15);
    ctx.save();ctx.translate(67,hy);ctx.rotate(-.52+.45*angle);ctx.scale(.49,.49);
    shape(ctx,'M-10 20 Q-15 6 -14 0 L-8 -3 L-5 -21 Q-1 -26 3 -21 L5 -4 L10 -27 Q15 -32 20 -26 L17 -4 L25 -18 Q30 -23 33 -18 L26 6 L31 -2 Q35 -5 39 0 L32 18 Q23 24 6 25 Z',skin,ink,2);ctx.restore();ctx.restore();
    ctx.save();ctx.translate(x,160);ctx.scale(-.9,.9);let step=t*4.5,amp=1-a;
    walkingLeg(ctx,.32*Math.sin(step)*amp,.35*Math.max(0,Math.cos(step))*amp,'#9a825f');ctx.save();ctx.translate(-10,0);walkingLeg(ctx,-.32*Math.sin(step)*amp,.35*Math.max(0,-Math.cos(step))*amp,'#b6a180');ctx.restore();
    shape(ctx,'M-20 -61 Q-4 -69 15 -58 L24 12 L-27 12 Z','#a99375',ink,1.5);walkingArm(ctx,-.27*Math.sin(step)*amp,'#b09b79');profileHead(ctx,-3,-90,.9);ctx.restore();
    if(showContext){for(let i=0;i<3;i++){let age=(t*.7+i*.32)%1;let sx=211+age*53,sy=78;ctx.globalAlpha=(1-age)*.7;shape(ctx,`M${sx} ${sy-8} q12 8 0 16`,null,'#f4cc9e',2);ctx.globalAlpha=1;}}
  }
  function goodFortune(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,125,8,'#111d1688');}
    const a=settle(t,1.8), y=78+28*a;
    shape(ctx,'M207 195 L393 195 L405 216 L195 216 Z','#bd9c75',copper,2);
    shape(ctx,'M209 216 L233 216 L226 249 L207 249 Z M367 216 L391 216 L393 249 L374 249 Z','#a7845e',copper,1.4);
    ellipse(ctx,300,187,78,12,'#7f8161');shape(ctx,'M222 187 Q234 216 300 213 Q366 216 378 187 Z','#8c9375',copper,1.8);
    ctx.save();ctx.translate(300,y);
    shape(ctx,'M-26 55 L-22 -12 L0 -55 L22 -12 L26 55 Z','#9db5a0','#d7e2c3',2);
    shape(ctx,'M-14 -9 L0 -39 L14 -9 L15 42 L-15 42 Z',null,'#c4d0a7',1.2);ellipse(ctx,0,34,4.5,4.5,'#7c987f');
    ctx.restore();
    shape(ctx,`M65 ${y+99} Q140 ${y+71} 252 ${y+40} L259 ${y+63} Q141 ${y+109} 65 ${y+127} Z M535 ${y+99} Q460 ${y+71} 348 ${y+40} L341 ${y+63} Q459 ${y+109} 535 ${y+127} Z`,'#c9b79a',ink,1.35);
    for(let sign of [-1,1]){ctx.save();ctx.translate(300+sign*28,y+43);ctx.scale(-sign,1);shape(ctx,'M-18 5 Q-14 -8 -3 -12 Q5 -17 12 -13 L20 -6 Q23 1 16 4 L5 -1 L13 8 Q16 14 9 18 L-5 18 Q-13 16 -18 12 Z',skin,ink,1.1);for(let k=0;k<3;k++)shape(ctx,`M${1-k*4} ${5+k*3} l8 -2`,null,'#9d765a',1);ctx.restore();}
  }
  function crossChamber(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M69 69 L532 69 L555 244 L45 244 Z','#7b7055','#be9e79',1.5);for(let i=0;i<20;i++)shape(ctx,`M${65+i*24} ${103+(i*31)%116} l12 3`,null,'#a48b65',1);}
    const P='M244 35 L356 35 L356 85 L451 85 L451 215 L356 215 L356 265 L244 265 L244 215 L149 215 L149 85 L244 85 Z';
    shape(ctx,P,'#4c4132','#d7bb8f',5);
    shape(ctx,'M244 35 L356 35 L348 47 L252 47 Z M356 85 L451 85 L439 99 L348 99 Z M451 85 L451 215 L439 203 L439 99 Z M356 215 L356 265 L348 253 L348 203 Z M244 265 L244 215 L252 203 L252 253 Z M149 215 L149 85 L161 99 L161 203 Z M149 85 L244 85 L252 99 L161 99 Z M244 35 L244 85 L252 99 L252 47 Z','#9f8565','#dbc39b',1.3);
    for(let i=0;i<6;i++)shape(ctx,`M${168+i*14} 99 L${168+i*14} 203 M${364+i*13} 99 L${364+i*13} 203`,null,'#7d694f',1.2);
    const a=Math.min(1,t/2.9),p=a*a*(3-2*a),y=144;
    ctx.save();ctx.translate(74*(1-p),-49*(1-p));ctx.translate(300,y);ctx.rotate(.33*(1-p));ctx.translate(-300,-y);
    shape(ctx,`M271 ${y-51} L328 ${y-51} L339 ${y+48} L261 ${y+48} Z`,'#b49368','#ead0a0',2.3);
    shape(ctx,`M279 ${y-42} L321 ${y-42} L328 ${y+39} L272 ${y+39} Z`,'#9a7a55','#d5b68a',1.1);shape(ctx,`M274 ${y-12} L326 ${y-12} M273 ${y+18} L328 ${y+18}`,null,'#d6b690',1.5);
    if(showContext&&a<.88){shape(ctx,'M281 108 L260 60 M320 108 L343 60 M281 180 L260 231 M320 180 L343 231',null,'#dcc399',2);}
    ctx.restore();
  }

  function permissionGate(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,195,7,'#14201988');}
    // The household owner opens the gate for the visitor.
    shape(ctx,'M242 249 L242 55 L365 55 L365 249 L349 249 L349 72 L258 72 L258 249 Z','#b3946e',copper,2);
    shape(ctx,'M220 55 L303 18 L388 55 Z','#7b8c73',copper,1.6);
    let f=settle(t,1.7),w=68-48*f;
    shape(ctx,`M258 76 L${258+w} ${78+20*f} L${258+w} ${247-9*f} L258 249 Z`,'#ab8660','#e3c395',2);
    for(let i=1;i<5;i++)shape(ctx,`M${258+i*w/5} ${79+20*f*i/5} L${258+i*w/5} ${247-9*f*i/5}`,null,'#775b43',1.6);
    ellipse(ctx,256+w-8,166,4,5,copper);
    frontFigure(ctx,221,173,.83,.19,'#b9a584');shape(ctx,`M239 119 Q258 136 ${250+w} 163`,null,'#b9a584',12);ellipse(ctx,250+w,163,7,5,skin);
    ctx.save();ctx.translate(473-165*settle(t,2.9),169);ctx.scale(-.87,.87);let a=1-settle(t,2.2),p=t*4;
    walkingLeg(ctx,.35*Math.sin(p)*a,.32*Math.max(0,Math.cos(p))*a,'#9f896a');ctx.save();ctx.translate(-8,0);walkingLeg(ctx,-.35*Math.sin(p)*a,.32*Math.max(0,-Math.cos(p))*a,'#b4a17f');ctx.restore();
    shape(ctx,'M-18 -60 Q-4 -68 14 -57 L24 11 L-26 11 Z','#a69777',ink);walkingArm(ctx,.14*Math.sin(p)*a,'#a69777');profileHead(ctx,-3,-90,.9);ctx.restore();
  }
  function earthStake(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M67 201 Q300 186 533 201 L551 268 L49 268 Z','#947a57','#c2a77e',1.6);
      for(let i=0;i<19;i++)shape(ctx,`M${58+i*26} ${212+i%4*11} l14 -2`,null,'#745c41',1.1);}
    const p=settle(t,1.75),y=105+55*p;
    ctx.save();ctx.translate(300,y);shape(ctx,'M-12 -68 L10 -70 L12 66 L0 94 L-12 66 Z','#b58f62','#e4c99a',2.3);
    shape(ctx,'M-4 -61 L-4 61 M5 -58 L4 54',null,'#775b45',1.7);shape(ctx,'M-73 -10 L66 -10 L66 5 L-73 5 Z','#a67f59',copper,1.5);ctx.restore();
    if(showContext){shape(ctx,`M455 ${y-73} Q392 ${y-80} 323 ${y-69} L322 ${y-45} Q393 ${y-45} 455 ${y-50} Z`,'#d1bfa4',ink,1.3);
      ctx.save();ctx.translate(300,y-54);shape(ctx,'M20 -14 Q2 -25 -11 -14 L-18 2 Q-18 16 -6 19 L10 18 Q22 16 25 8 L28 -5 Z',skin,ink,1.3);for(let i=0;i<4;i++)shape(ctx,`M${-11+i*7} -8 l1 17`,null,'#986e51',1.1);ctx.restore();
      if(p>.75){for(let i=0;i<5;i++)ellipse(ctx,285+i*8,203+Math.sin(t*4+i)*2,2.6,1.8,'#d9bf91');}}
  }
  function ancientHandle(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,170,8,'#111d1766');
      shape(ctx,'M156 220 L444 220 L469 244 L131 244 Z','#a88a62','#d7b78b',2);}
    // Historical form display: a wooden handle in an exhibit. No reconstruction.
    const x=300, y=150+8*Math.sin(t*1.7);ctx.save();ctx.translate(x,y);ctx.rotate(-.30+.45*settle(t,2.1));
    shape(ctx,'M-18 -99 Q0 -109 18 -99 L17 90 Q0 104 -17 90 Z','#b78c62','#ddbb8f',2);
    shape(ctx,'M-7 -90 L-7 87 M6 -87 L5 85',null,'#916a4c',1.5);
    ellipse(ctx,0,-92,22,12,'#9da58c');ctx.strokeStyle='#c4cbb0';ctx.lineWidth=1.6;ctx.stroke();
    shape(ctx,'M-31 65 Q0 72 31 65 L29 77 Q0 84 -29 77 Z','#a1ac92',copper,2);
    ctx.restore();
    if(showContext){let a=settle(t,1.3);shape(ctx,`M451 193 Q403 178 ${345-18*a} ${167-26*a} L${329-18*a} ${174-17*a} Q400 207 451 221 Z`,'#d4c4a7',ink,1.5);ellipse(ctx,329-18*a,174-17*a,11,7,skin);}
  }
  function adultHairpin(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M-20 251 L620 251',null,'#bba47b44',1.7);}
    shape(ctx,'M228 290 Q235 224 268 211 L332 211 Q365 224 372 290 Z','#b6a280',copper,1.6);
    shape(ctx,'M282 198 L318 198 L321 224 L279 224 Z',skin,ink,1.3);
    shape(ctx,'M244 133 Q244 84 298 81 Q355 81 356 134 L353 174 Q342 211 300 214 Q258 211 247 174 Z',skin,ink,2);
    shape(ctx,'M246 154 Q230 130 240 101 Q247 61 280 55 Q295 38 321 55 Q356 66 362 103 L354 151 Q340 103 331 103 Q312 92 279 108 Q256 107 246 154 Z','#3f4639',copper,1.6);
    ellipse(ctx,299,49,28,22,'#42483c');shape(ctx,'M281 53 Q299 41 317 53 M272 67 Q297 53 329 67',null,'#857960',1.7);
    shape(ctx,'M267 149 L282 148 M318 148 L333 149 M299 150 L294 168 L302 170 M285 190 Q300 197 315 190',null,'#615846',1.8);shape(ctx,'M287 181 Q292 175 300 178 Q308 175 313 181 M273 221 L300 260 L327 221',null,'#7b654e',2);
    const x=205+55*settle(t,1.8),y=54;
    shape(ctx,`M${x} ${y} L${x+81} ${y}`,null,'#d8b88a',5);ellipse(ctx,x-3,y,6,7,copper);
    if(showContext&&t<2.4){shape(ctx,`M55 97 Q135 86 ${x-12} 53 L${x-7} 69 Q139 116 55 128 Z`,'#cdbb9e',ink,1.5);
      ctx.save();ctx.translate(x-10,56);shape(ctx,'M-12 -9 Q5 -20 15 -10 L17 -2 Q14 6 5 6 L-2 13 Q-8 17 -15 10 Z',skin,ink,1.2);ctx.restore();}
  }
  function seedlingPlot(ctx,t,showContext){
    if(showContext)backdrop(ctx);
    shape(ctx,'M120 82 L481 82 L532 243 L68 243 Z','#9e8057','#d3b88d',2);
    shape(ctx,'M120 82 L481 82 L532 243 L68 243 Z M300 82 L300 243 M96 164 L508 164',null,'#e2c9a3',5);
    for(let j=0;j<2;j++)for(let i=0;i<3;i++){let x=172+i*128,y=139+j*82;
      if(showContext)ellipse(ctx,x,y,38,8,'#735d45');
      const a=.34+.66*settle(t,2.3),h=(31+3*(i+j))*a;
      shape(ctx,`M${x} ${y} Q${x+Math.sin(t*3+i)*3} ${y-h*.55} ${x} ${y-h}`,null,'#adcb8e',3);
      shape(ctx,`M${x} ${y-h*.45} Q${x-39*a} ${y-h-19*a} ${x-42*a} ${y-h+11*a} Q${x-23*a} ${y-h*.3} ${x} ${y-h*.45} Z M${x} ${y-h*.62} Q${x+39*a} ${y-h-15*a} ${x+42*a} ${y-h+13*a} Q${x+23*a} ${y-h*.35} ${x} ${y-h*.62} Z`,'#9fbf83','#c3d5a4',1.3);
    }
  }
  function cannotRestore(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,249,156,8,'#111b1666');}
    // Broken pottery pieces meet unsuccessfully, then separate.
    const p=Math.sin(Math.PI*Math.min(1,t/3.3)),dx=52-39*p;
    ctx.save();ctx.translate(-dx,0);
    shape(ctx,'M198 76 Q225 53 300 64 L277 97 L300 123 L269 154 L290 186 L272 220 Q220 209 204 174 Q188 133 198 76 Z','#c09c70','#e3c59d',2.2);
    shape(ctx,'M201 109 Q233 120 283 105 M199 157 Q228 171 270 154 M217 186 Q246 199 282 188',null,'#826848',2);ctx.restore();
    ctx.save();ctx.translate(dx,0);
    shape(ctx,'M300 64 Q375 53 402 76 Q412 133 396 174 Q380 209 328 220 L310 186 L331 154 L300 123 L323 97 Z','#d1ac7b','#ead0aa',2.2);
    shape(ctx,'M317 105 Q367 120 399 109 M330 154 Q372 171 401 157 M318 188 Q354 199 383 186',null,'#886947',2);ctx.restore();
    if(showContext){for(let i=0;i<4;i++)shape(ctx,`M${274+18*i} ${228+Math.sin(i)*5} l6 -6 7 7 -7 4 Z`,'#c8a17b','#e0bf95',1);
      for(let sign of [-1,1]){ctx.save();ctx.translate(300+sign*(95+dx),145);ctx.scale(-sign,1);shape(ctx,'M-175 6 Q-98 -10 -35 -7 L-22 11 L-35 26 Q-101 24 -175 35 Z','#d4bfa4',ink,1.4);shape(ctx,'M-35 -8 Q-12 -21 2 -6 L8 7 L4 17 L-6 18 L-7 24 L-18 28 L-35 24 Z',skin,ink,1.2);ctx.restore();}}
  }
  function flowerCalyx(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M72 261 Q300 247 528 261',null,'#e1cda158',1.1);}
    ctx.save();ctx.translate(300,172);ctx.rotate(.07*Math.sin(t*2.4));
    shape(ctx,'M-6 70 L-4 0 L6 -1 L8 70 Z','#86aa77','#b8cf96',1.3);
    shape(ctx,'M0 44 Q-63 9 -92 33 Q-49 53 0 48 M4 57 Q50 25 81 46 Q52 63 4 60','#789d74','#b5cc98',1.4);
    const p=.8+.2*settle(t,2.3);
    if(showContext){
      for(let i=0;i<5;i++){ctx.save();ctx.rotate((i-2)*.47);ctx.scale(p,p);
        shape(ctx,'M0 2 Q-69 -22 -45 -94 Q-13 -122 15 -93 Q39 -45 0 2 Z','#ddb2a0','#f0d0bc',2);ctx.restore();}
      ellipse(ctx,0,-50,23,12,'#dca87b');
    }else{
      shape(ctx,'M-42 -21 Q0 -60 42 -21 Q24 -5 0 8 Q-24 -5 -42 -21 Z','#c3ac88','#dfc3a0',1.6);
    }
    // Sepals embrace the base and taper outwards in the open flower.
    shape(ctx,'M-5 7 Q-43 -9 -55 -43 Q-18 -35 -3 -16 Q0 -38 1 -47 Q19 -20 5 7 Q35 -14 57 -35 Q40 3 5 12 Z','#96bc84','#e2d09f',2);
    ctx.restore();
  }
  function squareTown(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M83 59 L517 59 L552 245 L48 245 Z','#8b7758','#bd9d79',1.5);shape(ctx,'M300 0 L300 300 M65 150 L540 150',null,'#a28f6855',1.4);}
    const p=settle(t,1.8);ctx.save();ctx.translate(300,153+(1-p)*11);ctx.scale(.79+.19*p,.82+.18*p);
    shape(ctx,'M-142 -103 L142 -103 L142 103 L-142 103 Z','#a88e68','#e0c29a',3);
    shape(ctx,'M-116 -77 L116 -77 L116 77 L-116 77 Z','#635c47','#dec299',2);
    shape(ctx,'M-142 -103 L142 -103 L116 -77 L-116 -77 Z M-142 103 L-116 77 L116 77 L142 103 Z M-142 -103 L-116 -77 L-116 77 L-142 103 Z M142 -103 L116 -77 L116 77 L142 103 Z','#9d7c58','#dbc09b',1.5);
    shape(ctx,'M-13 -79 L-13 79 M13 -79 L13 79 M-115 -11 L116 -11 M-115 11 L116 11',null,'#bfa583',2);
    shape(ctx,'M-15 105 L15 105 L15 79 L-15 79 Z','#5e5a46','#d0b48c',1.4);
    for(let j=0;j<2;j++)for(let i of [-1,1]){let x=i*62,y=j?41:-41;
      shape(ctx,`M${x-36} ${y-14} L${x-31} ${y+27} L${x+35} ${y+27} L${x+39} ${y+9} L${x+36} ${y-19} Z`,'#715d46',copper,1.2);shape(ctx,`M${x-36} ${y-21} L${x+36} ${y-21} L${x+31} ${y+19} L${x-31} ${y+19} Z`,'#b19a74',copper,1.4);shape(ctx,`M${x-32} ${y-21} L${x} ${y-2} L${x+32} ${y-21} M${x-31} ${y+19} L${x} ${y-2} L${x+31} ${y+19}`,null,'#715d46',1.4);for(let k=0;k<5;k++)shape(ctx,`M${x-25+k*12} ${y-19} L${x-25+k*12} ${y-9} M${x-25+k*12} ${y+8} L${x-25+k*12} ${y+17}`,null,'#8e7657',.9);}
    if(showContext){const y=114-55*settle(t,2.5);ellipse(ctx,0,y,3.6,6,'#efddbb');ctx.strokeStyle='#a18c6a';ctx.stroke();}
    ctx.restore();
  }

  function listenVoices(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M71 243 L527 243 L544 274 L56 274 Z','#a5966a60','#bca477',1.2);}
    // Two mouths speak alternately; a large near-side listener's ear receives both.
    const first=t<1.65;
    discussionPerson(ctx,112,160,.82,1,t,{color:'#b6bea3',talk:first?.62+.31*Math.sin(t*10):0,gesture:first});
    discussionPerson(ctx,208,213,.73,1,t,{color:'#c8a879',talk:first?0:.65+.30*Math.sin(t*9),gesture:!first});
    ctx.save();ctx.translate(433,179);ctx.scale(-1,1);
    const lean=softstepSpeech(t,.2,2.2);
    shape(ctx,'M-77 80 Q-85 18 -38 -18 Q-7 -36 30 -18 Q75 -5 80 80 Z','#d5c6a7',ink,2.0);
    shape(ctx,'M-32 -18 L15 32 L45 -16 M-60 57 Q0 68 54 55',null,'#a08b6b',2.0);
    ctx.save();ctx.translate(-10-5*lean,-65);ctx.rotate(.09*lean);dialogueHead(ctx,0,0,2.22,1,0,true);ctx.restore();
    ctx.restore();
    if(first)speechWaves(ctx,133,101,t,1,207,.89);else speechWaves(ctx,227,159,t,1,111,.89);
  }
  function inspectPottery(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M75 251 L527 251',null,'#d5b78544',2);}
    // A seated potter holds a real vessel; face tilts closer and rotates the pottery in the hand.
    discussionPerson(ctx,223,174,1.25,1,t,{color:'#b2baa0',talk:0,gesture:false});
    const inspect=softstepSpeech(t,.25,2.45),x=332-21*inspect,y=191-39*inspect,rot=.23-.47*inspect;
    shape(ctx,`M202 132 Q225 127 243 144 L${x-21} ${y-12} L${x-19} ${y+3} L269 179 L222 160 Z`,'#b7bea1',ink,1.6);
    ellipse(ctx,x-17,y-3,10,7,skin);
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);
    const clay=ctx.createLinearGradient(-23,-36,31,41);clay.addColorStop(0,'#e0bc8d');clay.addColorStop(.55,'#b08455');clay.addColorStop(1,'#79533a');
    shape(ctx,'M-18 -38 L18 -38 L15 -20 Q40 -3 30 27 Q27 42 0 43 Q-28 41 -31 26 Q-38 -7 -15 -20 Z',clay,'#e2bf8d',1.9);
    ellipse(ctx,0,-38,19,6,'#725540');ellipse(ctx,0,-38,13.6,3.4,'#3b3d2e');
    shape(ctx,'M-30 7 Q0 13 30 7 M-28 20 Q0 28 28 20',null,'#eec996',1.8);
    for(let i=0;i<5;i++)shape(ctx,`M${-23+i*11} 12 l5 7 l5 -7`,null,'#ddbd8e',1.2);
    ctx.restore();
    const hx=x+17,hy=y+27;
    shape(ctx,`M228 159 Q247 164 251 184 L${hx-5} ${hy-6} L${hx+5} ${hy+7} L258 211 L239 198 Z`,'#d6c5a2',ink,1.4);ellipse(ctx,hx,hy,9,6,skin);
    if(showContext){
      ctx.save();ctx.strokeStyle='#eac58b9e';ctx.setLineDash([5,7]);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(246,72);ctx.lineTo(x,y-38);ctx.stroke();ctx.restore();
    }
  }
  function bindHairWife(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,118,8,'#13201b70');shape(ctx,'M190 250 L405 250 L425 265 L172 265 Z','#8e8062','#bba477',1.2);}
    // Seated person with visibly long hair; both hands gather and bind it.
    shape(ctx,'M248 199 Q281 183 328 198 Q360 209 378 235 L237 242 Q219 224 248 199 Z','#b0a782',ink,1.8);
    shape(ctx,'M269 125 Q297 106 320 129 L344 202 Q307 217 251 201 L254 157 Z','#ccb9a2',ink,1.7);
    shape(ctx,'M265 166 Q301 178 337 164 M280 132 L318 164',null,'#9f886a',1.3);
    const bind=softstepSpeech(t,.25,2.35),hx=300,hy=84;
    // Long hair is attached to the scalp and progressively gathers at nape.
    const hairBottom=189-64*bind;
    shape(ctx,`M273 62 Q277 39 299 39 Q332 40 335 70 Q339 93 330 112 L${335-16*bind} ${hairBottom} Q306 ${hairBottom+5} ${270+13*bind} ${hairBottom-4} L272 108 Z`,'#3e4b3a','#a29676',1.8);
    for(let i=0;i<6;i++)shape(ctx,`M${279+i*9} ${68+i%2*2} Q${270+i*11} 107 ${283+i*6} ${hairBottom-4}`,null,'#6d7159',1.2);
    profileHead(ctx,304,82,1.04);
    // Overlaid long locks at back, so gathering motion reads as her own hair.
    shape(ctx,`M281 62 Q268 96 281 139 L${286+7*bind} ${hairBottom} L${303+7*bind} ${hairBottom} Q286 101 295 59 Z`,'#3d4b3b','#a29676',1.1);
    const ly=135-29*bind,ry=132-27*bind,lx=268+15*bind,rx=336-24*bind;
    shape(ctx,`M273 135 Q251 144 245 132 L${lx-7} ${ly-5} L${lx+6} ${ly+7} L264 158 L279 153 Z`,'#d2c2ab',ink,1.6);
    shape(ctx,`M317 135 Q339 144 350 127 L${rx+5} ${ry-5} L${rx-5} ${ry+7} L339 159 L324 153 Z`,'#d5c4ab',ink,1.6);
    ellipse(ctx,lx,ly,8,5.8,skin);ellipse(ctx,rx,ry,8,5.8,skin);
    if(bind>.25){
      const y=hairBottom-19;
      shape(ctx,`M287 ${y} Q300 ${y+6} 318 ${y} M289 ${y+3} Q300 ${y+9} 315 ${y+3} M298 ${y+8} l-7 9 M304 ${y+8} l8 7`,null,'#e6b887',3.1);
    }
  }
  function appointRuler(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M81 241 V48 H519 V241 M77 48 H523',null,'#b3a47c80',5);
      shape(ctx,'M63 43 L299 15 L537 43 L520 51 L80 51 Z','#827552','#b7a275',1.6);
      shape(ctx,'M147 229 L312 229 L331 250 H128 Z','#ad956a','#c9b383',1.4);
      shape(ctx,'M147 205 L304 205 L312 229 H147 Z','#b7a377','#d0ba8a',1.5);
    }
    discussionPerson(ctx,208,145,1.03,1,t,{color:'#a2ae89',talk:.5+.4*Math.sin(t*8),gesture:false});
    discussionPerson(ctx,397,190,1.00,-1,t,{color:'#d2c3a2',talk:0,gesture:false});
    const offer=softstepSpeech(t,.30,2.40),x=292+28*offer,y=143+23*offer;
    // Bamboo slip packet visibly travels from giver's fingers to the recipient's waiting hands.
    ctx.save();ctx.translate(x,y);ctx.rotate(-.11+.24*offer);
    for(let i=0;i<6;i++){shape(ctx,`M${i*8-24} -24 l6 0 l0 47 l-6 0 Z`,'#bd9e6d','#654f32',.8);for(let n=0;n<4;n++)shape(ctx,`M${i*8-22} ${n*9-15} l2 2 l-2 3`,null,'#6c573f',.8);}
    shape(ctx,'M-27 -11 H26 M-27 12 H26',null,'#dfbb82',1.8);ctx.restore();
    const g=x-30,h=y+6,r=x+30;
    shape(ctx,`M208 112 Q230 112 239 135 L${g} ${h-6} L${g} ${h+6} L245 155 L219 145 Z`,'#aeb797',ink,1.5);ellipse(ctx,g,h,8,5,skin);
    shape(ctx,`M397 164 Q379 157 366 178 L363 180 L${r} ${h-6} L${r} ${h+6} L355 193 L380 193 Z`,'#d6c4a4',ink,1.5);ellipse(ctx,r,h,8,5,skin);
  }
  function answerThenGo(ctx,t,showContext){
    // A speaking host points at a gate; a woman proceeds in that direction.
    const move=softstepSpeech(t,1.0,3.1),x=260+134*move;
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M326 244 L538 244 L512 268 H184 Z','#796f50','#b7a57c',1.6);
    }
    shape(ctx,'M443 118 L498 79 L552 118 L544 125 L498 94 L451 125 Z','#9a8b62','#d0bd8c',1.5);
    shape(ctx,'M454 120 H542 V242 H454 Z','#aa9368','#d5b987',1.4);
    shape(ctx,'M474 149 H522 V242 H474 Z','#3b4b39','#6f7957',1.3);
    shape(ctx,'M452 241 H542',null,'#dcc18a',2.2);
    queueFigure28(ctx,124,170,.98,1,t,false,'#a6b597');
    shape(ctx,'M116 120 Q133 110 143 127 L199 108 L204 120 L161 144 L137 141 Z','#b2bda0',ink,1.5);ellipse(ctx,202,114,7,5,skin);
    const walk=t>1&&t<3.12;
    queueFigure28(ctx,x,177,.91,t<.78?-1:1,t,walk,'#e0c5a4');
    // Long sash and tied hair make the woman distinct while she turns around.
    const side=t<.78?-1:1;
    shape(ctx,`M${x-10*side} 100 Q${x-23*side} 94 ${x-24*side} 105 Q${x-28*side} 121 ${x-18*side} 133 L${x-12*side} 129 Q${x-18*side} 109 ${x-10*side} 100 Z`,'#3c4d3c',ink,1.1);
    if(t<1.10)speechWaves(ctx,148,96,t,1,70,.9);
  }
  function carryResponsibility(ctx,t,showContext){
    const march=softstepSpeech(t,.09,3.35),x=191+135*march;
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M0 177 L108 104 L216 170 L355 85 L475 168 L600 127 V255 H0 Z','#50674e','#84956f',1.6);
      shape(ctx,'M0 268 L225 249 Q354 180 600 202 V299 H0 Z','#8b7854','#c7af7d',2);
      for(let i=0;i<4;i++){ellipse(ctx,65+i*80,266-i*6,9,3,'#594e39');}
    }
    const bob=2*Math.abs(Math.sin(t*6.4));
    queueFigure28(ctx,x,167-bob,.98,1,t,true,'#bdc2a2');
    // Heavy sack slung over shoulder and resting on his back, attached by straps.
    const y=123-bob,mat=ctx.createLinearGradient(x-65,y-40,x+3,y+53);
    mat.addColorStop(0,'#d9ba86');mat.addColorStop(.65,'#b79968');mat.addColorStop(1,'#7c6548');
    shape(ctx,`M${x-45} ${y-41} Q${x-64} ${y-21} ${x-66} ${y+8} Q${x-77} ${y+35} ${x-48} ${y+53} Q${x-16} ${y+54} ${x-6} ${y+31} L${x-5} ${y-11} Q${x-7} ${y-30} ${x-34} ${y-40} Z`,mat,'#e2bf8a',1.8);
    shape(ctx,`M${x-47} ${y-30} q15 15 15 57 M${x-57} ${y+10} q9 14 8 27 M${x-38} ${y-40} l7 -12 l13 4 l-4 12`,null,'#8f714c',2.2);
    shape(ctx,`M${x-29} ${y-32} Q${x+14} ${y-40} ${x+7} ${y+15} L${x-2} ${y+29}`,null,'#e1bd85',5.3);
    const hx=x+11,hy=y-2;
    shape(ctx,`M${x-4} ${y-1} Q${x+4} ${y+12} ${x+25} ${y+12} L${hx+8} ${hy-6} L${hx-3} ${hy} L${x+5} ${y+28} L${x-10} ${y+7} Z`,'#c2c8aa',ink,1.6);ellipse(ctx,hx,hy,8,6,skin);
  }

  // Constructive travel directions: a marked city is the destination, not an attacking force.
  function journeyGoal(ctx,t,showContext){
    if(showContext){backdrop(ctx);
      shape(ctx,'M0 196 Q73 111 153 157 Q223 105 275 158 Q354 96 417 170 Q529 117 600 185 V300 H0 Z','#465548',null);
      shape(ctx,'M0 225 Q93 182 207 213 Q316 159 414 206 Q515 173 600 229 V300 H0 Z','#62684b',null);
      shape(ctx,'M222 300 Q227 230 319 165 L376 151 Q308 227 340 300 Z','#a18b65','#bfa97d',1.2);
      for(let i=0;i<8;i++)ellipse(ctx,130+i*52,240+Math.sin(i*2)*17,10,1.7,'#c1b18244');
    }
    // The settlement's walled silhouette serves as the visible goal throughout.
    ctx.save();ctx.translate(372,114);
    shape(ctx,'M-58 48 H64 V-2 H-58 Z','#927c58',ink,1.8);
    shape(ctx,'M-58 -2 L-58 -12 H-42 V-2 H-23 V-12 H-7 V-2 H12 V-12 H28 V-2 H48 V-12 H64 V-2','#b09b6e',ink,1.6);
    shape(ctx,'M-19 48 V23 Q0 -5 20 23 V48Z','#34493e',ink,1.5);
    shape(ctx,'M-4 -12 V-49 H23 L23 -12','#bd9f6b',ink,1.8);
    shape(ctx,'M-18 -48 L10 -64 L38 -48 Z','#91694b','#d6b486',1.7);
    for(let i=0;i<6;i++)shape(ctx,`M${-57+i*20} 9 v9 M${-47+i*20} 22 v9`,null,'#6d674c',1.2);
    ctx.restore();
    const p=settle(t,2.85),x=208+112*p,y=245-46*p,step=Math.sin(t*9.3);
    if(showContext){for(let i=0;i<5;i++){const q=i*.18;if(q<p)ellipse(ctx,208+112*q+8*(i%2?1:-1),253-46*q,5,2.4,'#695741');}}
    ctx.save();ctx.translate(x,y);ctx.scale(.75-.14*p,.75-.14*p);
    walkingLeg(ctx,.46*step,.18*(1+step),'#bca07d');ctx.save();ctx.translate(-7,0);walkingLeg(ctx,-.46*step,.18*(1-step),'#a58b70');ctx.restore();
    shape(ctx,'M-18 -63 Q0 -68 20 -53 L29 9 L-26 9 L-26 -36 Z','#dfcdb0',ink,1.6);
    shape(ctx,'M-23 -18 L25 -18 L26 -12 L-24 -10 Z','#af8b5c',ink,1);
    profileHead(ctx,5,-87,1);walkingArm(ctx,.38*step,'#dfcdb0');
    // Travelling bundle on shoulder; visible non-military journey.
    ellipse(ctx,-24,-54,19,28,'#b19a77');shape(ctx,'M-20 -79 Q-26 -57 -18 -28 M-37 -53 L-10 -53',null,'#7d6a4c',2.1);
    ctx.restore();
  }
  function reachShelter(ctx,t,showContext){
    // Close-up foot arriving at the threshold of a cave (different viewpoint to 出).
    if(showContext){backdrop(ctx);shape(ctx,'M29 260 L105 214 L191 187 L434 189 L565 252 V300 H29 Z','#776e58',null);
      for(let i=0;i<10;i++)ellipse(ctx,65+i*51,275+Math.sin(i*1.8)*9,7,2.7,'#96856b');}
    const rock=ctx.createLinearGradient(145,43,440,236);rock.addColorStop(0,'#ad9b7e');rock.addColorStop(.38,'#897d66');rock.addColorStop(1,'#4e5b4e');
    shape(ctx,'M153 219 L168 123 L210 60 L274 34 L346 42 L409 87 L451 219 L412 236 H187 Z',rock,ink,2.3);
    shape(ctx,'M246 225 V148 Q246 112 282 97 Q324 90 351 117 Q371 139 373 171 L373 225 Z','#172920',ink,2);
    shape(ctx,'M166 137 L220 100 L245 46 M212 61 L246 100 M371 56 L352 117 M408 86 L380 135 L431 161 M178 196 L232 185',null,'#c7b78b69',2.3);
    const p=settle(t,2.75),x=166+128*p,y=202-31*p,step=Math.sin(t*9);
    // A full body with alternating feet on the ground, entering the cave mouth.
    ctx.save();ctx.translate(x,y);ctx.scale(.82-.14*p,.82-.14*p);
    walkingLeg(ctx,.45*step,.25*(1+step),'#b4a285');
    ctx.save();ctx.translate(-9,0);walkingLeg(ctx,-.45*step,.25*(1-step),'#d7c7a7');ctx.restore();
    shape(ctx,'M-18 -63 Q0 -68 20 -53 L29 8 L-26 8 L-26 -36 Z','#d8c5a0',ink,1.6);
    shape(ctx,'M-23 -18 L25 -18 L26 -12 L-24 -10 Z','#a9885c',ink,1);
    profileHead(ctx,5,-87,1);walkingArm(ctx,.35*step,'#d8c5a0');
    ctx.restore();
    if(showContext){for(let i=0;i<5;i++){const z=i*.15;if(z<p){ctx.save();ctx.translate(156+122*z,269-38*z);ctx.rotate(.45);ellipse(ctx,0,0,8,3.4,'#403e32');ctx.restore();}}}
  }
  function smallWorkLamp28(ctx,x,y,t){
    ctx.save();ctx.translate(x,y);
    ellipse(ctx,0,15,23,6,'#79664a');shape(ctx,'M-22 2 Q0 15 22 2 L15 14 Q0 20 -15 14Z','#98845f',ink,1.5);ellipse(ctx,0,1,22,6,'#d0ac72');ellipse(ctx,0,1,15,4,'#67583b');
    shape(ctx,'M-3 1 L-1 -13',null,'#68513a',2);
    const s=Math.sin(t*7.8+x)*2.5;
    shape(ctx,`M-10 -9 Q-16 -21 ${-3+s} -38 Q${12+s} -24 10 -12 Q7 -4 0 -3 Q-8 -4 -10 -9Z`,'#daa963','#edc98f',1.2);
    shape(ctx,`M-4 -7 Q-7 -18 ${1+s*.4} -25 Q8 -15 5 -7Z`,'#f5d8a0');
    ctx.restore();
  }
  function sewByLamplight(ctx,t,showContext){
    if(showContext){backdrop(ctx);const a=ctx.createRadialGradient(301,144,10,300,147,225);a.addColorStop(0,'#e9b67323');a.addColorStop(1,'#e9b67300');ctx.fillStyle=a;ctx.fillRect(0,0,600,300);shape(ctx,'M100 228 H500 L478 263 H122Z','#746348','#bb9e73',1.7);}
    smallWorkLamp28(ctx,182,127,t);smallWorkLamp28(ctx,419,127,t);
    // Recognizable robe is sewn between two lights; sleeve, collar, hem and seams.
    shape(ctx,'M249 126 L204 159 L221 186 L255 168 L245 242 Q302 258 358 240 L346 169 L379 187 L397 157 L353 125 L331 114 L306 132 L278 114 Z','#d8c6a2',ink,2);
    shape(ctx,'M278 114 L307 133 L332 115 L324 156 L307 177 L289 151 Z','#99886e',ink,1.6);
    shape(ctx,'M307 177 L307 247 M249 234 Q305 243 357 233 M216 176 L245 158 M353 161 L388 178',null,'#9c825d',1.7);
    const p=settle(t,1.4),needleX=312,needleY=180+13*Math.sin(t*6.5);
    // One hand steadies the garment, the other guides the needle through fabric.
    shape(ctx,'M129 188 Q181 185 237 188 L280 199 L276 213 Q218 220 129 210Z','#b8a282',ink,1.8);ellipse(ctx,280,205,15,9,skin);
    for(let i=0;i<3;i++)shape(ctx,`M${270+i*7} 200 l3 10`,null,'#a37b5b',1);
    shape(ctx,`M470 188 Q418 175 365 165 L${needleX+15} ${needleY-12} L${needleX+11} ${needleY+3} Q395 205 470 211 Z`,'#c4aa8b',ink,1.8);
    ellipse(ctx,needleX+11,needleY-4,11,7,skin);
    shape(ctx,`M${needleX+12} ${needleY-10} L${needleX-3} ${needleY+8}`,null,'#554d41',3.1);
    shape(ctx,`M${needleX+12} ${needleY-10} L${needleX-3} ${needleY+8}`,null,'#f1e7c9',1.7);
    shape(ctx,`M${needleX} ${needleY+5} Q${335+15*Math.sin(t*5)} 207 307 214`,null,'#825d41',2.0);
    ellipse(ctx,261,234,10,6,'#b28d65');shape(ctx,'M250 232 L271 236 M252 229 L268 234 M257 229 L269 231',null,'#ead5a4',1.1);
    for(let i=0;i<6;i++){const k=180+i*10;if(k<192+43*p)shape(ctx,`M304 ${k} l7 4`,null,'#9c7956',1.4);}
  }
  function searchMetal(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M143 237 H463 L438 256 H170Z','#7a6950','#b99f74',1.6);}
    const p=settle(Math.max(0,t-.45),1.5),lift=settle(Math.max(0,t-1.8),1);
    // Shallow tray of mineral pieces, selected piece lifted and examined.
    shape(ctx,'M193 188 L221 229 Q308 248 396 229 L421 188Z','#ac9872',ink,2);ellipse(ctx,307,187,114,35,'#cca97b');ellipse(ctx,307,189,104,28,'#6c674c');
    const stones=[[242,180,14],[281,179,19],[348,183,15],[370,194,17],[255,201,18],[293,207,13],[332,207,16]];
    for(const [x,y,z] of stones){shape(ctx,`M${x-z} ${y+3} L${x-z*.6} ${y-z*.8} L${x+z*.3} ${y-z} L${x+z} ${y+2} L${x+z*.4} ${y+z*.55} L${x-z*.4} ${y+z*.6}Z`,'#858b78','#4e5f52',1.3);shape(ctx,`M${x-z*.6} ${y-z*.8} L${x} ${y} L${x+z*.3} ${y-z}`,null,'#bab49b',1);}
    const x=319+35*lift,y=174-85*lift;
    shape(ctx,`M${x-17} ${y+4} L${x-12} ${y-12} L${x+5} ${y-16} L${x+18} ${y-3} L${x+9} ${y+13} L${x-10} ${y+12}Z`,'#c7b789','#4d6759',1.6);shape(ctx,`M${x-12} ${y-12} L${x+2} ${y-2} L${x+5} ${y-16} M${x+2} ${y-2} L${x+9} ${y+13}`,null,'#f1d4a0',1.3);
    const hx=395-60*p+35*lift,hy=115+38*p-85*lift;
    shape(ctx,`M478 98 Q423 87 ${hx+14} ${hy-6} L${hx+12} ${hy+13} L470 130Z`,'#c7b08e',ink,1.9);
    shape(ctx,`M${hx+16} ${hy-6} Q${hx-5} ${hy-12} ${hx-14} ${hy+3} L${hx-11} ${hy+14} Q${hx-3} ${hy+12} ${hx+2} ${hy+6} L${hx+7} ${hy+13} L${hx+16} ${hy+10} Z`,skin,ink,1.6);
    // Second hand steadies the tray rather than floating beside it.
    shape(ctx,'M130 208 L204 211 L214 228 L133 230Z','#bba280',ink,1.6);ellipse(ctx,211,218,11,9,skin);
    if(showContext&&lift>.25){ctx.strokeStyle='#efd09877';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);ctx.stroke();}
  }
  function rainPrayer(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M0 226 Q104 201 201 220 Q323 197 435 222 Q524 204 600 228 V300 H0Z','#9a7c53',null);
      for(let i=0;i<12;i++)shape(ctx,`M${i*54} 250 l15 -12 11 8 -2 8 19 10 -8 10`,null,'#695541',1.5);
      for(let i=0;i<5;i++){const x=438+i*26;shape(ctx,`M${x} 236 q-4 -23 -5 -41 M${x-2} 215 l-10 -12 M${x-2} 217 l11 -15`,null,'#a99466',2);}
      ctx.save();ctx.globalAlpha=.25+.65*settle(t,2.5);shape(ctx,'M129 59 Q141 37 164 43 Q177 25 196 35 Q214 23 235 41 Q258 28 278 49 Q291 32 312 45 Q334 25 360 45 Q386 37 403 57 Q390 72 365 70 Q333 78 302 68 Q278 77 252 69 Q221 77 198 70 Q170 76 147 68 Z','#839c93','#a8b7a8',1.5);shape(ctx,'M158 59 Q208 53 242 61 Q302 53 363 62',null,'#536d64',1.7);ctx.restore();
    }
    // A low ritual table with ears of grain, offering and drum, visually tied to 《甫田》.
    shape(ctx,'M306 166 H392 V177 H306 Z M316 178 H327 V230 H316 Z M370 178 H381 V230 H370 Z','#a58d67',ink,1.8);
    ellipse(ctx,349,159,39,9,'#c2a36e');shape(ctx,'M322 159 Q329 173 349 172 Q372 172 378 159Z','#849277',ink,1.7);
    for(let i=0;i<7;i++){shape(ctx,`M${330+5*i} 161 l${-4+i} -30`,null,'#d7b56e',1.7);ellipse(ctx,326+6*i,131,3.5,6,'#e2bf7c');}
    const bow=settle(t,1.9);
    ctx.save();ctx.translate(243,216);
    shape(ctx,'M-28 5 Q-58 12 -44 32 Q-19 40 43 34 L49 26 L16 21 L8 4Z','#b8a17e',ink,1.7);
    shape(ctx,`M-25 -67 Q0 -70 17 -48 L${29+7*bow} 4 L-32 6 L-30 -38Z`,'#d7c5a4',ink,1.9);
    ctx.save();ctx.translate(5+18*bow,-82+9*bow);ctx.rotate(.38*bow);profileHead(ctx,0,0,.99);ctx.restore();
    shape(ctx,`M-19 -56 Q-1 -41 17 -33 L${33+9*bow} -51 L${39+9*bow} -42 L16 -22 L-23 -32Z`,'#e4d3b4',ink,1.6);
    shape(ctx,`M15 -45 L25 -31 L${36+9*bow} -48 L${42+9*bow} -39 L28 -21 L13 -31Z`,'#baa98a',ink,1.2);
    ellipse(ctx,39+9*bow,-46,7,9,skin);ellipse(ctx,43+9*bow,-46,6,8,skin);
    shape(ctx,'M-28 1 Q1 11 26 4',null,'#977e56',2.2);ctx.restore();
    if(showContext){ // Drum on a small wooden frame, not a depiction of supernatural causation.
      shape(ctx,'M154 182 L144 240 M199 182 L210 240 M145 226 H209',null,'#a0855c',4);
      shape(ctx,'M152 161 H199 V193 H152Z','#ae8859',ink,1.6);ellipse(ctx,176,160,24,8,'#d7b879');ellipse(ctx,176,194,24,6,'#845e47');for(let i=0;i<6;i++)ellipse(ctx,155+i*8,174,1.8,2,'#dfc28c');
    }
  }

  function sleeveRitual(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,143,12,'#17221a90');}
    // A low offering table and a moving, long-sleeved dancer demonstrate the historical gloss.
    shape(ctx,'M365 185 H455 L449 234 H373 Z','#786948','#bba478',1.6);
    shape(ctx,'M353 179 H466 V192 H353 Z','#b69b6b','#cfb987',1.5);
    shape(ctx,'M391 158 Q411 151 431 158 L427 177 H395 Z','#769077','#b9b88d',1.7);
    ellipse(ctx,411,158,20,6,'#9aad8a');
    const sway=8*Math.sin(t*2.6),cx=270+sway;
    ctx.save();ctx.translate(cx,172);ctx.rotate(.065*Math.sin(t*2.6));
    shape(ctx,'M-30 -6 Q-16 -15 3 -7 L25 34 L14 68 L-32 68 L-19 38 Z','#b4a889',ink,1.7);
    shape(ctx,'M-16 -67 Q0 -81 20 -62 L36 24 Q0 41 -35 25 Z','#c6b38f',ink,2);
    shape(ctx,'M-23 10 Q2 18 29 10 M-19 25 L-21 30 M8 25 L11 32',null,'#e1c79b',2);
    profileHead(ctx,0,-91,.92);
    const swing=Math.sin(t*2.3),lx=-92+10*swing,ly=-37-27*swing,rx=95+6*swing,ry=-42+28*swing;
    // Arms extend into wide, trailing sleeves whose outer ends flutter.
    shape(ctx,`M-23 -58 Q-44 -55 -55 -43 L${lx} ${ly-9} Q${lx-12} ${ly+17} ${lx-1} ${ly+37} Q-64 -3 -42 -23 L-21 -31 Z`,'#dbc29a','#8f7856',1.6);
    shape(ctx,`M22 -58 Q41 -59 57 -45 L${rx} ${ry-10} Q${rx+10} ${ry+19} ${rx-1} ${ry+38} Q61 -3 42 -23 L19 -32 Z`,'#c2a985','#8f7856',1.6);
    ellipse(ctx,lx,ly-10,8,5,skin);ellipse(ctx,rx,ry-10,8,5,skin);
    shape(ctx,'M-21 63 Q-9 61 -1 68 L-1 72 H-29 Z M13 62 Q30 61 38 68 L35 72 H8 Z',shadow,ink,1.2);
    ctx.restore();
  }
  function middleFrame(ctx,t,showContext){
    if(showContext){
      backdrop(ctx);
      shape(ctx,'M91 238 L302 130 L508 238 L302 281 Z','#8b7858','#c8ad80',1.6);
      shape(ctx,'M128 239 L299 156 L472 239 M200 270 L299 210 L400 268',null,'#c0ac83',1.3);
      shape(ctx,'M299 155 V274 M127 239 H473',null,'#dac49b66',1.5);
    }
    // Two posts and a lintel provide a concrete frame; a person moves to its midpoint.
    shape(ctx,'M166 71 H434 V91 H166 Z','#b8a078','#e0c18d',2);
    shape(ctx,'M176 91 H194 V241 H176 Z M406 91 H424 V241 H406 Z','#977d57','#ceb17f',1.7);
    shape(ctx,'M158 238 H211 V251 H158 Z M389 238 H442 V251 H389 Z','#8b795c','#c5af8c',1.6);
    const q=softstepSpeech(t,.2,2.68),x=212+88*q;
    // Front facing person becomes centered with arms equally spread.
    ctx.save();ctx.translate(x,174);
    shape(ctx,'M-19 4 L19 4 L17 33 L25 70 H7 L0 36 L-7 70 H-25 L-17 33 Z','#b4a58a',ink,1.6);
    shape(ctx,'M-18 -56 Q0 -72 18 -56 L27 11 Q0 24 -27 11 Z','#dfcbab',ink,1.8);
    shape(ctx,'M-25 0 H25 L25 8 H-25 Z',copper,ink,1.2);
    const ext=32*q;
    // Rounded sleeve strokes remain connected to shoulders through the elbows.
    for(const d of [-1,1]){
      const tx=d*(34+ext),ty=-9-29*q;
      shape(ctx,`M${d*16} -47 Q${d*34} -39 ${tx} ${ty}`,null,ink,19);
      shape(ctx,`M${d*16} -47 Q${d*34} -39 ${tx} ${ty}`,null,'#d3bb94',15);
      ellipse(ctx,tx,ty,6.8,5.7,skin);
    }
    ellipse(ctx,0,-86,23,27,skin);shape(ctx,'M-23 -86 Q-26 -117 0 -117 Q26 -117 23 -86 L16 -96 Q0 -105 -16 -96 Z',shadow,ink,1.5);
    shape(ctx,'M-10 -88 l5 0 M6 -88 l5 0 M0 -84 l-2 6 M-6 -74 Q0 -70 6 -74',null,'#70553d',1.2);
    ctx.restore();
    if(showContext&&q>.85){
      shape(ctx,'M194 128 H222 M378 128 H406',null,'#e9c98e',2.5);
      ellipse(ctx,300,253,28,7,'#e4bd7755');
    }
  }
  function familyName(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M50 249 H550 L517 272 H78 Z','#a0936860','#c5b389',1.3);}
    const lean=softstepSpeech(t,.25,2.60);
    // Two households with different family garments; the children remain with their own parent.
    function pair(x,color,reverse){
      ctx.save();ctx.translate(x,177);ctx.scale(reverse,1);
      shape(ctx,'M-38 32 Q-19 24 19 32 L61 64 H-44 Z','#a48f6e',ink,1.6);
      shape(ctx,'M-30 -37 Q-7 -54 16 -35 L34 27 Q12 46 -37 29 Z',color,ink,1.8);
      profileHead(ctx,-1,-69,.84);
      const hx=37+7*lean,hy=-6-10*lean;
      shape(ctx,`M-12 -40 Q-26 -21 -9 -5 L${hx-9} ${hy+12} L${hx+2} ${hy+4} L10 -22 L7 -40 Z`,color,ink,1.5);
      ellipse(ctx,hx,hy+6,8,5,skin);
      ctx.save();ctx.translate(hx,hy);ctx.rotate(-.30);
      shape(ctx,'M-13 -15 Q-4 -23 10 -15 L19 20 Q4 38 -17 18 Z','#e7d8bb',ink,1.5);
      shape(ctx,'M-15 2 L15 8 M-15 10 L12 17',null,color,3.1);
      ellipse(ctx,-1,-19,13,15,skin);shape(ctx,'M-13 -21 Q-13 -37 0 -35 Q13 -34 12 -22 Q0 -28 -13 -21 Z',shadow,ink,1.2);
      ctx.restore();
      // Older sibling wearing the household's hue approaches the shared mat.
      queueFigure28(ctx,95,31,.68,-1,t,false,color);
      shape(ctx,'M-41 54 H71 V68 H-41 Z',color,'#d4b98b',1.2);
      ctx.restore();
    }
    pair(130,'#adbb96',1);pair(470,'#c6a687',-1);
    if(showContext){shape(ctx,'M290 83 V250',null,'#c8ae7a55',1);}
  }
  function hornedAdornment(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,107,6,'#15211a88');}
    // Front-facing head with separate movable hairpiece, deliberately a construction illustration.
    shape(ctx,'M243 240 Q246 172 268 159 Q300 143 333 159 Q355 176 360 240 Z','#cbbba0',ink,1.8);
    shape(ctx,'M266 163 L300 205 L334 163 M252 224 H348',null,'#9f8e70',1.6);
    shape(ctx,'M268 100 Q269 70 299 68 Q331 70 332 101 L329 158 Q300 184 271 158 Z',skin,ink,1.8);
    shape(ctx,'M264 103 Q253 66 282 57 Q300 46 318 57 Q346 68 335 104 L323 92 Q303 72 278 91 Z',shadow,ink,2);
    ellipse(ctx,281,117,4,2.2,ink);ellipse(ctx,320,117,4,2.2,ink);shape(ctx,'M301 118 L297 133 L304 133 M290 146 Q302 151 313 146',null,'#845f48',1.5);
    const q=softstepSpeech(t,.2,1.95),y=42+39*q;
    // Both curved headpiece arms are ornamental, oriented to match the old two-horn contour.
    shape(ctx,`M278 ${y} Q258 ${y-23} 242 ${y-17} Q232 ${y-12} 238 ${y+3} Q240 ${y-11} 250 ${y-7} Q263 ${y+2} 274 ${y+14} L326 ${y+14} Q337 ${y+2} 350 ${y-7} Q360 ${y-11} 362 ${y+3} Q368 ${y-12} 358 ${y-17} Q342 ${y-23} 322 ${y} Z`,'#d9b47a','#f0d0a0',1.5);
    const lift=1-softstepSpeech(t,2.0,3.25);
    const ly=y+9+115*(1-lift),lx=272-24*(1-lift),rx=328+24*(1-lift);
    for(const [sx,hx,d] of [[260,lx,-1],[340,rx,1]]) {
      const ex=sx+19*d,ey=Math.min(166,ly+43);
      shape(ctx,`M${sx} 175 Q${ex} ${ey+12} ${ex} ${ey} L${hx} ${ly}`,null,ink,21);
      shape(ctx,`M${sx} 175 Q${ex} ${ey+12} ${ex} ${ey} L${hx} ${ly}`,null,'#d4c4ab',17);
      ellipse(ctx,hx,ly,8.5,6,skin);
    }
  }
  function littleSister(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);shape(ctx,'M65 242 H535 L557 272 H44 Z','#928260','#c8b38b',1.5);
      shape(ctx,'M72 238 l4 -23 l5 19 M501 238 l5 -20 l7 19',null,'#a9ad85',2.2);
    }
    const q=softstepSpeech(t,.25,2.9),x=218+49*q,nx=323+40*q;
    queueFigure28(ctx,x,171,1.0,1,t,true,'#d5c099');
    queueFigure28(ctx,nx,201,.64,1,t,true,'#9fb391');
    // Both hold hands: the shorter child's arm raises to meet the taller sibling's hand.
    const hx=(x+nx)/2,hy=170+3*Math.sin(t*4);
    shape(ctx,`M${x-5} 130 Q${x+13} 120 ${x+23} 137 L${hx+2} ${hy-5} L${hx-3} ${hy+5} L${x+14} 162 L${x-9} 147 Z`,'#dac6a4',ink,1.5);
    shape(ctx,`M${nx-7} 174 Q${nx-23} 170 ${nx-30} 171 L${hx-3} ${hy-5} L${hx-7} ${hy+5} L${nx-31} 190 L${nx-12} 190 Z`,'#a9ba9b',ink,1.3);
    ellipse(ctx,hx,hy,8,6,skin);
    // Braids distinguish both young women in profile.
    shape(ctx,`M${x-16} 88 Q${x-29} 103 ${x-19} 129 L${x-26} 143 L${x-16} 142 Q${x-11} 115 ${x-13} 94 Z`,'#45533f',ink,1.2);
    shape(ctx,`M${nx-12} 147 Q${nx-22} 155 ${nx-15} 173 L${nx-20} 184 L${nx-13} 184 Q${nx-7} 165 ${nx-9} 149 Z`,'#45533f',ink,1.1);
  }

  function smallTraveler28(ctx,x,y,scale,t,face,color='#d4c3a1',motion=1){
    ctx.save();ctx.translate(x,y);ctx.scale(scale*face,scale);
    const step=Math.sin(t*9)*motion;
    walkingLeg(ctx,.44*step,.16*(1+step),'#b39b79');ctx.save();ctx.translate(-8,0);walkingLeg(ctx,-.44*step,.16*(1-step),'#c8b28e');ctx.restore();
    shape(ctx,'M-18 -62 Q0 -69 20 -51 L27 9 L-27 9 L-25 -34 Z',color,ink,1.8);
    shape(ctx,'M-25 -12 Q1 -7 26 -15 L26 -8 Q4 0 -25 -5 Z','#a78b5f',ink,1.2);
    profileHead(ctx,3,-86,.93);walkingArm(ctx,.34*step,color);ctx.restore();
  }
  function inviteArrival(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M80 249 L520 249 L560 277 H42Z','#8b7656','#bc9c72',1.5);}
    // Three guests reach the host's entrance. The host wasn't expecting them, but greets them.
    shape(ctx,'M102 229 V92 H235 V229Z','#9e8b68',ink,1.8);
    shape(ctx,'M82 94 L166 43 L255 94 Z','#92734e','#c9ac7d',1.9);
    shape(ctx,'M126 228 V113 H204 V228 Z','#263d32',ink,1.7);
    for(let i=0;i<7;i++)shape(ctx,`M${110+i*17} 99 v12`,null,'#cfb088',1.3);
    shape(ctx,'M125 228 H205 V235 H125 Z','#c0a679',ink,1.3);
    const p=settle(t,2.6), greet=settle(Math.max(0,t-1),1);
    for(let i=2;i>=0;i--){
      const delay=Math.min(1,Math.max(0,p-i*.065)),x=387+i*57-99*delay;
      smallTraveler28(ctx,x,207+i*4,.72,t+i*.27,-1,['#d6c3a0','#b7aa88','#d5b99a'][i],t<2.7?1:0);
    }
    ctx.save();ctx.translate(183,209);ctx.scale(.83,.83);
    walkingLeg(ctx,0,.14,'#b6a080');ctx.save();ctx.translate(-11,0);walkingLeg(ctx,-.11,0,'#cbb99c');ctx.restore();
    shape(ctx,'M-20 -61 Q0 -66 17 -52 L25 11 L-26 11 L-22 -31 Z','#e4d3ad',ink,1.8);
    profileHead(ctx,2,-86,.94);
    shape(ctx,`M-17 -51 Q-5 -41 14 -32 L${31+18*greet} ${-16-20*greet} L${34+18*greet} ${-5-20*greet} L10 -18 L-23 -38 Z`,'#e4d3ad',ink,1.6);
    ellipse(ctx,37+18*greet,-11-20*greet,8,5,skin);
    shape(ctx,'M-24 -7 H24 V-1 H-23Z','#b08b60',ink,1.1);ctx.restore();
  }
  function returnHome(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M72 247 Q307 227 529 247 L553 275 H50 Z','#8d7a57','#b69f74',1.6);}
    // Earthen dwelling and a well/outdoor water vessel, an out-and-back journey.
    shape(ctx,'M93 230 L109 111 L158 76 L218 111 L235 230Z','#aa9873',ink,2);
    shape(ctx,'M83 113 Q154 45 229 113 L221 120 Q157 87 93 120Z','#84694c','#ceb38b',1.8);
    shape(ctx,'M136 228 V155 Q155 130 177 155 V228Z','#314a39',ink,1.6);shape(ctx,'M108 129 L128 119 M197 123 L219 141',null,'#e4c99d',1.1);
    shape(ctx,'M399 202 H474 L462 245 H411 Z','#9a8766',ink,1.8);ellipse(ctx,437,202,38,14,'#c8ad7f');ellipse(ctx,437,203,29,9,'#507b7c');
    const p=t<1.35?settle(t,1.35):t<1.65?1:1-settle(t-1.65,1.55);
    const x=173+215*p,y=233-4*p,dir=t<1.65?1:-1;
    if(showContext){for(let i=0;i<7;i++){const q=(i+1)/8;if(q<Math.max(p,t>1.35?1:0)){ellipse(ctx,173+215*q,248-6*q,5.5,2.8,'#695b42');if(t>1.65&&q>p)ellipse(ctx,176+215*q,255-6*q,5.5,2.8,'#cdb78b');}}}
    smallTraveler28(ctx,x,y-53,.66,t,dir,'#d1bc96',t>1.35&&t<1.65?0:1);
    // Carried bucket attaches to the actual lowered hand. Its dark water is visible after reaching the well.
    const bx=x+dir*21,by=y-17;
    shape(ctx,`M${bx} ${by-20} Q${bx-11} ${by-18} ${bx-11} ${by-6} M${bx} ${by-20} Q${bx+11} ${by-18} ${bx+11} ${by-6}`,null,'#d9b681',2);
    shape(ctx,`M${bx-14} ${by-7} L${bx-10} ${by+16} H${bx+10} L${bx+14} ${by-7}Z`,'#a98f67',ink,1.4);ellipse(ctx,bx,by-7,13,4,'#d1ad79');if(t>1.55)ellipse(ctx,bx,by-7,10,2.5,'#739b98');
  }
  function officeRecords(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M116 240 L475 240 L510 269 H90Z','#77694f','#b69d73',1.6);}
    // Desk work (a sense illustration): records, writing and a person carrying out assigned duties.
    shape(ctx,'M203 166 H426 L450 205 H179 Z','#a58b64',ink,2);
    shape(ctx,'M179 205 H450 V217 H179 Z M203 217 H216 V249 H203 Z M414 217 H427 V249 H414 Z','#917a5a',ink,1.6);
    const pass=settle(t,1.1),write=settle(Math.max(0,t-1.3),1.1);
    // Official seated on the left, holding and handing forward a bound bundle of slips.
    ctx.save();ctx.translate(176,201);
    shape(ctx,'M-38 11 Q-61 16 -37 32 Q-8 34 35 30 L62 24 L15 14Z','#a89273',ink,1.4);
    shape(ctx,'M-22 -72 Q5 -80 22 -49 L33 10 L-32 13 L-31 -37Z','#c1b391',ink,1.7);
    profileHead(ctx,7,-91,1,true);
    shape(ctx,`M-19 -59 Q-4 -51 16 -37 L${46+33*pass} -38 L${48+33*pass} -24 L15 -23 L-24 -45Z`,'#dccbaa',ink,1.7);ellipse(ctx,49+33*pass,-31,8,6,skin);ctx.restore();
    ctx.save();ctx.translate(228+33*pass+58*write,158+27*write);ctx.rotate(-.18+1.35*write);
    for(let i=0;i<5;i++)shape(ctx,`M${-19+i*7} -18 L${-14+i*7} -18 V18 H${-19+i*7}Z`,'#d5ba87','#7d6949',.8);
    shape(ctx,'M-22 -8 H19 M-22 8 H19',null,'#665b42',2);ctx.restore();
    // Receiver accepts the record with a real hand, then makes a new entry on a desk slip.
    ctx.save();ctx.translate(420,191);ctx.scale(-1,1);
    shape(ctx,'M-28 15 Q-50 26 -27 34 Q-3 40 42 34 L63 26 L10 19Z','#baa582',ink,1.7);
    shape(ctx,'M-24 -67 Q0 -72 18 -51 L30 18 L-31 14 L-27 -34Z','#d8c7a7',ink,1.7);profileHead(ctx,2,-87,1);
    const hx=58+93*pass-102*write,hy=-25+9*write;
    shape(ctx,`M-19 -54 Q0 -51 14 -40 L${hx+4} ${hy-8} L${hx+4} ${hy+7} L15 -24 L-25 -39 Z`,'#e1cfad',ink,1.5);ellipse(ctx,hx+8,hy,8,6,skin);
    if(write>.1){shape(ctx,`M${hx+7} ${hy-9} L${hx+16} ${hy+17}`,null,'#866c4b',2.7);shape(ctx,`M${hx+13} ${hy+12} L${hx+16} ${hy+17}`,null,'#2b352b',3.2);}
    ctx.restore();
    shape(ctx,'M323 187 L369 187 L376 197 L331 197 Z','#d6c394','#806b4d',1.2);
    for(let i=0;i<3;i++)if(write>i*.3)shape(ctx,`M${331+i*10} 190 l6 3`,null,'#514c40',1.1);
  }
  function divertWater(ctx,t,showContext){
    if(showContext){backdrop(ctx);shape(ctx,'M74 40 H534 V269 H74Z','#8f805c','#b7a073',1.5);}
    const p=settle(Math.max(0,t-.25),1.2),flow=settle(Math.max(0,t-1.15),1.6);
    // Plan-style landscape from above: the blue river is diverted into a visible field channel.
    shape(ctx,'M104 33 Q151 55 132 108 Q114 155 145 201 Q164 231 144 275 H213 Q233 232 205 192 Q185 149 198 102 Q217 58 176 33Z','#567e80','#b8c9bc',1.7);
    shape(ctx,'M169 151 Q255 146 300 196 L467 196 L467 224 H286 Q250 171 186 179Z','#71694e','#bba97f',1.4);
    if(flow>.01){ctx.save();ctx.beginPath();ctx.rect(151,136,330*flow,112);ctx.clip();shape(ctx,'M173 159 Q245 155 295 205 L467 205 L467 219 H289 Q249 171 181 171Z','#729898','#a8c0b7',1.5);ctx.restore();}
    for(let i=0;i<10;i++){const y=44+i*22+4*Math.sin(t*3+i);shape(ctx,`M145 ${y} Q166 ${y+4} 184 ${y-2}`,null,'#a1bcb2',1.4);}
    // Crops and field beds connect to the channel gradually filling.
    // Irrigation laterals run from the main channel up through the field.
    for(let i=0;i<6;i++){const x=301+i*31;shape(ctx,`M${x-3} 92 H${x+2} V215 H${x-3}Z`,'#69654b','#d0ba87',.7);
      const f=Math.max(0,Math.min(1,(flow-(.38+i*.09))*4));if(f>0)shape(ctx,`M${x-2} 212 V${212-116*f} H${x+1} V212Z`,'#779b95');
    }
    for(let j=0;j<3;j++)for(let i=0;i<6;i++){const x=315+i*31,y=101+j*25;
      shape(ctx,`M${x-14} ${y-9} h27 v19 h-27Z`,flow>.5?'#82956a':'#8b8860','#c1ad7e',.8);
      shape(ctx,`M${x} ${y+8} v-19 m0 10 l-7 -7 m7 4 l7 -8`,null,flow>.5?'#c8d2a0':'#b7ae79',1.8);
    }
    // A hand lifts the simple blocking board to allow water to enter the side channel.
    const gy=161-55*p;
    shape(ctx,`M203 ${gy-22} H230 V${gy+14} H203Z`,'#be9b68',ink,1.6);
    shape(ctx,`M209 ${gy-19} v30 M222 ${gy-19} v30`,null,'#8a6b46',1.2);
    shape(ctx,`M248 48 Q235 61 219 ${gy-27} L208 ${gy-28} L204 ${gy-39} Q216 56 235 36Z`,'#c7af8d',ink,1.7);ellipse(ctx,219,gy-25,10,7,skin);
    if(flow>.15){for(let i=0;i<6;i++){const q=(t*.35+i*.17)%1;if(q<flow){const x=183+279*q,y=q<.4?161+96*q:204;shape(ctx,`M${x} ${y} l10 4 -10 3`,null,'#dae2ce',1.2);}}}
  }

  function royalEmblem(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,251,160,8,'#101a1588');
      shape(ctx,'M170 238 L430 238 L451 249 L149 249 Z','#a68b67',copper,1.5);
      shape(ctx,'M213 92 Q300 37 387 92 L378 233 L222 233 Z','#776d55','#d3b68c',1.8);}
    frontFigure(ctx,300,168,1.02,.27,'#c8ac80');
    shape(ctx,'M271 47 L269 34 Q299 18 331 34 L329 47 Z','#947a53','#e1c18d',1.5);
    const p=settle(t,2.2),x=385-35*p,y=123-18*p;
    ctx.save();ctx.translate(x,y);ctx.rotate(.05+.12*(1-p));
    shape(ctx,'M-7 -69 L7 -69 L7 65 L-7 65 Z','#af8860',copper,1.5);
    shape(ctx,'M-13 -58 Q0 -64 13 -58 Q14 -37 39 -20 Q0 1 -39 -20 Q-14 -37 -13 -58 Z','#9eae91','#d5d6b9',2);
    shape(ctx,'M-23 -38 Q0 -43 23 -38',null,'#788a72',1.5);ctx.restore();
    shape(ctx,`M323 107 Q343 113 ${x} ${y+20}`,null,'#c8ac80',13);ellipse(ctx,x,y+20,8,6,skin);
    if(showContext){for(let sign of [-1,1]){ctx.save();ctx.translate(300+sign*122,229);ctx.scale(sign,.9);profileHead(ctx,0,-27,.64);shape(ctx,'M-12 -16 Q-28 -2 -30 12 L30 12 Q16 -8 11 -13 Z','#a89677',ink,1.4);ctx.restore();}}
  }
  function ricePestle(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,250,129,8,'#101a1566');}
    shape(ctx,'M201 172 Q300 159 399 172 L384 232 Q300 263 216 232 Z','#ad8e66',copper,2.1);
    ellipse(ctx,300,173,99,21,'#826847');ctx.strokeStyle='#ddc5a0';ctx.lineWidth=2;ctx.stroke();ellipse(ctx,300,180,82,12,'#bda378');
    for(let i=0;i<26;i++)ellipse(ctx,232+(i*23)%136,171+(i*7)%19,3.7,2.1,'#f0dcb0');
    let p=(1-Math.cos(t*6.283))/2,y=50+63*p;
    ctx.save();ctx.translate(300,y);
    shape(ctx,'M-15 -43 Q0 -51 15 -43 L13 -21 Q20 -13 13 -6 L10 55 Q0 69 -10 55 L-13 -6 Q-20 -13 -13 -21 Z','#b99469','#e9cca0',1.7);
    shape(ctx,'M-6 -38 L-5 49 M6 -39 L5 49',null,'#89694c',1.2);
    ctx.restore();
    if(showContext){shape(ctx,`M500 ${y-34} Q417 ${y-38} 323 ${y-18} L315 ${y+2} Q412 ${y+1} 500 ${y-6} Z`,'#d1bfa4',ink,1.4);
      ctx.save();ctx.translate(300,y-14);shape(ctx,'M20 -8 Q-3 -24 -15 -9 L-16 4 Q-12 16 7 15 L19 11 L25 0 Z',skin,ink,1.4);for(let i=0;i<3;i++)shape(ctx,`M${-5+i*7} -9 L${-3+i*7} 8`,null,'#98705a',1);ctx.restore();
      if(p>.75)for(let i=0;i<8;i++)ellipse(ctx,288+i*4,161-Math.sin(t*5+i)*7,2.1,2.5,'#efdbab');}
  }
  function topFoodStand(ctx,t,showContext){
    if(showContext){backdrop(ctx);ellipse(ctx,300,253,145,8,'#101a1577');}
    shape(ctx,'M179 38 L421 38 L436 257 L164 257 Z','#856b48',copper,2);
    shape(ctx,'M179 38 L421 38 L411 49 L189 49 Z M164 257 L436 257 L425 243 L175 243 Z','#c7a87d','#e8cfa5',1.3);
    shape(ctx,'M189 50 L411 50 L424 242 L176 242 Z','#b89a6e','#edcfa2',1.6);
    for(let y of [108,180])shape(ctx,`M187 ${y} L415 ${y} L415 ${y+10} L187 ${y+10} Z`,'#9f8259','#d9b98e',1.1);
    const p=settle(t,1.9),x=479-176*p,y=78+9*Math.sin(t*2);
    ctx.save();ctx.translate(x,y);
    shape(ctx,'M-42 -12 Q-24 -33 20 -22 Q48 -12 36 11 Q16 29 -28 20 Q-50 12 -42 -12 Z','#c28c6c','#f0c49d',1.7);
    shape(ctx,'M-23 -12 Q-2 5 22 -9 M-14 11 Q4 20 20 6',null,'#8f634a',1.3);ctx.restore();
    shape(ctx,'M258 146 Q267 124 297 130 Q331 126 339 145 Q334 168 296 170 Q266 168 258 146 Z','#caa580','#e8ca9b',1.6);
    ellipse(ctx,280,213,27,16,'#ceb383');ellipse(ctx,328,215,28,13,'#b8a274');
    if(showContext&&t<2.2){shape(ctx,`M565 59 Q523 53 ${x+34} 60 L${x+35} 81 Q522 83 565 91 Z`,'#d1bca0',ink,1.5);ellipse(ctx,x+34,y,11,8,skin);}
  }
  function fourRods(ctx,t,showContext){
    if(showContext)backdrop(ctx);
    const tray=showContext?'#987c55':'#00000000';
    if(showContext)shape(ctx,'M127 35 L473 35 L497 261 L103 261 Z',tray,'#d1b78b',2.2);
    for(let i=0;i<4;i++){if(showContext&&t<i*.48)continue;const a=settle(Math.max(0,t-i*.48),.8),x=84+100*a,y=64+i*51;
      ctx.save();ctx.translate(x,y);shape(ctx,'M0 -6 Q7 -9 16 -8 L218 -8 Q230 -6 230 0 Q230 7 218 8 L13 8 Q4 8 0 6 Z','#dcc299','#f3e0ba',1.8);shape(ctx,'M12 0 L220 0',null,'#a4855d',1.2);ctx.restore();
      if(showContext&&a>.86){ellipse(ctx,452,y,5,5,'#e9c995');}}
    if(showContext){let i=Math.min(3,Math.floor(t/.48)),y=64+i*51,p=settle(Math.max(0,t-i*.48),.8),x=84+100*p;shape(ctx,`M37 ${y-33} Q65 ${y-30} ${x+2} ${y-9} L${x+2} ${y+1} Q67 ${y-2} 37 ${y-3} Z`,'#cfbda0',ink,1.2);ellipse(ctx,x+2,y-6,9,5,skin);}
  }

  function branchBreak(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);
      // Willow branches woven into a garden fence, visible behind the fresh branch.
      for(let i=0;i<9;i++){const x=140+i*40;shape(ctx,`M${x} 198 V252`,null,'#a59266',5);}
      for(let j=0;j<4;j++){const y=205+j*13;shape(ctx,`M133 ${y} Q191 ${y-5} 253 ${y} T463 ${y}`,null,'#c1a77a',3);}
    }
    const bend=settle(Math.max(0,t-.2),1.2),split=settle(Math.max(0,t-1.45),.95);
    const lx=299-14*split,ly=145+8*bend+12*split,rx=300+20*split,ry=145+8*bend-13*split;
    // Two true halves of one green branch. Outer attached foliage travels with its half.
    ctx.save();ctx.translate(lx,ly);ctx.rotate(.3*bend);
    shape(ctx,'M-128 -8 Q-74 -4 -43 -1 L0 0',null,'#a78755',8);
    shape(ctx,'M-128 -8 Q-74 -4 -43 -1 L0 0',null,'#cfb27e',2);
    for(let i=0;i<5;i++){const x=-123+i*21,y=-7+i*1.1;
      shape(ctx,`M${x} ${y} q-6 -15 -20 -27 q-2 12 20 27Z`,'#9fac7a','#5b7054',.9);
      shape(ctx,`M${x+5} ${y+1} q-4 18 -21 28 q9 -25 21 -28Z`,'#7f9871','#50684e',.8);}
    shape(ctx,'M-92 11 Q-99 4 -96 -7 L-79 -10 Q-70 -4 -73 11 L-80 19Z',skin,ink,1.6);
    shape(ctx,'M-151 33 L-88 5 L-76 18 L-140 55Z','#c7b28c',ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${-91+i*5} -4 l4 13`,null,'#a8805c',1);
    if(split>.2)shape(ctx,'M-6 -4 L3 -3 L-1 0 L3 3 L-6 4Z','#edcf93',ink,.7);
    ctx.restore();
    ctx.save();ctx.translate(rx,ry);ctx.rotate(-.43*bend);
    shape(ctx,'M0 0 Q62 -3 130 -17',null,'#a78755',8);
    shape(ctx,'M0 0 Q62 -3 130 -17',null,'#cfb27e',2);
    for(let i=0;i<6;i++){const x=16+i*20,y=-.2*x/2;
      shape(ctx,`M${x} ${y} q8 -23 26 -30 q-3 17 -26 30Z`,'#a6b77d','#5b7054',.9);
      shape(ctx,`M${x-4} ${y+2} q8 20 25 28 q-9 -24 -25 -28Z`,'#7f9871','#50684e',.8);}
    shape(ctx,'M57 10 Q50 -1 57 -9 L72 -12 Q80 -7 79 7 L73 16Z',skin,ink,1.6);
    shape(ctx,'M151 22 L76 1 L67 18 L143 43Z','#c7b28c',ink,1.7);
    for(let i=0;i<3;i++)shape(ctx,`M${56+i*6} -6 l4 13`,null,'#a8805c',1);
    if(split>.2)shape(ctx,'M7 -4 L-3 -3 L1 0 L-3 3 L7 4Z','#edcf93',ink,.7);
    ctx.restore();
    if(showContext&&split>.15&&split<.9)for(let i=0;i<3;i++)ellipse(ctx,299+(i-1)*8,162+split*(i+2)*8,2,2,'#dac084');
  }

  function handledService(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);ellipse(ctx,300,253,221,7,'#0e1b1577');}
    // Worker brushes a wooden surface with a broad handled implement.
    const wood=ctx.createLinearGradient(0,129,0,225);wood.addColorStop(0,'#b09970');wood.addColorStop(1,'#796348');
    shape(ctx,'M209 164 L470 164 L503 209 L173 209 Z',wood,'#ddc398',2);
    shape(ctx,'M173 209 H503 L497 223 H179 Z','#66553c','#b29a6b',1.6);
    shape(ctx,'M187 223 H206 V249 H194 Z M470 223 H489 L484 249 H473 Z','#88734c','#c8ad78',1.5);
    for(let i=0;i<6;i++)shape(ctx,`M${221+i*44} 169 L${191+i*58} 205`,null,'#bd9f6555',1.2);
    queueFigure28(ctx,136,170,1.0,1,t,false,'#b7bd99');
    const sweep=.5+.48*Math.sin(t*2.15),x=272+103*sweep,y=190-13*sweep,handleX=190+29*sweep,handleY=125+14*sweep;
    // Flat rectangular hand tool represented generically; fingers close around its handle.
    shape(ctx,`M${handleX} ${handleY} L${x} ${y-3}`,null,'#8c714c',8);
    shape(ctx,`M${handleX-3} ${handleY-2} L${x-2} ${y-5}`,null,'#d1b382',3);
    shape(ctx,`M${x-18} ${y-9} L${x+18} ${y-9} L${x+23} ${y+4} L${x-20} ${y+4} Z`,'#d9c09a','#635137',1.6);
    for(let i=0;i<9;i++)shape(ctx,`M${x-17+i*4} ${y+4} l0 5`,null,'#807251',1.2);
    shape(ctx,`M131 117 Q150 110 164 124 L169 137 L${handleX} ${handleY-7} L${handleX+3} ${handleY+7} L177 151 L148 146 Z`,'#c3c8a5',ink,1.6);ellipse(ctx,handleX,handleY,9,6,skin);
    if(showContext){for(let i=0;i<14;i++){const px=251+(i*53)%190,py=175+i%5*5;if(px<x-10)continue;ellipse(ctx,px,py,2.7,1.8,'#d1b889');}}
  }
  function levelMeasure(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M94 245 L507 245',null,'#d3bc8a80',2);}
    // Equal-capacity standard vessels, both steadily fill to the same rim.
    function vessel(x,y,fill){
      const clay=ctx.createLinearGradient(x-56,y-46,x+57,y+63);
      clay.addColorStop(0,'#c1aa78');clay.addColorStop(1,'#816848');
      shape(ctx,`M${x-57} ${y-35} Q${x} ${y-56} ${x+57} ${y-35} L${x+43} ${y+53} Q${x} ${y+67} ${x-43} ${y+53} Z`,clay,'#e0c28c',2);
      ellipse(ctx,x,y-35,57,15,'#5b513a');
      ctx.save();
      const clip=new Path2D(`M${x-47} ${y-35} Q${x} ${y-50} ${x+47} ${y-35} L${x+36} ${y+48} Q${x} ${y+59} ${x-36} ${y+48} Z`);
      ctx.clip(clip);
      const gy=y+51-85*fill;
      shape(ctx,`M${x-55} ${gy} Q${x} ${gy-12} ${x+55} ${gy} V${y+70} H${x-55} Z`,'#e5c991');
      for(let i=0;i<61;i++){const px=x-51+(i*19)%101,py=gy+(i*11)%87;if(py<y+55)ellipse(ctx,px,py,2.8,1.8,i%3?'#b2945f':'#f6dbad');}
      ctx.restore();
      ellipse(ctx,x,y-35,55,13,'#d7c09533');
      shape(ctx,`M${x-56} ${y-35} Q${x} ${y-17} ${x+56} ${y-35} M${x-44} ${y+45} Q${x} ${y+60} ${x+44} ${y+45}`,null,'#e0c18d',2.1);
    }
    vessel(211,180,.88);const q=softstepSpeech(t,.55,2.65);vessel(389,180,.33+.55*q);
    const spill=softstepSpeech(t,.2,1.2)-softstepSpeech(t,2.45,3.15),sx=389-6*(1-q),sy=68-5*spill;
    ctx.save();ctx.translate(sx,sy);ctx.rotate(.58*spill);
    shape(ctx,'M-43 -15 Q0 -24 43 -15 Q31 22 0 26 Q-31 22 -43 -15 Z','#bf9e6c','#e3c28e',1.5);ellipse(ctx,0,-15,43,10,'#8e7853');
    for(let i=0;i<12;i++)ellipse(ctx,-31+(i*17)%64,-17+i%3*3,3.1,2.2,'#e5c88d');shape(ctx,'M-36 -6 L-76 12',null,'#b7a375',8);ctx.restore();
    const angle=.58*spill,gx=sx-67*Math.cos(angle)-10*Math.sin(angle),gy=sy-67*Math.sin(angle)+10*Math.cos(angle);
    shape(ctx,`M210 0 L257 0 Q295 17 320 44 L${gx} ${gy-8} L${gx+8} ${gy+8} L294 58 L260 37 L210 23 Z`,'#c6b79b',ink,1.7);
    // Right hand wraps the handle end, leaving bowl and stream visible.
    ellipse(ctx,gx,gy,10,6.8,skin);shape(ctx,`M${gx-6} ${gy} q6 -6 14 -1`,null,'#916d50',1.1);
    if(spill>.12)for(let i=0;i<24;i++){const v=(t*.86+i*.048)%1,px=416-22*v,py=sy+26+70*v;ellipse(ctx,px+(i%3)*4,py,2.5,1.65,'#e4ca98');}
  }
  function ministerYi(ctx,t,showContext){
    if(showContext){
      backdrop(ctx,true);
      shape(ctx,'M83 242 V56 H519 V242 M80 56 H522',null,'#b4a78270',5);
      shape(ctx,'M55 51 L300 20 L545 51 L524 60 L76 60 Z','#8d7d58','#c5b17e',1.6);
    }
    // Adviser indicates a specific set of tally marks to a ruler seated beside the low table.
    discussionPerson(ctx,166,176,1.12,1,t,{color:'#bac4a1',talk:.5+.35*Math.sin(t*8),gesture:false});
    discussionPerson(ctx,457,174,1.05,-1,t,{color:'#d5bd92',talk:0,gesture:false});
    shape(ctx,'M220 174 L388 174 L417 204 H195 Z','#ac9466','#d2bc89',1.7);
    shape(ctx,'M195 204 H417 V220 H195 Z','#726045','#bc9f70',1.4);
    shape(ctx,'M203 220 H218 L215 247 H205 Z M394 220 H409 L406 247 H397 Z','#8d7851','#c4ad7c',1.3);
    shape(ctx,'M257 180 L345 180 L358 198 L245 198 Z','#c4a478','#e0c697',1.25);
    for(let i=0;i<8;i++)shape(ctx,`M${258+i*12} 182 L${253+i*13} 196`,null,'#725b40',1.1);
    const step=softstepSpeech(t,.2,2.4),hx=238+28*step,hy=156+12*step;
    shape(ctx,`M154 128 Q175 123 182 136 L208 151 L${hx} ${hy-7} L${hx+1} ${hy+6} L212 169 L185 152 Z`,'#bdc8a8',ink,1.5);ellipse(ctx,hx,hy,8,6,skin);
    shape(ctx,`M${hx} ${hy} L${hx+18} 189`,null,'#cbb181',4.5);ellipse(ctx,hx+18,189,2.0,1.6,'#ecd49e');
    speechWaves(ctx,194,94,t,1,171,.86);
  }
  function simpleHut(ctx,t,showContext){
    if(showContext){backdrop(ctx,true);shape(ctx,'M78 244 L522 244 L542 276 H58 Z','#8d805e','#b8a478',1.4);}
    // A tripod-like upright supports the little roof; real bundles of thatch slide into place.
    shape(ctx,'M292 60 H309 V242 H292 Z','#b99a65','#e0c38a',2.1);
    shape(ctx,'M166 157 L292 66 L300 79 L176 173 Z M426 157 L307 66 L300 79 L416 173 Z','#b4a071','#e2c793',1.6);
    shape(ctx,'M169 172 H183 V243 H169 Z M417 170 H431 V243 H417 Z','#9e8259','#d9bf88',1.6);
    shape(ctx,'M184 186 H417 V196 H184 Z','#b8a074','#dec390',1.4);
    shape(ctx,'M299 61 L301 50 L315 69 L293 74 Z','#af956a','#e3c68f',1.8);
    const q=softstepSpeech(t,.2,1.85),r=softstepSpeech(t,1.2,2.8);
    function reedPanel(side,p){
      ctx.save();ctx.translate(side*65*(1-p),-34*(1-p));
      const x1=side<0?163:433,x2=side<0?301:299;
      shape(ctx,`M${x1} 144 L${x2} 40 L${x2} 65 L${x1} 170 Z`,'#ae9a63','#e1c288',1.5);
      for(let j=0;j<15;j++){const u=j/14,x=x1+(x2-x1)*u,y=144-104*u;shape(ctx,`M${x} ${y} l${side*4} 24`,null,j%3===0?'#f0d29a':'#866d43',1.5);}
      ctx.restore();
    }
    reedPanel(-1,q);reedPanel(1,r);
    const hx=152-65*(1-q),hy=164-34*(1-q);
    queueFigure28(ctx,99,180,.81,1,t,false,'#aebba0');
    shape(ctx,`M95 138 Q115 127 125 137 L${hx} ${hy-5} L${hx+3} ${hy+7} L129 161 L104 155 Z`,'#b7c1a4',ink,1.4);ellipse(ctx,hx,hy,7,5,skin);
    const rx=450+65*(1-r),ry=164-34*(1-r);
    queueFigure28(ctx,501,180,.81,-1,t,false,'#d4c39e');
    shape(ctx,`M506 138 Q486 127 476 137 L${rx} ${ry-5} L${rx-3} ${ry+7} L472 161 L497 155 Z`,'#d8c7a6',ink,1.4);ellipse(ctx,rx,ry,7,5,skin);
  }

  window.ANCIENT_MEANING_SCENES ??= {};
  Object.assign(window.ANCIENT_MEANING_SCENES, {
    handledService: scene(handledService),
    levelMeasure: scene(levelMeasure),
    ministerYi: scene(ministerYi),
    simpleHut: scene(simpleHut),
    sleeveRitual: scene(sleeveRitual),
    middleFrame: scene(middleFrame),
    familyName: scene(familyName),
    hornedAdornment: scene(hornedAdornment),
    littleSister: scene(littleSister),
    listenVoices: scene(listenVoices),
    inspectPottery: scene(inspectPottery),
    bindHairWife: scene(bindHairWife),
    appointRuler: scene(appointRuler),
    answerThenGo: scene(answerThenGo),
    carryResponsibility: scene(carryResponsibility),
    leadFirst: scene(leadFirst),
    roomEcho: scene(roomEcho),
    grandchildLine: scene(grandchildLine),
    guardHouse: scene(guardHouse),
    tenDayCycle: scene(tenDayCycle),
    branchBreak: scene(branchBreak),
    inviteArrival: scene(inviteArrival),
    returnHome: scene(returnHome),
    officeRecords: scene(officeRecords),
    divertWater: scene(divertWater),
    journeyGoal: scene(journeyGoal),
    reachShelter: scene(reachShelter),
    sewByLamplight: scene(sewByLamplight),
    searchMetal: scene(searchMetal),
    rainPrayer: scene(rainPrayer),
    toMeal: scene(toMeal),
    finishedMeal: scene(finishedMeal),
    grainHarvest: scene(grainHarvest),
    enterInside: scene(enterInside),
    ritualHandwash: scene(ritualHandwash),
    "royal-emblem": scene(royalEmblem),
    "rice-pestle": scene(ricePestle),
    "top-food-stand": scene(topFoodStand),
    "four-rods": scene(fourRods),

    "permission-gate": scene(permissionGate),
    "earth-stake": scene(earthStake),
    "ancient-handle": scene(ancientHandle),
    "adult-hairpin": scene(adultHairpin),
    "seedling-plot": scene(seedlingPlot),
    "cannot-restore": scene(cannotRestore),
    "flower-calyx": scene(flowerCalyx),
    "square-town": scene(squareTown),

    "between-people": scene(betweenPeople),
    "clay-urn": scene(clayUrn),
    "prohibit": scene(prohibitVisit),
    "square-vessel": scene(squareVessel),
    "old-solid": scene(oldSolid),
    "head-armor": scene(headArmor),
    "white-horse": scene(whiteHorse),
    "govern-office": scene(governOffice),
    "village-folk": scene(villageFolk),
    "call-person": scene(callPerson),
    "good-fortune": scene(goodFortune),
    "cross-chamber": scene(crossChamber),

    followWalk: scene(followWalk),
    playTogether: scene(playTogether),
    rememberFather: scene(rememberFather),
    filialSupport: scene(filialSupport),
    digStake: scene(digStake),
    youngChild: scene(youngChild),
    leftHand: scene(leftHand),
    leaveCave: scene(leaveCave),
    sweepingWoman: scene(sweepingWoman),
    palmDown: scene(palmDown),
    cutDivide: scene(cutDivide),
    farmMan: scene(farmMan),
    doorQuestion: scene(doorQuestion),
    nodAssent: scene(nodAssent),
    rulingLord: scene(rulingLord),
    learnRods: scene(learnRods),
    teachRods: scene(teachRods),
    selfName: scene(selfName),
    reportNews: scene(reportNews),
    inquire: scene(inquire),
    sageListen: scene(sageListen),
    hearSound: scene(hearSound),
    supportLift: scene(supportLift),
    blowAir: scene(blowAir),
    crossroads: scene(crossroads),
    transformFigure: scene(transformFigure),
    nurture: scene(nurture),
    catchUp: scene(catchUp),
    extend: scene(extend),
    peril: scene(peril),
    allTogether: scene(allTogether),
    crossLegs: scene(crossLegs),
    flank: scene(flank),
    sprint: scene(sprint),
    take: scene(take),
    prostrate: scene(prostrate),
    command: scene(command),
    protect: scene(protect),
    reverse: scene(reverse),
    receive: scene(receive),
    sideBySide: scene(sideBySide),
    tiptoe: scene(tiptoe),
    elderBrother: scene(elderBrother),
    youngerBrother: scene(youngerBrother),
    old: scene(old),
    seeing: scene(seeing),
    speech: scene(speech),
    brow: scene(brow),
    body: scene(body),
    step: scene(step),
    woman: scene(woman),
    child: scene(child),
    mother: scene(mother),
    father: scene(father),
    friend: scene(friend),
    rest: scene(rest),
    person: scene(person),
    large: scene(large),
    hand: scene(hand),
    mouth: scene(mouth),
    eye: scene(eye),
    tongue: scene(tongue),
    ear: scene(ear),
    heart: scene(heart),
    foot: scene(foot),
    qi: scene(winnow),
    ji: scene(winnow),
    dui: { draw: mound }
  });
})();
