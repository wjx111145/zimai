'use strict';
// Verify all newly registered entries and actual raster motion. Install
// @napi-rs/canvas locally or provide NODE_PATH to its install directory.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { createCanvas, Path2D, loadImage, GlobalFonts } = require('@napi-rs/canvas');
const previewChinese = process.env.CJK_FONT && GlobalFonts.registerFromPath(process.env.CJK_FONT, 'ZimaiPreview');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const context = vm.createContext({ window: {}, Path2D });
const load = file => vm.runInContext(read(file), context, { filename: file });
const groups = {
  nature: '丘井冰土旦泉谷雲風李杏桑森麥黍',
  animals: '兔熊燕狐狼虎豕隹雀雉雞鼠',
  objects: '刀刃戈斤斧壺皿盂爵缶豆鬲鼓磬',
  materials: '巾帛糸絲衣角羽玉',
  human: '休從盥眉舌骨齒身走老爪'
};
const idFor = character => 'u' + character.codePointAt(0).toString(16);
load('archive-explanations.js');
load('archive/index.js');
const { ZimaiArchiveExplanations: explanations, ZimaiArchiveIndex: archive } = context.window;
const expected = Object.entries(groups).flatMap(([bundle, chars]) => [...chars].map(character => ({ character, id: idFor(character), bundle })));
const actual = Object.entries(explanations).filter(([, value]) => value.bundle);
assert.equal(actual.length, expected.length, '60 additional bundle-backed archive explanations');
load('meaning-scenes-archive-bulk-shared.js');
const loadedShards = new Set();
const seenHashes = new Set();
const sheet = createCanvas(1200, 2040);
const sheetCtx = sheet.getContext('2d');
sheetCtx.fillStyle = '#17231e'; sheetCtx.fillRect(0, 0, sheet.width, sheet.height);
function coverage(data) { let count = 0; for(let i=3;i<data.length;i+=4) if (data[i]>104) count++; return count; }
function pixels(ctx) { return ctx.getImageData(0, 0, 600, 300).data; }
function motion(before, after) { let count=0; for(let i=0;i<before.length;i+=4) if(Math.abs(before[i]-after[i])+Math.abs(before[i+1]-after[i+1])+Math.abs(before[i+2]-after[i+2])>12) count++; return count; }
(async () => {
  let index = 0;
  for (const [bundle, chars] of Object.entries(groups)) {
    const before = new Set(Object.keys(context.window.ANCIENT_MEANING_SCENES ?? {}));
    load(`meaning-scenes-archive-bulk-${bundle}.js`);
    const all = context.window.ANCIENT_MEANING_SCENES;
    const newIds = Object.keys(all).filter(id => !before.has(id));
    assert.deepEqual(newIds.sort(), [...chars].map(idFor).sort(), 'bundle must register only its own characters');
    for (const character of chars) {
      const id = idFor(character);
      const entry = explanations[id];
      assert.ok(entry, `${character}: missing evidence entry`);
      assert.equal(entry.bundle, bundle); assert.equal(entry.kind, 'meaning');
      assert.ok(entry.sourceLabel && entry.source && entry.note && entry.gloss && entry.label, `${character}: missing explanation/source`);
      assert.match(entry.source, /^https:\/\//); assert.match(entry.glyphUrl, /^https:\/\//);
      assert.ok(entry.noMorph && ['字义示意','字书义'].includes(entry.phase), `${character}: preserve conservative labels for corpus batch`);
      const row = archive.rows.find(row => row[0] === character);
      assert.ok(row, `${character}: missing archive index`);
      if (!loadedShards.has(row[5])) { load(`archive/shards/${row[5]}.js`); loadedShards.add(row[5]); }
      const witness = context.window.ZimaiArchiveShards[row[5]][character].find(r => r[0] === entry.witness);
      assert.ok(witness, `${character}: missing exact JGW witness`);
      assert.equal(witness[6], entry.glyphUrl); assert.equal(witness[7], entry.image); assert.equal(witness[8], 'CC-BY-4.0');
      const glyph = await loadImage(Buffer.from(read(entry.image)));
      assert.ok(glyph.width && glyph.height, `${character}: SVG must decode`);
      const scene = all[id];
      assert.ok(typeof scene.draw === 'function' && typeof scene.drawSubject === 'function');
      const canvas = createCanvas(600, 300), ctx = canvas.getContext('2d');
      scene.draw(ctx, 0); const start = pixels(ctx);
      ctx.clearRect(0,0,600,300); scene.draw(ctx, 1.2); const mid = pixels(ctx);
      ctx.clearRect(0,0,600,300); scene.draw(ctx, 3.35); const end = pixels(ctx);
      const changed = Math.max(motion(start,mid),motion(start,end),motion(mid,end));
      assert.ok(changed > 100, `${character}: insufficient visible motion (${changed})`);
      assert.ok(coverage(end) > 170000, `${character}: missing scene background`);
      const subject = createCanvas(600,300).getContext('2d'); scene.drawSubject(subject,1.2);
      const alpha = coverage(pixels(subject)); assert.ok(alpha > 100 && alpha < 155000, `${character}: transparent subject coverage ${alpha}`);
      const hash = crypto.createHash('sha256').update(Buffer.from(end)).digest('hex');
      assert.ok(!seenHashes.has(hash), `${character}: duplicate final frame`); seenHashes.add(hash);
      const x = (index % 5) * 240, y = Math.floor(index / 5) * 170;
      sheetCtx.drawImage(canvas,x,y,240,120);
      sheetCtx.fillStyle='#f3ead7'; sheetCtx.font=previewChinese ? '15px ZimaiPreview' : '14px sans-serif';
      sheetCtx.fillText(previewChinese ? `${character} · ${entry.gloss}` : `${String(index+1).padStart(2,'0')} · ${id} · ${bundle}`,x+8,y+143,224);
      index++;
      console.log(`PASS ${character} ${entry.witness}: ${changed} changed pixels, ${alpha} subject pixels`);
    }
    console.log(`PASS ${bundle}: ${newIds.length} distinct scenes`);
  }
  if (process.env.CONTACT_SHEET) fs.writeFileSync(process.env.CONTACT_SHEET,sheet.toBuffer('image/png'));
  assert.equal(seenHashes.size,60);
  console.log('PASS 60 independently registered, credited, moving scenes (native Canvas; not browser)');
})().catch(error=>{console.error(error);process.exitCode=1;});
