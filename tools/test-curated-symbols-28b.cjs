'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c003.js','archive/shards/c006.js','archive/shards/c008.js','archive/shards/c010.js','archive/shards/c011.js','archive/shards/c012.js','archive/shards/c020.js','archive/witness-fonts.js'])load(name);
for(const [id,title,char,chunk,ids] of [["permission-gate", "可", "可", "c006", ["oracle-42_E437", "bronze-32_E374", "seal-27_53EF", "clerical-92_E21E"]], ["earth-stake", "才", "才", "c012", ["oracle-42_EB7D", "bronze-32_EAEF", "seal-27_624D", "clerical-92_E9A3"]], ["ancient-handle", "必", "必", "c011", ["oracle-42_F666", "bronze-31_E430", "seal-27_5FC5", "clerical-91_E61E"]], ["adult-hairpin", "夫", "夫", "c008", ["oracle-43_E769", "bronze-33_EAFA", "seal-27_592B", "clerical-93_EBDE"]], ["seedling-plot", "甫", "甫", "c020", ["oracle-45_F15A", "bronze-31_F355", "seal-27_752B", "clerical-91_F34F"]], ["cannot-restore", "弗", "弗", "c010", ["oracle-43_EE67", "bronze-33_F29A", "seal-27_5F17", "clerical-93_F801"]], ["flower-calyx", "不", "不", "c003", ["oracle-43_EB5C", "bronze-33_EE20", "seal-27_4E0D", "clerical-93_F384"]], ["square-town", "丁", "丁", "c003", ["oracle-43_F675", "bronze-34_E66E", "seal-27_4E01", "clerical-94_EC45"]]]) {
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
console.log('PASS eight new curated symbol entries with verified witness rows, scenes and examples');
