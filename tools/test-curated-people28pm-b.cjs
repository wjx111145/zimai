'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c004.js','archive/shards/c008.js','archive/shards/c007.js','archive/shards/c004.js','archive/shards/c011.js','archive/shards/c036.js','archive/witness-fonts.js'])load(name);
for(const [id,char,chunk,ids,head] of [["orderedSlips", "仑", "c004", ["oracle-45_E3E2", "bronze-32_E700", "seal-27_4F96", "clerical-92_E46C"], "侖"], ["luxuryDisplay", "夸", "c008", ["oracle-43_E658", "bronze-33_EA03", "seal-27_5938", "clerical-93_EB0B"], "夸"], ["earthenHeight", "尧", "c007", ["oracle-43_F2E5", "bronze-34_F520", "seal-27_582F", "clerical-94_E607"], "堯"], ["relayCarriage", "传", "c004", ["oracle-42_F506", "bronze-32_F808", "seal-27_50B3", "clerical-92_F716"], "傳"], ["paceBehind", "後", "c011", ["oracle-42_E9F9", "bronze-31_E954", "seal-27_5F8C", "clerical-91_EAEB"], "後"], ["pairedAntlers", "麗", "c036", ["oracle-44_E280", "bronze-33_E8F4", "seal-27_9E97", "clerical-93_E881"], "麗"]]) {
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
console.log('PASS new people28pm-b lessons and exact witnesses');
