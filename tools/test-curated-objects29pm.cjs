'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','meaning-scenes-objects.js','archive/index.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const ids={'variant-change':['更','更','㪅'],'variant-levy':['责','責','𧵩'],'variant-drawpattern':['画','畫','𨽶'],'variant-equipped':['备','備','僃'],'variant-casket':['函','函','圅']};
for(const [id,[title,canonical,variant]] of Object.entries(ids)){
 const e=window.ANCIENT_ENTRIES.find(e=>e.id===id);
 assert.ok(e,id+' requires actual curated lesson');
 assert.equal(e.title,title);assert.equal(e.frames.length,5);
 assert.equal(e.examples[0].frame,4);assert.equal(e.frames.at(-1).display,e.examples[0].text);
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 assert.ok(e.relations.some(r=>r.type==='异体'&&r.label===variant));assert.ok(e.frames[0].shapeMarks.boxes.length>=2);

 const prov=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-objects29pm-sources.json'),'utf8'));
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
  const char=i===2?variant:canonical,info=window.ZimaiArchiveIndex.rows.find(r=>r[0]===char);
  load('archive/shards/'+info[5]+'.js');
  const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],item=prov.records[key],row=window.ZimaiArchiveShards[info[5]][char].find(r=>r[0]===item.witnessId);
  assert.equal(item.character,char);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.equal(item.license,'CC0-1.0');assert.equal(window.ZimaiWitnessFonts[char][row[0]],item.slot);
  assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,g.image))).digest('hex'),item.sha256);
 }
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS five new curated variant courses, twenty source-bound glyph files and distinct scene bundle');
