'use strict';
// Source-scene raster review. Uses the actual Canvas draw/drawSubject functions,
// not a mock context; no runtime/browser changes. Install @napi-rs/canvas in a
// tools-only location, or set ZIMAI_CANVAS_MODULE to its module directory.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { createCanvas, Path2D } = require(process.env.ZIMAI_CANVAS_MODULE || '@napi-rs/canvas');
const root = path.resolve(__dirname, '..');
const window = {};
const context = vm.createContext({window, Path2D});
for (const file of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-nature.js','meaning-scenes-body.js','meaning-scenes-objects.js','meaning-scenes-archive.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'), context, {filename:file});
}
const ids = window.ANCIENT_ENTRIES.filter(e => window.AncientMeaningCatalog.get(e.id)).map(e => e.id);
function render(id, time, subject = false) {
  const scene = window.ANCIENT_MEANING_SCENES[id];
  assert.ok(scene?.draw, `missing scene: ${id}`);
  if (subject && !scene.drawSubject) return null;
  const canvas = createCanvas(600,300);
  const ctx = canvas.getContext('2d');
  (subject ? scene.drawSubject : scene.draw)(ctx,time);
  const raster = ctx.getImageData(0,0,canvas.width,canvas.height).data;
  assert.ok(raster.some((value,i)=>i%4===3&&value>104),`blank scene: ${id}`);
  return {canvas, hash:crypto.createHash('sha256').update(raster).digest('hex')};
}
function sample(id, directory) {
  const row={id, title:window.ANCIENT_ENTRIES.find(e=>e.id===id).title, frames:{}};
  for(const [label,time,subject] of [['start',.25,false],['action',1.5,false],['pose',3.35,false],['subject',3.35,true]]) {
    const result=render(id,time,subject);
    row.frames[label]=result?.hash??null;
    if(directory&&result)fs.writeFileSync(path.join(directory,`${id}-${label}.png`),result.canvas.toBuffer('image/png'));
  }
  return row;
}
function exactDuplicates(rows) {
  const seen = new Map();
  for (const row of rows) {
    const key=JSON.stringify(row.frames);
    const group=seen.get(key)||[];
    group.push(row.id);seen.set(key,group);
  }
  return [...seen.values()].filter(group=>group.length>1);
}
if(require.main===module){
  if(!process.argv[2])throw new Error('Usage: node tools/render-meaning-review.cjs OUTPUT_DIR [entry IDs...]');
  const out=path.resolve(process.argv[2]);
  fs.mkdirSync(out,{recursive:true});
  const requested=process.argv.slice(3);
  const rows=(requested.length?requested:ids).map(id=>sample(id,out));
  const manifest={rows,exactDuplicates:exactDuplicates(rows)};
  fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
  console.log(`Rendered ${rows.length} entry scenes to ${out}. Inspect first/action/pose/subject images; hashes and nonblank checks are not a substitute for semantic visual review.`);
  console.log('Identical sampled scenes:',manifest.exactDuplicates);
}
module.exports={render,sample,exactDuplicates,ids};
