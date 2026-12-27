'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c003.js','archive/shards/c009.js','archive/shards/c018.js','archive/shards/c031.js','archive/witness-fonts.js'])load(name);
for(const [id,title,char,chunk,ids] of [["wind-center", "中", "中", "c003", ["oracle-41_E253", "bronze-31_E263", "seal-27_4E2D", "clerical-91_E271"]], ["walled-settlement", "邑", "邑", "c031", ["oracle-42_ED2A", "bronze-32_EDDC", "seal-27_9091", "clerical-92_EBE4"]], ["double-flame", "炎", "炎", "c018", ["oracle-43_E60C", "bronze-33_E99A", "seal-27_708E", "clerical-93_EA7A"]], ["new-residence", "宅", "宅", "c009", ["oracle-42_F1BF", "bronze-32_F396", "seal-27_5B85", "clerical-92_F1AC"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0]; assert.equal(e.title,title); assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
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
console.log('PASS four new curated evening places entries with verified witness rows, scenes and examples');
