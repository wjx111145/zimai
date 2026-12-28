'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c012.js','archive/witness-fonts.js'])load(name);
const records=[["branchBreak-oracle", "折", "c012", "oracle-41_E307", "oracle-12.woff2", 1, "503b36bf558f5a75ca1c894e8b1eea3f51a4493c"], ["branchBreak-bronze", "折", "c012", "bronze-31_E321", "bronze-13.woff2", 0, "c0fc07216faa28a2c303578092a1098d0f5b27d3"], ["branchBreak-seal", "折", "c012", "seal-27_6298", null, null, "b68d15a39ec3226ebc8a0bfbe0f6a8f1ed3f55cc"], ["branchBreak-clerical", "折", "c012", "clerical-91_E4AF", "clerical-17.woff2", 1, "7f785c8e2dd3dd198a21797db0228fe5baf79632"]];
const lessons=[["branchBreak", "折"]];
for(const [id,char] of lessons) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id);assert.equal(entries.length,1,id);
 const e=entries[0];assert.equal(e.title,char);assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5);assert.equal(e.examples[0].frame,4);
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 const selected=records.filter(r=>r[0].startsWith(id+'-'));
 assert.equal(selected.length,4);
 for(const [i,[key,head,chunk,witness,font,slot]] of selected.entries()){
  const g=window.ANCIENT_GLYPHS[key],r=window.ZimaiArchiveShards[chunk][head].find(r=>r[0]===witness);
  assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));assert.equal(g.witnessId,r[0]);if(font){assert.equal(window.ZimaiWitnessFonts[head][witness],slot);assert.ok(g.assetSource.endsWith(font));}else{assert.equal(g.image,r[7]);assert.equal(g.license,'CC0 1.0');}
  if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
  if(head!==char)assert.ok(e.relations.some(rel=>rel.label===head),head+' relation');
 }
 assert.equal(e.frames[4].visual,'text');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS new action lessons and all 4 exact witnesses');
