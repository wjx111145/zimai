'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c004.js','archive/shards/c006.js','archive/shards/c008.js','archive/shards/c024.js','archive/shards/c028.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids] of [["listenVoices", "聽", "c024", ["oracle-43_EC25", "bronze-33_EEF5", "seal-27_807D", "clerical-93_F4EA"]], ["inspectPottery", "視", "c028", ["oracle-42_F822", "bronze-33_E467", "seal-27_8996", "clerical-93_E2D8"]], ["bindHairWife", "妻", "c008", ["oracle-41_F1E3", "bronze-33_F11C", "seal-27_59BB", "clerical-93_F702"]], ["appointRuler", "命", "c006", ["oracle-41_E539", "bronze-31_E4EE", "seal-27_547D", "clerical-91_E726"]], ["answerThenGo", "如", "c008", ["oracle-43_ED87", "bronze-33_F213", "seal-27_5982", "clerical-93_F78D"]], ["carryResponsibility", "任", "c004", ["oracle-42_F4F6", "bronze-32_F7F9", "seal-27_4EFB", "clerical-92_F6D7"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0];assert.equal(e.title,char==='視'?'视':char);assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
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
console.log('PASS new people28b lessons and exact witnesses');
