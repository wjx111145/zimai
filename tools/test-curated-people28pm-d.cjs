'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c009.js','archive/shards/c004.js','archive/shards/c008.js','archive/shards/c010.js','archive/shards/c003.js','archive/shards/c020.js','archive/shards/c006.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids,head] of [["handBump", "尤", "c009", ["oracle-43_F62F", "bronze-39_EC1F", "seal-27_5C24", "clerical-94_EC33"], "尤"], ["sweepServant", "僕", "c004", ["oracle-45_E3F6", "bronze-35_EF21", "seal-27_50D5", "clerical-91_EF3C"], "僕"], ["servantPosture", "奴", "c008", ["oracle-44_E267", "bronze-33_F1CC", "seal-27_5974", "clerical-93_F746"], "奴"], ["campGroup", "師", "c010", ["oracle-42_EBFC", "bronze-32_EBA4", "seal-27_5E2B", "clerical-92_E9CB"], "師"], ["reciteLow", "今", "c003", ["oracle-42_E793", "bronze-32_E703", "seal-27_4ECA", "clerical-92_E470"], "今"], ["attendIllness", "疾", "c020", ["oracle-42_F38A", "bronze-32_F658", "seal-27_75BE", "clerical-92_F3BF"], "疾"], ["answerYes", "唯", "c006", ["oracle-41_E56A", "bronze-31_E53C", "seal-27_552F", "clerical-91_E742"], "唯"]]) {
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
console.log('PASS new people28pm-d lessons and exact witnesses');
