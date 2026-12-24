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
    const previous = root.querySelector('[data-motion-prev]');
    const next = root.querySelector('[data-motion-next]');
    const toggle = root.querySelector('[data-motion-toggle]');
    const replay = root.querySelector('[data-motion-replay]');
    const status = root.querySelector('[data-motion-status]');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let visible = false;
    let playing = true;
    let timer;

    function updateControls() {
      previous.disabled = current === 0;
      next.disabled = current === panels.length - 1;
      toggle.disabled = media.matches;
      toggle.textContent = !playing || current === panels.length - 1
        ? current === panels.length - 1 ? '从头播放' : '继续' : '暂停';
      const message = `${current + 1} / ${panels.length} · ${steps[current].textContent}`;
      if (status.textContent !== message) status.textContent = message;
    }

    function select(index) {
      current = Math.max(0, Math.min(index, panels.length - 1));
      panels.forEach((panel, i) => {
        panel.classList.toggle('is-current', i === current);
        panel.setAttribute('aria-hidden', String(i !== current));
        panel.inert = i !== current;
      });
      steps.forEach((step, i) => step.setAttribute('aria-pressed', String(i === current)));
      updateControls();
    }

    function schedule() {
      clearTimeout(timer);
      timer = undefined;
      updateControls();
      if (!visible || !playing || media.matches || current >= panels.length - 1) return;
      const delay = Math.max(2800, (panels[current].textContent?.trim().length ?? 0) * 100);
      timer = setTimeout(() => {
        select(current + 1);
        schedule();
      }, delay);
    }

    function seek(index) {
      playing = false;
      select(index);
      schedule();
    }

    function restart() {
      playing = !media.matches;
      select(0);
      schedule();
    }

    select(0);
    const stopObserving = observe(root, (active) => {
      visible = active;
      schedule();
    });
    media.addEventListener('change', schedule);
    root.addEventListener('focusin', (event) => {
      if (event.target === toggle || event.target === replay) return;
      playing = false;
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
      schedule();
    });
    return () => {
      clearTimeout(timer);
      stopObserving();
      media.removeEventListener('change', schedule);
    };
  }

  function meaning(canvas, characterId, explanation) {
    const root = canvas.closest('[data-archive-player]');
    const toggle = root.querySelector('[data-motion-toggle]');
    const replay = root.querySelector('[data-motion-replay]');
    const retry = root.querySelector('[data-motion-retry]');
    const status = root.querySelector('[data-motion-status]');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let visible = false;
    let playing = true;
    let complete = false;
    let failed = false;
    let pending;
    let player;

    function sync() {
      if (disposed) return;
      toggle.disabled = media.matches || failed || !player;
      replay.disabled = failed || !player;
      retry.hidden = !failed;
      toggle.textContent = !playing || complete ? '继续' : '暂停';
      if (complete) toggle.textContent = '从头播放';
      const message = failed ? '动画暂时无法载入，显示有出处的摹本。'
        : pending ? '正在载入动画…'
        : media.matches ? '已减少动态效果，显示静态摹本。'
        : !player ? '等待进入视区载入动画…'
        : complete ? '播放完毕' : playing && visible ? '动画播放' : '已暂停';
      if (status.textContent !== message) status.textContent = message;
      player?.setRunning(visible && playing && !complete && !failed);
    }

    function prepare() {
      if (pending || player || failed || disposed) return;
      canvas.dataset.phase = 'loading';
      pending = window.ZimaiArchive.meaningPlayer(characterId).then((scene) => {
        if (disposed) return;
        player = window.AncientMeaningPlayer.mount(canvas, scene, { image: explanation.image }, {
          noMorph: explanation.noMorph === true,
          onComplete() {
            complete = true;
            if (canvas.dataset.phase === 'unavailable') failed = true;
            sync();
          }
        });
        if (!player.available) failed = true;
      }).catch(() => {
        if (!disposed) {
          failed = true;
          canvas.dataset.phase = 'unavailable';
        }
      }).finally(() => {
        pending = null;
        sync();
      });
      sync();
    }

    function restart() {
      if (!player || failed) return;
      complete = false;
      playing = true;
      player.reset();
      sync();
    }

    function retryLoad() {
      player?.dispose();
      player = null;
      failed = complete = false;
      playing = true;
      prepare();
    }

    canvas.dataset.phase = 'loading';
    status.textContent = '正在等待载入动画…';
    toggle.disabled = replay.disabled = true;
    retry.hidden = true;
    const stopObserving = observe(root.querySelector('.archive-meaning-screen'), (active) => {
      visible = active;
      if (active) prepare();
      sync();
    });
    media.addEventListener('change', sync);
    toggle.addEventListener('click', () => {
      if (complete) return restart();
      playing = !playing;
      sync();
    });
    replay.addEventListener('click', restart);
    retry.addEventListener('click', retryLoad);
    return () => {
      disposed = true;
      stopObserving();
      media.removeEventListener('change', sync);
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
