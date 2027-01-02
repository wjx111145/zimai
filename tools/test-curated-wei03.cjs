'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c020.js','archive/witness-fonts.js','evidence-catalog.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
const id='fear-dream',e=w.ANCIENT_ENTRIES.find(x=>x.id===id);
assert.ok(e,'畏 must have a complete authored course');
assert.equal(e.title,'畏');assert.equal(e.frames.length,5);
assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-wei03-sources.json'),'utf8'));
for(const [i,[script,wid]] of [['oracle','oracle-43_E1B5'],['bronze','bronze-33_E71C'],['seal',null],['clerical','clerical-93_E51F']].entries()){
 const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key];
 assert.equal(r.period,i);assert.equal(g.image,r.image);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'),r.sha256);
 if(wid){const a=w.ZimaiArchiveShards.c020['畏'].find(x=>x[0]===wid);assert.equal(r.witnessId,wid);assert.equal(a[1],i);assert.equal(g.url,a[6]);assert.equal(r.slot,w.ZimaiWitnessFonts['畏'][wid]);}
 else {assert.equal(r.sourceId,'NLC09588-4-26-畏');assert.equal(r.license,'PDM-1.0');assert.equal(g.externalSourceId,r.sourceId);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.rawImage))).digest('hex'),r.rawSha256);}
 assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}
assert.equal(e.frames.at(-1).display,'畏夢');assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
console.log('PASS exact named 畏 witnesses and six chapters');
