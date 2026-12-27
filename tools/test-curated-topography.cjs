'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c009.js','archive/shards/c031.js','archive/shards/c033.js','archive/shards/c035.js','archive/witness-fonts.js'])load(name);
for(const [id,title,char,chunk,ids] of [["high", "高", "高", "c035", ["oracle-0405", "bronze-32_E7FE", "seal-27_9AD8", "clerical-92_E517"]], ["eaves", "宇", "宇", "c009", ["oracle-1123", "bronze-32_F3D3", "seal-27_5B87", "clerical-92_F1D4"]], ["land", "陆", "陸", "c033", ["oracle-45_F1A9", "bronze-34_E41C", "seal-27_9678", "clerical-94_EA8C"]], ["descend", "降", "降", "c033", ["oracle-1010", "bronze-34_E436", "seal-27_964D", "clerical-94_EAC4"]], ["distant", "远", "遠", "c031", ["oracle-1068", "bronze-31_E8C7", "seal-27_9060", "clerical-91_EA34"]]]) {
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
console.log('PASS five new curated nature entries with verified witness rows, scenes and examples');
