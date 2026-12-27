'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c006.js','archive/shards/c010.js','archive/shards/c020.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["extend", "延", "c010", ["oracle-41_E86D", "bronze-31_E9EE", "seal-27_5EF6", "clerical-91_EB58"]], ["peril", "危", "c006", ["oracle-45_E28B", "bronze-37_F766", "seal-27_5371", "clerical-93_E680"]], ["allTogether", "皆", "c020", ["oracle-41_E68E", "bronze-31_F4A5", "seal-27_7686", "clerical-91_F3E2"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0]; assert.equal(e.title,char==='夾'?'夹':char); assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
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
console.log('PASS body/pose entries with verified witness rows, scenes and examples');
