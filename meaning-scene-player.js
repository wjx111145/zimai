'use strict';

window.AncientMeaningPlayer = (() => {
  const duration = 5200;
  const gatherTime = 3350;
  const revealTime = 1450;
  const maximumWait = 3400;
  const remoteBackupDelay = 3900;
  const pointLimit = 1850;
  const maskScript = new URL('meaning-glyph-masks.js', document.currentScript.src);
  let bundledMasks;

  function loadBundledMasks() {
    bundledMasks ??= new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = maskScript.href;
      script.addEventListener('load', () => resolve(window.ANCIENT_MEANING_GLYPH_MASKS), { once: true });
      script.addEventListener('error', (error) => {
        bundledMasks = undefined;
        script.remove();
        reject(error);
      }, { once: true });
      document.head.append(script);
    });
    return bundledMasks;
  }

  async function decodeImage(source) {
    const image = new Image();
    image.src = source;
    await image.decode();
    return image;
  }

  async function decodeBundledGlyph(path, signal) {
    const masks = await loadBundledMasks();
    signal.throwIfAborted();
    const svg = masks?.[path];
    if (!svg) throw new Error(`No bundled mask for ${path}`);
    return decodeImage(`data:image/svg+xml,${encodeURIComponent(svg)}`);
  }

  async function decodeGlyph(path, signal) {
    if (location.protocol === 'file:') {
      // A relative file URL may taint a canvas on desktop browsers.
      try { return await decodeBundledGlyph(path, signal); }
      catch { signal.throwIfAborted(); }
      return decodeImage(path);
    }
    let delay;
    let startBackup;
    const bundled = new Promise((resolve, reject) => {
      startBackup = () => {
        if (delay === undefined) return;
        clearTimeout(delay);
        delay = undefined;
        decodeBundledGlyph(path, signal).then(resolve, reject);
      };
      delay = setTimeout(startBackup, remoteBackupDelay);
    });
    const original = decodeImage(path).catch((error) => {
      startBackup();
      throw error;
    });
    try { return await Promise.any([original, bundled]); }
    finally { clearTimeout(delay); }
  }

  function surface() {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 300;
    return canvas.getContext('2d');
  }

  function points(context) {
    const { data } = context.getImageData(0, 0, 600, 300);
    const positions = [];
    for (let y = 1; y < 300; y += 2) {
      for (let x = 1; x < 600; x += 2) {
        if (data[(y * 600 + x) * 4 + 3] > 104) positions.push({ x, y });
      }
    }
    if (!positions.length) return [];
    const center = positions.reduce((sum, point) => ({ x: sum.x + point.x, y: sum.y + point.y }), { x: 0, y: 0 });
    const meanX = center.x / positions.length;
    const meanY = center.y / positions.length;
    positions.forEach((point) => {
      const x = point.x - meanX;
      const y = point.y - meanY;
      point.sector = Math.floor((Math.atan2(y, x) + Math.PI) * 6);
      point.distance = x * x + y * y;
    });
    positions.sort((left, right) => left.sector - right.sector || left.distance - right.distance);
    return Array.from({ length: pointLimit }, (_, i) => positions[Math.floor(i * positions.length / pointLimit)]);
  }

  async function prepareMorph(scene, glyph, signal) {
    if (!scene.drawSubject || !glyph?.image) return null;
    const image = await decodeGlyph(glyph.image, signal);
    signal.throwIfAborted();
    if (!image.naturalWidth || !image.naturalHeight) return null;
    const ink = surface();
    const scale = 180 / Math.max(image.naturalWidth, image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    ink.drawImage(image, (600 - width) / 2, (288 - height) / 2, width, height);
    ink.globalCompositeOperation = 'source-in';
    ink.fillStyle = '#f3ead7';
    ink.fillRect(0, 0, 600, 300);
    const from = surface();
    scene.drawSubject(from, gatherTime / 1000);
    const fromPoints = points(from);
    let toPoints;
    try { toPoints = points(ink); } catch { toPoints = []; }
    const pose = surface();
    scene.draw(pose, gatherTime / 1000);
    return { ink: ink.canvas, pose: pose.canvas, fromPoints, toPoints };
  }

  function paintMorph(context, morph, elapsed) {
    const progress = Math.min(1, (elapsed - gatherTime) / revealTime);
    if (progress < 1) context.drawImage(morph.pose, 0, 0);
    context.globalAlpha = Math.min(1, progress * 2.6);
    context.fillStyle = '#17231e';
    context.fillRect(0, 0, 600, 300);

    if (progress > 0 && progress < 1 && morph.fromPoints.length && morph.toPoints.length) {
      context.globalAlpha = Math.min(1, progress * 7, (1 - progress) * 6) * .82;
      context.fillStyle = '#e9b98c';
      const drift = Math.sin(Math.PI * progress);
      for (let i = 0; i < pointLimit; i++) {
        const from = morph.fromPoints[i];
        const to = morph.toPoints[i];
        const start = (i % 37) / 250;
        const position = Math.max(0, Math.min(1, (progress - start) / (1 - start)));
        const eased = position * position * (3 - 2 * position);
        const x = from.x + (to.x - from.x) * eased + Math.sin(i * 8.23) * drift * 12;
        const y = from.y + (to.y - from.y) * eased + Math.cos(i * 6.71) * drift * 9;
        context.fillRect(x, y, 1.5, 1.5);
      }
    }
    const formed = Math.max(0, (progress - .66) / .34);
    if (formed > 0) {
      context.globalAlpha = formed;
      context.drawImage(morph.ink, 0, 0);
    }
  }

  function mount(canvas, scene, glyph, { onComplete, noMorph = false } = {}) {
    let context;
    try { context = canvas.getContext('2d'); } catch { /* Canvas unavailable. */ }
    if (!context) {
      canvas.dataset.phase = 'unavailable';
      return { available: false, setRunning() {}, reset() {}, dispose() {} };
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scale = canvas.width / 600;
    let elapsed = 0;
    let previous = null;
    let animation = null;
    let running = false;
    let preparation = null;
    let morph = noMorph ? null : undefined;
    let waited = 0;

    function ensureMorph() {
      if (noMorph || preparation || morph !== undefined) return;
      const attempt = new AbortController();
      preparation = attempt;
      prepareMorph(scene, glyph, attempt.signal).catch(() => null).then((prepared) => {
        if (attempt.signal.aborted) return;
        preparation = null;
        morph = prepared;
      });
    }

    function paint(time) {
      if ((motion.matches && glyph?.image) || (noMorph && time >= gatherTime)) {
        canvas.dataset.phase = 'static';
        return;
      }
      if (glyph?.image && !noMorph && morph === null && time >= gatherTime) {
        canvas.dataset.phase = 'unavailable';
        return;
      }
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, 600, 300);
      context.save();
      if (morph && time >= gatherTime) {
        canvas.dataset.phase = time < gatherTime + revealTime ? 'transform' : 'glyph';
        paintMorph(context, morph, time);
      } else {
        canvas.dataset.phase = 'scene';
        scene.draw(context, Math.min(time, gatherTime) / 1000);
      }
      context.restore();
    }

    function step(timestamp) {
      animation = null;
      if (!running || motion.matches || !canvas.isConnected) return;
      let next = previous === null ? elapsed : Math.min(duration, elapsed + timestamp - previous);
      previous = timestamp;
      // Wait at the final semantic pose so delayed ink still gets its full morph.
      if (next > gatherTime && morph === undefined) {
        waited += next - gatherTime;
        next = gatherTime;
        if (waited >= maximumWait) {
          preparation?.abort();
          preparation = null;
          morph = null;
        }
      }
      if (next !== elapsed) {
        elapsed = next;
        paint(elapsed);
      }
      if (elapsed < duration) animation = requestAnimationFrame(step);
      else onComplete?.();
    }

    function setRunning(active) {
      running = active;
      if (!active || motion.matches || !canvas.isConnected) {
        cancelAnimationFrame(animation);
        animation = previous = null;
      } else if (animation === null && elapsed < duration) {
        ensureMorph();
        animation = requestAnimationFrame(step);
      }
    }

    function updatePreference() {
      paint(motion.matches ? 1200 : elapsed);
      setRunning(running);
    }

    function reset() {
      elapsed = 0;
      waited = 0;
      previous = null;
      if (morph === null && !noMorph) morph = undefined;
      updatePreference();
    }

    motion.addEventListener('change', updatePreference);
    reset();
    return { available: true, setRunning, reset, dispose() {
      setRunning(false);
      preparation?.abort();
      motion.removeEventListener('change', updatePreference);
    } };
  }

  function preview(canvas, scene, glyph) {
    const player = mount(canvas, scene, glyph);
    let visible = false;
    const update = () => player.setRunning(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      update();
    }, { threshold: .25 });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      player.dispose();
    };
  }

  return { duration, mount, preview };
})();
