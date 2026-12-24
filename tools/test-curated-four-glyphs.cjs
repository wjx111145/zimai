'use strict';

// Run node tools/test-curated-four-glyphs.cjs; --native-canvas checks actual raster ink.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file));
const context = vm.createContext({ window: { ANCIENT_GLYPHS: {} } });
const load = file => vm.runInContext(read(file).toString('utf8'), context, { filename: file });
for (const file of ['batch-glyphs.js', 'archive/index.js', 'archive/witness-fonts.js']) load(file);
const { ANCIENT_GLYPHS: glyphs, ZimaiArchiveIndex, ZimaiWitnessFonts } = context.window;
const { atlasCommit, records } = JSON.parse(read('assets/glyphs/batch/curated-four-sources.json'));
const expected = { field: '田', gate: '門', cart: '車', forest: '林' };
const periods = ['oracle', 'bronze', 'seal', 'clerical'];
const scripts = ['甲骨文', '金文', '小篆', '隶书'];
assert.equal(atlasCommit, 'ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9');
assert.equal(Object.keys(records).length, 16);
const sourceList = [];
const loaded = new Set();
let original = 0;
let exported = 0;
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
const blob = data => crypto.createHash('sha1').update('blob ' + data.length + '\0').update(data).digest('hex');
for (const [prefix, character] of Object.entries(expected)) {
  for (const [period, script] of periods.entries()) {
    const key = prefix + '-' + script;
    const provenance = records[key];
    const glyph = glyphs[key];
    assert.equal(provenance.character, character);
    assert.equal(provenance.period, period);
    assert.equal(glyph.period, scripts[period]);
    assert.equal(glyph.witnessId, provenance.witnessId);
    assert.equal(glyph.image, provenance.image);
    assert.equal(glyph.url, provenance.sourceUrl);
    const row = ZimaiArchiveIndex.rows.find(row => row[0] === character);
    assert.equal(row[3], 15);
    assert.equal(row[5], provenance.chunk);
    if (!loaded.has(provenance.chunk)) {
      load('archive/shards/' + provenance.chunk + '.js');
      loaded.add(provenance.chunk);
    }
    const witness = context.window.ZimaiArchiveShards[provenance.chunk][character]
      .find(item => item[0] === provenance.witnessId && item[1] === period);
    assert.ok(witness, key + ' must correspond to an exact same-period archive witness');
    assert.equal(witness[6], glyph.url);
    assert.equal(witness[8], provenance.license);
    const data = read(glyph.image);
    assert.equal(sha(data), provenance.sha256);
    assert.match(data.toString('utf8'), /<svg\b[^>]*viewBox=/);
    assert.match(data.toString('utf8'), /<path\b/);
    if (period === 0) {
      assert.equal(glyph.license, 'CC BY 4.0');
      assert.equal(witness[7], glyph.image);
      assert.equal(glyph.assetSource, witness[6]);
      assert.equal(blob(data), provenance.gitBlob);
      assert.match(glyph.label, /档案归字摹本/);
      original++;
    } else {
      assert.equal(glyph.license, 'CC0 1.0');
      assert.equal(witness[7], '');
      assert.equal(ZimaiWitnessFonts[character][witness[0]], 0);
      assert.equal(provenance.slot, 0);
      assert.equal(glyph.assetSource, provenance.fontUrl);
      const font = read(provenance.font);
      assert.equal(sha(font), provenance.fontSha256);
      assert.equal(blob(font), provenance.fontGitBlob);
      assert.match(glyph.label, /由已核验字体轮廓导出/);
      assert.match(data.toString('utf8'), /<path fill="#111" d="M/);
      assert.equal((data.toString('utf8').match(/<path\b/g) || []).length, 1);
      const bounds = data.toString('utf8').match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
      assert.deepEqual(bounds, provenance.viewBox);
      assert.ok(bounds.every(Number.isFinite) && bounds[2] > 0 && bounds[3] > 0);
      exported++;
    }
    sourceList.push([key, data]);
  }
}
assert.equal(original, 4);
assert.equal(exported, 12);
console.log('PASS 16 exact archive/glyph/source links, 4 unchanged JGW originals and 12 verified pinned-font SVG exports');
if (process.argv.includes('--native-canvas')) (async () => {
  const { createCanvas, loadImage } = require('@napi-rs/canvas');
  const canvas = createCanvas(160, 160);
  const ctx = canvas.getContext('2d');
  for (const [key, data] of sourceList) {
    const image = await loadImage(data);
    assert.ok(image.width > 0 && image.height > 0, key + ' must decode');
    const scale = 135 / Math.max(image.width, image.height);
    const width = image.width * scale, height = image.height * scale;
    ctx.clearRect(0, 0, 160, 160);
    ctx.drawImage(image, (160 - width) / 2, (160 - height) / 2, width, height);
    const pixels = ctx.getImageData(0, 0, 160, 160).data;
    let ink = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 104) ink++;
    assert.ok(ink > 100 && ink < 160 * 160 * 0.85, key + ' must show ink on a transparent background');
  }
  console.log('PASS actual raster ink for all 16 historical glyph images (native Canvas, not browser)');
})().catch(err => { console.error(err); process.exitCode = 1; });
