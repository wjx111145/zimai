'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c021.js','archive/shards/c030.js','archive/shards/c016.js','archive/shards/c008.js','archive/shards/c009.js','archive/shards/c016.js','archive/shards/c019.js','archive/shards/c006.js','archive/shards/c004.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["brow", "眉", "c021", ["oracle-41_F500", "bronze-31_F3C9", "seal-27_7709", "clerical-91_F3CE"]], ["body", "身", "c030", ["oracle-44_E23B", "bronze-33_E10A", "seal-27_8EAB", "clerical-93_E0BF"]], ["step", "步", "c016", ["oracle-41_E7D2", "bronze-31_E73A", "seal-27_6B65", "clerical-91_E874"]], ["woman", "女", "c008", ["oracle-43_EC67", "bronze-33_F00B", "seal-27_5973", "clerical-93_F6D6"]], ["child", "子", "c009", ["oracle-43_E6CC", "bronze-34_E869", "seal-27_5B50", "clerical-94_ECC4"]], ["mother", "母", "c016", ["oracle-43_ECB4", "bronze-33_F14C", "seal-27_6BCD", "clerical-93_F70F"]], ["father", "父", "c019", ["oracle-41_EED8", "bronze-31_EEF5", "seal-27_7236", "clerical-91_F0B4"]], ["friend", "友", "c006", ["oracle-41_EFE7", "bronze-31_F007", "seal-27_53CB", "clerical-91_F11B"]], ["rest", "休", "c004", ["oracle-42_EAD6", "bronze-32_E9FC", "seal-27_4F11", "clerical-92_E920"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0]; assert.equal(e.title,char); assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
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
console.log('PASS nine new curated body entries with verified witness rows, scenes and examples');
