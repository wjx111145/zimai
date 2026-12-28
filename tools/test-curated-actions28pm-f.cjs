'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c025.js','archive/witness-fonts.js'])load(name);
const records=[["lookDownRiver-oracle", "臨", "c025", "oracle-44_E2B4", "oracle-26.woff2", 0, "0386276a4ad174a1370599bc8ba472cb212e122a"], ["lookDownRiver-bronze", "臨", "c025", "bronze-33_E108", "bronze-32.woff2", 1, "c047fb13b3afe67e334fd42c55050b8fff1a2fec"], ["lookDownRiver-seal", "臨", "c025", "seal-27_81E8", "seal-27.woff2", 0, "580dfa1fa8014df4ee264b88a7243e0b811061d4"], ["lookDownRiver-clerical", "臨", "c025", "clerical-93_E0BD", "clerical-43.woff2", 3, "4a0d591ece5e06d1d023408e34d0d4eeab51c13c"]];
const lessons=[["lookDownRiver", "临"]];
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
