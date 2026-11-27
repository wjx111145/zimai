'use strict';

window.AncientMotion = (() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function createDeck(root, contents, mode) {
    root.classList.add('motion-deck', `motion-${mode}`);
    const layers = contents.map((content) => {
      const layer = document.createElement('div');
      layer.className = 'motion-layer';
      layer.inert = true;
      layer.setAttribute('aria-hidden', 'true');
      layer.innerHTML = content;
      return layer;
    });
    root.replaceChildren(...layers);
    const mediaReady = new WeakSet();
    let current = -1;

    function showMedia(layer) {
      if (mode !== 'frame' || mediaReady.has(layer)) return;
      for (const image of layer.querySelectorAll('[data-stage-image]')) image.src = image.dataset.stageImage;
      for (const stamp of layer.querySelectorAll('[data-stage-mask]')) {
        stamp.style.setProperty('--ink-mask', `url(${JSON.stringify(stamp.dataset.stageMask)})`);
      }
      mediaReady.add(layer);
    }

    return {
      select(index) {
        if (index === current) return;
        if (current !== -1) {
          const outgoing = layers[current];
          outgoing.inert = true;
          outgoing.setAttribute('aria-hidden', 'true');
          outgoing.classList.remove('is-current');
        }
        const incoming = layers[index];
        showMedia(incoming);
        incoming.inert = false;
        incoming.removeAttribute('aria-hidden');
        incoming.classList.add('is-current');
        current = index;
      },
      mix(value, scrubbing = false) {
        const position = reducedMotion.matches ? Math.round(value) : value;
        root.classList.toggle('is-scrubbing', scrubbing);
        layers.forEach((layer, index) => {
          const opacity = Math.max(0, 1 - Math.abs(index - position));
          if (opacity > 0) showMedia(layer);
          layer.style.setProperty('--layer-opacity', opacity);
        });
      }
    };
  }

  function bindTimeline(input, count, { update, startScrub, commit }) {
    const last = count - 1;
    input.step = '0.01';
    input.classList.add('motion-timeline');
    input.disabled = last === 0;
    let scrubbing = false;

    function draw(value) {
      input.style.setProperty('--timeline-progress', `${last ? value / last * 100 : 0}%`);
      update(value, scrubbing);
    }

    function select(index) {
      scrubbing = false;
      input.valueAsNumber = Math.min(last, Math.max(0, index));
      draw(input.valueAsNumber);
    }

    function finish() {
      if (!scrubbing) return;
      select(Math.round(input.valueAsNumber));
      commit?.(input.valueAsNumber);
    }

    input.addEventListener('input', () => {
      if (!scrubbing) startScrub?.();
      scrubbing = true;
      draw(input.valueAsNumber);
    });
    input.addEventListener('change', finish);
    input.addEventListener('pointercancel', finish);
    input.addEventListener('blur', finish);
    input.addEventListener('keydown', (event) => {
      const index = Math.round(input.valueAsNumber);
      const targets = {
        Home: 0, End: last,
        ArrowRight: index + 1, ArrowUp: index + 1, PageUp: index + 1,
        ArrowLeft: index - 1, ArrowDown: index - 1, PageDown: index - 1
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      startScrub?.();
      select(targets[event.key]);
      commit?.(input.valueAsNumber);
    });
    return select;
  }

  return { createDeck, bindTimeline };
})();
