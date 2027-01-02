'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c020.js','archive/witness-fonts.js','evidence-catalog.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
const id='jade-bi-offering',e=w.ANCIENT_ENTRIES.find(x=>x.id===id);
assert.ok(e,'璧 must have a complete authored course');assert.equal(e.title,'璧');assert.equal(e.frames.length,5);
assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-bi04-sources.json'),'utf8'));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex');
for(const [i,[script,wid]] of [['oracle',null],['bronze','bronze-35_E2B5'],['seal',null],['clerical','clerical-91_E1AD']].entries()){
 const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key];assert.equal(r.period,i);assert.equal(g.image,r.image);assert.equal(sha(r.image),r.sha256);
 if(wid){const a=w.ZimaiArchiveShards.c020['璧'].find(x=>x[0]===wid);assert.equal(r.witnessId,wid);assert.equal(a[1],i);assert.equal(g.url,a[6]);assert.equal(r.slot,w.ZimaiWitnessFonts['璧'][wid]);}
 else if(i===0){assert.equal(r.sourceRecord,'HD180');assert.equal(r.order,7);assert.equal(r.license,'CC-BY-4.0');assert.equal(sha(r.facsimile),r.facsimileSha256);assert.equal(sha(r.rawCrop),r.rawCropSha256);assert.equal(sha(r.inkImage),r.inkSha256);}
 else {assert.equal(r.sourceId,'NLC09588-1-12-璧');assert.equal(r.license,'PDM-1.0');assert.equal(g.externalSourceId,r.sourceId);assert.equal(sha(r.rawImage),r.rawSha256);}
 assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}
assert.equal(e.frames.at(-1).display,'子肇丁璧');assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
console.log('PASS exact named 璧 witnesses and six chapters');
