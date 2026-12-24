'use strict';

// Run: node tools/test-bulk-evidence.cjs
// Optional: --native-canvas also decodes and samples the original SVGs as pixels.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const context = vm.createContext({ window: {} });
const load = file => vm.runInContext(read(file), context, { filename: file });
for (const file of ['archive/index.js', 'archive/definitions.js', 'archive-explanations.js']) load(file);
const { ZimaiArchiveIndex, ZimaiArchiveDefinitions, ZimaiArchiveExplanations: explanations } = context.window;

// Each Git blob ID is recorded from the unmodified PR #2 base 073a00a672f55024650a01c4aa1349e920d61b3f.
const expected = [
  ['nature', '丘', '0621', '5209', 'c003', '68be580e15f7eb1d2964ebdab44a6b9efb31ff36'],
  ['nature', '井', '0384', '3175', 'c003', '5ac42618990833749d4d47b66eebf8899cf0351a'],
  ['nature', '冰', '0827', '7471', 'c005', '054ff76336ae6c13e86902c695e46ebf9a2d587a'],
  ['nature', '土', '0970', '8974', 'c007', '2250b126f936ecbe249670c13d12e6f206d7e802'],
  ['nature', '旦', '0506', '4256', 'c013', 'a409ddea351a173c2cb1f4abc6c1556e2f1891c9'],
  ['nature', '泉', '0824', '7453', 'c017', '43b4ae9c0e236eba606915a8bc96a9109a0092cf'],
  ['nature', '谷', '0826', '7462', 'c029', 'eb07e689b643cd5b68bf19958b14de7b03f8c3ab'],
  ['nature', '雲', '0839', '7538', 'c034', '0639dbf7dc6af2b5377cfe9bc0d9a9861babea70'],
  ['nature', '風', '0960', '8932', 'c034', '540b2bfbe3b56b9cc386c62f2191e29a244fd1b3'],
  ['nature', '李', '1105', '3408', 'c014', '03fd371c6ee78c334b41d158d0fce7c9c25752e3'],
  ['nature', '杏', '0429', '3406', 'c014', 'd3e6c47ec8cdd59600c889e6e0edfb02148df103'],
  ['nature', '桑', '0463', '3842', 'c015', '063f79cb03c4f0760e8a9d55f5675b9067427e3e'],
  ['nature', '森', '0461', '3838', 'c015', '763fb16b4837065f32d999ca16934b996d693bce'],
  ['nature', '麥', '0419', '3333', 'c036', 'ba0724532ababfb4a2240586d6379014866bf73f'],
  ['nature', '黍', '0544', '4444', 'c036', '4b720eca2dada2f589269b2236714e361b48ea42'],
  ['animals', '兔', '0718', '6262', 'c005', '7690ba0e50b1454095b02c4a6d5a2ef48fca5ab3'],
  ['animals', '熊', '1159', '6380', 'c018', 'f12ecbb9d67914971c53e918869a1111d9d94317'],
  ['animals', '燕', '0842', '7648', 'c019', 'a467310064bb6ed613924256249f0af6bb1d2fa1'],
  ['animals', '狐', '1150', '6348', 'c019', '0a11d63ec228778fd2fdab1cd417bb9bbbfb00ce'],
  ['animals', '狼', '0730', '6345', 'c019', '67fb1ac5be2d2ec76d04780dd85361a7ec72f12f'],
  ['animals', '虎', '0368', '3102', 'c027', 'a93eaef1b648751a006e45890cae71dbbccef748'],
  ['animals', '豕', '0691', '6047', 'c029', '1e051eaf40605faf7f632fd8c3f8c5ae761be6ef'],
  ['animals', '隹', '0273', '2270', 'c033', 'a75ca258357e0723cb7524926e1117468712466e'],
  ['animals', '雀', '0275', '2277', 'c033', '5c17346ce470b1ac8ad78e5c8682ee8cbc01ca28'],
  ['animals', '雉', '0276', '2280', 'c034', '7f0aa7c9174fa973ec58fa1dec90888884cbf287'],
  ['animals', '雞', '0277', '2282', 'c034', '870f1d2ef418cc000324ef137d09ce1495470acd'],
  ['animals', '鼠', '1151', '6359', 'c036', '6447e337dc99acff6366013c3db9adc1d23a5c59'],
  ['objects', '刀', '0320', '2732', 'c005', '11ab6821033ded06c430e311a098ffc40ce3fab0'],
  ['objects', '刃', '0331', '2800', 'c005', 'c001bd611ab0cccaa8c31f1f13b22201af1e4c03'],
  ['objects', '戈', '0908', '8332', 'c012', 'bb9b7e55cfbf24c919b0d2744eb5a9c65b3482f6'],
  ['objects', '斤', '0994', '9427', 'c013', '4cb82f717d71c0b07316c7fdad98ac784659d106'],
  ['objects', '斧', '0995', '9428', 'c013', 'cb7ad1d5a6bf075f719a42f4de2ed7bf40a61380'],
  ['objects', '壺', '0756', '6607', 'c008', '2a8ade918fe85dcefa3a2e5e89828b4b7b607c11'],
  ['objects', '皿', '0370', '3122', 'c021', '57b0420d302c9905de4259bd333ce1b7690a34a0'],
  ['objects', '盂', '0371', '3123', 'c021', 'fdbab01ad9d097da28240c266da49209ccb5c317'],
  ['objects', '爵', '0390', '3186', 'c019', 'adae41c364713b6131d32df3e9006f5331590ebc'],
  ['objects', '缶', '0401', '3270', 'c024', 'f508194d5b369a050367b4c682e5df4caf434c4d'],
  ['objects', '豆', '0362', '3080', 'c029', 'e743ef0f3c0acf370d8690d2441c08f6905bbcd6'],
  ['objects', '鬲', '0184', '1846', 'c035', '4ba28066f7e240f1313489792f2dc47181e3ac93'],
  ['objects', '鼓', '0361', '2041', 'c036', '5ab879de29eeefee6bea6e29379d27f536517d7c'],
  ['objects', '磬', '0685', '6010', 'c021', '09c4f3765dadef777b03edc2bc8c02a6cfc6de21'],
  ['materials', '巾', '0580', '4832', 'c010', '9a162018df852b98d4daa88af4101b734fb4772c'],
  ['materials', '帛', '0582', '4905', 'c010', '4e91559fe26bcf8f729a5ce572319d26e22732fd'],
  ['materials', '糸', '0941', '8473', 'c023', '84a00b539f2aa92388963a0a44a5881c600ac460'],
  ['materials', '絲', '0953', '8737', 'c023', '4f4d1df1a167b2435832855d6d5984a7dcb8e565'],
  ['materials', '衣', '0627', '5230', 'c028', '0eb383ed3eda43febeecde2bacd1f8c97ce257cf'],
  ['materials', '角', '0334', '2815', 'c028', 'b5d856a406c1f0de407c51dd64fd85cd7c39c87c'],
  ['materials', '羽', '0271', '2233', 'c024', '4e47256dde3b2708306022a04574d0238ec70dcd'],
  ['materials', '玉', '0032', '81', 'c019', '2dc75f0af73ee7cfebf244a02794f455086790f4'],
  ['human', '休', '0454', '3799', 'c004', 'cdbde2ea90325f6c4de58a1a86fdd6037f753908'],
  ['human', '從', '0617', '5203', 'c011', 'cd5c9630c3d7c2851ee376f656c33da48a1f0ae0'],
  ['human', '盥', '0376', '3145', 'c021', '443252bcfddd8527965ccede125c02b11c2eed4c'],
  ['human', '眉', '0265', '2210', 'c021', 'eb521670ca050b41e1da37e679708d8ef955040d'],
  ['human', '舌', '0146', '941', 'c025', '734c0a1a19851eeea7de01ff6c6fe8f303d8dd2c'],
  ['human', '骨', '0315', '2559', 'c035', '82405743c8ca37a0e0d847833ec462789891488e'],
  ['human', '齒', '0136', '1277', 'c037', '1cd829d9ad0fd057b5073bb43f79418900cdf97b'],
  ['human', '身', '1132', '5226', 'c030', '6fadc95d7966cbfc56d93c1587bd0c809298cd93'],
  ['human', '走', '1062', '978', 'c030', '666140abf51083d3cb7cb35d58d33916345d28e5'],
  ['human', '老', '0630', '5351', 'c024', '1f6b76eaf12dff8eb9d9033d077c8d0749864681'],
  ['human', '爪', '0187', '1872', 'c019', '727ace77102203c6f9f4bef56ff69a1f53f40010'],
];
assert.equal(expected.length, 60);
assert.equal(new Set(expected.map(([, character]) => character)).size, 60);
assert.equal(new Set(expected.map(([, , witness]) => witness)).size, 60);
const registered = Object.entries(explanations).filter(([, record]) => record.bundle);
assert.equal(registered.length, 60);
const counts = {};
const targets = [];
const loaded = new Set();
for (const [bundle, character, witness, sourceId, chunk, blob] of expected) {
  const id = 'u' + character.codePointAt(0).toString(16);
  const record = explanations[id];
  const image = `archive/illustrations/jgw-1203/${witness}.svg`;
  const source = `https://www.shuowen.org/view/${sourceId}`;
  const glyphUrl = `https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/${witness}.svg`;
  const head = ZimaiArchiveIndex.rows.find(row => row[0] === character);
  assert.ok(head && head[5] === chunk && head[6] === image, character + ' must resolve to the audited index');
  if (!loaded.has(chunk)) {
    load(`archive/shards/${chunk}.js`);
    loaded.add(chunk);
  }
  const archived = context.window.ZimaiArchiveShards[chunk][character].find(row => row[0] === 'oracle-' + witness);
  assert.ok(archived, 'missing exact witness ' + character);
  assert.equal(archived[6], glyphUrl);
  assert.equal(archived[7], image);
  assert.equal(archived[8], 'CC-BY-4.0');
  const definition = ZimaiArchiveDefinitions[character]?.find(row => row.url === source && !row.section.includes('重文'));
  assert.ok(definition?.text, character + ' must cite an independently registered original dictionary headword');
  assert.equal(record.kind, 'meaning');
  assert.equal(record.bundle, bundle);
  assert.equal(record.source, source);
  assert.equal(record.sourceLabel, '《说文解字》');
  assert.equal(record.image, image);
  assert.equal(record.witness, archived[0]);
  assert.equal(record.glyphUrl, glyphUrl);
  assert.match(record.glyphLabel, /档案归字摹本/);
  assert.equal(record.noMorph, true);
  assert.equal(record.phase, '字义示意');
  for (const key of ['label', 'gloss', 'description', 'note']) assert.ok(record[key]?.trim().length, character + ' missing ' + key);
  assert.match(record.note, /不将物象变形为古字/);
  const data = fs.readFileSync(path.join(root, image));
  const actualBlob = crypto.createHash('sha1').update('blob ' + data.length + '\0').update(data).digest('hex');
  assert.equal(actualBlob, blob, character + ' original witness bytes changed');
  assert.match(data.toString('utf8'), /<svg\b[^>]*viewBox=/);
  assert.match(data.toString('utf8'), /<path\b/);
  counts[bundle] = (counts[bundle] || 0) + 1;
  targets.push({ character, data });
}
assert.deepEqual(counts, { nature: 15, animals: 12, objects: 14, materials: 8, human: 11 });
console.log('PASS 60 unique metadata entries, archive shard/credit/license, original cited dictionary row, exact pinned SVG blob and semantic-only phase', counts);

if (process.argv.includes('--native-canvas')) {
  (async () => {
    const { createCanvas, loadImage } = require('@napi-rs/canvas');
    const canvas = createCanvas(200, 200);
    const ctx = canvas.getContext('2d');
    for (const { character, data } of targets) {
      const glyph = await loadImage(data);
      assert.ok(glyph.width > 0 && glyph.height > 0, character + ' must decode');
      const scale = 170 / Math.max(glyph.width, glyph.height);
      const width = glyph.width * scale;
      const height = glyph.height * scale;
      ctx.clearRect(0, 0, 200, 200);
      ctx.drawImage(glyph, (200 - width) / 2, (200 - height) / 2, width, height);
      const pixels = ctx.getImageData(0, 0, 200, 200).data;
      let ink = 0;
      for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 104) ink++;
      assert.ok(ink > 100, character + ' must render discernible SVG ink');
    }
    console.log('PASS raster decoding and visible pixel coverage of all 60 credited original witnesses (native Canvas, not browser)');
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
