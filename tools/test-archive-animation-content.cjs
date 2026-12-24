'use strict';

// Run with: node tools/test-archive-animation-content.cjs
// Playwright + Chromium required by default. CHROMIUM_PATH may override bundled Chromium.
// --native-canvas uses @napi-rs/canvas instead for actual raster checks without a browser.
// Optional CONTACT_SHEET=/tmp/zimai-scenes.png captures the final scene poses.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const context = vm.createContext({ window: {} });
const load = file => vm.runInContext(read(file), context, { filename: file });
for (const file of ['archive/index.js', 'archive-explanations.js', 'meaning-glyph-masks.js']) load(file);
const { ZimaiArchiveIndex, ZimaiArchiveExplanations: explanations, ANCIENT_MEANING_GLYPH_MASKS: masks } = context.window;

const additions = [
  ['車', '1000', 'c030'], ['竹', '0336', 'c022', true],
  ['米', '0545', 'c023'], ['自', '0266', 'c025'], ['林', '0458', 'c014'],
  ['矢', '0402', 'c021'], ['立', '0767', 'c022'], ['石', '0684', 'c021', true]
];
const cases = additions.map(([character, witness, shard, noMorph = false]) => {
  const id = 'u' + character.codePointAt(0).toString(16);
  const explanation = explanations[id];
  const expectedImage = 'archive/illustrations/jgw-1203/' + witness + '.svg';
  const expectedUrl = 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/' + witness + '.svg';
  assert.ok(ZimaiArchiveIndex.rows.some(row => row[0] === character && row[5] === shard));
  load('archive/shards/' + shard + '.js');
  const archived = context.window.ZimaiArchiveShards[shard][character].find(row => row[0] === 'oracle-' + witness);
  assert.ok(archived, character + ' must have the exact archived witness');
  assert.equal(archived[6], expectedUrl);
  assert.equal(archived[7], expectedImage);
  assert.equal(archived[8], 'CC-BY-4.0');
  assert.equal(explanation.image, expectedImage);
  assert.equal(explanation.witness, archived[0]);
  assert.equal(explanation.glyphUrl, expectedUrl);
  assert.equal(explanation.sourceLabel, '香港中文大学《汉语多功能字库》');
  assert.equal(explanation.source, 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=' + encodeURIComponent(character));
  assert.equal(explanation.noMorph, noMorph);
  assert.equal(explanation.phase, noMorph ? '字义示意' : '本义');
  if (noMorph) {
    assert.match(explanation.note, /不演示造字过程/);
    assert.match(explanation.glyphLabel, /档案归字摹本/);
  }
  const svg = read(expectedImage);
  assert.equal(masks[expectedImage], svg, 'bundled mask must be the original SVG, byte for byte');
  return { id, character, noMorph, svg };
});
console.log('PASS exact archive index, witness, source URL, licensing, phase, and original mask for all 8 additions');

function exerciseCanvas(cases, scenes, surface, decode, show) {
  const rgba = ctx => ctx.getImageData(0, 0, 600, 300).data;
  const coverage = pixels => {
    let count = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 104) count++;
    return count;
  };
  return Promise.all(cases.map(async ({ id, character, svg }) => {
    const scene = scenes[id];
    const canvas = surface();
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    scene.draw(ctx, 0);
    const before = rgba(ctx);
    ctx.clearRect(0, 0, 600, 300);
    scene.draw(ctx, 3.35);
    const end = rgba(ctx);
    let changed = 0;
    for (let i = 0; i < end.length; i += 4) if (Math.abs(end[i] - before[i]) + Math.abs(end[i + 1] - before[i + 1]) + Math.abs(end[i + 2] - before[i + 2]) > 12) changed++;
    const subject = surface().getContext('2d');
    scene.drawSubject(subject, 3.35);
    const subjectPixels = coverage(rgba(subject));
    const ink = surface().getContext('2d');
    const image = await decode(svg);
    const scale = 180 / Math.max(image.naturalWidth, image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    ink.drawImage(image, (600 - width) / 2, (288 - height) / 2, width, height);
    const glyphPixels = coverage(rgba(ink));
    // The production morph uses two-pixel samples and a >104 alpha threshold.
    let sampled = 0;
    const data = rgba(ink);
    for (let y = 1; y < 300; y += 2) for (let x = 1; x < 600; x += 2) if (data[(y * 600 + x) * 4 + 3] > 104) sampled++;
    show(canvas, character);
    return { character, changed, subjectPixels, glyphPixels, sampled, painted: coverage(end) };
  }));
}

async function runNative() {
  const { createCanvas, Path2D, loadImage } = require('@napi-rs/canvas');
  const sceneContext = vm.createContext({ window: {}, Path2D });
  vm.runInContext(read('meaning-scenes-archive.js'), sceneContext);
  const sheet = createCanvas(1200, 360);
  const sheetCtx = sheet.getContext('2d');
  sheetCtx.fillStyle = '#17231e';
  sheetCtx.fillRect(0, 0, sheet.width, sheet.height);
  const results = await exerciseCanvas(cases, sceneContext.window.ANCIENT_MEANING_SCENES,
    () => createCanvas(600, 300), svg => loadImage(Buffer.from(svg)),
    (canvas, character) => {
      const index = cases.findIndex(item => item.character === character);
      const x = index % 4 * 300;
      const y = Math.floor(index / 4) * 180;
      sheetCtx.drawImage(canvas, x, y, 300, 150);
      sheetCtx.font = '14px sans-serif';
      sheetCtx.fillStyle = '#f3ead7';
      sheetCtx.fillText(cases[index].id + ' / ' + additions[index][1], x + 10, y + 170);
    });
  if (process.env.CONTACT_SHEET) fs.writeFileSync(process.env.CONTACT_SHEET, sheet.toBuffer('image/png'));
  return results;
}

async function runBrowser() {
  const { chromium } = require('playwright');
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 720 } });
    await page.setContent('<style>body{margin:0;background:#17231e;color:#f3ead7;font:18px sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}figure{margin:0;text-align:center} canvas{width:100%;height:auto;display:block}</style>');
    await page.addScriptTag({ path: path.join(root, 'meaning-scenes-archive.js') });
    await page.addScriptTag({ content: exerciseCanvas.toString() });
    const results = await page.evaluate(async cases => {
      const surface = () => { const canvas = document.createElement('canvas'); canvas.width = 600; canvas.height = 300; return canvas; };
      const decode = async svg => {
        const image = new Image();
        image.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
        await image.decode();
        return image;
      };
      return exerciseCanvas(cases, window.ANCIENT_MEANING_SCENES, surface, decode, (canvas, character) => {
        const figure = document.createElement('figure');
        figure.style.order = cases.findIndex(item => item.character === character);
        const caption = document.createElement('figcaption');
        caption.textContent = character;
        figure.append(canvas, caption);
        document.body.append(figure);
      });
    }, cases);
    if (process.env.CONTACT_SHEET) await page.screenshot({ path: process.env.CONTACT_SHEET, fullPage: true });
    return results;
  } finally { await browser.close(); }
}

(async () => {
    const native = process.argv.includes('--native-canvas');
    const results = await (native ? runNative() : runBrowser());
    console.log('Raster backend:', native ? 'native Canvas (not Chromium)' : 'Chromium');
    for (const result of results) {
      assert.ok(result.changed > 100, result.character + ': scene must visibly change over time');
      assert.ok(result.painted > 170000, result.character + ': full scene must paint background');
      assert.ok(result.subjectPixels > 100 && result.subjectPixels < 80000, result.character + ': transparent subject must be suitable for targeted morph');
      assert.ok(result.glyphPixels > 100 && result.sampled > 100, result.character + ': original SVG must decode and provide glyph samples');
      console.log('PASS scene', result);
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
