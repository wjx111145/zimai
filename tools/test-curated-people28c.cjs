'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c008.js','archive/shards/c010.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["sleeveRitual", "巫", "c010", ["oracle-42_E328", "bronze-32_E2A3", "seal-27_5DEB", "clerical-92_E1B0"]], ["middleFrame", "央", "c008", ["oracle-45_E003", "bronze-32_E81C", "seal-27_592E", "clerical-92_E54D"]], ["familyName", "姓", "c008", ["oracle-43_EC8C", "bronze-33_F04F", "seal-27_59D3", "clerical-93_F6E0"]], ["hornedAdornment", "姜", "c008", ["oracle-43_EC8D", "bronze-33_F066", "seal-27_59DC", "clerical-93_F6E2"]], ["littleSister", "妹", "c008", ["oracle-43_ECF2", "bronze-33_F1BE", "seal-27_59B9", "clerical-93_F73A"]]]) {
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
console.log('PASS new people28c lessons and exact witnesses');
