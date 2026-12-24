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

  function comparison(root) {
    const panels = [...root.querySelectorAll('[data-archive-panel]')];
    const steps = [...root.querySelectorAll('button[data-archive-step]')];
    const previous = root.querySelector('[data-comparison-prev]');
    const next = root.querySelector('[data-comparison-next]');
    const toggle = root.querySelector('[data-comparison-toggle]');
    const replay = root.querySelector('[data-comparison-replay]');
    const status = root.querySelector('[data-comparison-status]');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = -1;
    let visible = false;
    let playing = !media.matches;
    let timer;

    function updateControls() {
      previous.disabled = current === 0;
      next.disabled = current === panels.length - 1;
      toggle.disabled = media.matches;
      toggle.textContent = current === panels.length - 1 ? '从头播放' : playing ? '暂停' : '继续';
      const state = media.matches ? '手动切换' : current === panels.length - 1 ? '播放完毕' : playing && visible ? '播放中' : '已暂停';
      const message = `${current + 1} / ${panels.length} · ${steps[current].textContent} · ${state}`;
      if (status.textContent !== message) status.textContent = message;
    }

    function settleTransition() {
      for (const panel of panels) {
        panel.classList.toggle('is-ink-entering', false);
        panel.classList.toggle('is-ink-leaving', false);
        panel.classList.toggle('is-ink-reverse', false);
      }
    }

    function hasReadyInk(panel) {
      if (!panel?.querySelector('[data-comparison-ink]')) return false;
      const image = panel.querySelector('[data-comparison-image]');
      return !image || (!image.hidden && image.complete && image.naturalWidth > 0);
    }

    function select(index, animate = true) {
      const before = current;
      const target = Math.max(0, Math.min(index, panels.length - 1));
      settleTransition();
      const reveal = animate && visible && !media.matches && before >= 0 &&
        Math.abs(target - before) === 1 && hasReadyInk(panels[before]) && hasReadyInk(panels[target]);
      current = target;
      panels.forEach((panel, i) => {
        panel.classList.toggle('is-current', i === current);
        panel.setAttribute('aria-hidden', String(i !== current));
        panel.inert = i !== current;
      });
      if (reveal) {
        panels[before].classList.toggle('is-ink-leaving', true);
        panels[current].classList.toggle('is-ink-entering', true);
        panels[current].classList.toggle('is-ink-reverse', current < before);
      }
      steps.forEach((step, i) => step.setAttribute('aria-pressed', String(i === current)));
      updateControls();
    }

    function schedule() {
      clearTimeout(timer);
      timer = undefined;
      updateControls();
      if (!visible || !playing || media.matches || current >= panels.length - 1) return;
      timer = setTimeout(() => {
        select(current + 1);
        schedule();
      }, 2800);
    }

    function seek(index) {
      playing = false;
      select(index);
      schedule();
    }

    function restart() {
      playing = !media.matches;
      select(0, false);
      schedule();
    }

    function motionPreferenceChanged() {
      if (media.matches) {
        playing = false;
        settleTransition();
      }
      schedule();
    }

    select(0);
    const stopObserving = observe(root, (active) => {
      visible = active;
      if (!active) settleTransition();
      schedule();
    });
    media.addEventListener('change', motionPreferenceChanged);
    function transitionEnded(event) {
      if (event.animationName === 'archive-ink-reveal' &&
          event.target === panels[current]?.querySelector('[data-comparison-ink]')) settleTransition();
    }
    function transitionImageFailed(event) {
      if (panels.some((panel) =>
        (panel === panels[current] || panel.classList.contains('is-ink-leaving')) &&
        panel.querySelector('[data-comparison-image]') === event.target)) settleTransition();
    }
    root.addEventListener('animationend', transitionEnded);
    root.addEventListener('error', transitionImageFailed, true);
    root.addEventListener('focusin', (event) => {
      // A source link or step must remain available while being read/focused.
      if (event.target === toggle || event.target === replay) return;
      playing = false;
      settleTransition();
      schedule();
    });
    steps.forEach((step, index) => step.addEventListener('click', () => seek(index)));
    previous.addEventListener('click', () => seek(current - 1));
    next.addEventListener('click', () => seek(current + 1));
    replay.addEventListener('click', restart);
    toggle.addEventListener('click', () => {
      if (media.matches) return;
      if (current === panels.length - 1) return restart();
      playing = !playing;
      if (!playing) settleTransition();
      schedule();
    });
    return () => {
      clearTimeout(timer);
      settleTransition();
      root.removeEventListener('animationend', transitionEnded);
      root.removeEventListener('error', transitionImageFailed, true);
      stopObserving();
      media.removeEventListener('change', motionPreferenceChanged);
    };
  }

  function imageFallback(image) {
    const fail = () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    };
    image.addEventListener('error', fail);
    if (image.complete && !image.naturalWidth) fail();
    return () => image.removeEventListener('error', fail);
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
    const sequences = [...root.querySelectorAll('[data-archive-sequence]')].map((element) =>
      element.querySelector('[data-comparison-toggle]') ? comparison(element) : sequence(element));
    for (const image of root.querySelectorAll('[data-comparison-image]')) sequences.push(imageFallback(image));
    const canvas = root.querySelector('[data-archive-meaning]');
    if (canvas && explanation) sequences.push(meaning(canvas, characterId, explanation));
    return () => sequences.forEach((stop) => stop());
  }

  return { mount };
})();
