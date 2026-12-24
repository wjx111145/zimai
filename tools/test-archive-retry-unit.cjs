'use strict';

// Run with Node: node tools/test-archive-retry-unit.cjs
// Execute the real loader and app routing with controlled DOM/resource failures.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function fixture(failed = []) {
  const failures = new Set(failed);
  const attempts = new Map();
  const indexed = [];
  const nodes = new Map();
  const node = () => ({
    remove() {}, dataset: {}, value: '', addEventListener() {}, focus() {},
    querySelector(selector) { if (selector === '.meaning-canvas') return null; return nodes.get(selector) ?? nodes.set(selector, node()).get(selector); },
    querySelectorAll() { return [node(), node()]; }
  });
  const main = node();
  main.contains = () => false;
  // Only the app's loading-state probe is significant here.
  const select = main.querySelector.bind(main);
  main.querySelector = (selector) => selector === '[aria-busy]' ? null : select(selector);
  const document = {
    querySelector: () => main, querySelectorAll: () => [], getElementById: node,
    createElement: node,
    head: { append(tag) {
      const file = tag.src || tag.href;
      attempts.set(file, (attempts.get(file) || 0) + 1);
      queueMicrotask(() => {
        if (failures.delete(file)) return tag.onerror();
        if (tag.src) vm.runInContext(source(file), context);
        tag.onload();
      });
    }}
  };
  const context = vm.createContext({
    window: {
      ANCIENT_ENTRIES: [], ANCIENT_GLYPHS: {}, ANCIENT_EXHIBITS: [], ANCIENT_RADICALS: {},
      AncientCatalogSearch: { create(rows) { indexed.push(rows); return { query: () => [] }; } },
      ZimaiArchiveExplanations: {},
      ZimaiArchiveView: { entry: (entry) => entry.title, unidentified: (records) => String(records.length) },
      ZimaiArchiveMotion: { mount: () => () => {} },
      addEventListener() {}, scrollTo() {}
    },
    document, URLSearchParams, location: { hash: '#/catalog' }, history: { replaceState() {} }
  });
  // Disable the automatic bootstrap only; the test calls the same route function.
  vm.runInContext(source('archive-catalog.js'), context);
  vm.runInContext(source('app.js').replace(/\nrenderRoute\(\);\s*$/, '\n'), context);
  const navigate = async (hash) => {
    context.location.hash = hash;
    await vm.runInContext('renderRoute()', context);
    return main.innerHTML;
  };
  return { navigate, context, attempts, indexed };
}

(async () => {
  {
    const { navigate, indexed, attempts } = fixture(['archive/index.js']);
    assert.match(await navigate('#/catalog?q=㐁'), /目前仅显示精选字条.*data-archive-retry/);
    assert.equal(indexed[0].length, 0);
    assert.doesNotMatch(await navigate('#/catalog?q=㐁'), /data-archive-retry/);
    assert.equal(indexed[1].length, 11885);
    assert.equal(attempts.get('archive/index.js'), 2);
    await navigate('#/catalog?q=冊');
    assert.equal(indexed.length, 2, 'reuse the full index');
    console.log('PASS catalog fallback, retry, full index and reuse');
  }
  {
    const { navigate, attempts } = fixture(['archive/index.js', 'archive/shards/c005.js']);
    assert.match(await navigate('#/entry/u518a'), /古汉字材料暂时无法载入/);
    assert.match(await navigate('#/entry/u518a'), /字形材料暂时无法载入/);
    assert.equal(await navigate('#/entry/u518a'), '冊');
    assert.equal(attempts.get('archive/shards/c005.js'), 2);
    assert.match(await navigate('#/entry/u10ffff'), /找不到这个字条/);
    console.log('PASS detail index and shard failure, retry and genuine missing entry');
  }
  {
    const { navigate } = fixture(['archive/index.js']);
    assert.match(await navigate('#/unidentified'), /古汉字材料暂时无法载入/);
    assert.equal(await navigate('#/unidentified'), '2');
    console.log('PASS unidentified route recovery');
  }
  {
    const { navigate, context, attempts } = fixture(['archive/typography/index.js', 'archive/typography/fonts.css']);
    await navigate('#/catalog');
    assert.equal(context.window.ZimaiArchive.representatives('冊').length, 0);
    await navigate('#/catalog');
    assert.ok(context.window.ZimaiArchive.representatives('冊').length);
    assert.equal(attempts.get('archive/index.js'), 1);
    assert.equal(attempts.get('archive/typography/index.js'), 2);
    assert.equal(attempts.get('archive/typography/fonts.css'), 2);
    await navigate('#/catalog');
    assert.equal(attempts.get('archive/typography/index.js'), 2);
    assert.equal(attempts.get('archive/typography/fonts.css'), 2);
    console.log('PASS typography retry and successful-resource caching');
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
