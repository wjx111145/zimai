'use strict';

// Run the real loader/view in a VM with controlled fixture resources, then
// exercise the data checker in a disposable directory. No mock gloss is published.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { checkHistoricalGlosses } = require('./check-historical-glosses.cjs');
const root = path.resolve(__dirname, '..');
const source = { kind: 'shuowen', text: '测试古文。', label: '《说文解字》', section: '卷一 · 测试部', url: 'https://www.shuowen.org/view/123' };
const { kind, ...original } = source;
const gloss = { text: '测试专用白话<不发布>。', source };
const sourceRows = { '甲': [original], '乙': [original], '丙': [original], '丁': [original] };
const modernRow = { text: '现代辞典原文（测试）', label: '现代辞典', url: 'https://example.com/official', reading: 'dīng' };
const assignments = {
  'archive/index.js': 'window.ZimaiArchiveIndex = ' + JSON.stringify({ rows: Array.from('甲乙丙丁', (head, i) => [head, 1, '', 1, 1, i === 2 ? 'c002' : 'c001']) }) + ';',
  'archive/definitions.js': 'window.ZimaiArchiveDefinitions = ' + JSON.stringify(sourceRows) + ';',
  'archive/supplemental-definitions.js': 'window.ZimaiArchiveSupplementalDefinitions = {};',
  'archive/reviewed-supplemental-definitions.js': 'window.ZimaiReviewedSupplementalDefinitions = {};',
  'archive/modern-definitions/c001.js': 'window.ZimaiModernDefinitions = ' + JSON.stringify({ '丁': [modernRow] }) + ';',
  'archive/modern-definitions/c002.js': 'window.ZimaiModernDefinitions ??= {};',
  'archive/historical-glosses/index.js': 'window.ZimaiHistoricalGlossIndex = {chunks:["c001"]};',
  'archive/historical-glosses/c001.js': 'window.ZimaiHistoricalGlossShards ??= Object.create(null); window.ZimaiHistoricalGlossShards.c001 = ' + JSON.stringify({ '甲': [gloss] }) + ';'
};

function fixture({ blocked = [], overrides = {} } = {}) {
  const failures = new Set(blocked);
  const files = { ...assignments, ...overrides };
  const attempts = new Map();
  const context = vm.createContext({ window: {}, document: {
    createElement: () => ({ remove() {} }),
    head: { append(tag) {
      attempts.set(tag.src, (attempts.get(tag.src) || 0) + 1);
      queueMicrotask(() => {
        if (failures.delete(tag.src) || !(tag.src in files)) return tag.onerror();
        vm.runInContext(files[tag.src], context);
        tag.onload();
      });
    } }
  } });
  for (const file of ['archive-catalog.js', 'archive-view.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
  const entry = async (character, chunk = 'c001') => {
    const record = { id: 'u' + character.codePointAt(0).toString(16), title: character, chunk };
    const definitions = await context.window.ZimaiArchive.definitions(record);
    return { definitions, markup: context.window.ZimaiArchiveView.entry(record, [], { definitions }) };
  };
  return { attempts, entry, files };
}

(async () => {
  {
    const { attempts, entry } = fixture();
    const filled = await entry('甲');
    assert.equal(filled.definitions.historicalGlossStatus, 'present');
    assert.equal(filled.definitions.historicalGlosses[0].text, gloss.text);
    assert.match(filled.markup, /古义白话释读/);
    assert.match(filled.markup, /不等同现代释义/);
    assert.match(filled.markup, /测试专用白话&lt;不发布&gt;。/);
    assert.match(filled.markup, /https:\/\/www\.shuowen\.org\/view\/123/);
    assert.match(filled.markup, /据《说文解字》/);
    assert.match(filled.markup, /<details class="archive-definition-more" open><summary>古字书原文/);
    assert.match(filled.markup, /测试古文。/);
    assert.doesNotMatch(filled.markup, /白话释义待补|<h3>现代释义/);
    const absent = await entry('乙');
    assert.equal(absent.definitions.historicalGlossStatus, 'pending');
    assert.match(absent.markup, /白话释义待补/);
    assert.doesNotMatch(absent.markup, /测试专用白话/);
    assert.equal(attempts.get('archive/historical-glosses/c001.js'), 1);
    const unlisted = await entry('丙', 'c002');
    assert.equal(unlisted.definitions.historicalGlossStatus, 'pending');
    assert.equal(attempts.has('archive/historical-glosses/c002.js'), false);
    assert.equal(attempts.get('archive/historical-glosses/index.js'), 1);
    console.log('PASS independent historical view, source/escaping/raw text, pending and lazy cached shards');
  }
  {
    const { attempts, entry } = fixture();
    const modern = await entry('丁');
    assert.match(modern.markup, /<h3>现代释义<\/h3>/);
    assert.match(modern.markup, /现代辞典原文（测试）/);
    assert.match(modern.markup, /测试古文。/);
    assert.doesNotMatch(modern.markup, /古义白话释读|白话释义待补/);
    assert.equal(attempts.has('archive/historical-glosses/index.js'), false);
    console.log('PASS official modern rows unchanged, no unrelated historical request');
  }
  for (const failedPath of ['archive/historical-glosses/index.js', 'archive/historical-glosses/c001.js']) {
    const { attempts, entry } = fixture({ blocked: [failedPath] });
    const failed = await entry('甲');
    assert.equal(failed.definitions.historicalGlossStatus, 'unavailable');
    assert.match(failed.markup, /古义白话释读暂时无法载入/);
    assert.doesNotMatch(failed.markup, /白话释义待补/);
    assert.match(failed.markup, /测试古文。/);
    assert.equal((await entry('甲')).definitions.historicalGlossStatus, 'present');
    assert.equal(attempts.get(failedPath), 2);
  }
  {
    const { attempts, entry, files } = fixture({ overrides: {
      'archive/historical-glosses/index.js': 'window.ZimaiHistoricalGlossIndex = {};'
    } });
    assert.equal((await entry('甲')).definitions.historicalGlossStatus, 'unavailable');
    files['archive/historical-glosses/index.js'] = assignments['archive/historical-glosses/index.js'];
    assert.equal((await entry('甲')).definitions.historicalGlossStatus, 'present');
    assert.equal(attempts.get('archive/historical-glosses/index.js'), 2);
  }
  {
    const { entry } = fixture({ blocked: ['archive/definitions.js'] });
    const failed = await entry('甲');
    assert.match(failed.markup, /字库释义暂时无法载入/);
    assert.doesNotMatch(failed.markup, /释义待补/);
    assert.equal((await entry('甲')).definitions.historicalGlossStatus, 'present');
  }
  {
    const { entry, attempts, files } = fixture({ overrides: {
      'archive/historical-glosses/c001.js': assignments['archive/historical-glosses/c001.js'].replace('测试古文。', '不匹配古文。')
    } });
    const failed = await entry('甲');
    assert.equal(failed.definitions.historicalGlossStatus, 'unavailable');
    assert.doesNotMatch(failed.markup, /测试专用白话/);
    files['archive/historical-glosses/c001.js'] = assignments['archive/historical-glosses/c001.js'];
    assert.equal((await entry('甲')).definitions.historicalGlossStatus, 'present');
    assert.equal(attempts.get('archive/historical-glosses/c001.js'), 2);
  }
  console.log('PASS resource failures retry instead of being classified as missing, invalid references rejected');

  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'zimai-gloss-check-'));
  try {
    const write = (name, data) => {
      const file = path.join(site, name);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, data);
    };
    for (const [file, content] of Object.entries(assignments)) write(file, content);
    assert.deepEqual(checkHistoricalGlosses(site), { heads: 1, rows: 1, chunks: 1 });
    const file = 'archive/historical-glosses/c001.js';
    write(file, assignments[file].replace('测试古文。', '错字。'));
    assert.throws(() => checkHistoricalGlosses(site), /source must match/);
    write(file, assignments[file].replace('"甲"', '"丁"'));
    assert.throws(() => checkHistoricalGlosses(site), /modern definition already exists/);
    write(file, assignments[file].replace('"甲"', '"丙"'));
    assert.throws(() => checkHistoricalGlosses(site), /wrong chunk/);
    write(file, assignments[file]);
    write('archive/historical-glosses/index.js', 'window.ZimaiHistoricalGlossIndex = {chunks:[]};');
    assert.throws(() => checkHistoricalGlosses(site), /manifest and on-disk shards/);
  } finally {
    fs.rmSync(site, { recursive: true, force: true });
  }
  console.log('PASS data checker validates complete source tuples, official-data gaps and shard integrity');
})().catch(error => { console.error(error); process.exitCode = 1; });
