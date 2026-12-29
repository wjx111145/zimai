'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','meaning-scenes-objects.js','archive/index.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const ids={'variant-depth':['深','㴱'],'variant-daylight':['昼','𦘘']};
for(const [id,[title,variant]] of Object.entries(ids)){
 const e=window.ANCIENT_ENTRIES.find(e=>e.id===id);
 assert.ok(e,id+' requires actual curated lesson');
 assert.equal(e.title,title);assert.equal(e.frames.length,5);
 assert.equal(e.examples[0].frame,4);assert.equal(e.frames.at(-1).display,e.examples[0].text);
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 assert.ok(e.relations.some(r=>r.type==='异体'&&r.label===variant));assert.ok(e.frames[0].shapeMarks.boxes.length>=2);

 const prov=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-nature29pm-sources.json'),'utf8'));
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
  const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],item=prov.records[key],head=i===2?variant:(title==='昼'?'晝':title);
  const info=window.ZimaiArchiveIndex.rows.find(r=>r[0]===head);load('archive/shards/'+info[5]+'.js');
  const row=window.ZimaiArchiveShards[info[5]][head].find(r=>r[0]===item.witnessId);
  assert.equal(item.character,head);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.equal(item.license,'CC0-1.0');assert.equal(window.ZimaiWitnessFonts[head][row[0]],item.slot);
  assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,g.image))).digest('hex'),item.sha256);
 }
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
const mo=window.ANCIENT_ENTRIES.find(e=>e.id==='mo');
assert.equal(mo.frames[0].id,'sunset');assert.equal(mo.frames[0].visual,'meaning-scene');
assert.deepEqual(Array.from(mo.frames,f=>f.id),['sunset','oracle','san-pan','seal','clerical','caiwei']);
assert.deepEqual(Array.from(mo.examples,e=>[e.id,e.frame]),[['shuowen-dusk',3],['heji-29807',1],['caiwei-year',5],['caiwei-grief',5],['san-pan',2]]);
assert.equal(window.AncientMeaningCatalog.get('mo').glyph,'moOracle');assert.equal(typeof window.ANCIENT_MEANING_SCENES.mo.drawSubject,'function');
console.log('PASS two new variant courses, eight source-bound glyph files, existing mo chapter and example anchors intact');
