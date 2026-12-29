'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','meaning-scenes-objects.js','archive/index.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const ids={'above-line':'上','below-line':'下'};
for(const [id,title] of Object.entries(ids)){
 const e=window.ANCIENT_ENTRIES.find(e=>e.id===id);
 assert.ok(e,id+' requires actual curated lesson');assert.equal(e.title,title);assert.equal(e.frames.length,5);
 assert.equal(e.examples[0].frame,4);assert.equal(e.frames.at(-1).display,e.examples[0].text);
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 assert.equal(e.frames[0].shapeMarks.boxes.length,2);
 const info=window.ZimaiArchiveIndex.rows.find(r=>r[0]===title);load('archive/shards/'+info[5]+'.js');
 const prov=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-more29c-sources.json'),'utf8'));
 const digest=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
  const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],item=prov.records[key];
  assert.equal(item.character,title);assert.equal(item.period,i);assert.equal(item.sourceUrl,g.url);assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
  assert.equal(digest(g.image),item.sha256);
  if(i===2){
   assert.equal(g.period,'小篆');assert.equal(item.license,'PDM-1.0');assert.ok(g.externalSourceId);assert.equal(g.witnessId,undefined);
   assert.equal(digest(item.rawImage),item.rawSha256);assert.ok(item.pdfPage===10||item.pdfPage===21);assert.ok(item.sourcePdfSha256.length===64);assert.equal(item.rasterLongEdge,2800);
   assert.match(g.label,/正篆/);assert.ok(!g.label.includes('古文'));
  } else{
   const row=window.ZimaiArchiveShards[info[5]][title].find(r=>r[0]===item.witnessId);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.equal(item.license,'CC0-1.0');assert.equal(window.ZimaiWitnessFonts[title][row[0]],item.slot);
  }
 }
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS paired 上下, six exact archive witnesses, two genuine separately verified positive-seal source scans, and independent authored scenes');
