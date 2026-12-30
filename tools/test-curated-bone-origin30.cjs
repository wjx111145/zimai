'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c005.js','archive/shards/c035.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const id='bone-support',e=window.ANCIENT_ENTRIES.find(e=>e.id===id);
assert.ok(e,'骨 needs explicit oracle 冎 parent-form course');
assert.equal(e.title,'骨');assert.equal(e.frames.length,5);assert.ok(!e.aliases.includes('冎'));
assert.ok(e.relations.some(r=>r.type==='初文'&&r.label==='冎'));assert.match(e.frames[0].title,/冎/);assert.match(e.frames[0].description,/骨架/);
assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
assert.ok(e.frames[0].shapeMarks.boxes.length>=2);
const p=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-bone-origin30-sources.json'),'utf8'));
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
for(const [i,script] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+script,g=window.ANCIENT_GLYPHS[key],r=p.records[key];assert.equal(g.image,r.image);assert.equal(sha(g.image),r.sha256);assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 const ch=i>=2?'骨':'冎',shard=i>=2?'c035':'c005',row=window.ZimaiArchiveShards[shard][ch].find(x=>x[0]===r.witnessId);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.equal(window.ZimaiWitnessFonts[ch][row[0]],r.slot);assert.equal(r.character,ch);assert.equal(r.license,'CC0-1.0');
}
assert.equal(window.AncientEvidenceCatalog.validate([e],window.ANCIENT_GLYPHS).length,0);
console.log('PASS 骨 four-stage lesson, exact earlier 冎 witnesses and later 骨, separate identities and source links');
