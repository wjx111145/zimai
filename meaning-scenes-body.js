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

  window.ANCIENT_MEANING_SCENES ??= {};
  Object.assign(window.ANCIENT_MEANING_SCENES, {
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
