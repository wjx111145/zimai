'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function node(textContent = '') {
  const events = new Map();
  const attributes = new Map();
  const classes = new Set();
  return {
    textContent, dataset: {}, disabled: false, isConnected: true,
    classList: { toggle(name, on) { if (on) classes.add(name); else classes.delete(name); }, contains(name) { return classes.has(name); } },
    setAttribute(name, value) { attributes.set(name, value); },
    getAttribute(name) { return attributes.get(name); },
    addEventListener(name, fn) { if (!events.has(name)) events.set(name, new Set()); events.get(name).add(fn); },
    removeEventListener(name, fn) { events.get(name)?.delete(fn); },
    fire(name, extra = {}) { for (const fn of events.get(name) ?? []) fn({ target: this, ...extra }); }
  };
}

function runtime(reduced = false) {
  const media = Object.assign(node(), { matches: reduced });
  const document = Object.assign(node(), { currentScript: { src: 'https://example.org/meaning-scene-player.js' }, hidden: false });
  const observers = [];
  let now = 0;
  let nextId = 1;
  const jobs = new Map();
  function schedule(fn, delay) { const id = nextId++; jobs.set(id, { fn, at: now + delay }); return id; }
  const context = vm.createContext({
    window: { matchMedia: () => media },
    document, location: { protocol: 'https:' }, URL, AbortController, Image: class {
      decode() { return Promise.reject(new Error('test image failure')); }
    },
    setTimeout: schedule, clearTimeout: (id) => jobs.delete(id),
    requestAnimationFrame: (fn) => schedule(() => fn(now), 16),
    cancelAnimationFrame: (id) => jobs.delete(id),
    IntersectionObserver: class {
      constructor(fn) { this.fn = fn; }
      observe(element) { observers.push({ element, fn: this.fn }); }
      disconnect() {}
    }
  });
  const advance = (ms) => {
    const until = now + ms;
    let next;
    while ((next = [...jobs.entries()].sort((a,b) => a[1].at-b[1].at)[0]) && next[1].at <= until) {
      now = next[1].at; jobs.delete(next[0]); next[1].fn();
    }
    now = until;
  };
  return { context, media, document, advance, jobs,
    load(file) { vm.runInContext(read(file), context); },
    show(element, active = true) { observers.find((item) => item.element === element).fn([{ intersectionRatio: active ? 1 : 0 }]); }
  };
}

function canvas(context = {}) {
  return Object.assign(node(), { width: 900, getContext: () => context });
}
const paint = { setTransform() {}, clearRect() {}, save() {}, restore() {} };

function archiveSequence(reduced = false) {
  const rt = runtime(reduced);
  rt.load('archive-motion.js');
  const panels = [node(), node(), node()];
  const steps = [node('甲骨文'), node('金文'), node('隶书')];
  const controls = Object.fromEntries(['prev', 'toggle', 'next', 'replay', 'status'].map((key) => [key, node()]));
  const element = Object.assign(node(), {
    querySelectorAll(selector) { return selector.includes('panel') ? panels : steps; },
    querySelector(selector) { return controls[selector.match(/data-motion-(\w+)/)?.[1]] ?? null; }
  });
  const root = { querySelectorAll: () => [element], querySelector: () => null };
  const stop = rt.context.window.ZimaiArchiveMotion.mount(root);
  return { ...rt, panels, steps, controls, element, stop };
}

{
  // Manual next pauses autoplay; replay resets and restarts; hidden tabs don't progress.
  const t = archiveSequence();
  t.show(t.element);
  t.controls.next.fire('click');
  assert.equal(t.steps[1].getAttribute('aria-pressed'), 'true', 'step button should select bronze');
  t.advance(9000);
  assert.equal(t.steps[1].getAttribute('aria-pressed'), 'true', 'manual selection should stay put');
  t.controls.replay.fire('click');
  assert.equal(t.steps[0].getAttribute('aria-pressed'), 'true');
  t.document.hidden = true; t.document.fire('visibilitychange'); t.advance(9000);
  assert.equal(t.steps[0].getAttribute('aria-pressed'), 'true', 'no hidden-tab advancement');
  t.document.hidden = false; t.document.fire('visibilitychange'); t.advance(9000);
  assert.equal(t.steps[2].getAttribute('aria-pressed'), 'true');
  assert.equal(t.panels[0].inert, true);
  t.stop(); t.advance(9000); assert.equal(t.jobs.size, 0);
  console.log('PASS archive sequence manual step, replay and visibility');
}
{
  const t = archiveSequence(true);
  t.show(t.element); t.advance(9000);
  assert.equal(t.steps[0].getAttribute('aria-pressed'), 'true');
  t.controls.next.fire('click');
  assert.equal(t.steps[1].getAttribute('aria-pressed'), 'true');
  t.advance(9000); assert.equal(t.steps[1].getAttribute('aria-pressed'), 'true');
  t.stop();
  console.log('PASS reduced-motion archive manual steps');
}
{
  // Canvas not supported must produce static fallback, never a blank animated state.
  const t = runtime();
  t.load('meaning-scene-player.js');
  const c = canvas(null);
  const player = t.context.window.AncientMeaningPlayer.mount(c, { draw() {} }, { image: 'real.svg' });
  player.setRunning(true); t.advance(9000);
  assert.equal(c.dataset.phase, 'unavailable');
  assert.equal(t.jobs.size, 0);
  player.dispose();
  console.log('PASS no Canvas 2D support');
}
{
  const t = runtime(true);
  t.load('meaning-scene-player.js');
  const c = canvas(paint);
  const player = t.context.window.AncientMeaningPlayer.mount(c, { draw() {} }, { image: 'real.svg' });
  player.setRunning(true); t.advance(9000);
  assert.equal(c.dataset.phase, 'static', 'reduced motion should show credited static specimen');
  assert.equal(t.jobs.size, 0);
  player.dispose();
  console.log('PASS reduced-motion static specimen');
}
{
  const t = runtime();
  t.load('meaning-scene-player.js');
  const c = canvas(paint);
  let completed = 0;
  const player = t.context.window.AncientMeaningPlayer.mount(c, { draw() {}, drawSubject() {} }, { image: 'real.svg' }, {
    noMorph: true, onComplete() { completed++; }
  });
  player.setRunning(true); t.advance(9000);
  assert.equal(c.dataset.phase, 'static');
  assert.equal(completed, 1);
  player.reset(); player.setRunning(true); t.advance(9000);
  assert.equal(completed, 2, 'static-ending semantic scene can replay');
  player.dispose();
  console.log('PASS noMorph semantic scene and replay');
}
{
  // Deep-linked curated frame remains paused; explicit controls work without range focus.
  const t = runtime();
  const controls = Object.fromEntries(['prev', 'toggle', 'next', 'replay', 'status', 'retry'].map(key => [key, node()]));
  const tabs = [node(), node(), node()];
  const range = node(); const stage = node(); const copy = Object.assign(node(), { after() {} });
  const chapter = Object.assign(node(), { querySelectorAll: () => tabs });
  Object.assign(stage, { querySelector: () => null });
  const player = Object.assign(node(), { querySelector: () => chapter, querySelectorAll: () => [] });
  const main = Object.assign(node(), {
    querySelector(selector) {
      const key = selector.match(/data-motion-(\w+)/)?.[1];
      if (key) return controls[key];
      return ({ '#entry-player': player, '#player-stage': stage, '#player-copy': copy,
        '.frame-position': node(), '#frame-range': range })[selector];
    },
    querySelectorAll: () => []
  });
  const entry = { id: 'test', title: '字', relations: [], frames: ['一', '二', '三'].map(title => ({
    title, phase: '字义', display: title, sourceIds: ['ref'], visual: 'text'
  })), sources: [{ id: 'ref', label: '测试出处' }] };
  Object.assign(t.context.window, {
    ANCIENT_ENTRIES: [entry], ANCIENT_GLYPHS: {}, ANCIENT_EXHIBITS: [], ANCIENT_RADICALS: {},
    AncientMeaningCatalog: { get: () => undefined }, ZimaiArchive: {}, addEventListener() {},
    AncientMotion: {
      createDeck: () => ({ mix() {}, select() {} }),
      bindTimeline: (_range, _count, { update }) => (index) => update(index, false)
    }
  });
  Object.assign(t.document, {
    querySelector: () => main, getElementById: () => node(), createElement: () => node()
  });
  copy.removeAttribute = () => {};
  Object.assign(t.context, { URLSearchParams, performance: { now: () => 0 } });
  vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/, '\n'), t.context);
  vm.runInContext("renderEntry(entries[0], new URLSearchParams('frame=1'))", t.context);
  t.show(stage); t.advance(9000);
  assert.equal(tabs[1].getAttribute('aria-pressed'), 'true');
  controls.prev.fire('click');
  assert.equal(tabs[0].getAttribute('aria-pressed'), 'true');
  t.advance(9000); assert.equal(tabs[0].getAttribute('aria-pressed'), 'true');
  controls.next.fire('click');
  assert.equal(tabs[1].getAttribute('aria-pressed'), 'true');
  controls.replay.fire('click');
  assert.equal(tabs[0].getAttribute('aria-pressed'), 'true');
  t.advance(15000); assert.equal(tabs[2].getAttribute('aria-pressed'), 'true');
  vm.runInContext('stopCurrentPlayback()', t.context);
  console.log('PASS curated deep-link pause, visible step and replay');
}

(async () => {
  // A failed animation script remains a static credited specimen, retry succeeds.
  const t = runtime();
  t.load('meaning-scene-player.js');
  t.load('archive-motion.js');
  const controls = Object.fromEntries(['toggle', 'replay', 'retry', 'status'].map(key => [key, node()]));
  const screen = node();
  const c = canvas(paint);
  const area = { querySelector(selector) {
    return selector === '.archive-meaning-screen' ? screen : controls[selector.match(/data-motion-(\w+)/)?.[1]];
  }};
  c.closest = () => area;
  let attempts = 0;
  t.context.window.ZimaiArchive = { meaningPlayer() {
    return ++attempts === 1 ? Promise.reject(new Error('offline')) : Promise.resolve({ draw() {} });
  }};
  const stop = t.context.window.ZimaiArchiveMotion.mount({
    querySelectorAll: () => [], querySelector: () => c
  }, 'u518a', { image: 'specimen.svg', noMorph: true });
  const settle = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
  t.show(screen); await settle();
  assert.equal(c.dataset.phase, 'unavailable');
  assert.equal(controls.retry.hidden, false);
  controls.retry.fire('click'); await settle();
  assert.equal(controls.retry.hidden, true);
  t.advance(9000);
  assert.equal(c.dataset.phase, 'static');
  assert.equal(attempts, 2);
  stop();
  console.log('PASS archive scene loading failure and retry');
})().catch((error) => { console.error(error); process.exitCode = 1; });

{
  // An explicitly cited dictionary must not be relabeled as CUHK.
  const t = runtime();
  t.load('archive-view.js');
  const rendered = t.context.window.ZimaiArchiveView.entry({ title: '自', witnessCount: 0 }, [], {
    explanation: { kind: 'meaning', phase: '字书义', gloss: '鼻', note: '字义示意，不是造字过程。',
      source: 'https://www.shuowen.org/view/2215', sourceLabel: '《说文解字》',
      label: '鼻部形态', image: 'archive/illustrations/jgw-1203/0266.svg',
      glyphLabel: '甲骨文摹本', glyphUrl: 'https://example.org/witness/0266' }
  });
  assert.match(rendered, /href="https:\/\/www\.shuowen\.org\/view\/2215"[^>]*>《说文解字》<\/a>/u);
  assert.match(rendered, /字义示意，不是造字过程。/u);
  assert.match(rendered, /字书义/u);
  console.log('PASS archive source labels and evidence note');
}
