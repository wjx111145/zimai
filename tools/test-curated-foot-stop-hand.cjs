'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-archive.js','evidence-catalog.js','archive/shards/c030.js','archive/shards/c016.js','archive/shards/c006.js','archive/shards/c025.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const [id,title,chunk,witnesses] of [
 ['foot','足','c030',['oracle-0137','bronze-31_EA40','seal-27_8DB3','clerical-91_EBB5']],
 ['stop','止','c016',['oracle-0097','bronze-31_E707','seal-27_6B62','clerical-91_E83B']],
 ['again','又','c006',['oracle-0196','bronze-31_EEB5','seal-27_53C8','clerical-91_F09D']],
 ['tongue','舌','c025',['oracle-0146','bronze-34_F074','seal-27_820C','clerical-91_EC26']]
]){
 const matches=window.ANCIENT_ENTRIES.filter(e=>e.id===id);assert.equal(matches.length,1,id);
 const e=matches[0];assert.equal(e.title,title);
 assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5);
 for(let i=0;i<4;i++){
  const f=e.frames[i], g=window.ANCIENT_GLYPHS[f.glyph], row=window.ZimaiArchiveShards[chunk][title].find(r=>r[0]===witnesses[i]);
  assert.ok(row);assert.equal(g.url,row[6]);assert.ok(fs.existsSync(path.join(root,g.image)));
  if(row[7])assert.equal(g.image,row[7]);else assert.equal(g.witnessId,row[0]);
  assert.equal(f.id,'glyph-'+f.glyph);assert.ok(f.description);
  if(i&&!(id==='foot'&&i===1))assert.equal(f.compareWith,e.frames[i-1].glyph);
  if(id==='foot'&&i===1)assert.equal(f.shapeMarks.glyph,'foot-bronze');
 }
 assert.equal(e.examples[0].id,'ancient-example');assert.equal(e.examples[0].frame,4);
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id==='foot'?'foot-bronze':e.frames[0].glyph);
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS 足止又舌: 16 exact witnesses, scenes, original examples and frame IDs');
