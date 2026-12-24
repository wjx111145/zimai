'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = (name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');

const view = vm.createContext({ window: {} });
vm.runInContext(source('archive-view.js'), view);
const record = { title: '健', periods: ['小篆', '隶书'], witnessCount: 2 };
const stages = [
  { period: 2, citation: '說文‧人部', image: 'archive/illustrations/cc0/seal-xiaoxuetang-27_5065.png', sourceUrl: 'https://example.org/seal', sourceLabel: '小學堂', witnessId: 'seal-27_5065', fontAvailable: false },
  { period: 3, citation: '流沙簡', slot: 2, fontAvailable: true, sourceUrl: 'https://example.org/clerical', sourceLabel: '材料原頁' }
];
function render(comparisonStages, options = {}) {
  return view.window.ZimaiArchiveView.entry(record, [], { comparisonStages, ...options });
}
{
  const html = render(stages);
  assert.match(html, /跨书体字形对照/);
  assert.match(html, /<img[^>]+src="archive\/illustrations\/cc0\/seal-xiaoxuetang-27_5065.png"/);
  assert.match(html, /https:\/\/example.org\/seal/);
  assert.match(html, /font-feature-settings:'ss02' 1/);
  assert.match(html, /https:\/\/example.org\/clerical/);
  assert.match(html, /data-comparison-replay/);
  assert.match(html, /转场仅为视觉呈现/);
  assert.equal((html.match(/data-comparison-ink/g) ?? []).length, 2, 'only the actual image and font endpoints are wrapped');
  assert.doesNotMatch(html, /archive-script-[01]/, 'do not invent omitted scripts');
  console.log('PASS authentic image, font slot, sources and controls');
}
{
  const html = render([{ period: 2, citation: '說文', fontAvailable: false, sourceUrl: 'https://example.org/only' }]);
  assert.match(html, /代表字形/);
  assert.match(html, /字形暂不可显示/);
  assert.match(html, /https:\/\/example.org\/only/);
  assert.doesNotMatch(html, /archive-script-2|data-comparison-replay|data-comparison-ink/);
  console.log('PASS unavailable historical font is not rendered as modern Han glyph');
}
{
  const html = render(undefined, { representatives: [[2, '說文'], [3, '流沙簡']] });
  assert.match(html, /archive-script-2/);
  assert.match(html, /archive-script-3/);
  assert.match(html, /data-comparison-replay/);
  console.log('PASS legacy representatives remain supported');
}

{
  const html = render([], { representatives: [[2, 'legacy']] });
  assert.doesNotMatch(html, /archive-representatives-heading/, 'explicit empty stages must not restore unchecked legacy glyphs');
  console.log('PASS explicit empty stages suppress legacy fallback');
}

function element(textContent = '') {
  const events = new Map(), attrs = new Map(), classes = new Set();
  return {
    textContent, dataset: {}, disabled: false,
    classList: { toggle(name,on) { if (on) classes.add(name); else classes.delete(name); }, contains(name) { return classes.has(name); } },
    addEventListener(name, fn) { if (!events.has(name)) events.set(name, new Set()); events.get(name).add(fn); },
    removeEventListener(name, fn) { events.get(name)?.delete(fn); },
    event(name, event = {}) { for (const fn of events.get(name) ?? []) fn({ target: this, ...event }); },
    setAttribute(name, val) { attrs.set(name, val); },
    getAttribute(name) { return attrs.get(name); }
  };
}
function setup(reduced = false) {
  const media = Object.assign(element(), { matches: reduced });
  const document = Object.assign(element(), { hidden: false });
  let now = 0, nextJob = 0, notify;
  const jobs = new Map();
  const panels = [element(), element(), element()], steps = [element('甲骨文'), element('小篆'), element('隶书')];
  const inks = panels.map(() => element());
  const images = [null, null, null];
  panels.forEach((panel, i) => panel.querySelector = (selector) =>
    selector === '[data-comparison-ink]' ? inks[i] : selector === '[data-comparison-image]' ? images[i] : null);
  const controls = Object.fromEntries(['prev','toggle','replay','next','status'].map(key => [key, element()]));
  const sequence = Object.assign(element(), {
    querySelectorAll(selector) { return selector === '[data-archive-panel]' ? panels : selector === 'button[data-archive-step]' ? steps : []; },
    querySelector(selector) { return controls[selector.match(/data-comparison-(\w+)/)?.[1]] ?? null; }
  });
  const root = {
    querySelectorAll(selector) { return selector === '[data-archive-sequence]' ? [sequence] : []; },
    querySelector: () => null
  };
  const env = vm.createContext({
    window: { matchMedia: () => media }, document,
    IntersectionObserver: class { constructor(fn) { notify = fn; } observe() {} disconnect() {} },
    setTimeout(fn, ms) { const id = nextJob++; jobs.set(id, { at: now+ms, fn }); return id; },
    clearTimeout(id) { jobs.delete(id); }
  });
  const advance = (ms) => {
    const until = now + ms;
    let next;
    while ((next = [...jobs].sort((a,b)=>a[1].at-b[1].at)[0]) && next[1].at <= until) {
      now = next[1].at; jobs.delete(next[0]); next[1].fn();
    }
    now = until;
  };
  vm.runInContext(source('archive-motion.js'), env);
  const stop = env.window.ZimaiArchiveMotion.mount(root);
  const show = (visible=true) => notify([{ intersectionRatio: visible ? 1 : 0 }]);
  const selected = () => steps.findIndex(s=>s.getAttribute('aria-pressed')==='true');
  return { media,document,panels,steps,controls,advance,show,selected,stop,jobs,sequence,inks,images };
}
{
  const t = setup();
  t.show(); assert.equal(t.selected(),0);
  t.controls.toggle.event('click'); t.advance(9000); assert.equal(t.selected(),0,'pause');
  t.controls.next.event('click'); assert.equal(t.selected(),1); t.advance(9000); assert.equal(t.selected(),1,'manual stays paused');
  assert.equal(t.panels[0].inert,true); assert.equal(t.panels[1].inert,false);
  t.controls.prev.event('click'); assert.equal(t.selected(),0);
  t.controls.replay.event('click'); t.document.hidden=true; t.document.event('visibilitychange');
  t.advance(9000); assert.equal(t.selected(),0,'hidden stays paused');
  t.document.hidden=false; t.document.event('visibilitychange'); t.advance(9000);
  assert.equal(t.selected(),2); assert.match(t.controls.status.textContent,/3 \/ 3/);
  t.controls.replay.event('click'); assert.equal(t.selected(),0); t.show(false); t.advance(9000); assert.equal(t.selected(),0);
  t.stop(); assert.equal(t.jobs.size,0);
  console.log('PASS playback, manual controls, replay, hidden/viewport pause, inactive panels inert');
}
{
  const t = setup(true);
  t.show(); t.advance(9000); assert.equal(t.selected(),0);
  assert.equal(t.controls.toggle.disabled,true);
  t.controls.next.event('click'); assert.equal(t.selected(),1); t.advance(9000); assert.equal(t.selected(),1);
  t.controls.replay.event('click'); assert.equal(t.selected(),0); t.advance(9000); assert.equal(t.selected(),0);
  t.stop();
  console.log('PASS reduced-motion static manual operation');
}

{
  const image = Object.assign(element(), { complete: false, naturalWidth: 0, hidden: false, nextElementSibling: { hidden: true } });
  const env = vm.createContext({ window: {} });
  vm.runInContext(source('archive-motion.js'), env);
  const stop = env.window.ZimaiArchiveMotion.mount({
    querySelectorAll: (selector) => selector === '[data-comparison-image]' ? [image] : [],
    querySelector: () => null
  });
  image.event('error');
  assert.equal(image.hidden, true);
  assert.equal(image.nextElementSibling.hidden, false);
  stop();
  console.log('PASS failed local image displays explicit fallback');
}

{
  const t = setup();
  const state = (name) => t.panels.map(p=>p.classList.contains(name));
  t.show();
  assert.deepEqual(state('is-ink-entering'), [false,false,false], 'no initial transition');
  t.controls.next.event('click');
  assert.deepEqual(state('is-ink-entering'), [false,true,false]);
  assert.deepEqual(state('is-ink-leaving'), [true,false,false]);
  assert.equal(t.panels[0].inert,true);
  t.controls.next.event('click');
  assert.deepEqual(state('is-ink-entering'), [false,false,true], 'rapid step clears obsolete transition');
  assert.deepEqual(state('is-ink-leaving'), [false,true,false]);
  t.sequence.event('animationend', { target: t.inks[1], animationName: 'archive-ink-reveal' });
  assert.deepEqual(state('is-ink-entering'), [false,false,true], 'stale animation event ignored');
  t.sequence.event('animationend', { target: t.inks[2], animationName: 'archive-ink-reveal' });
  assert.deepEqual(state('is-ink-entering'), [false,false,false]);
  assert.deepEqual(state('is-ink-leaving'), [false,false,false]);
  t.controls.prev.event('click');
  assert.deepEqual(state('is-ink-reverse'), [false,true,false]);
  t.controls.replay.event('click');
  assert.deepEqual(state('is-ink-entering'), [false,false,false], 'replay settles immediately at first endpoint');
  assert.equal(t.selected(),0);
  t.stop();
  console.log('PASS directional adjacent ink reveal, rapid steps, stale completion and replay settlement');
}
{
  const t = setup();
  const noEffects = () => assert.ok(t.panels.every(panel => !panel.classList.contains('is-ink-entering') && !panel.classList.contains('is-ink-leaving')));
  t.show(); t.controls.next.event('click');
  t.document.hidden = true; t.document.event('visibilitychange');
  noEffects(); assert.equal(t.selected(),1);
  t.controls.prev.event('click'); noEffects();
  t.document.hidden = false; t.document.event('visibilitychange');
  t.controls.next.event('click'); t.show(false); noEffects();
  t.show(); t.controls.prev.event('click');
  t.media.matches = true; t.media.event('change'); noEffects();
  t.controls.next.event('click'); noEffects();
  t.stop();
  console.log('PASS hidden, offscreen and live reduced-motion changes settle selected endpoint');
}
{
  const t = setup();
  const noEffects = () => assert.ok(t.panels.every(panel => !panel.classList.contains('is-ink-entering') && !panel.classList.contains('is-ink-leaving')));
  t.show(); t.inks[1] = null;
  t.controls.next.event('click'); noEffects();
  t.controls.prev.event('click'); noEffects();
  t.inks[1] = element();
  t.images[1] = { complete: false, naturalWidth: 0 };
  t.controls.next.event('click'); noEffects();
  t.controls.prev.event('click'); noEffects();
  t.images[1] = { complete: true, naturalWidth: 200 };
  t.controls.next.event('click');
  assert.ok(t.panels[1].classList.contains('is-ink-entering'));
  t.sequence.event('error', { target: t.images[1] }); noEffects();
  t.stop();
  console.log('PASS unavailable, pending and failed images never leave partial animated glyph');
}
