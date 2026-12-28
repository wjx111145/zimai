'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c003.js','archive/shards/c005.js','archive/shards/c006.js','archive/shards/c013.js','archive/shards/c016.js','archive/shards/c020.js','archive/witness-fonts.js'])load(name);
for(const [id,title,char,chunk,ids] of [["between-people", "介", "介", "c003", ["oracle-41_E3A8", "bronze-33_E660", "seal-27_4ECB", "clerical-91_E603"]], ["clay-urn", "公", "公", "c005", ["oracle-41_E3C1", "bronze-31_E407", "seal-27_516C", "clerical-91_E60D"]], ["prohibit", "勿", "勿", "c005", ["oracle-43_E213", "bronze-33_E7C8", "seal-27_52FF", "clerical-93_E6E7"]], ["square-vessel", "方", "方", "c013", ["oracle-42_F739", "bronze-33_E3E1", "seal-27_65B9", "clerical-93_E281"]], ["old-solid", "古", "古", "c006", ["oracle-41_EBFA", "bronze-31_EB16", "seal-27_53E4", "clerical-91_EC56"]], ["head-armor", "甲", "甲", "c020", ["oracle-43_F5FF", "bronze-34_E613", "seal-27_7532", "clerical-94_EC07"]], ["white-horse", "白", "白", "c020", ["oracle-42_F45C", "bronze-32_F6DF", "seal-27_767D", "clerical-92_F543"]], ["govern-office", "司", "司", "c006", ["oracle-43_E06A", "bronze-33_E603", "seal-27_53F8", "clerical-93_E46E"]], ["village-folk", "民", "民", "c016", ["oracle-41_F43F", "bronze-33_F27D", "seal-27_6C11", "clerical-93_F7F0"]], ["call-person", "召", "召", "c006", ["oracle-41_E53A", "bronze-31_E525", "seal-27_53EC", "clerical-91_E731"]], ["good-fortune", "吉", "吉", "c006", ["oracle-41_E58A", "bronze-31_E5CE", "seal-27_5409", "clerical-91_E76F"]], ["cross-chamber", "亚", "亞", "c003", ["oracle-43_F525", "bronze-34_E4A6", "seal-27_4E9E", "clerical-94_EB71"]]]) {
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
console.log('PASS twelve new curated symbol entries with verified witness rows, scenes and examples');
