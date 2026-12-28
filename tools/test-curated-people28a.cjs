'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c005.js','archive/shards/c006.js','archive/shards/c009.js','archive/shards/c013.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["leadFirst", "先", "c005", ["oracle-42_F7FA", "bronze-33_E439", "seal-27_5148", "clerical-93_E2BF"]], ["roomEcho", "向", "c006", ["oracle-42_F1DE", "bronze-32_F3CE", "seal-27_5411", "clerical-92_F1C4"]], ["grandchildLine", "孫", "c009", ["oracle-43_F0E6", "bronze-33_F64D", "seal-27_5B6B", "clerical-94_E17A"]], ["guardHouse", "守", "c009", ["oracle-45_F5D7", "bronze-32_F546", "seal-27_5B88", "clerical-92_F28C"]], ["tenDayCycle", "旬", "c013", ["oracle-43_E142", "bronze-33_E6D8", "seal-27_65EC", "clerical-93_E4DE"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0];assert.equal(e.title,char==='孫'?'孙':char);assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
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
console.log('PASS new people28a lessons and exact witnesses');
