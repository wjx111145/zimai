'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c005.js','archive/shards/c007.js','archive/shards/c009.js','archive/shards/c013.js','archive/shards/c036.js','archive/shards/c008.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["infantCrown", "兒", "c005", ["oracle-42_F77A", "bronze-33_E409", "seal-27_5152", "clerical-93_E28E"]], ["drumJoy", "喜", "c007", ["oracle-42_E4B8", "bronze-36_E61D", "seal-27_559C", "clerical-92_E287"]], ["offeringFoodYi", "宜", "c009", ["oracle-43_F3DD", "bronze-32_F54E", "seal-27_5B9C", "clerical-92_F29C"]], ["tasteSpoon", "旨", "c013", ["oracle-42_E4A7", "bronze-32_E411", "seal-27_65E8", "clerical-92_E27A"]], ["evenGrain", "齊", "c036", ["oracle-42_F011", "bronze-32_F172", "seal-27_9F4A", "clerical-92_EF64"]], ["droopingGrain", "委", "c008", ["oracle-42_F132", "bronze-33_F5A6", "seal-27_59D4", "clerical-93_F774"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0];assert.equal(e.title,char);assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5);assert.equal(e.examples[0].frame,4);
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],r=window.ZimaiArchiveShards[chunk][char].find(r=>r[0]===ids[i]);
 assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));assert.equal(g.witnessId,r[0]);
 if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(e.frames[4].visual,'text');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS new people28pm-a lessons and exact witnesses');
