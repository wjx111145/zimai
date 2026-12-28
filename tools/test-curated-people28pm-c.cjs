'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c005.js','archive/shards/c006.js','archive/shards/c009.js','archive/shards/c013.js','archive/shards/c019.js','archive/shards/c011.js','archive/shards/c014.js','archive/shards/c013.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids,head] of [["liftBurden", "克", "c005", ["oracle-42_F08B", "bronze-32_F270", "seal-27_514B", "clerical-92_EFB4"], "克"], ["carveJadeGrid", "周", "c006", ["oracle-41_E5BB", "bronze-31_E60F", "seal-27_5468", "clerical-91_E77A"], "周"], ["restAtInn", "宛", "c009", ["oracle-42_F285", "bronze-32_F586", "seal-27_5B9B", "clerical-92_F1CF"], "宛"], ["craftImitation", "效", "c013", ["oracle-41_F1E4", "bronze-31_F1E5", "seal-27_6548", "clerical-91_F25D"], "效"], ["pairedVessels", "爽", "c019", ["oracle-43_E659", "bronze-31_F374", "seal-27_723D", "clerical-91_F36F"], "爽"], ["thoughtfulMind", "念", "c011", ["oracle-41_E622", "bronze-33_EB69", "seal-27_5FF5", "clerical-93_ECBE"], "念"], ["teachWisdom", "智", "c014", ["oracle-41_F572", "bronze-35_F6B2", "seal-27_667A", "clerical-91_F40F"], "智"], ["nimbleWeave", "敏", "c013", ["oracle-41_F1DB", "bronze-31_F1CF", "seal-27_654F", "clerical-91_F254"], "敏"]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0];assert.equal(e.title,char);assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5);assert.equal(e.examples[0].frame,4);
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],r=window.ZimaiArchiveShards[chunk][head].find(r=>r[0]===ids[i]);
 assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));assert.equal(g.witnessId,r[0]);
 if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(e.frames[4].visual,'text');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS new people28pm-c lessons and exact witnesses');
