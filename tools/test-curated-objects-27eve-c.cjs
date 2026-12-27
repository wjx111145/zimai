'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-archive.js','evidence-catalog.js','archive/shards/c006.js','archive/shards/c010.js','archive/shards/c020.js','archive/witness-fonts.js'])load(name);
for(const [id,title,char,chunk,ids] of [["market-stalls", "市", "市", "c010", ["oracle-45_ECF7", "bronze-32_E81A", "seal-27_5E02", "clerical-92_E535"]], ["handled-bucket", "用", "用", "c020", ["oracle-0253", "bronze-31_F2BA", "seal-27_7528", "clerical-91_F344"]], ["sealing-press", "印", "印", "c006", ["oracle-0666", "bronze-33_E66B", "seal-27_5370", "clerical-93_E4AB"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0]; assert.equal(e.title,title); assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5); assert.equal(e.examples[0].frame,4);assert.equal(e.examples[0].id,'ancient-example');
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],r=window.ZimaiArchiveShards[chunk][char].find(r=>r[0]===ids[i]);
 assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);
 assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));if(r[7])assert.equal(g.image,r[7]);else {assert.equal(g.witnessId,r[0]);assert.equal(window.ZimaiWitnessFonts[char][r[0]],0);}
 if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(e.frames[4].visual,'text');assert.equal(e.examples[0].text,{'market-stalls':'其賈母（毋）敢不即次即市','handled-bucket':'斗用（桶）升','sealing-press':'縣嗇夫若丞及倉、鄉相雜以印之'}[id]);

}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS three new curated object entries with verified witness rows, scenes and examples');
