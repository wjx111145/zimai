'use strict';
const assert = require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c021.js','archive/shards/c024.js','archive/witness-fonts.js'])load(f);
for(const [id,title,n] of [['eye','目',1],['ear','耳',1]]) {
 const matches=window.ANCIENT_ENTRIES.filter(e=>e.id===id);
 assert.equal(matches.length,1);
 const e=matches[0];assert.equal(e.title,title);
 assert.equal(e.frames.length,4+n);
 const ids=id==='eye'?['oracle-41_F45F','bronze-31_F37B','seal-27_76EE','clerical-91_F375']:['oracle-43_EC0A','bronze-33_EEDE','seal-27_8033','clerical-93_F4BC'];
 const rows=window.ZimaiArchiveShards[id==='eye'?'c021':'c024'][title];
 assert.equal(e.examples[0].id,'ancient-example');assert.equal(e.examples[0].frame,4);
 assert.equal(e.examples[0].text,id==='eye'?'王其疒目':'前言戲之耳');
 if(id==='ear')assert.equal(e.meanings.find(m=>m.id==='particle').frame,4);
 assert.equal(e.examples.length,n);
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');
 assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 for (const [i,period] of ['oracle','bronze','seal','clerical'].entries()) {
  const key=id+'-'+period,g=window.ANCIENT_GLYPHS[key];
  assert.equal(e.frames[i].glyph,key);
  assert.equal(e.frames[i].id,'glyph-'+key);
  const row=rows.find(r=>r[0]===ids[i]);assert.equal(row[1],i);assert.equal(g.url,row[6]);
  if(i===0||i===2)assert.equal(g.image,row[7]);
  else {assert.equal(g.witnessId,row[0]);assert.equal(window.ZimaiWitnessFonts[title][row[0]],id==='eye'&&i===3?1:0);}
  assert.ok(e.frames[i].description);
  assert.ok(fs.existsSync(path.join(root,g.image)));
  if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 assert.equal(e.frames.at(-1).visual,'text');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS 目/耳: four attested bands, original scenes and all prior examples');
