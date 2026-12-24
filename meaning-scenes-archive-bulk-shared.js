'use strict';

window.ZimaiArchiveSceneKit = (() => {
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

  return Object.freeze({ dark, bone, copper, turn, shape, ellipse, ramp, backdrop });
})();
