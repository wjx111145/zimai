'use strict';

// Run: node tools/test-crossforms-data.cjs
// Full-corpus provenance and selection regression, with simulated font readiness.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const context = vm.createContext({ window: {} });
const load = file => vm.runInContext(read(file), context, { filename: file });
for (const file of ['archive/index.js', 'archive/typography/index.js', 'archive/witness-fonts.js', 'archive-catalog.js']) load(file);
for (const name of fs.readdirSync(path.join(root, 'archive/shards')).filter(f => f.endsWith('.js'))) load('archive/shards/' + name);
const { ZimaiArchive: archive, ZimaiArchiveIndex, ZimaiArchiveShards, ZimaiWitnessFonts } = context.window;
const scriptKeys = ['oracle', 'bronze', 'seal', 'clerical'];
const counts = { matchedDefault: 0, matchedAlternate: 0, raw: 0, atlas: 0 };
const periodTotals = [0, 0, 0, 0];
const fontMissingTotals = { image: 0, unavailable: 0 };
const gaps = [];
const pinnedGaps = {
  '健': [2, 'seal-27_5065', '76f90227002259d31076426265efb54a6f5b1d8a'],
  '兆': [0, 'oracle-0062', 'f359e571b5c37e3a8545b83ee0f81004e558ed9e'],
  '匡': [0, 'oracle-0931', '791f9a58171aa8737db7d42af205b90854c098c5'],
  '币': [0, 'oracle-0466', 'e7a5d801b54a161a7a240b4c39424dcae7121730'],
  '氣': [0, 'oracle-0034', '380bb85c125e98b61d0f83ac8c455bedd64cf1ad'],
  '片': [0, 'oracle-0532', '6b50751a18546ddd11c1c75f69fc9e043489f8dc'],
  '畑': [0, 'oracle-0149', 'f599c4d454dfeaac442085cb91f9d9cd15c9db25'],
  '番': [0, 'oracle-0066', 'f58be982e41609961e08bd63e9693f9b6e3acd27'],
  '紟': [0, 'oracle-0948', '2cbd848822ac841b44181c190de516798ca5ce42'],
  '罔': [0, 'oracle-0578', 'de410dedb57ee2a7ff094da0742aaab317992e53'],
  '肜': [0, 'oracle-0637', '0976af16b8c8b1b2d5a3c10bba1007891610f94b'],
  '驪': [0, 'oracle-0703', '0ff968d35cb15069c550bdc4507df7f15191057c']
};
let multi = 0;
for (const [title, , , mask, , chunk, thumbnail] of ZimaiArchiveIndex.rows) {
  const periods = archive.periods.filter((_, period) => mask & (1 << period));
  const record = { title, periods, thumbnail };
  const witnesses = ZimaiArchiveShards[chunk][title];
  const slots = ZimaiWitnessFonts[title] || {};
  const representativeIndex = archive.representatives(title);
  const wanted = scriptKeys.map((_, period) => period).filter(period => mask & (1 << period));
  const stages = archive.comparisonStages(record, witnesses, { slots, availablePeriods: wanted });
  if (stages.length > 1) multi++;
  assert.equal(JSON.stringify(stages.map(s => s.period)), JSON.stringify(wanted), title + ': exactly one stage per attested script, in order');
  for (const stage of stages) {
    periodTotals[stage.period]++;
    assert.ok(stage.sourceUrl && stage.sourceLabel && stage.citation, title + ': all stages credited');
    if (stage.witnessId) {
      const row = witnesses.find(r => r[0] === stage.witnessId && r[1] === stage.period);
      assert.ok(row, title + ': exact witness mapped to the same period');
      assert.equal(stage.sourceUrl, row[6]);
      if (stage.image) {
        assert.equal(stage.image, row[7]);
        assert.ok(fs.existsSync(path.join(root, stage.image)), title + ': raw file exists');
        assert.equal(stage.fontAvailable, false);
        counts.raw++;
      } else {
        assert.ok(stage.fontAvailable);
        assert.equal(stage.slot, slots[stage.witnessId]);
        assert.ok(Number.isInteger(stage.slot) && stage.slot >= 0 && stage.slot <= 9);
        counts[stage.slot ? 'matchedAlternate' : 'matchedDefault']++;
      }
      assert.match(stage.sourceLabel, row[8] === 'CC-BY-4.0' ? /CC BY 4\.0/ : /CC0 1\.0/);
    } else {
      assert.equal(stage.slot, 0);
      assert.equal(stage.fontAvailable, true);
      assert.equal(stage.sourceUrl, 'https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/data/meta/' + scriptKeys[stage.period] + '.js');
      assert.equal(stage.citation, representativeIndex.find(r => r[0] === stage.period)[1]);
      counts.atlas++;
    }
    if (!representativeIndex.some(row => row[0] === stage.period)) {
      gaps.push(title);
      assert.ok(stage.image, title + ': missing typography stage must be supplied by a real image');
      const [expectedPeriod, expectedId, expectedBlob] = pinnedGaps[title];
      assert.equal(stage.period, expectedPeriod);
      assert.equal(stage.witnessId, expectedId);
      const data = fs.readFileSync(path.join(root, stage.image));
      const blob = crypto.createHash('sha1').update('blob ' + data.length + '\0').update(data).digest('hex');
      assert.equal(blob, expectedBlob, title + ': must use original bytes from main 6800015d');
    }
  }
  const unavailable = archive.comparisonStages(record, witnesses, { slots, availablePeriods: [] });
  assert.equal(JSON.stringify(unavailable.map(s => s.period)), JSON.stringify(wanted), title + ': retain attested stages on font failure');
  for (const stage of unavailable) {
    assert.equal(stage.fontAvailable, false, title + ': never show the modern fallback as historical');
    assert.ok(stage.sourceUrl && stage.sourceLabel);
    if (stage.image) {
      const row = witnesses.find(r => r[0] === stage.witnessId && r[1] === stage.period);
      assert.equal(stage.image, row?.[7]);
      assert.equal(stage.sourceUrl, row?.[6]);
    }
    fontMissingTotals[stage.image ? 'image' : 'unavailable']++;
  }
}
assert.equal(ZimaiArchiveIndex.rows.length, 11885);
assert.equal(multi, 6098);
assert.deepEqual(periodTotals, [2114, 3459, 10592, 5679]);
assert.deepEqual(counts, { matchedDefault: 20665, matchedAlternate: 18, raw: 1149, atlas: 12 });
assert.deepEqual(gaps.sort(), Object.keys(pinnedGaps).sort());
assert.equal(fontMissingTotals.image + fontMissingTotals.unavailable, 21844);
console.log('PASS 11885 heads, 6098 multi-script, 21844 period/head stages', counts, periodTotals);
console.log('PASS all 12 exact original gap images', gaps.join('、'));
console.log('PASS full-corpus font failure fallback', fontMissingTotals);

(async () => {
  // A missing witness-font mapping script must not disable independently
  // loadable default representative font files (e.g. atlas-only 台).
  const loaded = [];
  const fixture = vm.createContext({
    window: {},
    document: {
      createElement: () => ({ remove() {} }),
      head: { append(tag) { queueMicrotask(() => tag.onerror()); } },
      fonts: { load(font, character) {
        loaded.push([font, character]);
        return Promise.resolve(font.includes('Oracle') ? [{}] : []);
      } }
    },
    Promise, Map, Set
  });
  vm.runInContext(read('archive-catalog.js'), fixture);
  const result = await fixture.window.ZimaiArchive.witnessFonts({ title: '台', periods: ['甲骨文', '小篆'] });
  assert.equal(JSON.stringify(result.slots), '{}');
  assert.equal(JSON.stringify(result.availablePeriods), '[0]');
  assert.deepEqual(loaded, [['1em "Zimai Oracle"', '台'], ['1em "Zimai Seal"', '台']]);
  console.log('PASS independent default font readiness even if witness map fails');
})().catch(error => { console.error(error); process.exitCode = 1; });
