'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c008.js','archive/shards/c003.js','archive/shards/c034.js','archive/shards/c017.js','archive/shards/c007.js','archive/shards/c021.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["cloud", "云", "c003", ["oracle-43_EAE3", "bronze-38_E8CE", "seal-27_96F2", "clerical-93_F2DF"]], ["evening", "夕", "c008", ["oracle-42_EF2A", "bronze-32_F0D5", "seal-27_5915", "clerical-92_EF03"]], ["snow", "雪", "c034", ["oracle-43_EABF", "bronze-38_E87A", "seal-27_96EA", "clerical-93_F2BA"]]]) {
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
console.log('PASS three new curated nature entries with verified witness rows, scenes and examples');
