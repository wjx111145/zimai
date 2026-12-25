'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const window={addEventListener(){},ZimaiArchive:{}};
const document={querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}})};
const ctx=vm.createContext({window,document,URLSearchParams});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js','archive/index.js','archive/shards/c003.js','archive/shards/c019.js','meaning-scenes-body.js','meaning-scenes-objects.js'])vm.runInContext(read(f),ctx,{filename:f});
vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx,{filename:'app.js'});
const manifest=JSON.parse(read('assets/glyphs/batch/curated-human-sources.json')).records;
for(const [id,char,shard] of [['person','人','c003'],['ox','牛','c019']]){
 const matches=window.ANCIENT_ENTRIES.filter(e=>e.id===id);
 assert.equal(matches.length,1);
 const entry=matches[0];assert.equal(entry.title,char);assert.equal(entry.frames.length,5);
 const rows=window.ZimaiArchiveShards[shard][char];
 assert.equal(entry.witnesses.length,4);
 for(let i=0;i<4;i++){
  const key=entry.witnesses[i],record=manifest[key],glyph=window.ANCIENT_GLYPHS[key];
  const witness=rows.find(r=>r[0]===record.witnessId);
  assert.equal(witness[1],i);assert.equal(witness[6],glyph.url);assert.equal(record.image,glyph.image);
  assert.equal(entry.frames[i].glyph,key);assert.equal(entry.frames[i].visual,'character');
  if(i)assert.equal(entry.frames[i].compareWith,entry.witnesses[i-1]);
  assert.ok(fs.existsSync(path.join(root,glyph.image)));
 }
 assert.equal(entry.frames[4].display,entry.examples[0].text);
 assert.ok(entry.frames[4].citations.length);
 const scene=window.AncientMeaningCatalog.get(id);assert.equal(scene.sourceId,'cuhk-'+id);
 assert.equal(scene.glyph,entry.witnesses[0]);
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 const q=JSON.stringify(id);
 assert.match(vm.runInContext('renderStage(meaningOpening(getEntry('+q+')),getEntry('+q+'))',ctx),/meaning-canvas/);
 assert.match(vm.runInContext('renderStage(getEntry('+q+').frames[1],getEntry('+q+'))',ctx),/glyph-comparison/);
 assert.match(vm.runInContext('renderStage(getEntry('+q+').frames[0],getEntry('+q+'))',ctx),/shape-mark-label/);
 assert.match(vm.runInContext('renderStage(getEntry('+q+').frames[4],getEntry('+q+'))',ctx),/excerpt-citation/);
 console.log('PASS',char,'unique route, four exact source witnesses, original scene, labels, citation and comparison');
}
