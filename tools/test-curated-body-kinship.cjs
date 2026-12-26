'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c005.js','archive/shards/c010.js','archive/shards/c024.js','archive/shards/c028.js','archive/shards/c028.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["elderBrother", "兄", "c005", ["oracle-42_F7C7", "bronze-33_E415", "seal-27_5144", "clerical-93_E2A7"]], ["youngerBrother", "弟", "c010", ["oracle-42_EA30", "bronze-32_E90B", "seal-27_5F1F", "clerical-92_E624"]], ["old", "老", "c024", ["oracle-42_F6C5", "bronze-33_E17D", "seal-27_8001", "clerical-93_E1BD"]], ["seeing", "見", "c028", ["oracle-42_F821", "bronze-33_E455", "seal-27_898B", "clerical-93_E2CB"]], ["speech", "言", "c028", ["oracle-41_EC87", "bronze-31_EB9E", "seal-27_8A00", "clerical-91_ECC7"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0]; assert.equal(e.title,id==='seeing'?'见':char); assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5); assert.equal(e.examples[0].frame,4);assert.equal(e.examples[0].id,'ancient-example');
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],r=window.ZimaiArchiveShards[chunk][char].find(r=>r[0]===ids[i]);
 assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);
 assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));if(r[7])assert.equal(g.image,r[7]);else assert.equal(g.witnessId,r[0]);
 if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(e.frames[4].visual,'text');

}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS five kinship and speech entries with verified witness rows, scenes and examples');
