'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c010.js','archive/witness-fonts.js','evidence-catalog.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
const id='jade-play',e=w.ANCIENT_ENTRIES.find(x=>x.id===id);
assert.ok(e,'弄 must have a complete authored course');
assert.equal(e.title,'弄');assert.equal(e.frames.length,5);
assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-nong31-sources.json'),'utf8'));
for(const [i,[script,wid]] of [['oracle','oracle-41_ECFC'],['bronze','bronze-31_ED2F'],['seal','seal-27_5F04'],['clerical','clerical-91_EF6B']].entries()){
 const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key],a=w.ZimaiArchiveShards.c010['弄'].find(x=>x[0]===wid);
 assert.equal(r.witnessId,wid);assert.equal(a[1],i);assert.equal(g.url,a[6]);assert.equal(g.image,r.image);
 const sha=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex');assert.equal(sha,r.sha256);
 if(i)assert.equal(r.slot,w.ZimaiWitnessFonts['弄'][wid]);else assert.equal(sha,'4b40f75bc8175efa3776bfffdedcd4a680cd43fb755510c4a55d10c67fd67caf');
 assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}
assert.equal(e.frames.at(-1).display,'弄辱若驚');assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
console.log('PASS exact four source-backed 弄 witnesses and original six chapters');
