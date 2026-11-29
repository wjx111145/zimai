'use strict';

window.ZimaiArchiveMotion = (() => {
  function observe(element, update) {
    let inView = false;
    const sync = () => update(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .2;
      sync();
    }, { threshold: .2 });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }

  function sequence(root) {
    const panels = [...root.querySelectorAll('[data-archive-panel]')];
    const steps = [...root.querySelectorAll('button[data-archive-step]')];
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let visible = false;
    let manual = false;
    let timer;

    function select(index) {
      current = index;
      panels.forEach((panel, i) => {
        panel.classList.toggle('is-current', i === index);
        panel.setAttribute('aria-hidden', String(i !== index));
      });
      steps.forEach((step, i) => step.setAttribute('aria-pressed', String(i === index)));
    }

    function schedule() {
      clearTimeout(timer);
      if (!visible || manual || media.matches || current >= panels.length - 1) return;
      timer = setTimeout(() => {
        select(current + 1);
        schedule();
      }, 1750);
    }

    const stopObserving = observe(root, (active) => {
      visible = active;
      schedule();
    });
    media.addEventListener('change', schedule);
    root.addEventListener('focusin', () => { manual = true; schedule(); });
    steps.forEach((step, index) => {
      step.addEventListener('click', () => {
        manual = true;
        select(index);
        schedule();
      });
    });
    return () => {
      clearTimeout(timer);
      stopObserving();
      media.removeEventListener('change', schedule);
    };
  }

  function meaning(canvas, characterId, explanation) {
    let disposed = false;
    let visible = false;
    let pending;
    let player;
    const stopObserving = observe(canvas, (active) => {
      visible = active;
      if (player) player.setRunning(active);
      else if (active && !pending) {
        pending = window.ZimaiArchive.meaningPlayer(characterId).then((scene) => {
          if (disposed) return;
          player = window.AncientMeaningPlayer.mount(canvas, scene, { image: explanation.image });
          player.setRunning(visible);
        }).catch(() => { if (!disposed) canvas.dataset.phase = 'unavailable'; });
      }
    });
    return () => {
      disposed = true;
      stopObserving();
      player?.dispose();
    };
  }

  function mount(root, characterId, explanation) {
    const sequences = [...root.querySelectorAll('[data-archive-sequence]')].map(sequence);
    const canvas = root.querySelector('[data-archive-meaning]');
    if (canvas && explanation) sequences.push(meaning(canvas, characterId, explanation));
    return () => sequences.forEach((stop) => stop());
  }

  return { mount };
})();
