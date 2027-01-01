'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c009.js','archive/witness-fonts.js','evidence-catalog.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
const id='grain-case',e=w.ANCIENT_ENTRIES.find(x=>x.id===id);
assert.ok(e,'寇 must have a complete authored course');
assert.equal(e.title,'寇');assert.equal(e.frames.length,5);
assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-kou01-sources.json'),'utf8'));
for(const [i,[script,wid]] of [['oracle','oracle-45_EAFD'],['bronze','bronze-31_F259'],['seal','seal-27_5BC7'],['clerical','clerical-91_F2E4']].entries()){
 const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key],a=w.ZimaiArchiveShards.c009['寇'].find(x=>x[0]===wid);
 assert.equal(r.witnessId,wid);assert.equal(a[1],i);assert.equal(g.url,a[6]);assert.equal(g.image,r.image);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'),r.sha256);
 assert.equal(r.slot,w.ZimaiWitnessFonts['寇'][wid]);assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}
assert.equal(e.frames.at(-1).display,'寇亡忧');assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
console.log('PASS exact named 寇 witnesses and six chapters');
