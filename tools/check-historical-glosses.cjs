'use strict';

// Validate the independently written layer against the shipped source rows.
// No network access or modification of the original data is involved.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const chunkPattern = /^c\d+\.js$/u;

function checkHistoricalGlosses(site = root) {
  const context = vm.createContext({ window: {} });
  const load = file => vm.runInContext(fs.readFileSync(path.join(site, file), 'utf8'), context, { filename: file, timeout: 10000 });
  load('archive/index.js');
  load('archive/definitions.js');
  load('archive/supplemental-definitions.js');
  load('archive/reviewed-supplemental-definitions.js');
  load('archive/historical-glosses/index.js');
  const { window } = context;
  const heads = new Map(window.ZimaiArchiveIndex.rows.map(row => [row[0], row[5]]));
  const allowedChunks = new Set(heads.values());
  const directory = path.join(site, 'archive/historical-glosses');
  const files = fs.readdirSync(directory).filter(file => file.endsWith('.js') && file !== 'index.js').sort();
  const chunks = window.ZimaiHistoricalGlossIndex?.chunks;
  assert.ok(Array.isArray(chunks), 'manifest must declare chunks');
  assert.ok(chunks.every(chunk => typeof chunk === 'string' && allowedChunks.has(chunk)), 'manifest contains an unknown chunk');
  assert.equal(new Set(chunks).size, chunks.length, 'duplicate chunk in manifest');
  assert.ok(files.every(file => chunkPattern.test(file)), 'unexpected JavaScript file in gloss directory');
  assert.deepEqual(files, Array.from(chunks, chunk => chunk + '.js').sort(), 'manifest and on-disk shards must match exactly');

  const fields = ['text', 'label', 'section', 'url'];
  const allHeads = new Set();
  let totalRows = 0;
  for (const chunk of chunks) {
    load(`archive/modern-definitions/${chunk}.js`);
    load(`archive/historical-glosses/${chunk}.js`);
    const shard = window.ZimaiHistoricalGlossShards?.[chunk];
    assert.ok(shard && typeof shard === 'object' && !Array.isArray(shard), `${chunk}: missing registration`);
    assert.ok(Object.keys(shard).length, `${chunk}: empty shard; remove it and its manifest entry`);
    for (const [head, rows] of Object.entries(shard)) {
      const label = `${chunk} / ${head}`;
      assert.equal(heads.get(head), chunk, `${label}: unknown or wrong chunk for head`);
      assert.ok(!allHeads.has(head), `${label}: duplicate head`);
      allHeads.add(head);
      assert.ok(!window.ZimaiModernDefinitions?.[head]?.length, `${label}: official modern definition already exists`);
      const sources = {
        shuowen: (window.ZimaiArchiveDefinitions?.[head] ?? []).filter(row => !row.section.includes('重文')),
        supplemental: (window.ZimaiReviewedSupplementalDefinitions?.[head] ?? window.ZimaiArchiveSupplementalDefinitions?.[head] ?? [])
          .map(([text, label, section, url]) => ({ text, label, section, url }))
          .filter(row => !row.section.startsWith('字书互见'))
      };
      assert.ok(Array.isArray(rows) && rows.length, `${label}: must contain at least one gloss`);
      const texts = new Set(), citations = new Set();
      for (const row of rows) {
        assert.ok(row && typeof row === 'object' && row.source && typeof row.source === 'object', `${label}: invalid row`);
        assert.deepEqual(Object.keys(row).sort(), ['source', 'text'], `${label}: unsupported gloss fields (no readings)`);
        assert.deepEqual(Object.keys(row.source).sort(), ['kind', ...fields].sort(), `${label}: incomplete source record`);
        assert.ok(typeof row.text === 'string' && row.text.trim() === row.text && row.text.length > 0, `${label}: empty or untrimmed gloss`);
        assert.ok(!texts.has(row.text), `${label}: duplicate gloss text`);
        texts.add(row.text);
        const source = row.source;
        assert.ok(Object.hasOwn(sources, source.kind), `${label}: invalid source kind`);
        assert.ok(fields.every(field => typeof source[field] === 'string' && source[field].trim()), `${label}: missing source field`);
        const url = new URL(source.url);
        assert.equal(url.protocol, 'https:', `${label}: non-HTTPS source URL`);
        assert.ok(!url.username && !url.password, `${label}: unsafe source URL`);
        assert.ok(sources[source.kind].some(original => fields.every(field => original[field] === source[field])),
          `${label}: source must match a meaning-bearing row verbatim (not a bare cross-reference/repeated form)`);
        assert.notEqual(row.text, source.text, `${label}: raw source is not an independently written gloss`);
        const citation = JSON.stringify([source.kind, ...fields.map(field => source[field])]);
        assert.ok(!citations.has(citation), `${label}: duplicate source row`);
        citations.add(citation);
        totalRows++;
      }
    }
  }
  assert.deepEqual(Object.keys(window.ZimaiHistoricalGlossShards ?? {}).sort(), Array.from(chunks).sort(), 'unexpected shard registrations');
  return { heads: allHeads.size, rows: totalRows, chunks: chunks.length };
}

if (require.main === module) {
  const counts = checkHistoricalGlosses();
  console.log(`PASS ${counts.heads} historical-gloss heads / ${counts.rows} rows / ${counts.chunks} shards match archive source data`);
}
module.exports = { checkHistoricalGlosses };
