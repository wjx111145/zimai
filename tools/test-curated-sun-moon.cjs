'use strict';
const assert = require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-nature.js','evidence-catalog.js'])load(f);
for(const [id,title,n] of [['sun','日',3],['moon','月',1]]) {
 const matches=window.ANCIENT_ENTRIES.filter(e=>e.id===id);
 assert.equal(matches.length,1);
 const e=matches[0];assert.equal(e.title,title);
 assert.equal(e.frames.length,4+n);
 assert.equal(e.examples.length,n);
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');
 assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 for (const [i,period] of ['oracle','bronze','seal','clerical'].entries()) {
  const key=id+'-'+period,g=window.ANCIENT_GLYPHS[key];
  assert.equal(e.frames[i].glyph,key);
  assert.ok(e.frames[i].description);
  assert.ok(fs.existsSync(path.join(root,g.image)));
  if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 assert.equal(e.frames.at(-1).visual,'text');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS 日/月: four attested bands, original scenes and all prior examples');
