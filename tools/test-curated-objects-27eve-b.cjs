'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-archive.js','evidence-catalog.js','archive/shards/c009.js','archive/shards/c010.js','archive/witness-fonts.js'])load(name);
for(const [id,title,char,chunk,ids] of [["waist-braid", "带", "帶", "c010", ["oracle-45_EB37", "bronze-37_E725", "seal-27_5E36", "clerical-92_F4D2"]], ["stored-treasure", "宝", "寶", "c009", ["oracle-42_F1FE", "bronze-32_F427", "seal-27_5BF6", "clerical-91_E512"]], ["raise-pillar", "建", "建", "c010", ["oracle-44_E24A", "bronze-31_E9DE", "seal-27_5EFA", "clerical-91_EB33"]]]) {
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
 assert.equal(e.frames[4].visual,'text');assert.equal(e.examples[0].text,{'waist-braid':'衣、常（裳）、帶、巿','stored-treasure':'用乍（作）父己寶尊彝','raise-pillar':'建我邦國'}[id]);

}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS three new curated object entries with verified witness rows, scenes and examples');
